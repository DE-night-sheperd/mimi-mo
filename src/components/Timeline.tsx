import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/utils/cn";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { ChevronLeftIcon, ChevronRightIcon, SparklesIcon } from "./icons";
import { BIRTH_YEAR } from "@/lib/dates";

const EVENTS = [
  { age: 0, title: "The two-for-one deal", text: "Arrived as a pair. The world was notified shortly afterwards and has not quite recovered." },
  { age: 1, title: "First cake(s)", text: "One to smash, one to actually eat. A tradition is quietly born." },
  { age: 3, title: "First words, part two", text: "Learned to say each other's names before their own. Allegedly. Proudly." },
  { age: 5, title: "Matching backpacks", text: "First day of school, matching Hello Kitty backpacks, coordinated by forces far beyond their control." },
  { age: 7, title: "Tooth fairy, double billing", text: "Forty baby teeth between them. The fairy had to take out a small loan." },
  { age: 10, title: "Double digits", text: "Ten and ten. Officially double trouble, unofficially delightful. Matching Hello Kitty watches to mark the occasion." },
  { age: 13, title: "Teenagers", text: "Officially teenagers, officially dramatic. Still sharing a birthday, a cake and a plush shelf that groaned under the weight." },
  { age: 16, title: "Sweet sixteen × 2", text: "Two parties, one guest list, one extremely tired cake. The kitties got their own table." },
  { age: 18, title: "Adults (allegedly)", text: "Grown-ups now, according to the paperwork. Still own the plushies. The plushies stay." },
  { age: 19, title: "The last “-teen”", text: "A quiet final lap before the big one. Still the best double act in town." },
  { age: 20, title: "Today: twenty", text: "Finally as old as the number of candles. Happy birthday, Mimi & Mo — the best is still coming." },
];

export default function Timeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const drag = useRef({ down: false, moved: false, startX: 0, startLeft: 0 });
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(0.4);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft >= max - 4);
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
      setVisible(el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1);
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        measure();
      });
    };

    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const scrollByCards = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const step = (first ? first.offsetWidth : 280) + 20;
    el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { down: true, moved: false, startX: e.clientX, startLeft: e.currentTarget.scrollLeft };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* capture is best-effort */
      }
    }
    if (d.moved) e.currentTarget.scrollLeft = d.startLeft - dx;
  };

  const endDrag = () => {
    if (drag.current.moved) setDragging(false);
    drag.current.down = false;
  };

  return (
    <section id="timeline" className="scroll-mt-16 border-y border-line bg-paper-2/75 py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <SectionHeader
            index="02"
            kicker="Twenty years"
            title={
              <>
                Two decades, one <em>birthday.</em>
              </>
            }
            intro={`Eleven moments from a two-for-one arrival in ${BIRTH_YEAR} to today — a very brief history of the best double act we know.`}
          />

          <Reveal className="flex items-center gap-4" delay={150}>
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-paper-3 md:w-40" aria-hidden="true">
              <div
                className="h-full rounded-full bg-ink"
                style={{ width: `${visible * 100}%`, marginLeft: `${progress * (1 - visible) * 100}%` }}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollByCards(-1)}
                disabled={atStart}
                className="btn btn-ghost h-11 w-11 p-0"
                aria-label="Earlier years"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards(1)}
                disabled={atEnd}
                className="btn btn-ghost h-11 w-11 p-0"
                aria-label="Later years"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-12" delay={100}>
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={cn(
            "no-scrollbar timeline-track relative flex gap-5 overflow-x-auto pb-8 pt-2",
            dragging ? "cursor-grabbing select-none snap-none" : "cursor-grab snap-x snap-mandatory",
          )}
        >
          {EVENTS.map((ev, i) => {
            const today = ev.age === 20;
            return (
              <article
                key={ev.age}
                className={cn(
                  "relative flex w-[260px] shrink-0 snap-start flex-col rounded-card border p-6 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1 md:w-[300px] md:p-7",
                  today
                    ? "border-ink bg-ink text-paper shadow-lift"
                    : "border-line bg-white/75 text-ink shadow-soft hover:shadow-lift",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn("font-display text-[36px] font-bold leading-none tabular-nums", today ? "text-mimi" : "text-ink")}
                  >
                    {BIRTH_YEAR + ev.age}
                  </span>
                  <span
                    className={cn(
                      "mt-1 rounded-full px-2.5 py-1 text-xs font-extrabold uppercase leading-none tracking-[.12em]",
                      today
                        ? "bg-mimi text-ink"
                        : i % 2
                          ? "bg-mo-soft text-mo-deep"
                          : "bg-mimi-soft text-mimi-deep",
                    )}
                  >
                    {today ? "Today" : `Age ${ev.age}`}
                  </span>
                </div>

                {/* year marker line */}
                <div className={cn("mt-5 flex items-center gap-2", today ? "text-mimi" : "text-ink-mute")} aria-hidden="true">
                  <span className={cn("h-2.5 w-2.5 rounded-full", today ? "bg-mimi" : i % 2 ? "bg-mo" : "bg-mimi")} />
                  <span className={cn("h-px flex-1", today ? "bg-paper/25" : "bg-line")} />
                </div>

                <h3 className={cn("mt-4 font-display text-2xl font-bold leading-tight", today ? "text-paper" : "text-ink")}>
                  {ev.title}
                </h3>
                <p className={cn("mt-2 text-[15px] leading-relaxed", today ? "text-paper/80" : "text-ink-soft")}>{ev.text}</p>

                {today && <SparklesIcon size={20} className="anim-twinkle absolute bottom-6 right-6 text-mimi" />}
              </article>
            );
          })}
        </div>
      </Reveal>

      <p className="container-x -mt-2 text-sm font-bold text-ink-mute md:hidden">Swipe to travel through time →</p>
    </section>
  );
}
