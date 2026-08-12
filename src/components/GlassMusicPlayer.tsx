import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Radio, ListMusic, ChevronUp, ChevronDown } from 'lucide-react';
import { CAFE_PLAYLIST_ID, DEFAULT_PLAYLIST_TRACKS } from '../data/cafeData';
import { soundEngine } from '../utils/soundEngine';
import { cyberMusicSynth } from '../utils/cyberMusicSynth';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const GlassMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(225); // default duration ~3:45
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const playerRef = useRef<any>(null);

  useEffect(() => {
    // Initialize YouTube Player API if loaded
    const initPlayer = () => {
      if (window.YT && window.YT.Player) {
        playerRef.current = new window.YT.Player('youtube-player-iframe', {
          height: '180',
          width: '320',
          playerVars: {
            listType: 'playlist',
            list: CAFE_PLAYLIST_ID,
            autoplay: 0,
            controls: 1,
            modestbranding: 1,
            rel: 0,
          },
          events: {
            onStateChange: (event: any) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              }
            },
          },
        });
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    }
  }, []);

  useEffect(() => {
    const track = DEFAULT_PLAYLIST_TRACKS[currentTrackIndex];
    if (track && track.duration) {
      const parts = track.duration.split(':');
      if (parts.length === 2) {
        const secs = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
        if (!isNaN(secs)) setDuration(secs);
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    // Time progress interval
    const interval = setInterval(() => {
      if (isPlaying) {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            handleNextTrack();
            return 0;
          }
          return prev + 1;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, duration, currentTrackIndex]);

  const togglePlay = () => {
    soundEngine.playMouseClick();
    if (isPlaying) {
      cyberMusicSynth.stop();
      if (playerRef.current) {
        try { playerRef.current.pauseVideo(); } catch {}
      }
      setIsPlaying(false);
    } else {
      cyberMusicSynth.playTrack(currentTrackIndex);
      cyberMusicSynth.setVolume(volume);
      cyberMusicSynth.setMuted(isMuted);
      if (playerRef.current) {
        try { playerRef.current.playVideo(); } catch {}
      }
      setIsPlaying(true);
    }
  };

  const handleNextTrack = () => {
    soundEngine.playMouseClick();
    const nextIdx = (currentTrackIndex + 1) % DEFAULT_PLAYLIST_TRACKS.length;
    setCurrentTrackIndex(nextIdx);
    setCurrentTime(0);
    if (isPlaying) {
      cyberMusicSynth.playTrack(nextIdx);
    }
    if (playerRef.current) {
      try { playerRef.current.nextVideo(); } catch {}
    }
  };

  const handlePrevTrack = () => {
    soundEngine.playMouseClick();
    const prevIdx = (currentTrackIndex - 1 + DEFAULT_PLAYLIST_TRACKS.length) % DEFAULT_PLAYLIST_TRACKS.length;
    setCurrentTrackIndex(prevIdx);
    setCurrentTime(0);
    if (isPlaying) {
      cyberMusicSynth.playTrack(prevIdx);
    }
    if (playerRef.current) {
      try { playerRef.current.previousVideo(); } catch {}
    }
  };

  const handleSelectTrack = (index: number) => {
    soundEngine.playMouseClick();
    setCurrentTrackIndex(index);
    setCurrentTime(0);
    setIsPlaying(true);
    cyberMusicSynth.playTrack(index);
    cyberMusicSynth.setVolume(volume);
    cyberMusicSynth.setMuted(isMuted);
    if (playerRef.current && playerRef.current.playVideoAt) {
      try { playerRef.current.playVideoAt(index); } catch {}
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    cyberMusicSynth.setVolume(val);
    if (playerRef.current && playerRef.current.setVolume) {
      try { playerRef.current.setVolume(val); } catch {}
    }
  };

  const toggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    cyberMusicSynth.setMuted(newMute);
    if (playerRef.current) {
      try {
        if (newMute) playerRef.current.mute();
        else playerRef.current.unMute();
      } catch {}
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentTrack = DEFAULT_PLAYLIST_TRACKS[currentTrackIndex];

  return (
    <>
      {/* Hidden/Collapsible YouTube Player Embed */}
      <div className={`fixed bottom-24 right-4 z-40 transition-all ${
        showVideoModal ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
      }`}>
        <div className="bg-zinc-900 border-2 border-amber-500 rounded-xl p-3 shadow-2xl flex flex-col gap-2 max-w-[340px]">
          <div className="flex items-center justify-between text-xs font-tech text-amber-300">
            <span>NOW STREAMING: {currentTrack.title}</span>
            <button 
              onClick={() => setShowVideoModal(false)}
              className="text-zinc-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div id="youtube-player-iframe" className="rounded overflow-hidden bg-black flex items-center justify-center">
            {showVideoModal && (
              <iframe
                key={currentTrack.id}
                width="320"
                height="180"
                src={`https://www.youtube.com/embed/${currentTrack.youtubeId}?autoplay=${isPlaying ? 1 : 0}&enablejsapi=1`}
                title={`${currentTrack.title} - ${currentTrack.artist}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded border border-amber-500/30 w-full h-[180px]"
              ></iframe>
            )}
          </div>
          <div className="flex items-center justify-between text-[11px] font-tech text-amber-400/80 pt-1 border-t border-amber-500/20">
            <span>{currentTrack.artist}</span>
            <a
              href={`https://music.youtube.com/playlist?list=${CAFE_PLAYLIST_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 underline hover:text-amber-100 flex items-center gap-1"
            >
              Open YT Playlist ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Fixed Bottom Music Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-2 sm:px-6 pb-3 pt-2">
        <div className="max-w-5xl mx-auto glass-panel-gold rounded-2xl p-3 sm:p-4 shadow-2xl border border-amber-500/40 relative">
          
          {/* Audio Visualizer Waves (Animated CSS Bars) */}
          <div className="absolute -top-3 left-8 flex items-end gap-1 h-3 pointer-events-none">
            {[40, 90, 60, 100, 30, 80, 50, 70, 95, 40].map((h, i) => (
              <span
                key={i}
                className={`w-1 rounded-t bg-amber-400 transition-all duration-300 ${
                  isPlaying ? 'animate-pulse' : 'opacity-40'
                }`}
                style={{
                  height: isPlaying ? `${Math.max(20, Math.floor(h * Math.random()))}%` : '20%',
                }}
              />
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            
            {/* Track Info */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-black shadow-lg overflow-hidden shrink-0">
                <Radio className={`w-6 h-6 ${isPlaying ? 'animate-spin' : ''}`} />
              </div>

              <div className="min-w-0 flex-1 md:w-48">
                <span className="font-pixel text-[9px] text-amber-400 uppercase tracking-widest block">
                  NOW PLAYING • 90s CYBER PLAYLIST
                </span>
                <h4 className="font-vt323 text-xl text-amber-100 truncate leading-tight">
                  {currentTrack.title}
                </h4>
                <p className="font-tech text-xs text-amber-300/80 truncate">
                  {currentTrack.artist}
                </p>
              </div>

              {/* Toggle Video Frame Button */}
              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setShowVideoModal(!showVideoModal);
                }}
                className="hidden sm:inline-flex px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-tech hover:bg-amber-500/30"
              >
                {showVideoModal ? 'Hide Video' : 'Video Screen'}
              </button>
            </div>

            {/* Playback Controls & Progress Bar */}
            <div className="flex-1 w-full max-w-md flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePrevTrack}
                  className="p-2 rounded-full bg-amber-500/10 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all active:scale-95"
                  title="Previous Track"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={togglePlay}
                  className="p-3 rounded-full bg-amber-500 hover:bg-amber-400 text-black shadow-lg shadow-amber-500/30 transition-all active:scale-95"
                  title={isPlaying ? 'Pause Music' : 'Play Music'}
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>

                <button
                  onClick={handleNextTrack}
                  className="p-2 rounded-full bg-amber-500/10 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all active:scale-95"
                  title="Next Track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Progress Slider */}
              <div className="w-full flex items-center gap-2 text-[10px] font-tech text-amber-300/80">
                <span>{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(Number(e.target.value))}
                  className="flex-1 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Volume & Playlist Drawer Toggle */}
            <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto border-t md:border-t-0 border-amber-500/20 pt-2 md:pt-0">
              <div className="flex items-center gap-2 text-amber-300">
                <button 
                  onClick={toggleMute}
                  className="p-1 hover:text-amber-100"
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 sm:w-20 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
              </div>

              <button
                onClick={() => {
                  soundEngine.playMouseClick();
                  setPlaylistOpen(!playlistOpen);
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-tech flex items-center gap-1.5 transition-all"
              >
                <ListMusic className="w-4 h-4" />
                <span className="hidden sm:inline">Playlist</span>
                {playlistOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Playlist Drawer Content */}
          {playlistOpen && (
            <div className="mt-3 pt-3 border-t border-amber-500/30 max-h-48 overflow-y-auto space-y-1.5 font-tech text-xs">
              <div className="flex items-center justify-between text-amber-400 font-pixel text-[10px] pb-1">
                <span>YOUTUBE RETRO PLAYLIST TRACKS</span>
                <span>SOURCE: YOUTUBE MUSIC</span>
              </div>
              {DEFAULT_PLAYLIST_TRACKS.map((track, i) => (
                <div
                  key={track.id}
                  onClick={() => handleSelectTrack(i)}
                  className={`p-2 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                    i === currentTrackIndex
                      ? 'bg-amber-500/30 text-amber-200 border border-amber-500/50 font-bold'
                      : 'hover:bg-amber-500/10 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-4 text-center text-amber-500">{i + 1}.</span>
                    <span>{track.title}</span>
                    <span className="text-zinc-500">— {track.artist}</span>
                  </div>
                  <span className="text-amber-400/80">{track.duration}</span>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
};
