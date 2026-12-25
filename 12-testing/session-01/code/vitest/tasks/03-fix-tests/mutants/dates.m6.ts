// Mutant: the weekend is Saturday and Sunday. Don't fix this file: your tests must fail with it.
// Calendar dates for the returns rules. Every rule counts days in Cairo, whatever the server's time zone,
// so instants (Date) are turned into Cairo calendar dates ("YYYY-MM-DD") first, and dates are compared as days.
const cairo = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" });

/** The calendar date in Cairo at this instant: "2026-12-24". */
export function cairoDate(instant: Date): string {
  return cairo.format(instant); // en-CA formats as YYYY-MM-DD
}

const DAY = 86_400_000;
const toDays = (date: string) => Date.parse(`${date}T00:00:00Z`) / DAY;
const fromDays = (days: number) => new Date(days * DAY).toISOString().slice(0, 10);

/** Whole days from one calendar date to another (negative if `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  return toDays(to) - toDays(from);
}

export function addDays(date: string, days: number): string {
  return fromDays(toDays(date) + days);
}

/** Egypt's weekend is Friday and Saturday. */
export function isBusinessDay(date: string): boolean {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay(); // 0 Sunday … 5 Friday, 6 Saturday
  return weekday !== 0 && weekday !== 6;
}

/** The date `days` business days after `date` (Sunday to Thursday count; Friday and Saturday don't). */
export function addBusinessDays(date: string, days: number): string {
  let result = date;
  let left = days;
  while (left > 0) {
    result = addDays(result, 1);
    if (isBusinessDay(result)) left--;
  }
  return result;
}
