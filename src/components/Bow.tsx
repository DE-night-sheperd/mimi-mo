import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface BowProps {
  className?: string;
  /** rendered inside the knot (e.g. "20") */
  children?: ReactNode;
  /** colour of the inner loop highlights */
  inner?: string;
}

/** Ribbon bow — the site's signature mark. Sizing: pass a width class; height follows 140:90. */
export default function Bow({ className, children, inner = "rgba(255,255,255,0.28)" }: BowProps) {
  return (
    <div className={cn("relative aspect-[140/90]", className)} aria-hidden={children ? undefined : true}>
      <svg viewBox="0 0 140 90" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <path
          d="M68 45C60 30 40 12 22 14 10 16 8 34 12 45 8 56 10 74 22 76 40 78 60 60 68 45Z"
          fill="currentColor"
        />
        <path
          d="M72 45C80 30 100 12 118 14 130 16 132 34 128 45 132 56 130 74 118 76 100 78 80 60 72 45Z"
          fill="currentColor"
        />
        <path d="M66 45C58 36 44 24 30 26 22 28 20 38 22 45 20 52 22 62 30 64 44 66 58 54 66 45Z" fill={inner} />
        <path d="M74 45C82 36 96 24 110 26 118 28 120 38 118 45 120 52 118 62 110 64 96 66 82 54 74 45Z" fill={inner} />
        <rect x="52" y="25" width="36" height="40" rx="11" fill="currentColor" stroke="rgb(0 0 0 / 0.1)" strokeWidth="1" />
      </svg>
      {children !== undefined && <div className="absolute inset-0 grid place-items-center">{children}</div>}
    </div>
  );
}
