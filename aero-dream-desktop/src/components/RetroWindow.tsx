import React, { useRef, useState, useEffect } from "react";
import { playSound } from "../utils/synth";
import { X, Minus, Square } from "lucide-react";

interface RetroWindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  defaultX: number;
  defaultY: number;
  width: number;
  height: number;
  zIndex: number;
  icon: React.ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  themeStyle?: "classic" | "dreamcore";
  children: React.ReactNode;
  isActive?: boolean;
}

export default function RetroWindow({
  id,
  title,
  isOpen,
  isMinimized,
  isMaximized,
  defaultX,
  defaultY,
  width,
  height,
  zIndex,
  icon,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  children,
  isActive = false,
}: RetroWindowProps) {
  const [pos, setPos] = useState({ x: defaultX, y: defaultY });
  const [size, setSize] = useState({ width, height });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const windowStart = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ w: 0, h: 0 });
  const resizeMouseStart = useRef({ x: 0, y: 0 });
  const resizeDirection = useRef<"e" | "s" | "se" | null>(null);

  useEffect(() => {
    // Keep window inside bounds on load
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 120;
    setPos({
      x: Math.max(20, Math.min(defaultX, maxX)),
      y: Math.max(20, Math.min(defaultY, maxY))
    });
  }, [defaultX, defaultY]);

  useEffect(() => {
    setSize({ width, height });
  }, [width, height]);

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || isMaximized) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    
    // Bounds clamping
    const newX = Math.max(0, Math.min(windowStart.current.x + dx, window.innerWidth - 80));
    const newY = Math.max(0, Math.min(windowStart.current.y + dy, window.innerHeight - 60));
    
    setPos({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleResizeMouseMove = (e: MouseEvent) => {
    if (!isResizing || isMaximized) return;
    const dx = e.clientX - resizeMouseStart.current.x;
    const dy = e.clientY - resizeMouseStart.current.y;
    
    let newWidth = size.width;
    let newHeight = size.height;

    if (resizeDirection.current === "e" || resizeDirection.current === "se") {
      newWidth = Math.max(260, Math.min(resizeStart.current.w + dx, window.innerWidth - pos.x - 20));
    }
    if (resizeDirection.current === "s" || resizeDirection.current === "se") {
      newHeight = Math.max(180, Math.min(resizeStart.current.h + dy, window.innerHeight - pos.y - 20));
    }
    
    setSize({ width: newWidth, height: newHeight });
  };

  const handleResizeMouseUp = () => {
    setIsResizing(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  React.useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", handleResizeMouseMove);
      window.addEventListener("mouseup", handleResizeMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleResizeMouseMove);
      window.removeEventListener("mouseup", handleResizeMouseUp);
    };
  }, [isResizing, size, pos]);

  if (!isOpen || isMinimized) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag from title bar, not buttons
    if ((e.target as HTMLElement).closest(".window-btn")) return;
    onFocus();
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    windowStart.current = { x: pos.x, y: pos.y };
    e.preventDefault();
  };

  const handleResizeMouseDown = (e: React.MouseEvent, dir: "e" | "s" | "se") => {
    e.preventDefault();
    e.stopPropagation();
    onFocus();
    setIsResizing(true);
    resizeDirection.current = dir;
    resizeStart.current = { w: size.width, h: size.height };
    resizeMouseStart.current = { x: e.clientX, y: e.clientY };
  };

  const windowStyle: React.CSSProperties = isMaximized
    ? {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "calc(100% - 40px)",
        zIndex,
      }
    : {
        position: "absolute",
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex,
      };

  return (
    <div
      id={`window-${id}`}
      style={windowStyle}
      onClick={onFocus}
      className={`flex flex-col select-none relative ${
        isDragging || isResizing ? "" : "transition-all duration-300"
      } ${
        isActive
          ? "aero-glass-window aero-glass-active p-1.5"
          : "aero-glass-window p-1.5 opacity-95 hover:opacity-100"
      }`}
    >
      {/* Glossy diagonal glass stripe overlay */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl bg-gradient-to-tr from-transparent via-white/5 to-white/12 col-span-full z-0" />

      {/* Window Header / Title Bar */}
      <div
        onMouseDown={handleMouseDown}
        className={`flex items-center justify-between px-3 py-2 select-none cursor-move z-10 ${
          isActive
            ? "aero-title-glossy text-white font-sans font-bold tracking-tight text-sm"
            : "aero-title-glossy-inactive text-slate-100 font-sans font-semibold tracking-tight text-sm"
        }`}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="w-5 h-5 flex items-center justify-center filter drop-shadow-md text-white">{icon}</span>
          <span className="truncate filter drop-shadow-sm font-sans tracking-wide text-xs">{title}</span>
        </div>

        {/* Standard Aero Glossy Gel Candy Controls */}
        <div className="flex items-center gap-2">
          {/* Minimize Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound("click");
              onMinimize();
            }}
            className="aero-system-btn aero-min-btn text-yellow-900 flex items-center justify-center active:scale-95"
            title="最小化"
          >
            <Minus size={10} className="stroke-[3.5] opacity-80" />
          </button>

          {/* Maximize Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound("click");
              onMaximize();
            }}
            className="aero-system-btn aero-max-btn text-cyan-900 flex items-center justify-center active:scale-95"
            title="最大化"
          >
            <Square size={8} className="stroke-[3.5] opacity-80" />
          </button>

          {/* Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSound("close");
              onClose();
            }}
            className="aero-system-btn aero-close-btn text-red-900 flex items-center justify-center active:scale-95"
            title="关闭"
          >
            <X size={10} className="stroke-[3.5]" />
          </button>
        </div>
      </div>

      {/* Window Body Panel Container - Aero styled */}
      <div
        className="flex-1 overflow-auto flex flex-col min-h-0 z-10 m-0.5 aero-body-plate p-3 text-slate-800"
      >
        {children}
      </div>

      {/* Windows Resize Handles */}
      {!isMaximized && (
        <>
          {/* Right Handle (East) */}
          <div
            onMouseDown={(e) => handleMouseDown ? handleResizeMouseDown(e, "e") : undefined}
            className="absolute top-0 right-0 w-2 h-full cursor-ew-resize z-50 hover:bg-sky-400/10 active:bg-sky-400/20 transition-colors"
            title="水平调整宽度"
          />
          {/* Bottom Handle (South) */}
          <div
            onMouseDown={(e) => handleMouseDown ? handleResizeMouseDown(e, "s") : undefined}
            className="absolute bottom-0 left-0 w-full h-2 cursor-ns-resize z-50 hover:bg-sky-400/10 active:bg-sky-400/20 transition-colors"
            title="垂直调整高度"
          />
          {/* Bottom Right Diagonal Handle (South-East) */}
          <div
            onMouseDown={(e) => handleMouseDown ? handleResizeMouseDown(e, "se") : undefined}
            className="absolute bottom-1.5 right-1.5 w-5 h-5 cursor-se-resize z-50 flex items-end justify-end p-0.5 select-none text-sky-800/40 hover:text-sky-800/80 active:scale-90 transition-all pointer-events-auto"
            title="自由调整大小"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" className="pointer-events-none transition-transform">
              <path d="M10,0 L0,10 M10,3 L3,10 M10,6 L6,10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
