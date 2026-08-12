import React from 'react';
import cyberCafeBgImg from '../assets/images/cyber_cafe_bg_1786516105856.jpg';

interface CyberBackgroundProps {
  scanlinesActive: boolean;
}

export const CyberBackground: React.FC<CyberBackgroundProps> = ({ scanlinesActive }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Background Image with Dark Retro Vignette */}
      <img
        src={cyberCafeBgImg}
        alt="1990 Cyber Cafe Atmospheric Interior"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 scale-105 filter contrast-125 brightness-90 transition-all duration-700"
      />

      {/* Atmospheric Radial Gradients (Neon Blue & Amber Glows) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 left-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px]" />

      {/* Dark Gradient Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/70" />

      {/* Global CRT Scanlines Overlay if Active */}
      {scanlinesActive && (
        <div className="absolute inset-0 crt-scanlines crt-flicker opacity-70 z-10"></div>
      )}
    </div>
  );
};
