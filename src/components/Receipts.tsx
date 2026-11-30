import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import Reveal from "./Reveal";
import Bow from "./Bow";
import { RefreshIcon, SparklesIcon } from "./icons";
import { burst, prefersReducedMotion } from "@/lib/confetti";
import { playPop } from "@/lib/audio";

interface Lie {
  quote: string;
  speaker: "Mimi" | "Mo" | "both";
}

const LIES: Lie[] = [
  { quote: "I'm 24 so we took a gap year", speaker: "both" },
  { quote: "One thing about me I'll always tell you the truth", speaker: "both" },
  { quote: "Ohh my word, I didn't cook", speaker: "Mo" },
  { quote: "Ohh by the way I don't eat meat so don't judge my food", speaker: "Mimi" },
  { quote: "Do I look like I'll ever lie to you", speaker: "both" },
  { quote: "I'll have to consult with the snacks manager first", speaker: "Mimi" },
];

const speakerTone = {
  Mimi: { chip: "bg-mimi-soft text-mimi-deep", marker: "bg-mimi", label: "— Mimi" },
  Mo: { chip: "bg-mo-soft text-mo-deep", marker: "bg-mo", label: "— Mo" },
  both: { chip: "bg-bow-soft text-bow-deep", marker: "bg-bow", label: "— both, allegedly" },
} as const;

function pickOrder(seed = Date.now()): number[] {
  const n = LIES.length;
  const arr = Array.from({ length: n }, (_, i) => i);
  // simple Fisher-Yates
  let s = seed >>> 0;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Receipts() {
  const [order, setOrder] = useState<number[]>(() => pickOrder());
  const [spinning, setSpinning] = useState(false);

  const reshuffle = () => {
    setOrder(pickOrder(Date.now()));
    setSpinning(true);
    playPop();
    if (!prefersReducedMotion()) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      burst(vw / 2, vh * 0.45, { count: 54, power: 8, spread: Math.PI * 1.4 });
    }
    window.setTimeout(() => setSpinning(false), 520);
  };

  // tiny bit of variety on the polaroid rotations based on index order so they re-tilt
  useEffect(() => {
    // nothing else to do — rerender is enough
  }, [order]);

  return (
    <section id="wishes" className="scroll-mt-16 border-y border-line bg-paper-2/75 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <Reveal delay={0} className="max-w-2xl">
            <p className="kicker">
              <span className="tabular-nums text-bow-deep">04</span>
              <span aria-hidden="true">—</span>
              Receipts
            </p>
            <h2 className="mt-4 text-balance font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.08] text-ink">
              The lies they've been feeding me <span className="text-bow">🤣</span>
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
              Twenty years, zero consistency. Collect them all. Click the bow to reshuffle the order if they try to
              rewrite history at the table.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <button type="button" onClick={reshuffle} className="btn btn-primary">
              <RefreshIcon size={16} className={cn("transition-transform", spinning && "rotate-180")} />
              Shuffle the lies
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {order.map((idx, position) => {
            const lie = LIES[idx];
            const tone = speakerTone[lie.speaker];
            const tilt = [-2.2, 1.4, -0.8, 2.0, -1.6, 1.0][position % 6];
            return (
              <Reveal key={`${idx}-${order.join(",")}`} delay={position * 60}>
                <article
                  className="relative mx-auto flex h-full w-full max-w-[380px] flex-col rounded-[22px] border border-line bg-white/85 p-6 shadow-soft transition-[translate,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:shadow-lift md:p-7"
                  style={{ transform: `rotate(${tilt}deg)` }}
                >
                  {/* tape */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-7 w-20 -translate-x-1/2 rotate-[-2deg] rounded-[2px] bg-bow/80 shadow-[0_3px_4px_rgba(59,36,48,0.18)]"
                  />
                  <Bow className="absolute -right-5 -top-5 w-16 -rotate-12 text-bow drop-shadow-[0_4px_8px_rgba(59,36,48,0.25)]" />

                  <span className={cn("self-start rounded-full px-2.5 py-1 text-xs font-extrabold uppercase leading-none tracking-[.12em]", tone.chip)}>
                    lie #{String(idx + 1).padStart(2, "0")}
                  </span>

                  <p className="mt-5 font-display text-[22px] font-bold leading-snug text-ink">“{lie.quote}”</p>

                  <footer className="mt-auto flex items-center justify-between gap-3 pt-8">
                    <div className="flex items-center gap-2">
                      <span className={cn("h-3 w-3 rounded-full", tone.marker)} aria-hidden="true" />
                      <span className="font-hand text-[22px] leading-none text-ink-soft">{tone.label}</span>
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-[.18em] text-ink-mute">
                      filed {new Date().getFullYear()}
                    </span>
                  </footer>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 flex justify-center" delay={120}>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-bold text-ink-soft">
            <SparklesIcon size={16} className="text-bow" />
            If either of them denies saying these, that's another lie.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
