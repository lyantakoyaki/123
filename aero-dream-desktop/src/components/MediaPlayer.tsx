import React, { useState, useEffect, useRef } from "react";
import { startRetroMusic, stopRetroMusic, playSound } from "../utils/synth";
import { Play, Pause, Square, Music, Volume2, Disc } from "lucide-react";

interface Track {
  title: string;
  genre: string;
  mood: string;
  bpm: number;
}

const TRACKS: Track[] = [
  { title: "Bad Apple!! (8-Bit Touhou)", genre: "东方幻想 • Gameboy Power Metal", mood: "律动硬核 Energetic Trance", bpm: 138 },
  { title: "See You Again (8-Bit Nostalgia)", genre: "千禧重逢 • Nostalgic Chiptune", mood: "深情怀旧 Emotional Sweetheart", bpm: 84 },
  { title: "Funkytown (8-Bit Disco)", genre: "迪斯科狂欢 • Retro Disco", mood: "富有动感 Funky Sync!", bpm: 122 },
  { title: "Never Gonna Give You Up (8-Bit Remix)", genre: "经典回顾 • Retro Chiptune", mood: "欢快动感 Rickroll!", bpm: 114 },
  { title: "Crystal Morning Ray", genre: "清新晨光 • Soft Ambient", mood: "悠扬舒缓 Peaceful", bpm: 90 },
  { title: "Summer Azure Breeze", genre: "夏日微风 • Warm Wave", mood: "清爽自然 Refreshed", bpm: 84 },
  { title: "Lotus Water Dew", genre: "荷塘露珠 • Liquid Bell", mood: "静谧安详 Serene", bpm: 80 },
  { title: "Millennium Eco Oasis", genre: "生态绿洲 • Eco-Grutiger", mood: "怀旧温柔 Nostalgic", bpm: 88 },
  { title: "Golden Sunflower Field", genre: "向日葵田 • Sun Choir", mood: "温馨温暖 Cozy", bpm: 92 }
];

export default function RetroMediaPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [pulseScale, setPulseScale] = useState(1);
  const [freqHistory, setFreqHistory] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  const currentTrack = TRACKS[currentTrackIdx];

  // Callback from synth engine when notes play
  const triggerBeepVisual = (frequency: number) => {
    setPulseScale(1.35);
    setFreqHistory((prev) => {
      const next = [frequency, ...prev];
      if (next.length > 20) next.pop();
      return next;
    });
    setTimeout(() => setPulseScale(1), 120);
  };

  const handlePlayToggle = () => {
    playSound("click");
    if (isPlaying) {
      stopRetroMusic();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      startRetroMusic(currentTrack.title, triggerBeepVisual);
    }
  };

  const handleStop = () => {
    playSound("close");
    stopRetroMusic();
    setIsPlaying(false);
    setFreqHistory([]);
  };

  const selectTrack = (idx: number) => {
    playSound("click");
    setCurrentTrackIdx(idx);
    if (isPlaying) {
      startRetroMusic(TRACKS[idx].title, triggerBeepVisual);
    }
  };

  // Canvas visualizer animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;

    const render = () => {
      // Gentle water blue trail trails
      ctx.fillStyle = "rgba(224, 242, 254, 0.4)"; 
      ctx.fillRect(0, 0, width, height);

      // Draw shiny water grid lines
      ctx.strokeStyle = "rgba(14, 165, 233, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 15) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 15) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (isPlaying) {
        // Draw real-time synthesized audio waves based on frequency history
        ctx.beginPath();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = "rgba(2, 132, 199, 0.85)";
        ctx.shadowBlur = 6;
        ctx.shadowColor = "rgba(14, 165, 233, 0.5)";

        if (freqHistory.length > 0) {
          const spacing = width / 12;
          for (let i = 0; i < 12; i++) {
            const freq = freqHistory[i] || 300;
            // Map frequency frequency to beautiful sinewaves with a scaled-down compact amplitude
            const yOffset = Math.sin(Date.now() / 150 + i) * (freq / 25) + (height / 2);
            
            if (i === 0) ctx.moveTo(0, yOffset);
            else ctx.lineTo(i * spacing, yOffset);
          }
        } else {
          // Flattened ambient scanline
          ctx.beginPath();
          ctx.moveTo(0, height / 2);
          for (let x = 0; x < width; x += 5) {
            const y = (height / 2) + Math.sin(x * 0.05 + Date.now() * 0.003) * 3;
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        ctx.shadowBlur = 0; // reset
        
        // Draw float bubbles rising when playing
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        for (let b = 0; b < 6; b++) {
          const size = Math.abs(Math.sin(Date.now() / 400 + b) * 6) + 2.5;
          const bx = (width / 5) * b + (Math.sin(Date.now() / 1000 + b) * 12);
          const by = (height * 0.85) - ((Date.now() / 7 + b * 18) % (height * 0.75));
          ctx.beginPath();
          ctx.arc(bx, by, size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Flatline idle wave
        ctx.strokeStyle = "rgba(14, 165, 233, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        for (let x = 0; x < width; x += 10) {
          const y = (height / 2) + Math.sin(x * 0.03 + Date.now() * 0.001) * 2;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, freqHistory]);

  const handleNext = () => {
    const nextIdx = (currentTrackIdx + 1) % TRACKS.length;
    selectTrack(nextIdx);
  };

  useEffect(() => {
    // Stop music automatically when module is unmounted
    return () => {
      stopRetroMusic();
    };
  }, []);

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#f0f9ff] via-[#e6f4ea] to-[#d0ecfc] p-3.5 text-slate-800 font-sans justify-between relative overflow-hidden rounded-xl border border-white/50 select-none">
      
      {/* Glassy Frutiger Aero high gloss overlay */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none z-10" />

      <div className="z-10 flex flex-col gap-3 flex-1 min-h-0">
        
        {/* Glowing Water LCD Screen Panel */}
        <div className="bg-[#caf0f8]/60 p-3 rounded-2xl border border-sky-200/50 backdrop-blur-md flex flex-col gap-2 shadow-inner">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-sky-700">
            <span className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-emerald-500 animate-ping" : "bg-sky-400"}`} />
              {isPlaying ? "水流音频引擎就绪" : "音频设备空闲"}
            </span>
            <span className="tracking-widest">Aero Sound Link</span>
          </div>

          <div className="flex items-center gap-3.5">
            {/* Revolving CD player */}
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <div 
                style={{ 
                  transform: `rotate(${isPlaying ? (Date.now() / 4) % 360 : 0}deg) scale(${pulseScale})`,
                  transition: "transform 0.08s ease"
                }}
                className={`w-13 h-13 rounded-full border-2 border-white/80 bg-gradient-to-tr from-cyan-400 via-sky-300 to-emerald-400 flex items-center justify-center shadow-md transform-gpu ${isPlaying ? "" : "opacity-80"}`}
              >
                {/* Shiny CD glossy reflection lines */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 via-transparent to-black/10 pointer-events-none" />
                <div className="w-5 h-5 rounded-full bg-[#f0f9ff] border border-sky-400/40 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-200 border border-sky-400" />
                </div>
              </div>
              <Disc size={18} className={`absolute text-white filter drop-shadow opacity-70 ${isPlaying ? "animate-spin" : ""}`} />
            </div>

            {/* LCD Content text */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate text-sky-950 tracking-wide">
                {currentTrack.title}
              </div>
              <div className="text-[10px] text-sky-700 font-bold truncate mt-0.5">
                {currentTrack.genre} • {currentTrack.bpm} BPM
              </div>
              <div className="text-[9px] text-emerald-700 mt-1 font-bold uppercase tracking-wider bg-emerald-500/10 inline-block px-2 py-0.5 rounded-full">
                {currentTrack.mood}
              </div>
            </div>
          </div>
        </div>

        {/* Reactive Canvas Wave Visualizer */}
        <div className="flex-1 rounded-2xl border border-sky-100 overflow-hidden relative shadow-inner bg-transparent min-h-[65px]">
          <canvas 
            ref={canvasRef} 
            width={320} 
            height={100}
            className="w-full h-full block" 
          />
        </div>

        {/* Compact Playlist Option list */}
        <div className="flex flex-col gap-1 overflow-y-auto max-h-[80px] pr-1">
          {TRACKS.map((track, idx) => (
            <button
              key={track.title}
              onClick={() => selectTrack(idx)}
              className={`flex items-center justify-between text-left px-3 py-1.5 rounded-full text-xs cursor-pointer border transition ${
                currentTrackIdx === idx
                  ? "bg-gradient-to-r from-sky-400 to-sky-500/80 text-white border-sky-400 font-bold shadow-sm"
                  : "bg-white/60 hover:bg-white border-sky-50/50 text-sky-900 font-semibold"
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <Music size={11} className={currentTrackIdx === idx && isPlaying ? "animate-bounce" : ""} />
                {track.title}
              </span>
              <span className="text-[9px] opacity-70 font-mono">{track.bpm} BPM</span>
            </button>
          ))}
        </div>
      </div>

      {/* Button controls panel */}
      <div className="z-10 mt-2.5 pt-3.5 border-t border-sky-100/60 flex items-center justify-between">
        
        {/* Play control buttons */}
        <div className="flex items-center gap-2">
          {/* Pause / Play */}
          <button
            onClick={handlePlayToggle}
            className="aero-aqua-blue w-9 h-8 flex items-center justify-center font-bold active:scale-95"
            title={isPlaying ? "暂停" : "播放"}
          >
            {isPlaying ? <Pause size={12} className="stroke-[3]" /> : <Play size={12} className="stroke-[3] ml-0.5" />}
          </button>
          
          {/* Stop */}
          <button
            onClick={handleStop}
            className="w-8 h-8 rounded-full border border-sky-100 bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 flex items-center justify-center cursor-pointer active:scale-95 transition shadow-sm"
            title="停止"
          >
            <Square size={10} className="fill-current stroke-none" />
          </button>

          {/* Next */}
          <button
            onClick={handleNext}
            className="px-3.5 h-8 rounded-full border border-sky-100 bg-white text-sky-700 hover:bg-sky-50 text-[10px] font-bold cursor-pointer active:scale-95 transition shadow-sm"
          >
            下一首
          </button>
        </div>

        {/* Volume status */}
        <div className="flex items-center gap-1.5 text-sky-600 text-xs font-semibold">
          <Volume2 size={13} className="text-sky-600 animate-pulse" />
          <div className="w-16 h-1 w-14 bg-sky-200/50 rounded-full relative overflow-hidden">
            <div className="absolute top-0 left-0 bottom-0 w-2/3 bg-sky-500 rounded-full" />
          </div>
        </div>

      </div>
    </div>
  );
}
