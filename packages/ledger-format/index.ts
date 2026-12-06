// packages/ledger-format: dates and counts in the reader's locale. 2.x takes the locale; 1.x (the shell's skew copy)
// took none and printed ISO dates, so a remote that accepted 1.x would break, which is what the skew test checks.
export const VERSION = '2.0.0';

const dates = new Map<string, Intl.DateTimeFormat>();

// A capture date as the reader writes dates, in UTC so the day never moves with the host's time zone.
export function formatCaptured(iso: string, locale: string): string {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return iso;
  let format = dates.get(locale);
  if (!format) {
    format = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    dates.set(locale, format);
  }
  return format.format(time);
}

export function formatCount(n: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(n);
}
