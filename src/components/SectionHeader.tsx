import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import Reveal from "./Reveal";

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  index,
  kicker,
  title,
  intro,
  align = "left",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <p className={cn("kicker", centered && "justify-center")}>
        <span className="tabular-nums text-bow-deep">{index}</span>
        <span aria-hidden="true">—</span>
        {kicker}
      </p>
      <h2 className="mt-4 text-balance font-display text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.08] tracking-normal text-ink [&_em]:not-italic [&_em]:text-bow-ink">
        {title}
      </h2>
      {intro && <p className="mt-5 text-[17px] leading-relaxed text-ink-soft md:text-lg">{intro}</p>}
    </Reveal>
  );
}
