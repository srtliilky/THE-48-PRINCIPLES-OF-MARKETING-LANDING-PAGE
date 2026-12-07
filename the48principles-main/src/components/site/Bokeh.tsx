import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Particle = { x: number; y: number; r: number; vx: number; vy: number; phase: number; speed: number };

/**
 * Restrained holiday illumination: a few soft gold points of light drifting upward.
 * Pauses offscreen / in background tabs; renders one still frame under reduced motion.
 */
export function Bokeh({ className, count = 18 }: { className?: string; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext?.("2d");
    if (!canvas || !ctx || typeof ResizeObserver === "undefined") return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const n = window.innerWidth < 768 ? Math.ceil(count * 0.55) : count;
    let ps: Particle[] = [];

    const seed = () => {
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(0.05 + Math.random() * 0.18),
        phase: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.01,
      }));
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!ps.length) seed();
    };

    const draw = (move: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (move) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;
          if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        }
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
        const glow = p.r * 7;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow);
        g.addColorStop(0, `rgba(246, 222, 160, ${a * 0.9})`);
        g.addColorStop(0.18, `rgba(214, 176, 96, ${a * 0.35})`);
        g.addColorStop(1, "rgba(214, 176, 96, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glow, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (prefersReducedMotion()) {
      draw(false);
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
