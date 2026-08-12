import React, { useState } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { HeaderTitle } from './components/HeaderTitle';
import { QuoteCarousel } from './components/QuoteCarousel';
import { CentralCRTStation } from './components/CentralCRTStation';
import { InteractiveKeyboardPanel } from './components/InteractiveKeyboardPanel';
import { GlassMusicPlayer } from './components/GlassMusicPlayer';

export default function App() {
  const [scanlinesActive, setScanlinesActive] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans-retro relative flex flex-col justify-between selection:bg-amber-500 selection:text-black">
      {/* Background Atmosphere */}
      <CyberBackground scanlinesActive={scanlinesActive} />

      {/* Main Page Container */}
      <main className="relative z-10 flex-1 flex flex-col justify-start pb-12">
        {/* Header & Billing Status Bar */}
        <HeaderTitle
          scanlinesActive={scanlinesActive}
          setScanlinesActive={setScanlinesActive}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
        />

        {/* Rotating Nostalgic Quote Carousel */}
        <QuoteCarousel />

        {/* Strong Central Visual: Interactive CRT Workstation */}
        <CentralCRTStation scanlinesActive={scanlinesActive} />

        {/* Fun Mechanical Keyboard & Audio Click Interaction */}
        <InteractiveKeyboardPanel />
      </main>

      {/* Glassmorphism Music Player (Fixed at Bottom) */}
      <GlassMusicPlayer />
    </div>
  );
}
