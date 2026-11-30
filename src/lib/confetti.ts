/** Lightweight canvas confetti. One fixed overlay canvas, capped particle count, DPR capped at 2. */

const COLORS = ["#f48fb1", "#5aa9e0", "#e63950", "#fbdce7", "#d9ecfa", "#ffd27a", "#ffffff"];
const MAX_PARTICLES = 700;

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  vr: number;
  shape: number;
  life: number;
  ttl: number;
  wobble: number;
  wobbleV: number;
  drag: number;
  gravity: number;
}

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let pieces: Piece[] = [];
let raf = 0;
let last = 0;
let W = 0;
let H = 0;

function resize(): void {
  if (!canvas || !ctx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function ensure(): boolean {
  if (canvas && ctx) return true;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    left: "0",
    top: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "70",
  });
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  if (!ctx) return false;
  resize();
  window.addEventListener("resize", resize);
  return true;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export interface BurstOptions {
  count?: number;
  /** radians, -PI/2 is straight up */
  angle?: number;
  spread?: number;
  power?: number;
  colors?: string[];
  gravity?: number;
}

export function burst(x: number, y: number, opts: BurstOptions = {}): void {
  if (prefersReducedMotion() || !ensure()) return;
  const {
    count = 90,
    angle = -Math.PI / 2,
    spread = Math.PI / 1.6,
    power = 11,
    colors = COLORS,
    gravity = 0.16,
  } = opts;
  for (let i = 0; i < count && pieces.length < MAX_PARTICLES; i++) {
    const a = angle + (Math.random() - 0.5) * spread;
    const v = power * (0.45 + Math.random() * 0.85);
    pieces.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      color: colors[(Math.random() * colors.length) | 0],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      shape: (Math.random() * 3) | 0,
      life: 0,
      ttl: 150 + Math.random() * 90,
      wobble: Math.random() * Math.PI * 2,
      wobbleV: 0.08 + Math.random() * 0.14,
      drag: 0.985,
      gravity,
    });
  }
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}

/** Full-room celebration: two side cannons, a centre shower and a second wave. */
export function celebrate(): void {
  if (prefersReducedMotion()) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  burst(vw * 0.12, vh * 0.92, { count: 120, angle: -Math.PI / 2 + 0.4, spread: 0.9, power: 17 });
  burst(vw * 0.88, vh * 0.92, { count: 120, angle: -Math.PI / 2 - 0.4, spread: 0.9, power: 17 });
  window.setTimeout(() => {
    burst(vw / 2, vh * 0.4, { count: 160, spread: Math.PI * 1.3, power: 9, gravity: 0.1 });
  }, 200);
  window.setTimeout(() => {
    burst(vw * 0.3, vh * 0.6, { count: 70, angle: -Math.PI / 2 + 0.3, spread: 1.2, power: 12 });
    burst(vw * 0.7, vh * 0.6, { count: 70, angle: -Math.PI / 2 - 0.3, spread: 1.2, power: 12 });
  }, 650);
}

function tick(t: number): void {
  raf = 0;
  if (!ctx) return;
  const dt = Math.min(2.5, (t - last) / 16.67);
  last = t;
  ctx.clearRect(0, 0, W, H);
  const keep: Piece[] = [];
  for (const p of pieces) {
    p.life += dt;
    const drag = Math.pow(p.drag, dt);
    p.vx *= drag;
    p.vy = p.vy * drag + p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.wobble += p.wobbleV * dt;
    if (p.y > H + 40 || p.life > p.ttl || p.x < -60 || p.x > W + 60) continue;
    keep.push(p);
    const fade = p.life > p.ttl - 30 ? Math.max(0, (p.ttl - p.life) / 30) : 1;
    const sx = Math.cos(p.wobble);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === 0) {
      ctx.fillRect((-p.w / 2) * sx, -p.h / 2, p.w * sx, p.h);
    } else if (p.shape === 1) {
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(0.5, (p.w / 2) * Math.abs(sx)), p.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.w / 2, (-p.h / 4) * sx, p.w, (p.h / 2) * sx);
    }
    ctx.restore();
  }
  pieces = keep;
  if (pieces.length) {
    raf = requestAnimationFrame(tick);
  } else {
    ctx.clearRect(0, 0, W, H);
  }
}
