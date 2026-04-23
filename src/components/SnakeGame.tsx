/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw } from 'lucide-react';
import { GameState, Direction, Position } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 11, y: 10 },
  { x: 12, y: 10 },
];
const INITIAL_DIRECTION: Direction = 'LEFT';
const GAME_SPEED = 120;

export default function SnakeGame() {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: { x: 5, y: 5 },
    direction: INITIAL_DIRECTION,
    isGameOver: false,
    score: 0,
    highScore: 0,
  });

  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((snake: Position[]): Position => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(p => p.x === newFood.x && p.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      snake: INITIAL_SNAKE,
      food: generateFood(INITIAL_SNAKE),
      direction: INITIAL_DIRECTION,
      isGameOver: false,
      score: 0,
    }));
  };

  const moveSnake = useCallback(() => {
    setGameState(prev => {
      if (prev.isGameOver) return prev;

      const head = { ...prev.snake[0] };
      switch (prev.direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      if (
        head.x < 0 || head.x >= GRID_SIZE ||
        head.y < 0 || head.y >= GRID_SIZE ||
        prev.snake.some(segment => segment.x === head.x && segment.y === head.y)
      ) {
        return { 
          ...prev, 
          isGameOver: true, 
          highScore: Math.max(prev.score, prev.highScore) 
        };
      }

      const newSnake = [head, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      if (head.x === prev.food.x && head.y === prev.food.y) {
        newFood = generateFood(newSnake);
        newScore += 10;
      } else {
        newSnake.pop();
      }

      return { ...prev, snake: newSnake, food: newFood, score: newScore };
    });
  }, [generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setGameState(prev => {
        let newDir = prev.direction;
        switch (e.key) {
          case 'ArrowUp': if (prev.direction !== 'DOWN') newDir = 'UP'; break;
          case 'ArrowDown': if (prev.direction !== 'UP') newDir = 'DOWN'; break;
          case 'ArrowLeft': if (prev.direction !== 'RIGHT') newDir = 'LEFT'; break;
          case 'ArrowRight': if (prev.direction !== 'LEFT') newDir = 'RIGHT'; break;
        }
        return { ...prev, direction: newDir };
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > GAME_SPEED) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative">
      {/* SCORE OVERLAY */}
      <div className="absolute top-0 left-10 flex gap-12 z-10 hidden md:flex">
        <div>
          <p className="text-[10px] text-[#555] uppercase tracking-[0.2em] mb-1">Session Score</p>
          <p className="text-4xl font-mono text-white tracking-tighter tabular-nums">
            {gameState.score.toString().padStart(6, '0')}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-[#555] uppercase tracking-[0.2em] mb-1">Global High</p>
          <p className="text-4xl font-mono text-neon-green opacity-30 tracking-tighter tabular-nums">
            {gameState.highScore.toString().padStart(6, '0')}
          </p>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative group">
        {/* Decorative shadow layer */}
        <div className="absolute -inset-4 bg-neon-green/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        
        <div 
          className="relative grid bg-black border border-border-grid relative grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(20,minmax(0,1fr))] p-[1px] overflow-hidden"
          style={{ 
            width: 'min(90vw, 500px)',
            height: 'min(90vw, 500px)'
          }}
        >
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#222 1px, transparent 1px), linear-gradient(90deg, #222 1px, transparent 1px)',
              backgroundSize: 'min(4.5vw, 25px) min(4.5vw, 25px)'
            }} 
          />

          {/* Snake */}
          {gameState.snake.map((pos, i) => (
            <div 
              key={`${i}-${pos.x}-${pos.y}`}
              className="rounded-sm transition-all duration-100"
              style={{
                gridColumnStart: pos.x + 1,
                gridRowStart: pos.y + 1,
                backgroundColor: '#00ff99',
                boxShadow: i === 0 ? '0 0 15px #00ff99' : '0 0 8px #00ff99',
                border: i === 0 ? '1px solid white' : 'none',
                zIndex: i === 0 ? 5 : 1
              }}
            />
          ))}

          {/* Food */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-3 h-3 m-auto bg-neon-magenta rounded-full shadow-[0_0_15px_#ff00ff]"
            style={{
              gridColumnStart: gameState.food.x + 1,
              gridRowStart: gameState.food.y + 1,
            }}
          />

          {/* Game Over Overlay */}
          <AnimatePresence>
            {gameState.isGameOver && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md"
              >
                <Trophy className="w-16 h-16 text-yellow-400 mb-4 drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                <h2 className="text-4xl font-black text-white italic tracking-tighter mb-8 bg-gradient-to-r from-neon-green to-neon-blue bg-clip-text text-transparent">FATAL ERROR</h2>
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 bg-neon-green text-black font-black uppercase tracking-widest text-sm rounded-sm hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(0,255,153,0.3)]"
                >
                  Reboot System
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-10 left-10 hidden md:block">
        <p className="text-[10px] text-[#333] uppercase tracking-[0.3em] font-bold">
          Manual Override Active [WASD / ARROWS]
        </p>
      </div>
    </div>
  );
}
