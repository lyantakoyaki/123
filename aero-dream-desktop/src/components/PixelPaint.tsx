import React, { useState, useEffect } from "react";
import { playSound } from "../utils/synth";
import { Trash2, Save, Palette, RotateCw, CheckCircle2 } from "lucide-react";

const PALETTE = [
  "#000000", // Retro Black
  "#ffffff", // Vapor White
  "#0ea5e9", // Cyber Cyan
  "#ec4899", // Hot Pink
  "#eab308", // Yellow Sun
  "#22c55e", // Meadow Green
  "#2563eb", // Liquid Blue
  "#8b5cf6", // Melancholy Violet
  "#f97316", // Sunshine Amber
  "#64748b", // Slate Gray
];

export default function RetroPixelPaint() {
  const [grid, setGrid] = useState<string[]>(Array(16 * 16).fill("#ffffff"));
  const [currentColor, setCurrentColor] = useState("#0ea5e9");
  const [stamp, setStamp] = useState<"pen" | "dolphin" | "butterfly" | "heart">("pen");
  const [isAnimate, setIsAnimate] = useState(false);
  const [animFrame, setAnimFrame] = useState(0);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Dolphin stamp model template (represented as indexes relative to click center)
  const DOLPHIN_STAMP = [
    { dx: 0, dy: 0 }, { dx: 1, dy: -1 }, { dx: 2, dy: -1 }, { dx: 3, dy: -1 },
    { dx: 1, dy: 0 }, { dx: 2, dy: 0 }, { dx: -1, dy: 1 }, { dx: -2, dy: 2 },
    { dx: 4, dy: -2 }, { dx: 5, dy: -3 }
  ];

  // Animated pulse rate loop for pixel animation
  useEffect(() => {
    if (!isAnimate) return;
    const interval = setInterval(() => {
      setAnimFrame((f) => (f + 1) % 4);
    }, 250);
    return () => clearInterval(interval);
  }, [isAnimate]);

  const handlePixelClick = (index: number) => {
    playSound("draw");
    const row = Math.floor(index / 16);
    const col = index % 16;
    
    setGrid((prev) => {
      const next = [...prev];
      if (stamp === "pen") {
        next[index] = currentColor;
      } else if (stamp === "dolphin") {
        // Render stamp dolphin offsets
        DOLPHIN_STAMP.forEach(({ dx, dy }) => {
          const nr = row + dy;
          const nc = col + dx;
          if (nr >= 0 && nr < 16 && nc >= 0 && nc < 16) {
            next[nr * 16 + nc] = currentColor;
          }
        });
      } else if (stamp === "butterfly") {
        // A cute symmetry butterfly stamp
        const offsets = [
          { dx: 0, dy: 0 }, { dx: 1, dy: 0 }, { dx: -1, dy: 0 },
          { dx: 1, dy: -1 }, { dx: -1, dy: -1 },
          { dx: 2, dy: -1 }, { dx: -2, dy: -1 },
          { dx: 1, dy: 1 }, { dx: -1, dy: 1 },
          { dx: 2, dy: 2 }, { dx: -2, dy: 2 }
        ];
        offsets.forEach(({ dx, dy }) => {
          const nr = row + dy;
          const nc = col + dx;
          if (nr >= 0 && nr < 16 && nc >= 0 && nc < 16) {
            next[nr * 16 + nc] = currentColor;
          }
        });
      } else if (stamp === "heart") {
        const offsets = [
          { dx: 0, dy: 0 }, { dx: -1, dy: -1 }, { dx: 1, dy: -1 },
          { dx: -2, dy: -1 }, { dx: 2, dy: -1 },
          { dx: 0, dy: 1 }, { dx: -1, dy: 2 }, { dx: 1, dy: 2 },
          { dx: 0, dy: 3 }
        ];
        offsets.forEach(({ dx, dy }) => {
          const nr = row + dy;
          const nc = col + dx;
          if (nr >= 0 && nr < 16 && nc >= 0 && nc < 16) {
            next[nr * 16 + nc] = "#ec4899"; // heart is rosy hot-pink
          }
        });
      }
      return next;
    });
  };

  const handleClear = () => {
    playSound("close");
    setGrid(Array(16 * 16).fill("#ffffff"));
  };

  const handleSave = () => {
    playSound("success");
    setSaveStatus("图像已保存到虚拟闪存设备 A:\\DREAM_IMAGE.BMP 🌊");
    setTimeout(() => {
      setSaveStatus(null);
    }, 3800);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#f0f9ff] to-[#e0f2fe] text-slate-800 p-3 justify-between select-none rounded-xl relative">
      
      {/* Banner message indicator */}
      {saveStatus && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-xs py-2 px-4 shadow-lg rounded-full flex items-center gap-1.5 z-[99999] transition-all duration-300 animate-bounce">
          <CheckCircle2 size={14} className="text-white" />
          <span>{saveStatus}</span>
        </div>
      )}

      {/* Tool Header Options bar */}
      <div className="flex items-center justify-between border-b border-sky-100/60 pb-2 mb-2 select-none gap-2 shrink-0">
        <div className="flex items-center gap-1.5 text-sky-800 font-bold text-xs">
          <Palette size={14} className="text-sky-600 animate-pulse" />
          <span className="uppercase tracking-wide">Aero 水流画布 v2.4</span>
        </div>

        {/* Dynamic Animation Toggler */}
        <button
          onClick={() => {
            playSound("click");
            setIsAnimate(!isAnimate);
          }}
          className={`px-3 py-1 text-[10px] font-bold rounded-full cursor-pointer flex items-center gap-1.5 transition active:scale-95 border ${
            isAnimate 
              ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-white border-emerald-400 shadow-sm"
              : "bg-white hover:bg-sky-50 border-sky-100 text-sky-700"
          }`}
        >
          <RotateCw size={11} className={isAnimate ? "animate-spin" : ""} />
          <span>{isAnimate ? "波浪流体激活" : "静态像素"}</span>
        </button>
      </div>

      <div className="flex flex-row gap-3 items-stretch justify-center flex-1 min-h-0">
        
        {/* Draw Canvas Grid Container */}
        <div className="flex-1 flex items-center justify-center bg-white/70 backdrop-blur-md border border-white p-2 rounded-2xl shadow-inner min-w-[160px] min-h-[160px]">
          <div 
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(16, minmax(0, 1fr))",
              // Translate coordinates using math if animation index is selected
              transform: isAnimate 
                ? `translateY(${Math.sin((Date.now() / 200) + animFrame) * 4}px) scale(${1 + Math.sin(Date.now() / 400) * 0.015})`
                : "none",
              transition: isAnimate ? "transform 0.15s linear" : "none"
            }}
            className="w-full max-w-[200px] aspect-square bg-white border border-sky-100 rounded-lg overflow-hidden shadow-md grid-cols-16"
          >
            {grid.map((color, idx) => {
              // Create dynamic chromatic noise on grids if animated
              const glitchStyle = isAnimate && idx % 3 === animFrame
                ? { filter: "hue-rotate(25deg) brightness(1.15)" }
                : {};

              return (
                <button
                  key={idx}
                  onClick={() => handlePixelClick(idx)}
                  style={{ backgroundColor: color, ...glitchStyle }}
                  className="w-full aspect-square border-[0.5px] border-sky-50 focus:outline-none hover:opacity-85 transition-opacity cursor-crosshair"
                />
              );
            })}
          </div>
        </div>

        {/* Toolbar & Side Selection Panel */}
        <div className="w-24 shrink-0 flex flex-col justify-between p-2 bg-sky-100/30 border border-white/50 rounded-2xl gap-3">
          
          {/* Stamps selectors */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-bold text-sky-500 uppercase tracking-wide px-1">图章模具</span>
            <button
              onClick={() => { playSound("click"); setStamp("pen"); }}
              className={`w-full text-left py-1 px-2.5 text-xs rounded-full font-bold cursor-pointer truncate border transition text-center ${
                stamp === "pen" ? "bg-gradient-to-r from-sky-400 to-sky-500 text-white border-sky-400" : "bg-white hover:bg-sky-50 border-sky-100 text-sky-700"
              }`}
            >
              笔刷
            </button>
            <button
              onClick={() => { playSound("click"); setStamp("dolphin"); }}
              className={`w-full text-left py-1 px-2.5 text-xs rounded-full font-bold cursor-pointer truncate border transition text-center ${
                stamp === "dolphin" ? "bg-gradient-to-r from-cyan-400 to-cyan-500 text-white border-cyan-400" : "bg-white hover:bg-sky-50 border-sky-100 text-sky-700"
              }`}
            >
              海豚
            </button>
            <button
              onClick={() => { playSound("click"); setStamp("butterfly"); }}
              className={`w-full text-left py-1 px-2.5 text-xs rounded-full font-bold cursor-pointer truncate border transition text-center ${
                stamp === "butterfly" ? "bg-gradient-to-r from-emerald-400 to-emerald-500 text-white border-emerald-400 font-bold" : "bg-white hover:bg-sky-50 border-sky-100 text-sky-700"
              }`}
            >
              蝴蝶
            </button>
            <button
              onClick={() => { playSound("click"); setStamp("heart"); }}
              className={`w-full text-left py-1 px-2.5 text-xs rounded-full font-bold cursor-pointer truncate border transition text-center ${
                stamp === "heart" ? "bg-gradient-to-r from-rose-400 to-rose-500 text-white border-rose-400 font-bold" : "bg-white hover:bg-sky-50 border-sky-100 text-sky-700"
              }`}
            >
              爱心
            </button>
          </div>

          {/* Quick Clear & Save */}
          <div className="flex flex-col gap-1.5 mt-auto">
            <button
              onClick={handleClear}
              className="flex items-center gap-1 bg-white hover:bg-red-50 border border-red-200 text-red-600 text-[10px] font-bold py-1 px-2 rounded-full justify-center cursor-pointer transition active:scale-95 w-full"
            >
              <Trash2 size={11} />
              重置
            </button>
            
            <button
              onClick={handleSave}
              className="aero-aqua-blue flex items-center gap-1 text-[10px] font-bold py-1 px-2 rounded-full justify-center cursor-pointer transition active:scale-95 w-full"
            >
              <Save size={11} />
              保存
            </button>
          </div>

        </div>
      </div>

      {/* Color Selection Palette tray */}
      <div className="mt-3 p-2 bg-sky-100/30 border border-white/50 rounded-2xl flex flex-col gap-1.5 shrink-0">
        <span className="text-[9px] font-bold text-sky-600 uppercase tracking-widest px-1">点击选取色彩颜料:</span>
        <div className="flex flex-wrap gap-1.5">
          {PALETTE.map((color) => (
            <button
              key={color}
              onClick={() => {
                playSound("click");
                setCurrentColor(color);
              }}
              style={{ backgroundColor: color }}
              className={`w-6.5 h-6.5 rounded-full border-2 cursor-pointer transition-all ${
                currentColor === color ? "border-sky-500 scale-115 shadow-md transform" : "border-white hover:scale-105"
              }`}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
