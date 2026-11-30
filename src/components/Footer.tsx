import { cn } from "@/utils/cn";
import { BIRTH_YEAR } from "@/lib/dates";
import { ArrowUpIcon, FlameIcon, KittyIcon, MusicIcon } from "./icons";
import Bow from "./Bow";

/** A little kitty peeking over the top gift — drawn inline. */
function PeekingKitty() {
  return (
    <svg viewBox="0 0 80 60" className="relative z-0 -mb-4 w-[110px]" aria-hidden="true">
      <path d="M16 28L11 6l23 10z" fill="#fff" />
      <path d="M64 28l5-22-23 10z" fill="#fff" />
      <path d="M19 24l-3-13 14 6z" fill="#f9c6d4" />
      <path d="M61 24l3-13-14 6z" fill="#f9c6d4" />
      <ellipse cx="40" cy="36" rx="29" ry="24" fill="#fff" />
      <path d="M6 34h12M6 40h12M62 34h12M62 40h12" stroke="#3b2430" strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
      <circle cx="31" cy="36" r="2.6" fill="#3b2430" />
      <circle cx="49" cy="36" r="2.6" fill="#3b2430" />
      <circle cx="22" cy="42" r="4" fill="#fbd0dc" />
      <circle cx="58" cy="42" r="4" fill="#fbd0dc" />
      <path d="M35 43q2.500 3 5 0q2.500 3 5 0" fill="none" stroke="#3b2430" strokeWidth="1.8" strokeLinecap="round" />
      <g transform="translate(34 -1) scale(0.3)" fill="#e63950">
        <path d="M68 45C60 30 40 12 22 14 10 16 8 34 12 45 8 56 10 74 22 76 40 78 60 60 68 45Z" />
        <path d="M72 45C80 30 100 12 118 14 130 16 132 34 128 45 132 56 130 74 118 76 100 78 80 60 72 45Z" />
        <rect x="52" y="25" width="36" height="40" rx="11" />
      </g>
    </svg>
  );
}

const BOXES = [
  { bg: "bg-mimi", w: "w-[250px]", h: "h-[92px]", bow: "text-bow", bw: "w-[68px]" },
  { bg: "bg-mo", w: "w-[190px]", h: "h-[82px]", bow: "text-bow", bw: "w-[62px]" },
  { bg: "bg-bow", w: "w-[130px]", h: "h-[70px]", bow: "text-mimi", bw: "w-[56px]" },
];

function GiftStack() {
  return (
    <div className="relative mx-auto w-[min(100%,360px)]">
      <div
        className="absolute inset-0 -rotate-3 rounded-[36px] border border-paper/15"
        style={{ translate: "-12px 12px" }}
        aria-hidden="true"
      />
      <figure
        className="relative aspect-square rotate-2 overflow-hidden rounded-[36px] border-[6px] border-paper/15 bg-[#fde4ec] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
        role="img"
        aria-label="A little kitty peeking over a stack of three gifts tied with bows"
      >
        <div className="sprinkles opacity-70" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-6">
          <PeekingKitty />
          {BOXES.map((b, i) => (
            <div
              key={b.bg}
              className={cn(
                "relative rounded-lg shadow-[inset_0_-12px_16px_-10px_rgba(59,36,48,0.4)]",
                b.bg,
                b.w,
                b.h,
                i > 0 && "-mt-1",
              )}
              style={{ zIndex: 10 - i }}
              aria-hidden="true"
            >
              <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-white/85" />
              <span className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-white/85" />
              <Bow
                className={cn(
                  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_2px_0_rgba(59,36,48,0.18)]",
                  b.bow,
                  b.bw,
                )}
              />
            </div>
          ))}
        </div>
      </figure>

      <Bow className="anim-wiggle absolute -left-2 -top-5 w-[130px] -rotate-12 cursor-default text-bow drop-shadow-[0_10px_16px_rgba(0,0,0,0.35)] md:-left-12">
        <span className="font-display text-[18px] font-extrabold leading-none text-white">× 2</span>
      </Bow>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="closing" className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x grid items-center gap-14 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <div className="md:col-span-7">
          <p className="kicker text-paper/70">
            <span>One last thing</span>
          </p>
          <h2 className="mt-5 font-display text-[clamp(44px,7vw,88px)] font-bold leading-[0.98] tracking-[-0.01em]">
            Happy 20th,
            <br />
            Mimi <span className="text-mimi">&amp;</span> Mo.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
            Twenty years of sharing a birthday, a cake, a Hello Kitty collection with its own shelf and about half of
            every sentence. Here's to the next twenty — may it be twice as cute.
          </p>
          <p className="mt-6 origin-left -rotate-1 font-hand text-3xl leading-tight text-mimi-soft">purr-fect at twenty.</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#cake-stage" className="btn bg-paper text-ink hover:bg-white">
              <FlameIcon size={16} />
              Relight the candles
            </a>
            <a href="#song" className="btn border-paper/40 text-paper hover:border-paper hover:bg-paper/10">
              <MusicIcon size={16} />
              Their song
            </a>
            <a href="#wishes" className="btn border-paper/40 text-paper hover:border-paper hover:bg-paper/10">
              The receipts
            </a>
            <a href="#top" className="btn border-paper/40 text-paper hover:border-paper hover:bg-paper/10">
              Back to the top
              <ArrowUpIcon size={16} />
            </a>
          </div>
        </div>

        <div className="md:col-span-5">
          <GiftStack />
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-paper/70 sm:flex-row">
          <p>Made with love for Mimi &amp; Mo · est. {BIRTH_YEAR}</p>
          <p className="flex items-center gap-2">
            <KittyIcon size={16} className="text-mimi" />
            two kitties, one birthday · {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
