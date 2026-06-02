import React, { useEffect, useRef } from "react";

interface TrailBubble {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  wobbleSpeed: number;
  wobbleRange: number;
  phase: number;
  life: number; // starts at 1, goes down to 0
  decay: number;
}

export default function MouseBubbleTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bubblesRef = useRef<TrailBubble[]>([]);
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle high-DPI retina display support for crisp glass rendering
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Dynamic digital palette (translucent glass blue, lavender, pastel-glowing turquoise, soft hot pink)
    const bubbleColors = [
      "rgba(34, 211, 238,",  // Cyan border root
      "rgba(168, 85, 247,",  // Purple border root
      "rgba(59, 130, 246,",  // Blue border root
      "rgba(236, 72, 153,",  // Pink border root
      "rgba(16, 185, 129,"   // Emerald border root
    ];

    // Mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const lastX = lastMousePosRef.current.x;
      const lastY = lastMousePosRef.current.y;

      // Distance moved since the last bubble spawn
      const dist = Math.hypot(mouseX - lastX, mouseY - lastY);

      // Only spawn bubble if moved more than 9px (density throttling)
      if (dist > 9) {
        // Interpolate extra bubble particles if moved fast to fill gaps smoothly
        const steps = Math.min(3, Math.floor(dist / 9));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const px = lastX + (mouseX - lastX) * t;
          const py = lastY + (mouseY - lastY) * t;

          const size = 3.5 + Math.random() * 6.5; // Bubble diameter variance
          const colorSelection = bubbleColors[Math.floor(Math.random() * bubbleColors.length)];

          bubblesRef.current.push({
            id: `${Date.now()}-${Math.random()}`,
            x: px,
            y: py,
            vx: -0.4 + Math.random() * 0.8, // subtle horizontal drift
            vy: -0.65 - Math.random() * 0.95, // float upward speed
            radius: size,
            color: colorSelection,
            wobbleSpeed: 0.04 + Math.random() * 0.08,
            wobbleRange: 1.2 + Math.random() * 2.5,
            phase: Math.random() * Math.PI * 2,
            life: 1.0,
            decay: 0.015 + Math.random() * 0.018, // Lifespan decay
          });
        }

        lastMousePosRef.current = { x: mouseX, y: mouseY };
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const bubbles = bubblesRef.current;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];

        // Decaying lifecycle
        b.life -= b.decay;

        if (b.life <= 0) {
          bubbles.splice(i, 1);
          continue;
        }

        // Apply physics
        b.y += b.vy;
        b.phase += b.wobbleSpeed;
        
        // Dynamic horizontal sinusoidal drift
        const dx = b.vx + Math.sin(b.phase) * b.wobbleRange * 0.15;
        b.x += dx;

        const alpha = b.life;

        // Draw fluid glassy bubble structure
        ctx.save();
        
        // 1. Soft inner fluid gradient highlight
        const innerGrad = ctx.createRadialGradient(
          b.x - b.radius * 0.28,
          b.y - b.radius * 0.28,
          b.radius * 0.05,
          b.x,
          b.y,
          b.radius
        );
        innerGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.75})`);
        innerGrad.addColorStop(0.35, `${b.color}${alpha * 0.12})`);
        innerGrad.addColorStop(1, `${b.color}${alpha * 0.03})`);

        ctx.fillStyle = innerGrad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();

        // 2. High-contrast glassy colorful outer glossy rim
        ctx.strokeStyle = `${b.color}${alpha * 0.75})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();

        // 3. Crisp white specular glare reflection point
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
        ctx.beginPath();
        ctx.arc(
          b.x - b.radius * 0.35,
          b.y - b.radius * 0.35,
          Math.max(0.8, b.radius * 0.18),
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-[999999] select-none"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
