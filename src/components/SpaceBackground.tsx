import React, { useRef, useEffect } from "react";

/**
 * Lightweight canvas starfield / deep-space layer.
 * - Twinkling drifting stars
 * - A few larger glowing "warp" particles
 * - Subtle parallax toward the cursor
 * Rendered fixed behind all content (pointer-events: none).
 */
export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationId = 0;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    type Star = {
      x: number;
      y: number;
      z: number; // depth 0..1 (controls size/speed/parallax)
      r: number;
      twinkle: number;
      twinkleSpeed: number;
      pink: boolean;
    };

    const STAR_COUNT = Math.min(
      220,
      Math.floor((width * height) / 9000)
    );

    const rand = (min: number, max: number) => min + Math.random() * (max - min);

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => {
      const z = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        r: rand(0.3, 1.6) * (0.5 + z),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: rand(0.005, 0.03),
        pink: Math.random() > 0.82,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const px = (mouse.current.x - width / 2) * 0.012;
      const py = (mouse.current.y - height / 2) * 0.012;

      for (const s of stars) {
        if (!prefersReduced) {
          s.twinkle += s.twinkleSpeed;
          // Slow upward drift, faster for closer stars
          s.y -= (0.05 + s.z * 0.25);
          if (s.y < -2) {
            s.y = height + 2;
            s.x = Math.random() * width;
          }
        }

        const alpha = 0.35 + Math.abs(Math.sin(s.twinkle)) * 0.6;
        const ox = px * s.z;
        const oy = py * s.z;

        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, s.r, 0, Math.PI * 2);

        if (s.pink) {
          ctx.fillStyle = `rgba(255, 45, 117, ${alpha})`;
          ctx.shadowColor = "rgba(255, 0, 85, 0.9)";
          ctx.shadowBlur = 8 * s.z;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
          ctx.shadowColor = "rgba(255, 255, 255, 0.5)";
          ctx.shadowBlur = 4 * s.z;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouse = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouse);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <div
      id="space-background"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#040208]"
    >
      {/* Deep nebula gradient washes */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-[#ff0055]/10 blur-[160px] rounded-full" />
      <div className="absolute bottom-[-25%] right-[-10%] w-[60vw] h-[60vw] bg-indigo-600/10 blur-[160px] rounded-full" />
      <div className="absolute top-[40%] left-[35%] w-[40vw] h-[40vw] bg-purple-600/5 blur-[140px] rounded-full" />

      {/* Star canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Vignette to keep edges cinematic */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.7)_100%)]" />
    </div>
  );
}
