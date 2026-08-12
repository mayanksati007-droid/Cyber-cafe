import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Globe, 
  Gamepad2, 
  Wifi, 
  FileText, 
  HardDrive, 
  X, 
  Minus, 
  Square, 
  Send, 
  Zap, 
  Terminal, 
  Search, 
  ArrowRight,
  ExternalLink,
  Info
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { INITIAL_YAHOO_MESSAGES, CS_RADIO_COMMANDS, RETRO_FAVORITES_LINKS } from '../data/cafeData';

// Image asset paths generated
import crtWorkstationImg from '../assets/images/crt_workstation_1786516120198.jpg';

interface CentralCRTStationProps {
  scanlinesActive: boolean;
}

export const CentralCRTStation: React.FC<CentralCRTStationProps> = ({ scanlinesActive }) => {
  const [activeApp, setActiveApp] = useState<string>('yahoo'); // 'yahoo', 'browser', 'cs', 'dialup', 'notepad', 'floppy'
  const [isDialingUp, setIsDialingUp] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  // Yahoo Chat State
  const [messages, setMessages] = useState(INITIAL_YAHOO_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [isBuzzing, setIsBuzzing] = useState(false);

  // Browser State
  const [browserUrl, setBrowserUrl] = useState('http://www.google.com/1998');
  const [searchQuery, setSearchQuery] = useState('Yahoo chat rooms');

  // CS Log state
  const [csLog, setCsLog] = useState<string[]>([
    '[SYSTEM] LAN Connected: 192.168.1.107 (10 Mbps)',
    '[RADIO] Counter-Terrorist: Roger that!',
  ]);

  const triggerBuzz = () => {
    soundEngine.playYahooBuzz();
    setIsBuzzing(true);
    setMessages((prev) => [
      ...prev,
      { sender: 'BUZZ!', text: '🔔 BUZZ! xX_n00b_killer_Xx sent you a Buzz!', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setTimeout(() => setIsBuzzing(false), 600);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    soundEngine.playKeyClick();
    const newMsg = {
      sender: 'You',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setChatInput('');

    // Auto responder
    setTimeout(() => {
      const autoReplies = [
        'brb, mom is calling for dinner!',
        'cool! wanna play CS 1.6 de_dust2?',
        'ASL plz? I am 16/M/Delhi :-)',
        'Check out my Yahoo Geocities webpage!',
        'Downloading MP3 at 4.2 KB/s on Napster...'
      ];
      const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
      setMessages((prev) => [
        ...prev,
        {
          sender: 'cyber_star99',
          text: randomReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
      soundEngine.playYahooBuzz();
    }, 1200);
  };

  const handleDialUp = () => {
    setIsDialingUp(true);
    setIsConnected(false);
    soundEngine.playDialUpSound(() => {
      setIsDialingUp(false);
      setIsConnected(true);
    });
  };

  const handleCsRadio = (cmd: string) => {
    soundEngine.playKeyClick();
    setCsLog((prev) => [...prev, `[RADIO] Player: ${cmd}`]);
  };

  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 my-8 z-20">
      {/* Station Outer Frame Header */}
      <div className="flex items-center justify-between bg-zinc-900 border-t-2 border-x-2 border-zinc-700 rounded-t-2xl p-3 px-6 text-zinc-300">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
          </div>
          <span className="font-tech text-xs sm:text-sm text-amber-400 font-bold tracking-wider">
            WORKSTATION #07 • INTEL PENTIUM III @ 500MHz • 64MB SDRAM
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-tech text-zinc-400">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          STATUS: {isConnected ? 'CONNECTED (56.6k)' : 'OFFLINE'}
        </div>
      </div>

      {/* Central Visual Workstation Display */}
      <div className={`relative bg-zinc-950 border-2 border-zinc-700 rounded-b-2xl p-3 sm:p-6 shadow-2xl overflow-hidden ${
        isBuzzing ? 'animate-bounce' : ''
      }`}>
        {/* Background CRT workstation setup ambient image */}
        <div className="relative rounded-xl border-4 border-zinc-800 bg-black shadow-inner overflow-hidden min-h-[520px] lg:min-h-[600px] flex flex-col">
          
          {/* CRT Screen Frame Visual Layer */}
          <div className={`absolute inset-0 z-10 pointer-events-none ${scanlinesActive ? 'crt-scanlines crt-flicker' : ''}`}></div>

          {/* Desktop Wallpaper Header */}
          <div className="bg-gradient-to-r from-teal-900 via-emerald-950 to-cyan-950 p-2 sm:p-3 text-xs font-pixel text-emerald-300 flex items-center justify-between border-b border-teal-700/50">
            <div className="flex items-center gap-2">
              <span className="text-amber-400">Windows '98 CyberEdition</span>
              <span className="text-zinc-500">|</span>
              <span className="text-zinc-300 font-tech">Cabin #07</span>
            </div>
            <div className="flex items-center gap-3 font-tech">
              <span>IP: 192.168.0.107</span>
              <span className="bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-700/60">
                LAN ACTIVE
              </span>
            </div>
          </div>

          {/* Desktop Body Content */}
          <div className="relative flex-1 p-3 sm:p-6 flex flex-col lg:flex-row gap-4 bg-[#008080] bg-opacity-90 min-h-[460px]">
            {/* Desktop Icons Sidebar */}
            <div className="flex lg:flex-col flex-wrap gap-3 sm:gap-4 z-20">
              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp('yahoo');
                }}
                className={`p-2 sm:p-2.5 rounded flex flex-col items-center gap-1 w-20 text-center transition-all group ${
                  activeApp === 'yahoo'
                    ? 'bg-blue-600/40 border border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/10 text-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded bg-purple-600 flex items-center justify-center text-amber-300 shadow-md group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="font-tech text-[11px] leading-tight drop-shadow-md">
                  Yahoo! Messenger
                </span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp('browser');
                }}
                className={`p-2 sm:p-2.5 rounded flex flex-col items-center gap-1 w-20 text-center transition-all group ${
                  activeApp === 'browser'
                    ? 'bg-blue-600/40 border border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/10 text-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded bg-blue-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="font-tech text-[11px] leading-tight drop-shadow-md">
                  Internet Explorer 5.0
                </span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp('cs');
                }}
                className={`p-2 sm:p-2.5 rounded flex flex-col items-center gap-1 w-20 text-center transition-all group ${
                  activeApp === 'cs'
                    ? 'bg-blue-600/40 border border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/10 text-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded bg-amber-600 flex items-center justify-center text-black shadow-md group-hover:scale-105 transition-transform">
                  <Gamepad2 className="w-6 h-6" />
                </div>
                <span className="font-tech text-[11px] leading-tight drop-shadow-md">
                  Counter-Strike 1.6
                </span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp('dialup');
                }}
                className={`p-2 sm:p-2.5 rounded flex flex-col items-center gap-1 w-20 text-center transition-all group ${
                  activeApp === 'dialup'
                    ? 'bg-blue-600/40 border border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/10 text-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded bg-emerald-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                  <Wifi className="w-6 h-6" />
                </div>
                <span className="font-tech text-[11px] leading-tight drop-shadow-md">
                  56K Dial-Up
                </span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp('notepad');
                }}
                className={`p-2 sm:p-2.5 rounded flex flex-col items-center gap-1 w-20 text-center transition-all group ${
                  activeApp === 'notepad'
                    ? 'bg-blue-600/40 border border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/10 text-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded bg-zinc-200 flex items-center justify-center text-zinc-900 shadow-md group-hover:scale-105 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="font-tech text-[11px] leading-tight drop-shadow-md">
                  Cafe Rules.txt
                </span>
              </button>

              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp('floppy');
                }}
                className={`p-2 sm:p-2.5 rounded flex flex-col items-center gap-1 w-20 text-center transition-all group ${
                  activeApp === 'floppy'
                    ? 'bg-blue-600/40 border border-blue-400 text-white shadow-lg'
                    : 'hover:bg-white/10 text-zinc-100'
                }`}
              >
                <div className="w-10 h-10 rounded bg-zinc-700 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
                  <HardDrive className="w-6 h-6" />
                </div>
                <span className="font-tech text-[11px] leading-tight drop-shadow-md">
                  3.5" Floppy (A:\)
                </span>
              </button>
            </div>

            {/* Active Retro Window Viewport */}
            <div className="flex-1 relative z-20 flex flex-col">
              <AnimatePresence mode="wait">
                {/* 1. YAHOO MESSENGER APP */}
                {activeApp === 'yahoo' && (
                  <motion.div
                    key="yahoo"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 bg-zinc-100 text-zinc-900 rounded border-2 border-purple-800 shadow-2xl flex flex-col overflow-hidden max-h-[460px]"
                  >
                    {/* Yahoo Window Titlebar */}
                    <div className="bg-gradient-to-r from-purple-800 via-purple-700 to-indigo-800 text-white p-2 px-3 flex items-center justify-between text-xs font-tech">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-amber-300" />
                        <span className="font-bold">Yahoo! Messenger — Chat Room: India_Delhi_1</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1 hover:bg-white/20 rounded"><Minus className="w-3 h-3" /></button>
                        <button className="p-1 hover:bg-white/20 rounded"><Square className="w-3 h-3" /></button>
                        <button onClick={() => setActiveApp('')} className="p-1 hover:bg-red-600 rounded"><X className="w-3 h-3" /></button>
                      </div>
                    </div>

                    {/* Status & Toolbar */}
                    <div className="bg-purple-100 border-b border-purple-200 p-2 flex items-center justify-between text-xs font-tech">
                      <div className="flex items-center gap-2 text-purple-900">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                        <span>Status: <strong>Available (eating Samosa)</strong></span>
                      </div>
                      <button
                        onClick={triggerBuzz}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-black font-pixel text-[10px] rounded shadow flex items-center gap-1 transition-all active:scale-95"
                      >
                        <Zap className="w-3 h-3" />
                        BUZZ!
                      </button>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-2 bg-white text-xs font-tech font-sans">
                      {messages.map((m, idx) => (
                        <div key={idx} className={`p-2 rounded max-w-[85%] ${
                          m.sender === 'You'
                            ? 'ml-auto bg-purple-100 text-purple-950 border border-purple-200'
                            : m.sender === 'BUZZ!'
                            ? 'mx-auto bg-amber-100 text-amber-900 border border-amber-300 font-bold text-center'
                            : 'bg-zinc-100 text-zinc-900 border border-zinc-200'
                        }`}>
                          <div className="flex items-center justify-between gap-2 mb-0.5 text-[10px] text-zinc-500">
                            <span className="font-bold text-purple-800">{m.sender}</span>
                            <span>{m.time}</span>
                          </div>
                          <p>{m.text}</p>
                        </div>
                      ))}
                    </div>

                    {/* Chat Input */}
                    <form onSubmit={handleSendMessage} className="p-2 bg-zinc-200 border-t border-zinc-300 flex items-center gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Type message or ASL request..."
                        className="flex-1 bg-white border border-zinc-400 rounded px-3 py-1.5 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-purple-600"
                      />
                      <button type="submit" className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded text-xs font-tech flex items-center gap-1">
                        <Send className="w-3 h-3" />
                        Send
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* 2. INTERNET EXPLORER 5.0 */}
                {activeApp === 'browser' && (
                  <motion.div
                    key="browser"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 bg-zinc-200 text-zinc-900 rounded border-2 border-blue-800 shadow-2xl flex flex-col overflow-hidden max-h-[460px]"
                  >
                    {/* Browser Titlebar */}
                    <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white p-2 px-3 flex items-center justify-between text-xs font-tech">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-cyan-300" />
                        <span>Microsoft Internet Explorer 5.0 — {browserUrl}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => setActiveApp('')} className="p-1 hover:bg-red-600 rounded"><X className="w-3 h-3" /></button>
                      </div>
                    </div>

                    {/* Address Bar */}
                    <div className="bg-zinc-300 p-2 border-b border-zinc-400 flex items-center gap-2 text-xs font-tech">
                      <span className="font-bold text-zinc-700">Address:</span>
                      <input
                        type="text"
                        value={browserUrl}
                        onChange={(e) => setBrowserUrl(e.target.value)}
                        className="flex-1 bg-white border border-zinc-500 rounded px-2 py-1 text-zinc-900 text-xs focus:outline-none"
                      />
                      <button 
                        onClick={() => soundEngine.playMouseClick()}
                        className="px-2.5 py-1 bg-zinc-400 hover:bg-zinc-500 text-zinc-900 rounded font-bold"
                      >
                        Go
                      </button>
                    </div>

                    {/* Render Page Mock */}
                    <div className="flex-1 p-4 bg-amber-50/90 overflow-y-auto space-y-4 font-sans text-xs">
                      <div className="text-center py-2 border-b border-amber-200">
                        <h2 className="text-2xl font-pixel text-blue-700 tracking-wider">
                          G<span className="text-red-500">o</span><span className="text-amber-500">o</span>g<span className="text-blue-500">l</span><span className="text-emerald-500">e</span>!
                        </h2>
                        <p className="font-tech text-zinc-600 text-xs mt-1">Search the Web using 1998 Index</p>
                      </div>

                      <div className="flex items-center gap-2 max-w-md mx-auto">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="flex-1 bg-white border border-zinc-400 rounded px-3 py-1.5 focus:outline-none"
                        />
                        <button className="px-3 py-1.5 bg-blue-600 text-white rounded font-tech flex items-center gap-1">
                          <Search className="w-3 h-3" />
                          Search
                        </button>
                      </div>

                      <div className="space-y-2 max-w-lg mx-auto pt-2">
                        <h3 className="font-tech font-bold text-zinc-700 uppercase border-b pb-1">
                          Retro Bookmarks & Favorites:
                        </h3>
                        {RETRO_FAVORITES_LINKS.map((link, i) => (
                          <div key={i} className="p-2 bg-white rounded border border-zinc-200 shadow-sm hover:border-blue-500 transition-colors">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-700 font-bold hover:underline flex items-center justify-between"
                            >
                              <span>{link.name}</span>
                              <ExternalLink className="w-3 h-3 text-zinc-400" />
                            </a>
                            <p className="text-[11px] text-zinc-600 mt-0.5">{link.snippet}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. COUNTER-STRIKE 1.6 */}
                {activeApp === 'cs' && (
                  <motion.div
                    key="cs"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 bg-zinc-950 text-emerald-400 rounded border-2 border-amber-600 shadow-2xl flex flex-col overflow-hidden max-h-[460px] font-tech"
                  >
                    <div className="bg-gradient-to-r from-amber-800 to-zinc-900 text-amber-200 p-2 px-3 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Gamepad2 className="w-4 h-4 text-amber-400" />
                        <span className="font-pixel text-[10px]">Counter-Strike v1.6 LAN Server [de_dust2]</span>
                      </div>
                      <button onClick={() => setActiveApp('')} className="p-1 hover:bg-red-600 rounded text-white"><X className="w-3 h-3" /></button>
                    </div>

                    <div className="p-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between text-xs">
                      <span>LAN Ping: <strong>5ms</strong></span>
                      <span>Players: <strong>8 / 16</strong></span>
                      <span className="text-amber-400 font-bold">Score: CT 12 - 9 T</span>
                    </div>

                    <div className="flex-1 p-3 space-y-3 overflow-y-auto">
                      <div>
                        <h4 className="text-xs font-bold text-amber-300 mb-2 uppercase">
                          Radio Commands Soundboard:
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {CS_RADIO_COMMANDS.map((rc, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleCsRadio(rc.cmd)}
                              className="p-2 rounded bg-zinc-800 hover:bg-amber-600 hover:text-black border border-zinc-700 transition-colors text-xs text-left flex items-center gap-1.5"
                            >
                              <span>{rc.icon}</span>
                              <span className="truncate">{rc.cmd}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-zinc-400 mb-1 uppercase">Console Log:</h4>
                        <div className="bg-black/90 p-2 rounded border border-zinc-800 font-mono text-[11px] h-32 overflow-y-auto space-y-1 text-emerald-400">
                          {csLog.map((log, i) => (
                            <div key={i}>{log}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. 56K DIAL-UP APP */}
                {activeApp === 'dialup' && (
                  <motion.div
                    key="dialup"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 bg-zinc-900 text-zinc-100 rounded border-2 border-emerald-600 shadow-2xl flex flex-col overflow-hidden max-h-[460px] font-tech"
                  >
                    <div className="bg-gradient-to-r from-emerald-800 to-zinc-900 p-2 px-3 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Wifi className="w-4 h-4 text-emerald-300" />
                        <span className="font-bold">VSNL 56K Dial-Up Networking</span>
                      </div>
                      <button onClick={() => setActiveApp('')} className="p-1 hover:bg-red-600 rounded"><X className="w-3 h-3" /></button>
                    </div>

                    <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${
                        isDialingUp ? 'bg-amber-500/20 border-amber-400 animate-spin text-amber-300' : 'bg-emerald-500/20 border-emerald-400 text-emerald-400'
                      }`}>
                        <Wifi className="w-8 h-8" />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-emerald-300">
                          {isDialingUp ? 'Negotiating 56K Handshake...' : isConnected ? 'Connected at 56,600 bps' : 'Disconnected'}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-1">
                          ISP: VSNL India • Device: USRobotics 56k FaxModem
                        </p>
                      </div>

                      <button
                        onClick={handleDialUp}
                        disabled={isDialingUp}
                        className={`px-6 py-2 rounded font-bold text-xs uppercase tracking-wider transition-all shadow-lg border ${
                          isDialingUp
                            ? 'bg-zinc-700 text-zinc-400 border-zinc-600 cursor-not-allowed'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 active:scale-95'
                        }`}
                      >
                        {isDialingUp ? 'Handshaking...' : 'Re-dial 56K Connection'}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 5. CAFE RULES NOTEPAD */}
                {activeApp === 'notepad' && (
                  <motion.div
                    key="notepad"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 bg-white text-zinc-900 rounded border-2 border-zinc-600 shadow-2xl flex flex-col overflow-hidden max-h-[460px] font-mono text-xs"
                  >
                    <div className="bg-zinc-800 text-white p-2 px-3 flex items-center justify-between text-xs font-tech">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-amber-300" />
                        <span>Cafe_Rules_and_Rates.txt — Notepad</span>
                      </div>
                      <button onClick={() => setActiveApp('')} className="p-1 hover:bg-red-600 rounded"><X className="w-3 h-3" /></button>
                    </div>

                    <div className="p-4 flex-1 overflow-y-auto space-y-2 bg-amber-50/50 leading-relaxed">
                      <p className="font-bold border-b pb-1">=== WELCOME TO THE 1999 CYBER CAFE ===</p>
                      <p>1. Browsing & Gaming Rate: ₹20 per hour (Minimum 30 mins: ₹10).</p>
                      <p>2. Black & White Printout: ₹5 per page. Color: ₹15 per page.</p>
                      <p>3. Floppy Disk Writing (1.44MB): ₹10 per disk.</p>
                      <p>4. DO NOT download full movies or big ISOs (56k line will choke for all cabins!).</p>
                      <p>5. Snacks Available: Maggi (₹15), Cold Drinks (₹10), Samosa (₹5).</p>
                      <p>6. Please clean your cabin workspace when your hour expires.</p>
                      <p className="italic text-zinc-500 pt-2">— Management (Contact Operator for extra hours)</p>
                    </div>
                  </motion.div>
                )}

                {/* 6. FLOPPY DISK MANAGER */}
                {activeApp === 'floppy' && (
                  <motion.div
                    key="floppy"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-1 bg-zinc-900 text-amber-300 rounded border-2 border-amber-600 shadow-2xl flex flex-col overflow-hidden max-h-[460px] font-tech text-xs"
                  >
                    <div className="bg-amber-900 text-amber-100 p-2 px-3 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4" />
                        <span>Drive A:\ 3.5" Floppy Disk (1.44 MB Total)</span>
                      </div>
                      <button onClick={() => setActiveApp('')} className="p-1 hover:bg-red-600 rounded text-white"><X className="w-3 h-3" /></button>
                    </div>

                    <div className="p-4 flex-1 space-y-2 overflow-y-auto">
                      <div className="flex items-center justify-between border-b border-amber-500/30 pb-2 text-zinc-400">
                        <span>Free Space: 312 KB / 1,440 KB</span>
                        <span>Files: 4</span>
                      </div>

                      <div className="space-y-1.5 pt-2">
                        {[
                          { name: 'school_project_final_v3.doc', size: '420 KB', date: '11-Aug-1999' },
                          { name: 'vengaboys_boom_boom.mp3', size: '890 KB', date: '04-May-1999' },
                          { name: 'gta_vice_city_cheats.txt', size: '12 KB', date: '21-Feb-2001' },
                          { name: 'yahoo_avatar_pic.bmp', size: '186 KB', date: '19-Jan-2000' }
                        ].map((file, idx) => (
                          <div 
                            key={idx}
                            onClick={() => soundEngine.playMouseClick()}
                            className="p-2 bg-zinc-800/80 hover:bg-amber-500/20 rounded border border-zinc-700 flex items-center justify-between cursor-pointer transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-amber-400" />
                              <span className="font-bold text-amber-200">{file.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-zinc-400">
                              <span>{file.size}</span>
                              <span className="text-[10px]">{file.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Taskbar */}
          <div className="bg-zinc-800 border-t-2 border-zinc-600 p-1.5 px-3 flex items-center justify-between text-xs font-tech text-zinc-200 z-30">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => {
                  soundEngine.playMouseClick();
                  setActiveApp(activeApp ? '' : 'yahoo');
                }}
                className="px-3 py-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-pixel text-[10px] rounded shadow flex items-center gap-1.5 active:scale-95 border border-emerald-400"
              >
                <Terminal className="w-3 h-3 text-amber-300" />
                Start
              </button>

              <span className="h-4 w-[1px] bg-zinc-600"></span>

              <div className="flex items-center gap-1">
                {activeApp && (
                  <span className="bg-zinc-700 px-2.5 py-0.5 rounded text-amber-300 border border-zinc-600 flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    {activeApp.toUpperCase()} Window Active
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 bg-zinc-900 px-2.5 py-1 rounded border border-zinc-700 text-[11px] text-amber-300">
              <Wifi className="w-3 h-3 text-emerald-400" />
              <span>56.6k</span>
              <span>10:42 PM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
