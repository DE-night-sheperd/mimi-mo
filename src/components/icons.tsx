import type { ReactNode, SVGProps } from "react";

/** One icon family: 24px grid, 1.75 stroke, round caps and joins. */
type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };

function Base({ size = 20, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

const HEART_PATH =
  "M12 20.4s-7.6-4.6-9.3-9.5C1.6 7.5 3.7 4.6 6.8 4.6c2 0 3.6 1.1 4.4 2.6.8-1.5 2.4-2.6 4.4-2.6 3.1 0 5.2 2.9 4.1 6.3-1.7 4.9-9.3 9.5-9.3 9.5z";

export function HeartIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d={HEART_PATH} />
    </Base>
  );
}

export function HeartFilledIcon(p: IconProps) {
  return (
    <Base {...p} fill="currentColor" stroke="none">
      <path d={HEART_PATH} />
    </Base>
  );
}

export function CakeIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 21h16" />
      <path d="M5 21v-7.5A2.5 2.5 0 0 1 7.5 11h9a2.5 2.5 0 0 1 2.5 2.5V21" />
      <path d="M5 15.2c1.2 1.1 2.3 1.1 3.5 0s2.3-1.1 3.5 0 2.3 1.1 3.5 0 2.3-1.1 3.5 0" />
      <path d="M12 11V7.5" />
      <path d="M12 3.2c.9.9.9 1.9 0 2.8-.9-.9-.9-1.9 0-2.8z" />
    </Base>
  );
}

export function StarIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9l-5.3 2.8 1.1-5.9-4.3-4.1 5.9-.8z" />
    </Base>
  );
}

export function SparklesIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M11 3.5l1.9 5.1 5.1 1.9-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
      <path d="M5 16l.6 1.4L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.6z" />
    </Base>
  );
}

export function PartyIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M4 20l4.2-11.5L15.5 15.8z" />
      <path d="M8.6 10.2l5.2 5.2" />
      <path d="M14.5 3.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
      <path d="M19.5 12.5l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5z" />
    </Base>
  );
}

export function MusicIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M9 18V6l10-2v12" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </Base>
  );
}

export function MusicOffIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M9 18V9" />
      <path d="M12.5 5.3L19 4v9.5" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
      <path d="M3 3l18 18" />
    </Base>
  );
}

export function ArrowDownIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 5v14" />
      <path d="M6 13l6 6 6-6" />
    </Base>
  );
}

export function ArrowUpIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </Base>
  );
}

export function ArrowRightIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Base>
  );
}

export function SendIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M21 3L10 14" />
      <path d="M21 3l-7 18-4-7-7-4z" />
    </Base>
  );
}

export function XIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </Base>
  );
}

export function ChevronLeftIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M15 6l-6 6 6 6" />
    </Base>
  );
}

export function ChevronRightIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M9 6l6 6-6 6" />
    </Base>
  );
}

export function WindIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M3 8h10.5a2.75 2.75 0 1 0-2.75-2.75" />
      <path d="M3 12h15a3 3 0 1 1-3 3" />
      <path d="M3 16h7.5a2.5 2.5 0 1 1-2.5 2.5" />
    </Base>
  );
}

export function FlameIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M12 21.5c3.9 0 6.5-2.7 6.5-6.5 0-3.2-2.2-5-3.2-7.2-.6 1.8-1.7 2.7-2.8 3.2C12.3 8 11.8 5.2 9.5 2.5 8.800 6.500 5.500 9 5.500 15c0 3.800 2.600 6.500 6.500 6.500z" />
    </Base>
  );
}

export function RefreshIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M20 12a8 8 0 1 1-2.300-5.700" />
      <path d="M20 4v5h-5" />
    </Base>
  );
}

export function BowIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M10.5 12c-1.5-3-4.3-5-6.6-5-.9 0-1.4.7-1.4 1.8v6.4c0 1.1.5 1.8 1.4 1.8 2.3 0 5.100-2 6.600-5z" />
      <path d="M13.5 12c1.5-3 4.300-5 6.600-5 .9 0 1.400.7 1.400 1.800v6.400c0 1.100-.5 1.800-1.400 1.800-2.300 0-5.100-2-6.600-5z" />
      <rect x="9.600" y="9.600" width="4.800" height="4.800" rx="1.300" />
    </Base>
  );
}

export function KittyIcon(p: IconProps) {
  return (
    <Base {...p}>
      <path d="M5.200 9.200L4.600 3.600l4.600 2.800" />
      <path d="M18.800 9.200l.600-5.600-4.600 2.800" />
      <path d="M5.200 9.200C3.900 10.800 3.200 12.600 3.200 14.500c0 4.100 3.900 6.600 8.800 6.600s8.800-2.500 8.800-6.600c0-1.900-.700-3.700-2-5.300" />
      <circle cx="8.800" cy="13" r=".9" fill="currentColor" stroke="none" />
      <circle cx="15.200" cy="13" r=".9" fill="currentColor" stroke="none" />
      <path d="M11 15.600h2l-1 1.200z" fill="currentColor" stroke="none" />
      <path d="M1 14.200h2.200M1 16.600h2.200M20.800 14.200H23M20.800 16.600H23" />
    </Base>
  );
}

export function PawIcon(p: IconProps) {
  return (
    <Base {...p} fill="currentColor" stroke="none">
      <circle cx="7" cy="8.200" r="1.900" />
      <circle cx="12" cy="6" r="1.900" />
      <circle cx="17" cy="8.200" r="1.900" />
      <path d="M12 11c-3 0-5.500 2.400-5.500 5 0 1.600 1.200 2.500 2.600 2.500 1 0 1.800-.5 2.900-.5s1.900.5 2.900.5c1.400 0 2.600-.9 2.600-2.500 0-2.600-2.500-5-5.500-5z" />
    </Base>
  );
}
