import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import Bow from "./Bow";
import { MusicIcon, MusicOffIcon } from "./icons";
import { isMuted, playPop, setMuted, subscribe } from "@/lib/audio";

const LINKS = [
  { id: "twins", label: "The twins" },
  { id: "timeline", label: "20 years" },
  { id: "cake", label: "Cake" },
  { id: "wishes", label: "Receipts" },
  { id: "song", label: "Their song" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [muted, setMutedState] = useState(isMuted());

  // header background + scroll spy share one throttled scroll listener.
  // The active section is simply the last one whose top has passed 40% of the viewport.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      const marker = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= marker) current = link.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => subscribe(setMutedState), []);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    if (!next) playPop();
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300",
        scrolled || open ? "bg-paper/88 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#top" className="group flex items-center gap-3" aria-label="Mimi and Mo, back to top">
          <Bow
            className="w-9 text-bow transition-transform duration-300 ease-out group-hover:rotate-6"
            inner="rgba(255,255,255,0.35)"
          />
          <span className="font-display text-[22px] font-bold leading-none text-ink">
            Mimi <span className="text-bow">&amp;</span> Mo
          </span>
          <span className="hidden rounded-full bg-ink px-2.5 py-1 text-xs font-extrabold uppercase leading-none tracking-[.14em] text-paper sm:inline-block">
            turn 20
          </span>
        </a>

        <div className="flex items-center gap-2">
          <ul className="mr-1 hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-bold transition-colors duration-200",
                    active === link.id ? "bg-white text-bow-ink shadow-soft" : "text-ink-soft hover:bg-white/70 hover:text-ink",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleSound}
            className="btn btn-ghost h-10 gap-2 px-3.5 text-sm"
            aria-pressed={!muted}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            title={muted ? "Sound is off" : "Sound is on"}
          >
            {muted ? <MusicOffIcon size={18} /> : <MusicIcon size={18} />}
            <span className="hidden sm:inline">{muted ? "Sound off" : "Sound on"}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="btn btn-ghost h-10 w-10 p-0 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-[14px] w-5" aria-hidden="true">
              <span
                className={cn(
                  "absolute left-0 top-0 block h-0.5 w-5 rounded bg-ink transition-transform duration-200",
                  open && "translate-y-[6px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[6px] block h-0.5 w-5 rounded bg-ink transition-opacity duration-200",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-3 block h-0.5 w-5 rounded bg-ink transition-transform duration-200",
                  open && "-translate-y-[6px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper/95 backdrop-blur-md md:hidden">
          <ul className="container-x flex flex-col py-3">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-xl px-3 py-3 text-base font-bold transition-colors hover:bg-white/80",
                    active === link.id ? "text-bow-ink" : "text-ink",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
