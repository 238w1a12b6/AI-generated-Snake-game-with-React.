import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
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
    <div className="glitch-border bg-[#000] p-6 w-full max-w-sm space-y-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-start gap-4">
        <div className="relative w-20 h-20 border-2 border-[#FF00FF] p-1 flex-shrink-0">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale invert contrast-150"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-[#00FFFF]/20 mix-blend-screen animate-pulse" />
          )}
        </div>
        
        <div className="flex-1 overflow-hidden space-y-1">
          <div className="text-[8px] font-mono opacity-50 uppercase tracking-[0.4em]">DECODING_SIGNAL_v04</div>
          <h3 className="text-[#00FFFF] font-sans font-black text-lg uppercase tracking-tighter italic leading-none text-glitch truncate">
            {currentTrack.title}
          </h3>
          <p className="text-[#FF00FF] font-digital text-[9px] uppercase tracking-[0.2em] font-bold">
            [{currentTrack.artist}]
          </p>
        </div>
      </div>

      <div className="space-y-1">
        <div className="h-4 w-full bg-[#00FFFF]/10 border border-[#00FFFF]/30 relative overflow-hidden">
          <motion.div 
            className="h-full bg-[#00FFFF] shadow-[0_0_10px_#00FFFF]"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
          />
        </div>
        <div className="flex justify-between font-mono text-[8px] text-[#00FFFF]/60 uppercase">
          <span>FREQ_SYNC</span>
          <span>PHASE_SHIFT</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button 
          onClick={handlePrev}
          className="group"
        >
          <SkipBack className="w-5 h-5 text-[#00FFFF] group-hover:text-[#FF00FF] transition-colors" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="border-2 border-[#00FFFF] bg-black p-4 text-[#00FFFF] shadow-[4px_4px_0_#FF00FF] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:scale-95"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
        
        <button 
          onClick={handleNext}
          className="group"
        >
          <SkipForward className="w-5 h-5 text-[#00FFFF] group-hover:text-[#FF00FF] transition-colors" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <Volume2 className="w-3 h-3 text-[#FF00FF]" />
        <div className="h-[2px] flex-1 bg-[#FF00FF]/20 relative">
          <div className="absolute left-0 top-0 h-full bg-[#FF00FF] w-2/3 shadow-[0_0_5px_#FF00FF]" />
        </div>
      </div>
    </div>
  );
}
