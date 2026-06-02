import React, { useState, useEffect } from "react";
import { WindowState } from "./types";
import { playSound } from "./utils/synth";

// Component imports
import RetroWindow from "./components/RetroWindow";
import DreamOracle from "./components/DreamOracle";
import RetroMediaPlayer from "./components/MediaPlayer";
import RetroPixelPaint from "./components/PixelPaint";
import RetroCmdPrompt from "./components/CmdPrompt";
import RetroGalleryExplorer from "./components/GalleryExplorer";
import DesktopPet from "./components/DesktopPet";
import PixelFishInteractive from "./components/PixelFishInteractive";
import RetroPixelBubbles from "./components/RetroPixelBubbles";
import MouseBubbleTrail from "./components/MouseBubbleTrail";
import CyberDivination from "./components/CyberDivination";

// Icon imports
import {
  Monitor,
  Cpu,
  Tv,
  Music,
  Palette,
  Terminal,
  Folder,
  Volume2,
  Clock,
  Menu,
  Sparkles,
  HelpCircle,
  RotateCcw,
  Layers,
  Sparkle,
  Fish
} from "lucide-react";

// Wallpaper image import
import y2kWallpaper from "./assets/images/y2k_dreamcore_wallpaper_1780378255566.png";

interface SparkleParticle {
  id: string;
  x: number;
  y: number;
  char: string;
  color: string;
  dx: string;
  dy: string;
  scale: number;
  rot: string;
}

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>([
    {
      id: "oracle",
      title: "🔮 千禧梦境神谕  DreamOracle.exe",
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: 40,
      y: 40,
      width: 480,
      height: 490,
      icon: "Cpu"
    },
    {
      id: "music",
      title: "🎵 模拟电子合成器  MediaPlayer.midi",
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 5,
      x: 550,
      y: 40,
      width: 360,
      height: 480,
      icon: "Music"
    },
    {
      id: "paint",
      title: "🎨 16x16 糖果玻璃像素画  DolphinPainter.bmp",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 2,
      x: 140,
      y: 120,
      width: 440,
      height: 450,
      icon: "Palette"
    },
    {
      id: "terminal",
      title: "📟 赛博重构控制台  DOS_Prompt.bat",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      x: 200,
      y: 180,
      width: 520,
      height: 380,
      icon: "Terminal"
    },
    {
      id: "gallery",
      title: "📁 梦境资源库  MyDocuments.sys",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 3,
      x: 300,
      y: 80,
      width: 480,
      height: 460,
      icon: "Folder"
    },
    {
      id: "fish",
      title: "🐠 像素鱼互动乐园  PixelFish.exe",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 4,
      x: 240,
      y: 90,
      width: 440,
      height: 520,
      icon: "Fish"
    },
    {
      id: "divination",
      title: "🧿 赛博阿卡纳占卜  CyberTarot.exe",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 6,
      x: 260,
      y: 45,
      width: 470,
      height: 550,
      icon: "Sparkles"
    }
  ]);

  const [activeWindowId, setActiveWindowId] = useState<string | null>("oracle");
  const [wallpaper, setWallpaper] = useState<string>(y2kWallpaper);
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [isStartMenuOpen, setIsStartMenuOpen] = useState<boolean>(false);
  const [showCRTFilters, setShowCRTFilters] = useState<boolean>(true);
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<string | null>(null);
  const [showY2KBubbles, setShowY2KBubbles] = useState<boolean>(false);

  // Handle Y2K 2000 active pixel bubbles easter egg
  useEffect(() => {
    let timer: any;
    const handleEasterEgg = () => {
      setShowY2KBubbles(true);
      // Clear any previous running timeout cleanly
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setShowY2KBubbles(false);
      }, 10000); // Dissolve bubbles after exactly 10 seconds
    };

    window.addEventListener("y2k2000-easter-egg", handleEasterEgg);
    return () => {
      window.removeEventListener("y2k2000-easter-egg", handleEasterEgg);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Synchronize dynamic digital clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("zh-CN", { hour12: false }) + 
        " | " + 
        now.toLocaleDateString("zh-CN")
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filter-clean old sparkles to prevent DOM bloating
  useEffect(() => {
    if (sparkles.length === 0) return;
    const timer = setTimeout(() => {
      // Safely slice down to last 35 current active sparks
      setSparkles((prev) => prev.slice(-35));
    }, 1000);
    return () => clearTimeout(timer);
  }, [sparkles]);

  // Global mouse pointer sparkle generator on any click
  const handleGlobalClick = (e: React.MouseEvent) => {
    // Generate beautiful dithered digital sparkle particles radiating outward
    const particleCount = 7;
    const colors = ["#00ffff", "#ff00ff", "#ffff00", "#ffffff", "#55e6c1", "#ff9f43", "#a855f7"];
    const stars = ["✦", "✨", "★", "✴", "✳"];
    const newSparkles: SparkleParticle[] = [];

    // Play discrete analog tick sound for feedback
    playSound("click");

    for (let i = 0; i < particleCount; i++) {
      const angle = (i * 2 * Math.PI) / particleCount + (Math.random() * 0.4);
      const distance = 20 + Math.random() * 50;
      const dx = `${Math.cos(angle) * distance}px`;
      const dy = `${Math.sin(angle) * distance}px`;
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const randomStar = stars[Math.floor(Math.random() * stars.length)];
      const rot = `${Math.random() * 360}deg`;
      const randomScale = 0.75 + Math.random() * 0.7;

      newSparkles.push({
        id: `spark-${Date.now()}-${i}-${Math.random()}`,
        x: e.clientX,
        y: e.clientY,
        char: randomStar,
        color: randomColor,
        dx,
        dy,
        scale: randomScale,
        rot
      });
    }

    setSparkles((prev) => [...prev, ...newSparkles]);
    
    // Auto collapse start menu if clicked outer desktop area
    const target = e.target as HTMLElement;
    if (!target.closest(".start-menu-trigger") && !target.closest(".start-menu-panel")) {
      setIsStartMenuOpen(false);
    }
  };

  // Focus action triggers z-index raising
  const handleWindowFocus = (id: string) => {
    setActiveWindowId(id);
    setWindows((prev) => {
      const maxZ = Math.max(...prev.map((w) => w.zIndex), 0);
      return prev.map((w) =>
        w.id === id ? { ...w, zIndex: maxZ + 1, isMinimized: false } : w
      );
    });
  };

  // Open window from desktop icon or program listing
  const handleWindowOpen = (id: string) => {
    playSound("open");
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: true, isMinimized: false } : w))
    );
    handleWindowFocus(id);
    setIsStartMenuOpen(false);
  };

  const handleWindowClose = (id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w)));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const handleWindowMinimize = (id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const handleWindowMaximize = (id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)));
  };

  const handleAboutBox = () => {
    playSound("success");
    alert(
      "🌌 Y2K Dreamcore OS [Ver 1.99.2000]\n\n" +
      "这是一个融合1999年代CRT荧光美学、Windows 98经典架构以及流体Frutiger Aero玻璃美感的主题视窗环境。\n\n" +
      "• 鼠标点击任意位置或按键将绽放【高光像素小闪光】 ✨\n" +
      "• 安装了 Sound Blaster 芯片，支持微调电子乐和拨号音效果\n" +
      "• 内置了和 AI 梦境神谕的交互控制"
    );
    setIsStartMenuOpen(false);
  };

  // Desktop shortcuts configuration
  const desktopShortcuts = [
    { id: "oracle", title: "梦境神谕.exe", desc: "Interactive AI Oracle", icon: <Cpu className="text-[#39ff14]" /> },
    { id: "divination", title: "阿卡纳占卜.exe", desc: "Cyber Tarot Divination", icon: <Sparkles className="text-indigo-400" /> },
    { id: "music", title: "千禧播放器.midi", desc: "Retro Synthesizer Loop", icon: <Music className="text-cyan-400" /> },
    { id: "paint", title: "流体像素画.bmp", desc: "16x16 Dolphin Painter", icon: <Palette className="text-pink-400" /> },
    { id: "terminal", title: "DOS控制台.bat", desc: "Interactive Command Engine", icon: <Terminal className="text-green-400" /> },
    { id: "gallery", title: "我的探索包.sys", desc: "Diaries & Wallpapers", icon: <Folder className="text-amber-400 fill-amber-300" /> },
    { id: "fish", title: "像素鱼互动.exe", desc: "Interactive Pixel Fish Tank", icon: <Fish className="text-[#ffd13b]" /> }
  ];

  return (
    <div
      onClick={handleGlobalClick}
      className="relative w-full h-full overflow-hidden select-none flex flex-col crt-container bg-cover bg-center transition-all duration-300"
      style={{ backgroundImage: `url(${wallpaper})` }}
    >
      
      {/* Dynamic Overlay spark particle system layout */}
      {sparkles.map((sp) => (
        <span
          key={sp.id}
          className="sparkle-particle"
          style={{
            left: sp.x,
            top: sp.y,
            color: sp.color,
            fontSize: `${sp.scale * 15}px`,
            // Set dynamic transition delta positions as CSS variables
            ["--dx" as any]: sp.dx,
            ["--dy" as any]: sp.dy,
            ["--rot" as any]: sp.rot,
            ["--scale" as any]: sp.scale
          }}
        >
          {sp.char}
        </span>
      ))}

      {/* Retro CRT Display Simulation Overlays */}
      {showCRTFilters && (
        <>
          <div className="crt-effect" />
          <div className="crt-scanlines" />
          <div className="crt-bloom" />
          <div className="crt-flicker-layer" />
        </>
      )}

      {/* Y2K Retro Pixel Bubbles Easter Egg Container Overlay */}
      {showY2KBubbles && <RetroPixelBubbles />}

      {/* Smooth trail bubble effect on mouse movement */}
      <MouseBubbleTrail />

      {/* Main Desktop Shortcut icons Workspace */}
      <div 
        id="desktop-grid"
        className="flex-1 p-6 flex flex-col gap-6 items-start content-start flex-wrap z-10 max-h-[calc(100%-41px)]"
      >
        {desktopShortcuts.map((sc) => {
          const isSelected = selectedDesktopIcon === sc.id;
          return (
            <div
              key={sc.id}
              onClick={(e) => {
                e.stopPropagation();
                playSound("click");
                setSelectedDesktopIcon(sc.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                handleWindowOpen(sc.id);
              }}
              className={`w-[112px] min-h-[116px] flex flex-col items-center p-2.5 rounded-xl cursor-pointer border border-transparent transition-all duration-300 text-center group ${
                isSelected
                  ? "bg-white/25 border-white/50 shadow-[0_8px_32px_rgba(255,255,255,0.15)] backdrop-blur-md scale-102"
                  : "hover:bg-white/10 hover:border-white/20 hover:shadow-lg"
              }`}
            >
              {/* Frutiger Aero Glossy 3D Glass Icon Plates */}
              <div 
                className="relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 select-none"
              >
                {sc.id === "oracle" && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#dcfce7] via-[#22c55e] to-[#15803d] border-2 border-white/60 shadow-[0_6px_20px_rgba(34,197,94,0.5),inset_0_2px_5px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden">
                    {/* Top glass highlight reflection */}
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-[85%] h-[42%] bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-full pointer-events-none" />
                    {/* Inner glowing pulse core */}
                    <div className="absolute w-7 h-7 bg-emerald-400/30 rounded-full blur-[2px] animate-pulse" />
                    <Cpu size={24} className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] z-10" />
                    {/* Specular bright dots */}
                    <div className="absolute top-1.5 right-3.5 w-1.5 h-1 bg-white rounded-full opacity-90 rotate-12 blur-[0.2px]" />
                    {/* Soft water bubble highlight at bottom */}
                    <div className="absolute bottom-1 w-2/3 h-1.5 bg-gradient-to-t from-white/45 to-transparent rounded-full blur-[0.4px] opacity-70" />
                  </div>
                )}

                {sc.id === "divination" && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#fae8ff] via-[#d946ef] to-[#6d28d9] border-2 border-white/60 shadow-[0_6px_20px_rgba(217,70,239,0.55),inset_0_2px_5px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden">
                    {/* Top glass highlight reflection */}
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-[85%] h-[42%] bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-full pointer-events-none" />
                    {/* Glowing pulse core */}
                    <div className="absolute w-7 h-7 bg-pink-450/30 rounded-full blur-[2.5px] animate-pulse" />
                    <Sparkles size={24} className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.34)] z-10 animate-spin [animation-duration:12s]" />
                    {/* Specular bright dots */}
                    <div className="absolute top-1.5 right-3.5 w-1.5 h-1 bg-white rounded-full opacity-90 blur-[0.2px]" />
                    {/* Soft water bubble highlight at bottom */}
                    <div className="absolute bottom-1 w-2/3 h-1.5 bg-gradient-to-t from-white/45 to-transparent rounded-full blur-[0.4px] opacity-75" />
                  </div>
                )}

                {sc.id === "music" && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#e0f2fe] via-[#06b6d4] to-[#1d4ed8] border-2 border-white/60 shadow-[0_6px_20px_rgba(6,182,212,0.5),inset_0_2px_5px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden">
                    {/* Top glass highlight reflection */}
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-[85%] h-[42%] bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-full pointer-events-none" />
                    <Music size={24} className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] z-10" />
                    {/* Specular bright dots */}
                    <div className="absolute top-1.5 right-3.5 w-1.5 h-1 bg-white rounded-full opacity-95 blur-[0.1px]" />
                    {/* Bottom reflection shadow shimmer */}
                    <div className="absolute bottom-1 w-2/3 h-1.5 bg-gradient-to-t from-white/40 to-transparent rounded-full blur-[0.4px] opacity-80" />
                  </div>
                )}

                {sc.id === "paint" && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#fff1f2] via-[#f43f5e] to-[#a21caf] border-2 border-white/60 shadow-[0_6px_20px_rgba(244,63,94,0.5),inset_0_2px_5px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden">
                    {/* Top glass highlight reflection */}
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-[85%] h-[42%] bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-md pointer-events-none" />
                    <Palette size={24} className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] z-10" />
                    {/* Specular bright spot */}
                    <div className="absolute top-1.5 right-3 w-1.5 h-1 bg-white rounded-full opacity-90 blur-[0.2px]" />
                    {/* Bottom reflection shadow shimmer */}
                    <div className="absolute bottom-1 w-2/3 h-1.5 bg-gradient-to-t from-white/40 to-transparent rounded-full blur-[0.4px] opacity-70" />
                  </div>
                )}

                {sc.id === "terminal" && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#3f3f46] via-[#18181b] to-[#09090b] border-2 border-[#22d3ee]/60 shadow-[0_6px_20px_rgba(34,211,238,0.4),inset_0_1.5px_4px_rgba(255,255,255,0.4)] flex items-center justify-center overflow-hidden">
                    {/* Glass glare */}
                    <div className="absolute top-[1px] left-1/2 -translate-x-1/2 w-[90%] h-[40%] bg-gradient-to-b from-white/45 via-white/10 to-transparent rounded-t-md pointer-events-none" />
                    {/* Retro matrix screen grid overlay pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] pointer-events-none" />
                    <Terminal size={24} className="text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.85)] z-10 animate-[pulse_2s_infinite]" />
                    <div className="absolute top-1 right-2.5 w-1 h-1 bg-white rounded-full opacity-80" />
                  </div>
                )}

                {sc.id === "gallery" && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#fef9c3] via-[#eab308] to-[#ca8a04] border-2 border-white/60 shadow-[0_6px_20px_rgba(234,179,8,0.5),inset_0_2px_5px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden">
                    {/* Top glass highlight reflection */}
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-[85%] h-[42%] bg-gradient-to-b from-white/85 via-white/20 to-transparent rounded-full pointer-events-none" />
                    <Folder size={24} className="text-white fill-white/20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] z-10" />
                    <div className="absolute top-1.5 right-3 w-1.5 h-1 bg-white rounded-full opacity-90" />
                    {/* Bottom orange reflection */}
                    <div className="absolute bottom-1 w-2/3 h-1.5 bg-gradient-to-t from-white/35 to-transparent rounded-full blur-[0.3px]" />
                  </div>
                )}

                {sc.id === "fish" && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#e0f7fa] via-[#00acc1] to-[#01579b] border-2 border-white/60 shadow-[0_6px_20px_rgba(0,188,212,0.55),inset_0_2px_5px_rgba(255,255,255,0.6)] flex items-center justify-center overflow-hidden">
                    {/* Top glass highlight reflection */}
                    <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-[85%] h-[42%] bg-gradient-to-b from-white/80 via-white/20 to-transparent rounded-full pointer-events-none" />
                    <div className="absolute w-7 h-7 bg-cyan-350/20 rounded-full blur-[3px] animate-pulse" />
                    <Fish size={24} className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.34)] z-10 animate-bounce [animation-duration:3s]" />
                    {/* Specular bright dots */}
                    <div className="absolute top-1.5 right-3.5 w-1.5 h-1 bg-white rounded-full opacity-90 blur-[0.2px]" />
                    {/* Soft water bubble highlight at bottom */}
                    <div className="absolute bottom-1 w-2/3 h-1.5 bg-gradient-to-t from-white/45 to-transparent rounded-full blur-[0.4px] opacity-75" />
                  </div>
                )}
              </div>
              <span className="text-white text-[11px] font-classic drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.95)] font-medium tracking-tight mt-2.5 leading-snug whitespace-normal break-words w-full px-0.5 select-none transition group-hover:text-cyan-100 flex-wrap text-center">
                {sc.title}
              </span>
            </div>
          );
        })}

        {/* Info panel badge detailing navigation guidelines */}
        <div className="absolute right-6 top-6 max-w-xs glass-liquid rounded-lg p-3.5 text-xs text-slate-800 flex flex-col gap-2 shadow-xl hover:opacity-100 opacity-90 transition max-sm:hidden select-text">
          <div className="flex items-center gap-1.5 text-cyan-800 font-semibold uppercase tracking-wider">
            <Sparkles size={14} className="animate-spin" />
            <span>千禧重构主引</span>
          </div>
          <p className="leading-relaxed opacity-90">
            欢迎来到<b>千禧年梦核</b>数字舱房。双击桌面图标可以开启对应模拟窗口。拖动标题栏可随意改变视窗焦度。
          </p>
          <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between border-t border-slate-300/40 pt-1.5 mt-1">
            <span>STATIC SHIFT: ACTIVE</span>
            <span>INTEL PENTIUM III</span>
          </div>
        </div>
      </div>

      {/* Retro Window Placement Registry Manager */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="w-full h-full relative pointer-events-auto">
          {windows.map((w) => {
            const getIconNode = () => {
              if (w.id === "oracle") return <Cpu size={12} className="text-emerald-400" />;
              if (w.id === "divination") return <Sparkles size={12} className="text-pink-400" />;
              if (w.id === "music") return <Music size={12} className="text-cyan-400" />;
              if (w.id === "paint") return <Palette size={12} className="text-pink-400" />;
              if (w.id === "terminal") return <Terminal size={12} className="text-cyan-400" />;
              if (w.id === "fish") return <Fish size={12} className="text-cyan-400" />;
              return <Folder size={12} className="text-sky-400 fill-sky-200" />;
            };

            return (
              <RetroWindow
                key={w.id}
                id={w.id}
                title={w.title}
                isOpen={w.isOpen}
                isMinimized={w.isMinimized}
                isMaximized={w.isMaximized}
                defaultX={w.x}
                defaultY={w.y}
                width={w.width}
                height={w.height}
                zIndex={w.zIndex}
                icon={getIconNode()}
                isActive={activeWindowId === w.id}
                onFocus={() => handleWindowFocus(w.id)}
                onClose={() => handleWindowClose(w.id)}
                onMinimize={() => handleWindowMinimize(w.id)}
                onMaximize={() => handleWindowMaximize(w.id)}
              >
                {w.id === "oracle" && <DreamOracle themeStyle="dreamcore" />}
                {w.id === "divination" && <CyberDivination />}
                {w.id === "music" && <RetroMediaPlayer />}
                {w.id === "paint" && <RetroPixelPaint />}
                {w.id === "terminal" && <RetroCmdPrompt />}
                {w.id === "fish" && <PixelFishInteractive />}
                {w.id === "gallery" && (
                  <RetroGalleryExplorer
                    themeStyle="dreamcore"
                    onSetWallpaper={(url) => setWallpaper(url)}
                  />
                )}
              </RetroWindow>
            );
          })}
        </div>
      </div>

      {/* Frutiger Aero Modern Bottom Windows Taskbar */}
      <div 
        id="taskbar"
        className="h-12 bg-white/30 backdrop-blur-xl border border-white/40 flex items-center justify-between px-3.5 gap-2 z-50 select-none relative rounded-2xl mx-3.5 mb-3.5 shadow-lg shadow-sky-950/20"
      >
        <div className="flex items-center gap-2 h-full">
          {/* Windows Aero Globe Start Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound("open");
              setIsStartMenuOpen(!isStartMenuOpen);
            }}
            className={`aero-aqua-blue cursor-pointer h-9 px-4 flex items-center gap-1.5 font-sans font-bold text-xs select-none transition-all active:scale-95 duration-200 shadow ${
              isStartMenuOpen ? "brightness-95 contrast-105" : ""
            }`}
          >
            <Menu size={14} className="stroke-[2.5]" />
            <span>开始</span>
            <span className="text-[9px] bg-sky-900/10 text-cyan-950 px-1.5 py-px rounded-full font-sans tracking-wide leading-none select-none">Aero</span>
          </button>

          {/* Translucent sky separator */}
          <div className="w-px h-6 bg-sky-200/50 mx-1" />

          {/* Quick Active Program Windows Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-[40vw] sm:max-w-[60vw]">
            {windows.map((w) => {
              if (!w.isOpen) return null;
              const isActive = activeWindowId === w.id && !w.isMinimized;

              return (
                <button
                  key={w.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    playSound("click");
                    if (isActive) {
                      handleWindowMinimize(w.id);
                    } else {
                      handleWindowFocus(w.id);
                    }
                  }}
                  className={`h-8 px-3.5 rounded-full flex items-center gap-1.5 border border-white/50 cursor-pointer font-sans font-semibold text-xs transition duration-200 max-w-[150px] truncate select-none active:scale-95 ${
                    isActive
                      ? "bg-gradient-to-r from-sky-400 to-sky-500 text-white font-bold border-sky-450 shadow shadow-sky-400/20"
                      : "bg-white/40 hover:bg-white/70 text-sky-900 border-sky-50/50"
                  }`}
                >
                  <span className="truncate">{w.title.split(" ")[1] || w.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Menu Popup Panel */}
        {isStartMenuOpen && (
          <div 
            className="start-menu-panel absolute bottom-14 left-0 w-80 bg-white/85 backdrop-blur-2xl border border-white/60 p-3.5 flex flex-col shadow-2xl rounded-2xl z-[9999] select-none text-slate-700 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header branding info */}
            <div className="flex items-center gap-2 pb-3 border-b border-sky-100 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-xs font-bold text-sky-800 tracking-wider">AERO SYSTEM UTILITIES</span>
            </div>

            {/* Menu List */}
            <div className="flex flex-col py-2.5 gap-1.5 text-xs font-bold">
              <button
                onClick={() => handleWindowOpen("oracle")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>🔮</span>
                <span>梦境智能分析 (Oracle)</span>
              </button>
              <button
                onClick={() => handleWindowOpen("divination")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>🧿</span>
                <span>赛博阿卡纳占卜 (Divination)</span>
              </button>
              <button
                onClick={() => handleWindowOpen("music")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>🎵</span>
                <span>MIDI 合成器播放 (Media)</span>
              </button>
              <button
                onClick={() => handleWindowOpen("paint")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>🎨</span>
                <span>16格流体调色画 (Paint)</span>
              </button>
              <button
                onClick={() => handleWindowOpen("terminal")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>📟</span>
                <span>赛博DOS交互提示 (CMD)</span>
              </button>
              <button
                onClick={() => handleWindowOpen("gallery")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>📁</span>
                <span>双核资源与日记包 (Explorer)</span>
              </button>
              <button
                onClick={() => handleWindowOpen("fish")}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>🐠</span>
                <span>像素鱼互动乐园 (PixelFish)</span>
              </button>

              <div className="h-px bg-sky-100/60 my-1" />

              <button
                onClick={() => {
                  playSound("click");
                  setShowCRTFilters(!showCRTFilters);
                }}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center justify-between transition"
              >
                <span className="flex items-center gap-2.5">
                  <span>📺</span>
                  <span>CRT 偏振荧光粉扫描线</span>
                </span>
                <span className="text-[9px] bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full font-bold">
                  {showCRTFilters ? "ACTIVE" : "STANDBY"}
                </span>
              </button>

              <button
                onClick={handleAboutBox}
                className="w-full text-left py-2.5 px-3.5 rounded-xl hover:bg-sky-50 text-sky-950 cursor-pointer flex items-center gap-2.5 transition"
              >
                <span>ℹ️</span>
                <span>关于 DreamOS 2004 平台</span>
              </button>
            </div>
          </div>
        )}

        {/* Taskbar Right: System Tray */}
        <div className="flex items-center gap-3 bg-white/40 px-3.5 h-8.5 rounded-full border border-sky-100/50 text-xs text-sky-900 select-none">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                playSound("click");
                setShowCRTFilters(!showCRTFilters);
              }}
              className="hover:bg-white/40 p-1 rounded-full cursor-pointer transition select-none"
              title="切换 CRT 荧光过滤器"
            >
              <Tv size={13} className={showCRTFilters ? "text-cyan-600 animate-pulse" : "text-sky-550"} />
            </button>
            <Volume2 size={13} className="text-sky-700 animate-bounce" />
          </div>

          <div className="w-px bg-sky-200/50 h-4" />

          {/* Real Time dynamic clock */}
          <div className="flex items-center gap-1.5 font-bold text-[10.5px] tracking-wide select-none">
            <Clock size={11} className="text-sky-700 shrink-0" />
            <span className="whitespace-nowrap">{currentTime || "Loading..."}</span>
          </div>
        </div>
      </div>

      {/* Frutiger Aero Interactive Waffle & Coffee Desktop Pet */}
      <DesktopPet />

    </div>
  );
}
