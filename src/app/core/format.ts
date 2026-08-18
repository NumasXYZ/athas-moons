export function ordinal(n: number): string {
  const rem100 = n % 100;
  if (rem100 >= 11 && rem100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

/** Formats a fractional hour-of-day (0-24) as a 12-hour clock string, e.g. "12:00 AM". */
export function formatHour(hour: number): string {
  const totalMinutes = Math.round(hour * 60);
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${suffix}`;
}

/** Formats a fractional hour-of-day (0-24) as a URL-friendly 24h "HH-MM" segment, e.g. "10-30". */
export function formatTimeSlug(hour: number): string {
  const totalMinutes = Math.round(hour * 60);
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  return `${h24.toString().padStart(2, '0')}-${m.toString().padStart(2, '0')}`;
}

/** Parses a "HH-MM" time slug back into a fractional hour-of-day, or null if it's not one. */
export function parseTimeSlug(slug: string): number | null {
  const match = /^(\d{1,2})-(\d{1,2})$/.exec(slug);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h + m / 60;
}
