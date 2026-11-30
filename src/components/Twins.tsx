import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { cn } from "@/utils/cn";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Bow from "./Bow";
import { HeartFilledIcon } from "./icons";
import { playPop } from "@/lib/audio";
import { burst } from "@/lib/confetti";
import { BIRTH_YEAR } from "@/lib/dates";
import { loadJSON, saveJSON } from "@/lib/storage";
import kittiesImg from "@/assets/kitty-pair.jpg";

type Side = "mimi" | "mo";

interface Profile {
  name: string;
  half: string;
  blurb: string;
  stats: [string, string][];
}

const PROFILES: Record<Side, Profile> = {
  mimi: {
    name: "Mimi",
    half: "Twin A · the Mi",
    blurb:
      "Half of the duo, all of the sparkle. Starts the singing, remembers every inside joke and owns a Hello Kitty bow for every possible occasion.",
    stats: [
      ["Shared birthdays", "20 / 20"],
      ["Bows in rotation", "a lot"],
      ["Kitty plush shelf", "at capacity"],
      ["Cake rights", "50%, non-negotiable"],
    ],
  },
  mo: {
    name: "Mo",
    half: "Twin B · the Mo",
    blurb:
      "The other half of the whole. Lights the candles, swears they aren't emotional and has carried the same Hello Kitty keychain since age six.",
    stats: [
      ["Shared birthdays", "20 / 20"],
      ["Candle duty", "self-appointed"],
      ["Lucky kitty keychain", "since age 6"],
      ["Denies crying", "every single year"],
    ],
  },
};

const BASE_HEARTS = 124;
const HEART_KEY = "mm20.hearts";
const MIMI_CONFETTI = ["#f48fb1", "#fbdce7", "#e63950"];
const MO_CONFETTI = ["#5aa9e0", "#d9ecfa", "#e63950"];

interface HeartFx {
  id: string;
  x: number;
  delay: number;
  size: number;
}

function readHearts(): { mimi: number; mo: number } {
  const v = loadJSON<{ mimi?: unknown; mo?: unknown }>(HEART_KEY, {});
  return {
    mimi: Number.isFinite(Number(v?.mimi)) ? Number(v.mimi) : 0,
    mo: Number.isFinite(Number(v?.mo)) ? Number(v.mo) : 0,
  };
}

export default function Twins() {
  const [extra, setExtra] = useState(readHearts);
  useEffect(() => saveJSON(HEART_KEY, extra), [extra]);

  const totals = { mimi: BASE_HEARTS + extra.mimi, mo: BASE_HEARTS + extra.mo };
  const mimiPct = Math.round((totals.mimi / (totals.mimi + totals.mo)) * 100);

  const sendLove = (side: Side, e: MouseEvent<HTMLButtonElement>) => {
    setExtra((x) => ({ ...x, [side]: x[side] + 1 }));
    playPop();
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, {
      count: 16,
      power: 5.5,
      spread: Math.PI * 1.1,
      colors: side === "mimi" ? MIMI_CONFETTI : MO_CONFETTI,
    });
  };

  return (
    <section id="twins" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          index="01"
          kicker="Two of a kind"
          title={
            <>
              Meet the birthday <em>duo.</em>
            </>
          }
          intro={`Two people, one birthday, ${BIRTH_YEAR} vintage and one shared Hello Kitty obsession. Send a little love to each half — it's their day, twice over.`}
        />

        <div className="relative mt-12 grid gap-6 md:grid-cols-2 md:gap-10">
          <TwinCard side="mimi" hearts={totals.mimi} onLove={sendLove} />
          <TwinCard side="mo" hearts={totals.mo} onLove={sendLove} />
          <div
            className="absolute left-1/2 top-[38%] hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-paper font-display text-2xl text-bow shadow-soft md:grid"
            aria-hidden="true"
          >
            &amp;
          </div>
        </div>

        {/* twin-o-meter */}
        <Reveal className="mt-8 md:mt-10">
          <div className="card p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl font-bold text-ink">The twin-o-meter</h3>
              <p className="text-sm tabular-nums text-ink-soft">
                Love so far: Mimi {mimiPct}% · Mo {100 - mimiPct}%
                {mimiPct === 50 && " — a tie. On brand."}
              </p>
            </div>
            <div
              className="mt-5 flex h-4 overflow-hidden rounded-full bg-paper-3"
              role="img"
              aria-label={`Love sent so far: Mimi ${mimiPct} percent, Mo ${100 - mimiPct} percent`}
            >
              <div className="h-full bg-mimi transition-[width] duration-500 ease-out" style={{ width: `${mimiPct}%` }} />
              <div className="h-full flex-1 bg-mo" />
            </div>
            <div className="mt-3 flex justify-between text-xs font-bold uppercase tracking-[.14em]">
              <span className="text-mimi-deep">Mimi · {totals.mimi}</span>
              <span className="text-mo-deep">Mo · {totals.mo}</span>
            </div>
          </div>
        </Reveal>

        {/* polaroid */}
        <Reveal className="mt-16 flex justify-center" delay={100}>
          <figure className="relative w-[min(100%,340px)] -rotate-2 bg-white p-3 pb-4 shadow-lift transition-transform duration-300 ease-out hover:rotate-0">
            <Bow className="absolute -top-5 left-1/2 w-20 -translate-x-1/2 -rotate-3 text-bow drop-shadow-[0_3px_4px_rgba(59,36,48,0.2)]" />
            <div className="aspect-square overflow-hidden bg-[#fde4ec]">
              <img
                src={kittiesImg}
                alt="Kawaii illustration of two kittens cheek to cheek, one with a pink bow and one with a blue bow"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="mt-3 text-center font-hand text-2xl leading-tight text-ink">
              two kitties, one birthday, twenty years
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

interface TwinCardProps {
  side: Side;
  hearts: number;
  onLove: (side: Side, e: MouseEvent<HTMLButtonElement>) => void;
}

function TwinCard({ side, hearts, onLove }: TwinCardProps) {
  const p = PROFILES[side];
  const isMimi = side === "mimi";
  const [fx, setFx] = useState<HeartFx[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    },
    [],
  );

  const handleLove = (e: MouseEvent<HTMLButtonElement>) => {
    onLove(side, e);
    const stamp = Date.now();
    const batch: HeartFx[] = [0, 1, 2].map((k) => ({
      id: `${stamp}-${k}`,
      x: -24 + k * 24 + (Math.random() - 0.5) * 12,
      delay: k * 90,
      size: 16 + k * 5,
    }));
    setFx((list) => [...list.slice(-8), ...batch]);
    const t = window.setTimeout(() => {
      setFx((list) => list.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 1450);
    timers.current.push(t);
  };

  const tone = isMimi
    ? {
        text: "text-mimi-deep",
        tile: "bg-mimi",
        border: "border-mimi/40",
        leader: "border-mimi/60",
        button: "bg-mimi-deep hover:bg-[#a82f5c]",
        heart: "text-mimi",
      }
    : {
        text: "text-mo-deep",
        tile: "bg-mo",
        border: "border-mo/40",
        leader: "border-mo/60",
        button: "bg-mo-deep hover:bg-[#1d5f91]",
        heart: "text-mo",
      };

  return (
    <Reveal delay={isMimi ? 0 : 120} className="h-full">
      <article
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-card border bg-white/70 p-7 shadow-soft transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift md:p-9",
          tone.border,
        )}
      >
        <div
          className={cn("pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full", isMimi ? "stripes-mimi" : "dots-mo")}
          aria-hidden="true"
        />

        <header className="relative flex items-center gap-4">
          <div className="relative">
            <div
              className={cn(
                "grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-display text-[40px] font-bold leading-none text-white shadow-soft md:h-[72px] md:w-[72px]",
                tone.tile,
              )}
              aria-hidden="true"
            >
              M
            </div>
            <Bow className="absolute -left-3 -top-3 w-11 text-bow" />
          </div>
          <div>
            <p className={cn("text-xs font-extrabold uppercase tracking-[.16em]", tone.text)}>{p.half}</p>
            <h3 className="mt-1 font-display text-[40px] font-bold leading-none text-ink">{p.name}</h3>
          </div>
        </header>

        <p className="relative mt-6 text-base leading-relaxed text-ink-soft">{p.blurb}</p>

        <dl className="relative mt-6 space-y-3">
          {p.stats.map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-2 text-sm">
              <dt className="text-ink-soft">{k}</dt>
              <span className={cn("min-w-4 flex-1 border-b border-dotted", tone.leader)} aria-hidden="true" />
              <dd className="text-right font-bold tabular-nums text-ink">{v}</dd>
            </div>
          ))}
        </dl>

        <footer className="relative mt-auto flex items-center justify-between gap-4 pt-8">
          <div className="relative inline-flex">
            <button
              type="button"
              onClick={handleLove}
              className={cn("btn h-11 px-4 text-sm text-white active:scale-95", tone.button)}
              aria-label={`Send love to ${p.name}`}
            >
              <HeartFilledIcon size={16} />
              Send love
            </button>
            <span className="pointer-events-none absolute inset-x-0 bottom-full h-28" aria-hidden="true">
              {fx.map((h) => (
                <span
                  key={h.id}
                  className="anim-heart absolute bottom-0 left-1/2"
                  style={{ "--hx": `${h.x}px`, animationDelay: `${h.delay}ms` } as CSSProperties}
                >
                  <HeartFilledIcon size={h.size} className={tone.heart} />
                </span>
              ))}
            </span>
          </div>
          <p className="text-sm text-ink-soft">
            <span className="font-display text-2xl font-bold tabular-nums text-ink">{hearts.toLocaleString("en-US")}</span>{" "}
            loves sent
          </p>
        </footer>
      </article>
    </Reveal>
  );
}
