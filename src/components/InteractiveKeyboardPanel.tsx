import React, { useState, useEffect } from 'react';
import { Keyboard, Zap, Volume2, Sparkles, Terminal, ShieldAlert } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const InteractiveKeyboardPanel: React.FC = () => {
  const [lastKey, setLastKey] = useState<string>('SPACEBAR');
  const [totalKeypresses, setTotalKeypresses] = useState<number>(42);
  const [capsLock, setCapsLock] = useState<boolean>(true);
  const [numLock, setNumLock] = useState<boolean>(true);
  const [scrollLock, setScrollLock] = useState<boolean>(false);
  const [isFlashing, setIsFlashing] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept typing when user is in input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      soundEngine.playKeyClick();
      setLastKey(e.key.toUpperCase() === ' ' ? 'SPACEBAR' : e.key.toUpperCase());
      setTotalKeypresses((prev) => prev + 1);

      setIsFlashing(true);
      setTimeout(() => setIsFlashing(false), 200);

      if (e.key === 'CapsLock') setCapsLock((prev) => !prev);
      if (e.key === 'NumLock') setNumLock((prev) => !prev);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerVirtualKey = (keyLabel: string) => {
    soundEngine.playKeyClick();
    setLastKey(keyLabel);
    setTotalKeypresses((prev) => prev + 1);

    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 200);
  };

  const keyboardRows = [
    ['ESC', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'],
    ['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'BACK'],
    ['TAB', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['CAPS', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'ENTER'],
    ['SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'SHIFT'],
    ['CTRL', 'ALT', 'SPACEBAR', 'ALT', 'CTRL']
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 my-8 mb-28 z-20">
      <div className="glass-panel rounded-2xl p-4 sm:p-6 shadow-2xl border border-zinc-700 relative overflow-hidden">
        
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-amber-400" />
            <h3 className="font-pixel text-xs sm:text-sm text-amber-300 uppercase tracking-wider">
              MECHANICAL KEYBOARD & SOUND BOARD INTERACTION
            </h3>
          </div>

          <div className="flex items-center gap-3 font-tech text-xs">
            <span className="text-zinc-400">
              KEY PRESSES: <strong className="text-amber-400 font-mono">{totalKeypresses}</strong>
            </span>
            {/* Keyboard Status LEDs */}
            <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1 rounded border border-zinc-800">
              <span className="flex items-center gap-1 text-[10px] text-zinc-400">
                <span className={`w-2 h-2 rounded-full ${numLock ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-zinc-700'}`}></span>
                NUM
              </span>
              <span className="flex items-center gap-1 text-[10px] text-zinc-400">
                <span className={`w-2 h-2 rounded-full ${capsLock ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]' : 'bg-zinc-700'}`}></span>
                CAPS
              </span>
              <span className="flex items-center gap-1 text-[10px] text-zinc-400">
                <span className={`w-2 h-2 rounded-full ${scrollLock ? 'bg-red-400' : 'bg-zinc-700'}`}></span>
                SCROLL
              </span>
            </div>
          </div>
        </div>

        {/* Live Key Press Display Banner */}
        <div className={`p-3 rounded-xl bg-zinc-900/90 border transition-all mb-4 flex flex-wrap items-center justify-between gap-3 ${
          isFlashing ? 'border-amber-400 bg-amber-950/30 shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'border-zinc-800'
        }`}>
          <div className="flex items-center gap-3">
            <span className="font-tech text-xs text-zinc-400 uppercase">
              Physical or Touch Input:
            </span>
            <span className="font-pixel text-sm sm:text-base text-amber-400 bg-black px-3 py-1 rounded border border-amber-500/40 tracking-widest">
              [ {lastKey} ]
            </span>
          </div>

          <p className="font-tech text-xs text-amber-300/80 italic hidden sm:block">
            💡 Press any key on your physical keyboard to hear mechanical switch sounds!
          </p>
        </div>

        {/* Virtual Mechanical Keyboard Visual */}
        <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 shadow-inner space-y-1.5 overflow-x-auto">
          {keyboardRows.map((row, rIdx) => (
            <div key={rIdx} className="flex justify-center gap-1 min-w-[600px]">
              {row.map((key, kIdx) => {
                const isSpace = key === 'SPACEBAR';
                const isWide = ['BACK', 'TAB', 'CAPS', 'ENTER', 'SHIFT'].includes(key);
                return (
                  <button
                    key={kIdx}
                    onClick={() => triggerVirtualKey(key)}
                    className={`h-9 sm:h-10 rounded font-tech text-[10px] sm:text-xs font-bold transition-all border active:scale-95 flex items-center justify-center shadow ${
                      isSpace
                        ? 'flex-1 max-w-xs bg-zinc-800 hover:bg-amber-600 hover:text-black border-zinc-700 text-zinc-300'
                        : isWide
                        ? 'px-3 bg-zinc-850 bg-zinc-800 hover:bg-amber-500 hover:text-black border-zinc-700 text-amber-300'
                        : 'w-7 sm:w-9 bg-zinc-900 hover:bg-amber-500 hover:text-black border-zinc-800 text-zinc-200'
                    } ${
                      lastKey === key ? 'bg-amber-500 text-black border-amber-300 shadow-[0_0_10px_#f59e0b]' : ''
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sound FX Instant Triggers */}
        <div className="mt-4 pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <span className="font-tech text-xs text-zinc-400 uppercase font-bold">
            CYBER CAFE AUDIO EFFECTS:
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                soundEngine.playDialUpSound();
              }}
              className="px-3 py-1.5 bg-emerald-950 hover:bg-emerald-800 text-emerald-300 border border-emerald-600 rounded text-xs font-tech flex items-center gap-1.5 transition-all"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              56K Dial-Up Modem
            </button>

            <button
              onClick={() => {
                soundEngine.playYahooBuzz();
              }}
              className="px-3 py-1.5 bg-purple-950 hover:bg-purple-800 text-purple-300 border border-purple-600 rounded text-xs font-tech flex items-center gap-1.5 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Yahoo Messenger BUZZ!
            </button>

            <button
              onClick={() => {
                soundEngine.playDegauss();
              }}
              className="px-3 py-1.5 bg-cyan-950 hover:bg-cyan-800 text-cyan-300 border border-cyan-600 rounded text-xs font-tech flex items-center gap-1.5 transition-all"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              CRT Degauss Coil
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
