export const YEARS = 20;

/** Their birthday is "today", so the birth date is exactly 20 years back. */
export function getBirthDate(now: Date = new Date()): Date {
  return new Date(now.getFullYear() - YEARS, now.getMonth(), now.getDate(), 0, 0, 0, 0);
}

export function getBirthYear(now: Date = new Date()): number {
  return now.getFullYear() - YEARS;
}

export const BIRTH_YEAR = getBirthYear();

export interface TwinDuration {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export function getTwinDuration(now: Date = new Date()): TwinDuration {
  const diff = Math.max(0, now.getTime() - getBirthDate(now).getTime());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    years: YEARS,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    totalSeconds,
  };
}

export function timeAgo(ts: number, now: number = Date.now()): string {
  const m = Math.floor((now - ts) / 60000);
  if (!Number.isFinite(m) || m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  if (d === 1) return "yesterday";
  if (d < 7) return `${d} days ago`;
  return new Date(ts).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
