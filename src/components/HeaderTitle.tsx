import React, { useState, useEffect } from 'react';
import { Monitor, Zap, Volume2, VolumeX, ShieldAlert, Sparkles, Clock } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface HeaderTitleProps {
  scanlinesActive: boolean;
  setScanlinesActive: (active: boolean) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export const HeaderTitle: React.FC<HeaderTitleProps> = ({
  scanlinesActive,
  setScanlinesActive,
  isMuted,
  setIsMuted,
}) => {
  const [secondsElapsed, setSecondsElapsed] = useState(1420); // starts around ~23 mins
  const [isDegaussing, setIsDegaussing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return `${h > 0 ? `${h.toString().padStart(2, '0')}:` : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const calculateBill = (totalSecs: number) => {
    // Rs 20 per hour (0.333 Rs per minute)
    const cost = (totalSecs / 3600) * 20;
    return `₹${cost.toFixed(2)}`;
  };

  const handleDegauss = () => {
    setIsDegaussing(true);
    soundEngine.playDegauss();
    setTimeout(() => setIsDegaussing(false), 800);
  };

  return (
    <header className="relative w-full pt-6 pb-4 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center text-center z-20">
      {/* Top Banner Status Bar */}
      <div className="w-full mb-4 flex flex-wrap items-center justify-between gap-3 text-xs font-tech bg-zinc-900/80 backdrop-blur-md border border-amber-500/30 rounded-lg p-2.5 shadow-lg">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
            CABIN #07 - ACTIVE
          </span>
          <span className="hidden sm:inline-block text-zinc-400">
            BILLING RATE: <strong className="text-emerald-400">₹20 / HOUR</strong>
          </span>
          <span className="hidden md:inline-block text-zinc-400 border-l border-zinc-700 pl-3">
            56K DIAL-UP MODEM (56,600 BPS)
          </span>
        </div>

        <div className="flex items-center gap-4 text-zinc-300">
          <div className="flex items-center gap-1.5 bg-zinc-800/80 px-2.5 py-1 rounded border border-zinc-700">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-amber-300 font-mono">{formatTimer(secondsElapsed)}</span>
            <span className="text-zinc-500">|</span>
            <span className="text-emerald-400 font-bold">{calculateBill(secondsElapsed)}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setScanlinesActive(!scanlinesActive);
                soundEngine.playMouseClick();
              }}
              className={`p-1.5 rounded transition-all flex items-center gap-1 border text-xs ${
                scanlinesActive
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                  : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-white'
              }`}
              title="Toggle CRT Scanlines Effect"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">CRT SCANLINES</span>
            </button>

            <button
              onClick={handleDegauss}
              disabled={isDegaussing}
              className={`p-1.5 rounded transition-all flex items-center gap-1 border text-xs bg-zinc-800 border-zinc-700 text-cyan-400 hover:border-cyan-500 hover:bg-cyan-950/30 ${
                isDegaussing ? 'animate-bounce border-cyan-400' : ''
              }`}
              title="Click to DEGAUSS CRT Screen Sound"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden lg:inline">DEGAUSS</span>
            </button>

            <button
              onClick={() => {
                const next = !isMuted;
                setIsMuted(next);
                soundEngine.setMuted(next);
              }}
              className="p-1.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white"
              title={isMuted ? 'Unmute Synth Audio' : 'Mute Synth Audio'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Nostalgic Title */}
      <div className="relative inline-block my-2 group cursor-default">
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] sm:text-xs font-pixel px-3 py-0.5 rounded-full uppercase tracking-wider shadow-lg">
          EST. 1999 • NET CORNER
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-pixel tracking-wider bg-clip-text text-transparent bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 drop-shadow-[0_5px_15px_rgba(245,158,11,0.4)] crt-flicker py-2">
          CYBER CAFE
        </h1>

        <div className="flex items-center justify-center gap-3 mt-1">
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-500"></span>
          <p className="font-tech text-amber-300/90 text-sm sm:text-base md:text-lg tracking-widest uppercase">
            56k Dial-Up Lounge & LAN Gaming Station
          </p>
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-500"></span>
        </div>
      </div>

      {/* Subtitle Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs font-tech text-zinc-400">
        <span className="px-2.5 py-1 rounded-md bg-zinc-900/70 border border-zinc-800 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-amber-400" />
          YAHOO MESSENGER
        </span>
        <span className="px-2.5 py-1 rounded-md bg-zinc-900/70 border border-zinc-800 flex items-center gap-1.5">
          <ShieldAlert className="w-3 h-3 text-emerald-400" />
          COUNTER-STRIKE 1.6
        </span>
        <span className="px-2.5 py-1 rounded-md bg-zinc-900/70 border border-zinc-800 flex items-center gap-1.5">
          <Monitor className="w-3 h-3 text-cyan-400" />
          WINAMP 2.91 MP3s
        </span>
        <span className="px-2.5 py-1 rounded-md bg-zinc-900/70 border border-zinc-800 text-amber-300">
          ₹20 / HR (PRINT: ₹5/PAGE)
        </span>
      </div>
    </header>
  );
};
