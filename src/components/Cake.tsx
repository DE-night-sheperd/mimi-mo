import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { cn } from "@/utils/cn";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Bow from "./Bow";
import { ArrowRightIcon, RefreshIcon, SparklesIcon, WindIcon } from "./icons";
import { celebrate } from "@/lib/confetti";
import { playBlow, playPuff } from "@/lib/audio";

const COUNT = 20;
const HOLD_MS = 1100;
const RING = 2 * Math.PI * 46;
const MID = (COUNT - 1) / 2;
/** centre-out order, like a real breath across the row */
const BLOW_ORDER = Array.from({ length: COUNT }, (_, i) => i).sort((a, b) => Math.abs(a - MID) - Math.abs(b - MID));

interface Candle {
  lit: boolean;
  smoke: boolean;
}

const freshCandles = (): Candle[] => Array.from({ length: COUNT }, () => ({ lit: true, smoke: false }));

const FLAG_COLORS = ["#f48fb1", "#e63950", "#5aa9e0", "#fbdce7", "#ffd27a"];
const FLAG_COUNT = 16;

/** A short string of party flags across the top of the stage. */
function Bunting() {
  return (
    <div className="pointer-events-none absolute inset-x-4 top-0 h-11" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 44" preserveAspectRatio="none">
        <path
          d="M0 5 Q50 25 100 5"
          fill="none"
          stroke="#3b2430"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          opacity="0.5"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-between">
        {Array.from({ length: FLAG_COUNT }, (_, i) => {
          const t = (i + 0.5) / FLAG_COUNT;
          return (
            <span
              key={i}
              className="bunting-flag block h-[18px] w-5 sm:h-5 sm:w-6"
              style={{
                transform: `translateY(${(5 + 40 * t * (1 - t)).toFixed(2)}px)`,
                background: FLAG_COLORS[i % FLAG_COLORS.length],
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function Cake() {
  const [candles, setCandles] = useState<Candle[]>(freshCandles);
  const [holding, setHolding] = useState(false);
  const [allOut, setAllOut] = useState(false);
  const [inView, setInView] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const holdBtnRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const hold = useRef({ active: false, done: false, value: 0, raf: 0, last: 0 });
  const timers = useRef<number[]>([]);
  const prevLit = useRef(COUNT);

  const litCount = candles.reduce((n, c) => n + (c.lit ? 1 : 0), 0);

  // only listen for the space bar while the cake is on screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.length) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(hold.current.raf);
    },
    [],
  );

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const snuff = useCallback((i: number) => {
    setCandles((prev) => (prev[i]?.lit ? prev.map((c, idx) => (idx === i ? { lit: false, smoke: true } : c)) : prev));
    later(() => setCandles((prev) => prev.map((c, idx) => (idx === i ? { ...c, smoke: false } : c))), 1500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const blowAll = useCallback(() => {
    playBlow();
    BLOW_ORDER.forEach((idx, k) => later(() => snuff(idx), 140 + k * 55));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snuff]);

  // all candles out → celebrate
  useEffect(() => {
    if (litCount !== 0 || allOut) return;
    setAllOut(true);
    later(() => {
      celebrate();
    }, 380);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [litCount, allOut]);

  // relighting re-arms the hold button
  useEffect(() => {
    if (litCount > prevLit.current) hold.current.done = false;
    prevLit.current = litCount;
  }, [litCount]);

  const relight = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    cancelAnimationFrame(hold.current.raf);
    hold.current = { active: false, done: false, value: 0, raf: 0, last: 0 };
    setHolding(false);
    if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING);
    setCandles(freshCandles());
    setAllOut(false);
  };

  const toggleCandle = (i: number) => {
    if (candles[i]?.lit) {
      playPuff();
      snuff(i);
    } else {
      setCandles((prev) => prev.map((c, idx) => (idx === i ? { lit: true, smoke: false } : c)));
      setAllOut(false);
    }
  };

  const startHold = useCallback(() => {
    const h = hold.current;
    if (h.active || h.done) return;
    h.active = true;
    h.last = performance.now();
    setHolding(true);
    const loop = (t: number) => {
      if (!h.active) return;
      h.value = Math.min(1, h.value + Math.min(64, t - h.last) / HOLD_MS);
      h.last = t;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING * (1 - h.value));
      if (h.value >= 1) {
        h.active = false;
        h.done = true;
        setHolding(false);
        blowAll();
        return;
      }
      h.raf = requestAnimationFrame(loop);
    };
    h.raf = requestAnimationFrame(loop);
  }, [blowAll]);

  const endHold = useCallback(() => {
    const h = hold.current;
    if (!h.active) return;
    h.active = false;
    cancelAnimationFrame(h.raf);
    setHolding(false);
    const decay = () => {
      if (h.active) return;
      h.value = Math.max(0, h.value - 0.05);
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING * (1 - h.value));
      if (h.value > 0) h.raf = requestAnimationFrame(decay);
    };
    h.raf = requestAnimationFrame(decay);
  }, []);

  // keyboard: hold Space
  useEffect(() => {
    if (!inView) return;
    const onDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el?.isContentEditable) return;
      if ((tag === "BUTTON" || tag === "A") && el !== holdBtnRef.current) return;
      e.preventDefault();
      if (!e.repeat) startHold();
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.code !== "Space" || !hold.current.active) return;
      e.preventDefault();
      endHold();
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      endHold();
    };
  }, [inView, startHold, endHold]);

  const onHoldPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    startHold();
  };

  return (
    <section id="cake" className="relative scroll-mt-16 overflow-hidden py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-[38%] h-[640px] -translate-y-1/2"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(244,143,177,0.16), rgba(244,143,177,0) 70%)" }}
        aria-hidden="true"
      />

      <div className="container-x">
        <SectionHeader
          index="03"
          kicker="Make a wish"
          align="center"
          title={
            <>
              Twenty candles. <em>One</em> breath.
            </>
          }
          intro={
            <>
              <span className="sm:hidden">
                Press and hold the button to blow them all out — or tap the candles one by one if you'd rather savour it.
              </span>
              <span className="hidden sm:inline">
                Hold the button — or hold the space bar — to blow them all out. Or tap the candles one by one if you'd
                rather savour it.
              </span>
            </>
          }
        />

        <Reveal className="mt-12" delay={100}>
          <div
            id="cake-stage"
            ref={stageRef}
            className="relative scroll-mt-24 overflow-hidden rounded-[28px] border border-line bg-paper-2 px-4 pb-8 pt-16 sm:px-8 sm:pt-[72px] md:pb-10"
          >
            <Bunting />
            {/* corner bows, like a wrapped present */}
            <Bow className="pointer-events-none absolute bottom-6 left-6 hidden w-16 -rotate-12 text-mimi md:block" />
            <Bow className="pointer-events-none absolute bottom-6 right-6 hidden w-16 rotate-12 text-mo md:block" />

            {/* candle-light glow, fades as they go out */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-80 transition-opacity duration-700"
              style={{
                opacity: litCount / COUNT,
                background: "radial-gradient(55% 70% at 50% 0%, rgba(249,207,95,0.42), rgba(249,207,95,0) 70%)",
              }}
              aria-hidden="true"
            />

            <div className="relative mx-auto w-full max-w-[600px]">
              {/* candles */}
              <div
                className={cn("candles relative z-10 -mb-1.5 mx-auto flex w-fit justify-center", holding && "is-blowing")}
                role="group"
                aria-label={`${litCount} of ${COUNT} candles lit`}
              >
                {candles.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleCandle(i)}
                    aria-pressed={!c.lit}
                    aria-label={`Candle ${i + 1} of ${COUNT}, ${c.lit ? "lit, tap to blow out" : "out, tap to relight"}`}
                    className={cn("candle", !c.lit && "is-out")}
                    style={{ "--accent": i % 2 === 0 ? "#f48fb1" : "#5aa9e0" } as CSSProperties}
                  >
                    <span className="stick" aria-hidden="true" />
                    <span className="wick" aria-hidden="true" />
                    <span className="flame-wrap" aria-hidden="true">
                      <i
                        className="flame"
                        style={{
                          animationDelay: `${-((i * 0.137) % 0.75)}s`,
                          animationDuration: `${0.62 + (i % 5) * 0.07}s`,
                        }}
                      />
                    </span>
                    {c.smoke && <span className="smoke" aria-hidden="true" />}
                  </button>
                ))}
              </div>

              {/* the cake: a small tier sitting on a big one, in the twins' colours */}
              <div className="relative">
                <div className="plate absolute inset-x-[-8px] bottom-[-12px]" aria-hidden="true" />

                {/* top tier — the bow tier */}
                <div className="relative z-[2] mx-auto w-[90%] sm:w-[80%] md:w-[70%]">
                  <div className="cake-surface" />
                  <div className="cake-body relative grid h-14 place-items-center rounded-b-md bg-[#fff1f5] sm:h-[72px]">
                    <div className="cake-drips" style={{ "--drip": "#fbdce7" } as CSSProperties} />
                    <Bow className="relative w-[72px] text-bow drop-shadow-[0_2px_0_rgba(59,36,48,0.15)] sm:w-[88px]" />
                  </div>
                  <div className="cake-ribbon" />
                </div>

                {/* bottom tier — the "20" tier */}
                <div className="relative -mt-1">
                  <div className="cake-surface" />
                  <div className="cake-body relative h-[92px] rounded-b-md bg-[#fbdce7] sm:h-[112px]">
                    <div className="cake-drips" style={{ "--drip": "#fff1f5" } as CSSProperties} />
                    <div className="sprinkles" />
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-2 sm:pb-2.5">
                      <span className="font-display text-[44px] font-extrabold leading-none text-bow-ink sm:text-[56px]">
                        20
                      </span>
                      <span className="mt-1 rounded-full bg-white/85 px-2.5 py-1 font-hand text-[16px] font-bold leading-none text-mimi-deep sm:text-[19px]">
                        mimi &amp; mo
                      </span>
                    </div>
                  </div>
                  <div className="cake-base" />
                </div>
              </div>
            </div>

            {/* controls / result — both states share a minimum height so nothing jumps */}
            <div className="relative mt-10 flex min-h-[176px] flex-col items-center justify-center gap-6 sm:min-h-[150px] sm:flex-row sm:gap-12 md:min-h-[190px]">
              {allOut ? (
                <div
                  className="anim-pop card w-full bg-paper/95 p-6 text-center sm:p-7 md:flex md:max-w-3xl md:items-center md:justify-between md:gap-8 md:text-left"
                  role="status"
                >
                  <div>
                    <p className="flex items-center justify-center gap-2 font-hand text-2xl leading-none text-mimi-deep md:justify-start">
                      <SparklesIcon size={18} />
                      wish made
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-ink md:text-[32px]">
                      Happy 20th, Mimi <span className="text-bow">&amp;</span> Mo.
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-ink-soft md:mx-0 md:max-w-md">
                      Twenty candles out, two whole decades in. Here's to the next one being even cuter.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap justify-center gap-3 md:mt-0 md:flex-col md:items-stretch">
                    <button type="button" onClick={relight} className="btn btn-primary">
                      <RefreshIcon size={16} />
                      Relight the candles
                    </button>
                    <a href="#song" className="btn btn-secondary">
                      Play their song <ArrowRightIcon size={16} />
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col items-center gap-3">
                    <button
                      ref={holdBtnRef}
                      type="button"
                      onPointerDown={onHoldPointerDown}
                      onPointerUp={endHold}
                      onPointerCancel={endHold}
                      onPointerLeave={endHold}
                      onContextMenu={(e) => e.preventDefault()}
                      onClick={(e) => {
                        // Enter on a focused button
                        if (e.detail === 0) blowAll();
                      }}
                      aria-label="Hold to blow out all the candles"
                      className={cn(
                        "hold-btn relative grid h-24 w-24 touch-none select-none place-items-center rounded-full bg-ink text-paper shadow-lift transition-[scale] duration-150 ease-out",
                        holding ? "scale-95" : "hover:scale-105",
                      )}
                    >
                      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(255 246 248 / 0.2)" strokeWidth="4" />
                        <circle
                          ref={ringRef}
                          cx="50"
                          cy="50"
                          r="46"
                          fill="none"
                          stroke="#e63950"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={RING}
                          strokeDashoffset={RING}
                        />
                      </svg>
                      <WindIcon
                        size={34}
                        className={cn("relative transition-transform duration-200", holding && "-skew-x-12 scale-110")}
                      />
                    </button>
                    <p className="text-sm font-bold text-ink" aria-live="polite">
                      {holding ? "Keep going…" : "Hold to blow"}
                    </p>
                    <p className="hidden text-xs text-ink-mute sm:block">or hold the space bar</p>
                  </div>

                  <div className="flex flex-col items-center sm:items-start">
                    <p className="text-xs font-bold uppercase tracking-[.16em] text-ink-mute">Candles lit</p>
                    <p className="mt-1 font-display text-5xl font-bold leading-none tabular-nums text-ink">
                      {litCount}
                      <span className="text-2xl font-medium text-ink-mute"> / {COUNT}</span>
                    </p>
                    <div className="mt-4 flex max-w-[200px] flex-wrap justify-center gap-1.5 sm:justify-start" aria-hidden="true">
                      {candles.map((c, i) => (
                        <span
                          key={i}
                          className={cn(
                            "h-2.5 w-2.5 rounded-full transition-colors duration-300",
                            c.lit ? "bg-bow" : "bg-paper-3",
                          )}
                        />
                      ))}
                    </div>
                    {litCount < COUNT && (
                      <button type="button" onClick={relight} className="btn btn-ghost mt-5 h-10 px-4 text-sm">
                        <RefreshIcon size={16} />
                        Relight all
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
