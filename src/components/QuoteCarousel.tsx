import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, MessageSquareQuote } from 'lucide-react';
import { NOSTALGIC_QUOTES } from '../data/cafeData';
import { soundEngine } from '../utils/soundEngine';

export const QuoteCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
    }, 4800);

    return () => clearInterval(interval);
  }, [isPaused]);

  const currentQuote = NOSTALGIC_QUOTES[currentIndex];

  const handleNext = () => {
    soundEngine.playMouseClick();
    setCurrentIndex((prev) => (prev + 1) % NOSTALGIC_QUOTES.length);
  };

  const handlePrev = () => {
    soundEngine.playMouseClick();
    setCurrentIndex((prev) => (prev - 1 + NOSTALGIC_QUOTES.length) % NOSTALGIC_QUOTES.length);
  };

  return (
    <div 
      className="w-full max-w-3xl mx-auto px-4 my-6 z-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative glass-panel-gold rounded-xl p-5 sm:p-6 overflow-hidden shadow-2xl border border-amber-500/30">
        {/* Background Subtle Stamp */}
        <div className="absolute right-4 -bottom-4 text-amber-500/10 pointer-events-none font-pixel text-8xl select-none">
          '99
        </div>

        {/* Top bar indicator */}
        <div className="flex items-center justify-between mb-3 border-b border-amber-500/20 pb-2.5">
          <div className="flex items-center gap-2">
            <MessageSquareQuote className="w-4 h-4 text-amber-400" />
            <span className="font-pixel text-[10px] text-amber-400 tracking-wider uppercase">
              NOSTALGIAMEMORIES.LOG
            </span>
            <span className="text-xs bg-amber-500/20 text-amber-300 font-tech px-2 py-0.5 rounded border border-amber-500/30">
              {currentQuote.tag}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-tech text-amber-400/80">
            <span>
              {currentIndex + 1} / {NOSTALGIC_QUOTES.length}
            </span>
          </div>
        </div>

        {/* Main Quote Content with Motion */}
        <div className="min-h-[90px] flex flex-col justify-center relative py-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 0.4 }}
              className="space-y-3"
            >
              <p className="font-vt323 text-2xl sm:text-3xl text-amber-100 leading-snug tracking-wide italic">
                {currentQuote.text}
              </p>

              <div className="flex items-center justify-between pt-1">
                <span className="font-tech text-xs text-amber-400 font-semibold tracking-wider">
                  — {currentQuote.author} <span className="text-zinc-500">({currentQuote.year})</span>
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handlePrev}
                    className="p-1 rounded bg-amber-500/10 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all"
                    title="Previous Quote"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-1 rounded bg-amber-500/10 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all"
                    title="Next Quote"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Timer Progress Line */}
        <div className="w-full bg-zinc-800/80 h-1 rounded-full mt-3 overflow-hidden">
          <motion.div
            key={currentIndex + (isPaused ? '-paused' : '-active')}
            initial={{ width: '0%' }}
            animate={{ width: isPaused ? '100%' : '100%' }}
            transition={{ duration: isPaused ? 0 : 4.8, ease: 'linear' }}
            className={`h-full ${isPaused ? 'bg-amber-400' : 'bg-gradient-to-r from-amber-500 to-amber-300'}`}
          />
        </div>
      </div>
    </div>
  );
};
