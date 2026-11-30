import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

const COLORS = ["#e2664f", "#2e7d78", "#d8a23a", "#f7e7bf", "#f9dcd3", "#d2e8e2"];

interface Piece {
  x: number;
  y: number;
  s: number;
  vy: number;
  rot: number;
  vr: number;
  color: string;
  round: boolean;
  sway: number;
  phase: number;
}

/** Slow confetti drifting through the hero. Pauses when off-screen or when the tab is hidden. */
export default function AmbientConfetti({ count = 32, className }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 1;
    let h = 1;
    let raf = 0;
    let running = false;
    let last = 0;
    let pieces: Piece[] = [];

    const make = (fromTop: boolean): Piece => ({
      x: Math.random() * w,
      y: fromTop ? -20 : Math.random() * h,
      s: 5 + Math.random() * 6,
      vy: 10 + Math.random() * 16,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 1.6,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      round: Math.random() < 0.3,
      sway: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = (t: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const p of pieces) {
        p.phase += dt;
        p.y += p.vy * dt;
        p.x += Math.sin(p.phase) * p.sway * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 24) Object.assign(p, make(true));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = p.color;
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.s / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.s / 2, -p.s * 0.3, p.s, p.s * 0.6);
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    pieces = Array.from({ length: count }, () => make(false));
    start();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          if (!document.hidden) start();
        } else {
          stop();
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count]);

  return (
    <canvas ref={ref} className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} aria-hidden="true" />
  );
}
