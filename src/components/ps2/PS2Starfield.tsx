import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
}

export function PS2Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let stars: Star[] = [];

    const createStars = (w: number, h: number): Star[] => {
      const count = Math.min(180, Math.max(90, Math.floor((w * h) / 11000)));
      const palette = ["#ffffff", "#e5edff", "#c4d7ff", "#8fb3ff"];
      return Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.55 + depth * 1.15,
          speed: 2.5 + depth * 9.5,
          baseAlpha: 0.25 + depth * 0.65,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.4 + Math.random() * 1.1,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        if (!prefersReduced) {
          // Subtle slow PS2 drift diagonally upward-left
          s.y -= s.speed * dt * 0.65;
          s.x -= s.speed * dt * 0.22;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
          if (s.x < -4) {
            s.x = width + 4;
          }
        }

        const twinkle = prefersReduced
          ? 1
          : 0.72 + 0.28 * Math.sin(t * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden dark:block"
    />
  );
}
