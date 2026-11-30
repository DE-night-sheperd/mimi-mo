import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { BIRTH_YEAR, getTwinDuration } from "@/lib/dates";
import AmbientConfetti from "./AmbientConfetti";
import Bow from "./Bow";
import { ArrowDownIcon, FlameIcon, PawIcon } from "./icons";
import heroImg from "@/assets/hero-kitties.jpg";

function useTwinClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return getTwinDuration(now);
}

const fmt = (n: number) => n.toLocaleString("en-US");

const PAWS = [
  "left-[5%] top-[24%] text-mimi/45 -rotate-[18deg]",
  "left-[46%] top-[11%] text-mo/45 rotate-[14deg]",
  "left-[54%] bottom-[16%] text-mimi/40 rotate-[24deg]",
  "left-[2%] bottom-[10%] text-mo/40 -rotate-[8deg]",
];

/** Round "stamp" sticker with text set on a circle. */
function Stamp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("text-ink drop-shadow-[0_10px_16px_rgba(59,36,48,0.2)]", className)}
      aria-hidden="true"
    >
      <defs>
        <path id="stamp-ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#fff6f8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3.5" />
      <text
        fontSize="10"
        fontWeight="800"
        letterSpacing="2.2"
        fill="currentColor"
        fontFamily="'Nunito', 'Helvetica Neue', Arial, sans-serif"
      >
        <textPath href="#stamp-ring">{"HAPPY 20TH BIRTHDAY · MIMI & MO · "}</textPath>
      </text>
      <text
        x="60"
        y="62"
        textAnchor="middle"
        fontFamily="'Baloo 2', 'Fredoka', sans-serif"
        fontSize="30"
        fontWeight="800"
        fill="#c8203a"
      >
        20
      </text>
      <text x="60" y="76" textAnchor="middle" fontFamily="'Caveat', cursive" fontSize="15" fill="#c23a6c">
        purr-fect twenty
      </text>
    </svg>
  );
}

export default function Hero() {
  const d = useTwinClock();
  const stats = [
    { label: "days", value: d.days },
    { label: "hours", value: d.hours },
    { label: "minutes", value: d.minutes },
    { label: "seconds", value: d.seconds },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-28"
    >
      <AmbientConfetti />

      {/* scattered paw prints */}
      {PAWS.map((pos, i) => (
        <PawIcon
          key={pos}
          size={[26, 20, 22, 18][i]}
          className={cn("pointer-events-none absolute hidden sm:block", pos)}
        />
      ))}

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="anim-fade-up inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-white/70 px-4 py-2 text-[13px] font-bold text-ink-soft">
            <Bow className="w-6 text-bow" inner="rgba(255,255,255,0.35)" />
            Est. {BIRTH_YEAR}
            <span className="text-ink-mute" aria-hidden="true">
              ·
            </span>
            twins
            <span className="text-ink-mute" aria-hidden="true">
              ·
            </span>
            Hello Kitty super-fans
          </p>

          <h1
            className="anim-fade-up mt-6 font-display text-[clamp(52px,14vw,88px)] font-bold leading-[0.95] tracking-[-0.01em] text-ink md:text-[clamp(64px,9.2vw,120px)]"
            style={{ animationDelay: "80ms" }}
          >
            Mimi <span className="text-bow">&amp;</span> Mo
          </h1>

          <p
            className="anim-fade-up mt-3 font-display text-[clamp(26px,3.4vw,42px)] font-medium leading-tight text-ink-soft"
            style={{ animationDelay: "160ms" }}
          >
            turn <em className="not-italic text-bow">twenty</em> today.
          </p>

          <div className="anim-fade-up mt-6 flex items-start gap-2" style={{ animationDelay: "240ms" }}>
            <svg
              className="mt-1.5 h-9 w-10 shrink-0 text-ink-mute"
              viewBox="0 0 48 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M45 34C38 20 28 11 9 8" />
              <path d="M19 3L9 8l5 10" />
            </svg>
            <p className="-rotate-2 origin-left font-hand text-2xl leading-tight text-mimi-deep sm:text-[28px]">
              both of them — same day, two cakes, too many bows
            </p>
          </div>

          {/* live clock: how long they've been twins */}
          <div className="anim-fade-up card mt-10 max-w-[540px] p-5 md:p-6" style={{ animationDelay: "320ms" }}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-ink-mute">Twins for</p>
              <p className="font-hand text-xl leading-none text-mimi-deep">and counting…</p>
            </div>
            <div className="mt-4 grid grid-cols-4 divide-x divide-line">
              {stats.map((s) => (
                <div key={s.label} className="px-2 text-center first:pl-0 last:pr-0">
                  <p className="font-display text-[clamp(22px,3.6vw,34px)] font-bold leading-none tabular-nums text-ink">
                    {fmt(s.value)}
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[.12em] text-ink-mute">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="anim-fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: "400ms" }}>
            <a href="#cake-stage" className="btn btn-primary">
              <FlameIcon size={18} />
              Blow out the candles
            </a>
            <a href="#wishes" className="btn btn-secondary">
              See the receipts
            </a>
          </div>
        </div>

        <div className="anim-fade-up relative lg:col-span-5" style={{ animationDelay: "240ms" }}>
          <div className="relative mx-auto w-[min(100%,380px)]">
            {/* flat paper sun, anchored to the print so it travels with it on wide screens */}
            <div
              className="pointer-events-none absolute -right-10 -top-8 h-[300px] w-[300px] rounded-full bg-mimi-soft/80 md:-right-24 md:-top-12 md:h-[520px] md:w-[520px]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 -rotate-3 rounded-[36px] bg-mo-soft"
              style={{ translate: "12px 12px" }}
              aria-hidden="true"
            />
            <figure className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-[36px] border-[6px] border-white bg-[#fde4ec] shadow-lift">
              <img
                src={heroImg}
                alt="Kawaii illustration of two cute kittens with bows, each behind a small birthday cake with lit candles"
                className="h-full w-full object-cover"
                width={768}
                height={1568}
                decoding="async"
              />
            </figure>

            <Bow className="anim-wiggle absolute -left-3 top-[12%] w-[164px] -rotate-12 cursor-default text-bow drop-shadow-[0_10px_16px_rgba(59,36,48,0.22)] md:-left-14">
              <span className="font-display text-[26px] font-extrabold leading-none text-white">20</span>
            </Bow>

            <Stamp className="absolute -right-2 bottom-[8%] h-28 w-28 md:-right-8" />
          </div>
        </div>
      </div>

      <a
        href="#twins"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-bold uppercase tracking-[.18em] text-ink-mute transition-colors duration-200 hover:text-ink lg:flex"
      >
        scroll
        <ArrowDownIcon size={16} className="anim-bob" />
      </a>
    </section>
  );
}
