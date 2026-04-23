/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { TRACKS } from './constants';

export default function App() {
  return (
    <div className="h-screen bg-bg-dark text-[#e0e0e0] font-sans flex overflow-hidden border border-[#222]">
      {/* LEFT SIDEBAR: PLAYLIST & STATUS */}
      <aside className="w-72 bg-bg-panel border-r border-border-dim flex flex-col hidden lg:flex">
        <div className="p-6 border-b border-border-dim">
          <h1 className="text-neon-green font-black text-xl tracking-tighter uppercase italic">SynthSnake</h1>
          <p className="text-[10px] text-[#555] uppercase tracking-[0.2em] mt-1">Neural Audio Engine v2.4</p>
        </div>
        
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          <div>
            <p className="text-[10px] font-bold text-[#444] uppercase tracking-widest mb-4">Neural Buffer</p>
            <div className="space-y-4">
              {TRACKS.map((track, i) => (
                <div key={track.id} className={`flex items-center gap-3 group cursor-pointer ${i === 0 ? 'border-l-2 border-neon-green pl-3' : 'hover:bg-[#111] p-1 rounded-sm'} transition-colors`}>
                  {i === 0 ? (
                    <div className="w-10 h-10 bg-gradient-to-br from-neon-green to-neon-blue rounded-sm flex-shrink-0 shadow-[0_0_10px_rgba(0,255,153,0.3)]"></div>
                  ) : (
                    <div className="w-10 h-10 bg-[#1a1a1a] border border-[#333] rounded-sm flex-shrink-0 flex items-center justify-center">
                      <span className="text-[#333] text-xs">{(i + 1).toString().padStart(2, '0')}</span>
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <p className={`text-xs font-bold truncate ${i === 0 ? 'text-white' : 'text-[#888]'}`}>{track.title}</p>
                    <p className={`text-[10px] truncate ${i === 0 ? 'text-[#888]' : 'text-[#555]'}`}>{track.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-[#0a0a0a] border-t border-border-dim">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] text-neon-green">CPU UTIL</span>
            <span className="text-[10px] text-neon-green tabular-nums font-mono">14.2%</span>
          </div>
          <div className="w-full h-1 bg-[#1a1a1a]">
            <div className="w-1/3 h-full bg-neon-green shadow-[0_0_8px_#00ff99]"></div>
          </div>
        </div>
      </aside>

      {/* MAIN: GAME AREA */}
      <main className="flex-1 flex flex-col relative bg-[radial-gradient(circle_at_center,_#111_0%,_#050505_100%)]">
        <div className="flex-1 flex flex-col pt-10">
          <SnakeGame />
        </div>

        {/* CONTROLS PANEL (BOTTOM) */}
        <MusicPlayer />
      </main>

      {/* RIGHT: SYSTEM LOG (Thin Sidebar) */}
      <aside className="w-16 bg-bg-dark border-l border-border-dim flex flex-col items-center py-6 gap-8 hidden sm:flex">
        <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] text-[#333] font-mono tracking-widest uppercase">Status: Synchronized</div>
        <div className="flex flex-col gap-2">
          <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse shadow-[0_0_5px_#00ff99]"></div>
          <div className="w-1.5 h-1.5 bg-[#333] rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-[#333] rounded-full"></div>
        </div>
        <div className="flex-1"></div>
        <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] text-[#555] font-bold tracking-widest uppercase mb-4">AESTHETIC-01</div>
      </aside>
    </div>
  );
}

