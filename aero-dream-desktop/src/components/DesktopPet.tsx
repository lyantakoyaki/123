import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Heart } from "lucide-react";

// Crisp 8-bit retro synthesizer tone generator for the pixel pet fish
const playRetroSound = (soundType: "click" | "double" | "drag") => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    if (soundType === "click") {
      // Classic 8-bit jumping coin chime
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (soundType === "double") {
      // Twinkly micro chiptune chord sweep
      const freqs = [523, 659, 784, 1046];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now + idx * 0.03);

        gain.gain.setValueAtTime(0, now + idx * 0.03);
        gain.gain.linearRampToValueAtTime(0.02, now + idx * 0.03 + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.03 + 0.08);
        osc.start(now + idx * 0.03);
        osc.stop(now + idx * 0.03 + 0.1);
      });
    } else if (soundType === "drag") {
      // Cute bubbly retro bubble-pop chirp
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(450, now + 0.08);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.start(now);
      osc.stop(now + 0.09);
    }
  } catch (err) {
    console.warn("Audio Context blocked or failed:", err);
  }
};

type PetState = "idle" | "happy" | "bubbly" | "dragging";

interface PixelBubble {
  id: number;
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  color: string;
}

// Retro Pixel Art Color Palette Map
const PALETTE: Record<string, string> = {
  k: "#1d120a", // Shadow / Outline
  o: "#ff6d14", // Vibrant Orange Body
  y: "#ffd13b", // Golden Yellow Highlights
  e: "#d84315", // Deep Orange Shadow
  c: "#00e5ff", // Retro Cyber Cyan Blue Fin Trim
  w: "#ffffff", // Pure White Sclera
  p: "#ff4081", // Cute Cheeks Pink Blush
  d: "#29b6f6", // Water Bubble Cyan
  t: "#e0f7fa"  // Clear White-Cyan highlight
};

export default function DesktopPet() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [petState, setPetState] = useState<PetState>("idle");
  const [isHovered, setIsHovered] = useState(false);
  const [bubbles, setBubbles] = useState<PixelBubble[]>([]);
  
  const dragStart = useRef({ x: 0, y: 0 });
  const petStart = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const clickPreventRef = useRef<any>(null);
  const bubbleIdCounter = useRef(0);

  // Position initialized to the bottom-right corner
  useEffect(() => {
    const initX = Math.max(10, window.innerWidth - 160);
    const initY = Math.max(10, window.innerHeight - 160);
    setPosition({ x: initX, y: initY });

    const handleResize = () => {
      setPosition((prev) => {
        const nextX = Math.min(prev.x, window.innerWidth - 120);
        const nextY = Math.min(prev.y, window.innerHeight - 120);
        return { x: Math.max(15, nextX), y: Math.max(15, nextY) };
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Bubble generator loop when state is bubbly or simply floating up
  useEffect(() => {
    const interval = setInterval(() => {
      if (petState === "bubbly") {
        // Spawn 1-2 new pixel bubble particles
        setBubbles((prev) => {
          const newBubbles = [...prev];
          const count = Math.random() > 0.4 ? 2 : 1;
          for (let i = 0; i < count; i++) {
            newBubbles.push({
              id: bubbleIdCounter.current++,
              // Bubbles emerge from the fish's mouth on the left
              x: 18 + (Math.random() - 0.5) * 6,
              y: 28 + (Math.random() - 0.5) * 6,
              size: Math.random() > 0.5 ? 4 : 3,
              vy: -1.2 - Math.random() * 0.8,
              vx: -0.4 - Math.random() * 0.6,
              color: Math.random() > 0.4 ? "d" : "t"
            });
          }
          return newBubbles.slice(-25); // Limit count to 25 to avoid DOM lags
        });
      }
    }, 280);

    return () => clearInterval(interval);
  }, [petState]);

  // Bubble updating tick
  useEffect(() => {
    const fps = setInterval(() => {
      setBubbles((prev) => {
        if (prev.length === 0) return prev;
        return prev
          .map((b) => ({
            ...b,
            x: b.x + b.vx + Math.sin(b.y / 8) * 0.3,
            y: b.y + b.vy,
          }))
          .filter((b) => b.y > -40 && b.x > -20 && b.x < 100);
      });
    }, 45);

    return () => clearInterval(fps);
  }, []);

  // Drag handles
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    isDraggingRef.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    petStart.current = { x: position.x, y: position.y };
    setPetState("dragging");
    playRetroSound("drag");
    e.preventDefault();

    const handleMouseMove = (mvEv: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const dx = mvEv.clientX - dragStart.current.x;
      const dy = mvEv.clientY - dragStart.current.y;
      
      const newX = Math.max(10, Math.min(window.innerWidth - 100, petStart.current.x + dx));
      const newY = Math.max(10, Math.min(window.innerHeight - 100, petStart.current.y + dy));
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setPetState("idle");
        playRetroSound("click");
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const clickedDist = Math.hypot(
      e.clientX - dragStart.current.x,
      e.clientY - dragStart.current.y
    );
    if (clickedDist > 5) return;

    if (clickPreventRef.current) {
      clearTimeout(clickPreventRef.current);
      clickPreventRef.current = null;
      return;
    }

    clickPreventRef.current = setTimeout(() => {
      // Toggle single click: IDLE <-> HAPPY
      playRetroSound("click");
      setPetState((p) => (p === "happy" ? "idle" : "happy"));
      clickPreventRef.current = null;
    }, 220);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (clickPreventRef.current) {
      clearTimeout(clickPreventRef.current);
      clickPreventRef.current = null;
    }
    // Toggle double click: IDLE <-> BUBBLY
    playRetroSound("double");
    setPetState((p) => (p === "bubbly" ? "idle" : "bubbly"));
  };

  // Static Pixel Layout Designs
  const BODY_GRID = [
    "   kkkkkk     ", // Row 0
    "  kyyyyyyk    ", // Row 1
    " kyyeeeoook   ", // Row 2
    "kyeeoooeeook  ", // Row 3
    "keoooooooook  ", // Row 4
    "koooooooooook ", // Row 5
    "koooooooooook ", // Row 6
    "koooooooooook ", // Row 7
    "keooooooooook ", // Row 8
    " kyooooooook  ", // Row 9
    "  kyoooookk   ", // Row 10
    "   kkkkkk     "  // Row 11
  ];

  const TAIL_GRID = [
    "  kk  ", // Row 0
    " kkcc ", // Row 1
    "kccco ", // Row 2
    "kccooo", // Row 3
    "kcoooo", // Row 4
    "kcoooo", // Row 5
    "kccooo", // Row 6
    "kccco ", // Row 7
    " kkcc ", // Row 8
    "  kk  "  // Row 9
  ];

  const PEC_GRID = [
    "kk  ",
    "koo ",
    "kcco",
    "kkk "
  ];

  // Helper to draw a pixel block grid using absolute rect coordinates inside SVG
  const renderPixelGrid = (grid: string[], offsetX: number, offsetY: number) => {
    const rects: React.ReactNode[] = [];
    grid.forEach((row, ri) => {
      for (let ci = 0; ci < row.length; ci++) {
        const char = row[ci];
        if (char && char !== " " && char !== ".") {
          const color = PALETTE[char] || "transparent";
          if (color !== "transparent") {
            rects.push(
              <rect
                key={`${ri}-${ci}`}
                x={(offsetX + ci) * 3}
                y={(offsetY + ri) * 3}
                width={3}
                height={3}
                fill={color}
              />
            );
          }
        }
      }
    });
    return rects;
  };

  return (
    <div
      id="retro-pixel-fish-pet"
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="absolute select-none z-[9999] cursor-grab active:cursor-grabbing transition-transform duration-100"
      style={{
        left: position.x,
        top: position.y,
        touchAction: "none",
      }}
    >
      {/* Container holding the custom pixel fish and floating decorations without any visual background */}
      <div 
        className={`relative w-24 h-24 flex items-center justify-center p-1 transition-all duration-300 ${
          petState === "dragging" 
            ? "scale-105 bg-cyan-400/5 border border-dashed border-cyan-400/20 rounded-lg" 
            : "hover:scale-105"
        }`}
      >
        {/* State decoration badges floating behind/around the fish */}
        {petState === "happy" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart size={11} className="absolute top-2 left-3 text-red-500 animate-bounce" style={{ animationDuration: "1.2s" }} />
            <Heart size={8} className="absolute bottom-5 right-2 text-pink-500 animate-pulse" />
          </div>
        )}

        {petState === "bubbly" && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Twinkler stars */}
            <Sparkles size={10} className="absolute top-1 right-3 text-amber-400 animate-pulse" />
            <Sparkles size={8} className="absolute bottom-3 left-2 text-cyan-300 animate-pulse" />
          </div>
        )}

        {/* --- WATER BUBBLES RENDER --- */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" shapeRendering="crispEdges">
          {bubbles.map((b) => (
            <g key={b.id} transform={`translate(${b.x}, ${b.y})`}>
              {/* Retro Pixel Bubble drawn with 3x3 pixel cells */}
              <rect x="0" y="0" width={b.size} height={b.size} fill={PALETTE[b.color]} />
              <rect x="-1" y="-1" width={b.size + 2} height={b.size + 2} fill="none" stroke={PALETTE.k} strokeWidth="1" />
            </g>
          ))}
        </svg>

        {/* --- MAIN RETRO PIXEL FISH COMPONENT --- */}
        <div className={`relative ${petState === "dragging" ? "animate-bounce" : "animate-[fish-float_2s_infinite_ease-in-out]"}`}>
          <svg 
            width="64" 
            height="52" 
            viewBox="0 0 64 52" 
            shapeRendering="crispEdges"
            className="overflow-visible"
          >
            {/* 1. Body Base Outline & Color Grid */}
            {renderPixelGrid(BODY_GRID, 5, 8)}

            {/* 2. Cozy Flapping Pectoral Fin attached to base row */}
            <g 
              className="origin-[25px_28px] animate-[pectoral-swim_1s_infinite_ease-in-out]"
              style={{ transformOrigin: "25px 28px" }}
            >
              {renderPixelGrid(PEC_GRID, 7, 13)}
            </g>

            {/* 3. Wiggling Tail Fin at the end, responds dynamically with speed changes */}
            <g 
              className={
                petState === "dragging"
                  ? "animate-[tail-wiggle-fast_0.25s_infinite_ease-in-out]"
                  : petState === "bubbly"
                  ? "animate-[tail-wiggle-fast_0.35s_infinite_ease-in-out]"
                  : "animate-[tail-wiggle-slow_0.9s_infinite_ease-in-out]"
              }
              style={{ transformOrigin: "48px 24px" }}
            >
              {renderPixelGrid(TAIL_GRID, 16, 9)}
            </g>

            {/* 4. Facial Expression Overlays (Customized based on state!) */}
            
            {/* EYES */}
            {petState === "dragging" ? (
              // Dizzy x-crossed eyes
              <>
                <rect x="21" y="21" width="3" height="3" fill={PALETTE.k} />
                <rect x="27" y="21" width="3" height="3" fill={PALETTE.k} />
                <rect x="24" y="24" width="3" height="3" fill={PALETTE.k} />
                <rect x="21" y="27" width="3" height="3" fill={PALETTE.k} />
                <rect x="27" y="27" width="3" height="3" fill={PALETTE.k} />
              </>
            ) : petState === "happy" ? (
              // Joyful winking arc eyes
              <>
                <rect x="21" y="21" width="3" height="3" fill={PALETTE.k} />
                <rect x="24" y="18" width="6" height="3" fill={PALETTE.k} />
                <rect x="30" y="21" width="3" height="3" fill={PALETTE.k} />
              </>
            ) : petState === "bubbly" ? (
              // Wide open cartoon white circular eyes
              <>
                <rect x="21" y="18" width="9" height="9" fill={PALETTE.w} />
                <rect x="18" y="21" width="15" height="3" fill={PALETTE.w} />
                {/* Pupils */}
                <rect x="24" y="21" width="3" height="3" fill={PALETTE.k} />
                {/* Eye contour bounds */}
                <rect x="21" y="15" width="9" height="3" fill={PALETTE.k} />
                <rect x="21" y="27" width="9" height="3" fill={PALETTE.k} />
                <rect x="18" y="18" width="3" height="9" fill={PALETTE.k} />
                <rect x="30" y="18" width="3" height="9" fill={PALETTE.k} />
              </>
            ) : (
              // Normal state calm dark blinking eyes
              <g className="animate-[blink-eye_4s_infinite_linear]">
                <rect x="21" y="18" width="6" height="6" fill={PALETTE.w} />
                <rect x="21" y="21" width="3" height="3" fill={PALETTE.k} />
                <rect x="24" y="18" width="3" height="3" fill={PALETTE.w} />
                <rect x="27" y="18" width="3" height="6" fill={PALETTE.k} stroke={PALETTE.k} strokeWidth="0.5" />
              </g>
            )}

            {/* CUTE CHEEK BLUSH */}
            {(petState === "happy" || petState === "idle") && (
              <>
                <rect x="27" y="27" width="6" height="3" fill={PALETTE.p} opacity="0.8" />
              </>
            )}

            {/* MOUTHS */}
            {petState === "dragging" ? (
              // Startled little circle mouth
              <>
                <rect x="9" y="27" width="6" height="6" fill={PALETTE.k} />
                <rect x="12" y="30" width="1.5" height="1.5" fill={PALETTE.w} />
              </>
            ) : petState === "bubbly" ? (
              // Open surprised mouth blowing bubbles
              <>
                <rect x="6" y="27" width="9" height="6" fill={PALETTE.k} />
                <rect x="9" y="29" width="3" height="2" fill={PALETTE.w} />
              </>
            ) : petState === "happy" ? (
              // Big joyful pixel smile
              <>
                <rect x="9" y="30" width="3" height="3" fill={PALETTE.k} />
                <rect x="12" y="33" width="6" height="3" fill={PALETTE.k} />
                <rect x="18" y="30" width="3" height="3" fill={PALETTE.k} />
              </>
            ) : (
              // Sweet little line smile
              <>
                <rect x="12" y="30" width="6" height="3" fill={PALETTE.k} />
                <rect x="18" y="27" width="3" height="3" fill={PALETTE.k} />
              </>
            )}

          </svg>
        </div>

        {/* --- STATE BADGE (Cozy transparent capsule) --- */}
        {isHovered && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-stone-900/80 backdrop-blur-md text-[8px] text-white px-2 py-0.5 rounded-full flex items-center gap-1 border border-white/20 shadow scale-90 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-semibold font-sans uppercase tracking-wider">
              {petState === "dragging" ? "Dizzy Fish" : petState === "bubbly" ? "Bubbling!" : petState === "happy" ? "Lovely!" : "Pixel Fish"}
            </span>
          </div>
        )}
      </div>

      {/* Embedded CSS styling for smooth keyframe animations of our electronic companion */}
      <style>{`
        @keyframes fish-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(1deg); }
        }
        @keyframes pectoral-swim {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(15deg); }
        }
        @keyframes tail-wiggle-slow {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes tail-wiggle-fast {
          0%, 100% { transform: rotate(-22deg); }
          50% { transform: rotate(22deg); }
        }
        @keyframes blink-eye {
          0%, 93%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
      `}</style>
    </div>
  );
}
