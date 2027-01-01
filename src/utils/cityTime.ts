/**
 * The guide answers "is it open now?" about Chișinău, so "now" has to be the
 * time in Chișinău — not on the reader's phone. Somebody planning a trip from
 * London at 20:30 would otherwise be told a café that closed at 22:00 local
 * time is still open.
 */
export const CITY_TIME_ZONE = 'Europe/Chisinau';

const WALL_CLOCK = new Intl.DateTimeFormat('en-GB', {
  timeZone: CITY_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

/** A Date whose local fields (`getHours()`, `getDay()` …) read as Chișinău time. */
export function cityNow(instant: Date = new Date()): Date {
  const part: Record<string, number> = {};
  for (const { type, value } of WALL_CLOCK.formatToParts(instant)) part[type] = Number(value);
  return new Date(part.year, part.month - 1, part.day, part.hour, part.minute, part.second);
}
