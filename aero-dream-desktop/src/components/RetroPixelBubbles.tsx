import React, { useEffect, useRef } from "react";

export default function RetroPixelBubbles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Scale canvas to match the screen's visual boundaries fluidly
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    interface PixelBubble {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      amplitude: number;
      phase: number;
      color: string;
      isPopping: boolean;
      popFrame: number;
    }

    const bubbles: PixelBubble[] = [];
    // Vibrant classic neon Y2K retro pixel colors
    const colors = ["#00ffff", "#ff00ff", "#3af514", "#ffee00", "#ff3f80"];

    // Spawn 35 organic bubbles of varying size
    for (let i = 0; i < 35; i++) {
      bubbles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 300,
        radius: 8 + Math.round(Math.random() * 14), 
        speedY: 1.6 + Math.random() * 2.2,
        speedX: -0.6 + Math.random() * 1.2,
        amplitude: 3 + Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        isPopping: false,
        popFrame: 0,
      });
    }

    // Helper to draw a pixelated glossy 8-bit bubble or bubble pops
    const drawPixelBubble = (ctx: CanvasRenderingContext2D, b: PixelBubble) => {
      const { x, y, radius, color, isPopping, popFrame } = b;

      // Draw pixel pop particle explosion
      if (isPopping) {
        ctx.fillStyle = color;
        const dist = popFrame * 2.2;
        const particleSize = Math.max(1, Math.round(4 - popFrame / 2.5));

        // 4 diagonal pixel blocks
        ctx.fillRect(Math.round(x - dist), Math.round(y - dist), particleSize, particleSize);
        ctx.fillRect(Math.round(x + dist), Math.round(y - dist), particleSize, particleSize);
        ctx.fillRect(Math.round(x - dist), Math.round(y + dist), particleSize, particleSize);
        ctx.fillRect(Math.round(x + dist), Math.round(y + dist), particleSize, particleSize);

        // 4 orthogonal pixel blocks
        ctx.fillRect(Math.round(x), Math.round(y - dist * 1.3), particleSize, particleSize);
        ctx.fillRect(Math.round(x), Math.round(y + dist * 1.3), particleSize, particleSize);
        ctx.fillRect(Math.round(x - dist * 1.3), Math.round(y), particleSize, particleSize);
        ctx.fillRect(Math.round(x + dist * 1.3), Math.round(y), particleSize, particleSize);
        return;
      }

      ctx.save();
      
      // Retro pixel discretization step
      const grid = Math.max(2, Math.round(radius / 4.5));
      const rx = Math.round(x);
      const ry = Math.round(y);
      const r = Math.round(radius);

      // 1. Draw central transparent filled body
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(
        Math.round((rx - r + grid) / grid) * grid,
        Math.round((ry - r + grid) / grid) * grid,
        Math.round((r * 2 - grid * 2) / grid) * grid,
        Math.round((r * 2 - grid * 2) / grid) * grid
      );

      ctx.globalAlpha = 1.0;

      // Utility block drawer
      const drawBlock = (px: number, py: number, w: number, h: number, fill: string) => {
        ctx.fillStyle = fill;
        ctx.fillRect(
          Math.round(px / grid) * grid,
          Math.round(py / grid) * grid,
          Math.round(w / grid) * grid,
          Math.round(h / grid) * grid
        );
      };

      // 2. Draw outer black crisp retro outline border
      drawBlock(rx - r + grid, ry - r, r * 2 - grid * 2, grid, "#000000");
      drawBlock(rx - r + grid, ry + r - grid, r * 2 - grid * 2, grid, "#000000");
      drawBlock(rx - r, ry - r + grid, grid, r * 2 - grid * 2, "#000000");
      drawBlock(rx + r - grid, ry - r + grid, grid, r * 2 - grid * 2, "#000000");

      // 3. Inner glossy colored highlight lines
      drawBlock(rx - r + grid * 1.5, ry - r + grid, r * 2 - grid * 3, grid, color);
      drawBlock(rx - r + grid, ry - r + grid * 1.5, grid, r * 2 - grid * 3, color);

      // 4. White glossy specular glare block (adds maximum 3D bubble depth!)
      drawBlock(rx - r + grid * 2, ry - r + grid * 2, grid, grid, "#ffffff");

      ctx.restore();
    };

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];

        if (b.isPopping) {
          b.popFrame += 1;
          drawPixelBubble(ctx, b);
          if (b.popFrame > 10) {
            // Respawn bubble at the bottom screen margin
            b.y = canvas.height + Math.random() * 150;
            b.x = Math.random() * canvas.width;
            b.isPopping = false;
            b.popFrame = 0;
          }
          continue;
        }

        // Raise upward and wobble swing
        b.y -= b.speedY;
        b.phase += 0.04;
        const currentWobbleX = b.x + Math.sin(b.phase) * b.amplitude;

        // Draw temporary instance representation at offset
        const drawInstance = { ...b, x: currentWobbleX };
        drawPixelBubble(ctx, drawInstance);

        // Respawn or pop random bubbles near top edge
        if (b.y < -30) {
          b.y = canvas.height + Math.random() * 150;
          b.x = Math.random() * canvas.width;
        } else if (Math.random() < 0.0028 && b.y < canvas.height - 130) {
          b.isPopping = true;
          b.popFrame = 0;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[99999] opacity-95 select-none"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
