/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('00:00');
  const [duration, setDuration] = useState('00:00');
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const dur = audioRef.current.duration;
      if (dur) {
        setProgress((current / dur) * 100);
        setCurrentTime(formatTime(current));
        setDuration(formatTime(dur));
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <footer className="h-28 border-t border-border-dim bg-bg-panel flex items-center px-8 z-20">
      <div className="flex items-center gap-10 w-full max-w-[1400px] mx-auto">
        {/* Current Track Info */}
        <div className="w-64 hidden sm:block">
          <p className="text-xs font-bold text-white uppercase tracking-wider mb-1 truncate">
            {currentTrack.title}
          </p>
          <div className="flex items-center gap-2">
             <span className="text-[9px] px-1 bg-[#222] text-[#888] rounded uppercase">{currentTrack.artist}</span>
             <span className="text-[9px] px-1 bg-[#222] text-[#888] rounded">320K LOSSLESS</span>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="text-[#555] hover:text-[#888] transition-colors"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>
            <button 
              onClick={handleNext}
              className="text-[#555] hover:text-[#888] transition-colors"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>
          <div className="w-full max-w-md flex items-center gap-3">
            <span className="text-[10px] font-mono text-[#555] tabular-nums">{currentTime}</span>
            <div className="flex-1 h-1 bg-[#222] rounded-full relative overflow-hidden">
              <div 
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-green to-neon-blue shadow-[0_0_10px_#00ff99]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-[#555] tabular-nums">{duration}</span>
          </div>
        </div>

        {/* Settings / Stats */}
        <div className="w-64 flex justify-end gap-6 hidden md:flex">
          <div className="text-right">
            <p className="text-[9px] text-[#555] uppercase tracking-widest">Buffer State</p>
            <p className="text-xs font-bold text-neon-green">OPTIMIZED</p>
          </div>
          <div className="h-8 w-[1px] bg-[#222]"></div>
          <div className="text-right">
            <p className="text-[9px] text-[#555] uppercase tracking-widest">Neural Link</p>
            <p className="text-xs font-bold text-white">STABLE</p>
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </footer>
  );
}
