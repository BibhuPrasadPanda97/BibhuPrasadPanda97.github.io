export interface YearMonth { years: number; months: number }

/** Career start: 3 June 2019 (month is 1-based). */
export const CAREER_START = { y: 2019, m: 6, d: 3 };

/** Whole months between two dates. With dayAware, a month only counts once its day-of-month is reached. */
export function monthsBetween(
  start: { y: number; m: number; d: number },
  end: { y: number; m: number; d: number },
  dayAware: boolean
): number {
  let months = (end.y - start.y) * 12 + (end.m - start.m);
  if (dayAware && end.d < start.d) months -= 1;
  return Math.max(months, 0);
}

export function toYearMonth(totalMonths: number): YearMonth {
  return { years: Math.floor(totalMonths / 12), months: totalMonths % 12 };
}

export function formatDuration({ years, months }: YearMonth, short = false): string {
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${short ? (years === 1 ? "yr" : "yrs") : years === 1 ? "year" : "years"}`);
  if (months > 0 || years === 0) parts.push(`${months} ${short ? (months === 1 ? "mo" : "mos") : months === 1 ? "month" : "months"}`);
  return parts.join(" ");
}

function today() {
  const n = new Date();
  return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() };
}

/** Total experience since 3 Jun 2019, recalculated on every page load (so it rolls over each month). */
export function experienceLabel(): string {
  return formatDuration(toYearMonth(monthsBetween(CAREER_START, today(), true)));
}

/** Tenure for a job. Ongoing jobs (no end) are counted up to today, day-aware. */
export function jobDuration(
  start: { y: number; m: number; d?: number },
  end?: { y: number; m: number }
): string {
  const s = { y: start.y, m: start.m, d: start.d ?? 1 };
  if (!end) return formatDuration(toYearMonth(monthsBetween(s, today(), true)), true);
  return formatDuration(toYearMonth(monthsBetween(s, { ...end, d: 1 }, false)), true);
}
