/**
 * Opening-hours helpers.
 *
 * The catalogue stores hours as a human string, e.g. `08:00 – 22:00`,
 * `09:00 – 19:00 (Пн-Сб)` or `Цілодобово 24/7`. These helpers read just
 * enough of that string to answer "is it open right now?" without
 * inventing information that is not in the data.
 */

export type OpenState = 'open' | 'closed' | 'unknown';

const TIME_RANGE = /(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/;
const ALWAYS_OPEN = /цілодобово|24\/7/i;

/**
 * Weekday abbreviations, Monday-indexed. Ukrainian is what the catalogue uses;
 * the English forms let an OpenStreetMap string (`Mo-Fr 09:00-20:00`) be pasted
 * into the admin panel without silently losing the day restriction.
 */
const WEEKDAYS: string[][] = [
  ['пн', 'mo'],
  ['вт', 'tu'],
  ['ср', 'we'],
  ['чт', 'th'],
  ['пт', 'fr'],
  ['сб', 'sa'],
  ['нд', 'su'],
];

const DAY_TOKEN = 'пн|вт|ср|чт|пт|сб|нд|mo|tu|we|th|fr|sa|su';

interface DayHours {
  openMinutes: number;
  closeMinutes: number;
}

interface ParsedHours {
  alwaysOpen: boolean;
  /** One entry per weekday (0 = Monday); null when the venue is closed that day. */
  week: (DayHours | null)[];
}

function weekdayIndex(token: string): number {
  const key = token.trim().toLowerCase().slice(0, 2);
  return WEEKDAYS.findIndex((forms) => forms.includes(key));
}

/** Reads `(Вихідний: Пт)`, `(Пн-Сб)` and `Mo-Fr` style annotations. */
function parseDayAnnotation(source: string): number[] {
  const closed: number[] = [];

  // `\w` does not cover Cyrillic in JS, so match up to the colon explicitly.
  const dayOff = source.match(/вихідн[^:)]*:\s*([^)]+)/i);
  if (dayOff) {
    dayOff[1]
      .split(/[,/]/)
      .map(weekdayIndex)
      .filter((i) => i >= 0)
      .forEach((i) => closed.push(i));
    return closed;
  }

  // The range may be parenthesised (Пн-Сб) or bare, as OSM writes it (Mo-Fr).
  const range = source.match(
    new RegExp(`\\(?\\s*(${DAY_TOKEN})\\s*[–—-]\\s*(${DAY_TOKEN})\\s*\\)?`, 'i'),
  );
  if (range) {
    const from = weekdayIndex(range[1]);
    const to = weekdayIndex(range[2]);
    if (from >= 0 && to >= 0) {
      for (let day = 0; day < 7; day += 1) {
        const inRange = from <= to ? day >= from && day <= to : day >= from || day <= to;
        if (!inRange) closed.push(day);
      }
    }
  }

  return closed;
}

/** Weekday indexes named in a fragment such as `Пн-Чт` or `Пт та Нд`. */
function parseDayList(source: string): number[] {
  const days = new Set<number>();
  const pattern = new RegExp(`(${DAY_TOKEN})(?:\\s*[–—-]\\s*(${DAY_TOKEN}))?`, 'gi');

  for (const [, start, end] of source.matchAll(pattern)) {
    const from = weekdayIndex(start);
    const to = end ? weekdayIndex(end) : from;
    for (let day = from; ; day = (day + 1) % 7) {
      days.add(day);
      if (day === to) break;
    }
  }

  return [...days];
}

const toDayHours = (match: RegExpMatchArray): DayHours => ({
  openMinutes: Number(match[1]) * 60 + Number(match[2]),
  closeMinutes: Number(match[3]) * 60 + Number(match[4]),
});

/**
 * Reads schedules that differ by day: `Пн-Пт 09:00 – 22:00, Сб-Нд 10:00 – 22:00`.
 * Every range must be preceded by its days; otherwise returns null and the
 * caller falls back to reading a single range.
 */
function parseDaySegments(raw: string): (DayHours | null)[] | null {
  const ranges = [...raw.matchAll(new RegExp(TIME_RANGE, 'g'))];
  if (ranges.length < 2) return null;

  const week: (DayHours | null)[] = Array(7).fill(null);
  let previousEnd = 0;

  for (const range of ranges) {
    const days = parseDayList(raw.slice(previousEnd, range.index));
    if (days.length === 0) return null;
    days.forEach((day) => {
      week[day] = toDayHours(range);
    });
    previousEnd = range.index + range[0].length;
  }

  return week;
}

export function parseOpeningHours(raw: string | undefined): ParsedHours | null {
  if (!raw) return null;

  if (ALWAYS_OPEN.test(raw)) {
    return { alwaysOpen: true, week: [] };
  }

  const segments = parseDaySegments(raw);
  if (segments) return { alwaysOpen: false, week: segments };

  const match = raw.match(TIME_RANGE);
  if (!match) return null;

  const hours = toDayHours(match);
  const closedDays = parseDayAnnotation(raw);

  return {
    alwaysOpen: false,
    week: Array.from({ length: 7 }, (_, day) => (closedDays.includes(day) ? null : hours)),
  };
}

/** The working day in progress right now, including one that began yesterday. */
function currentShift(week: (DayHours | null)[], now: Date): DayHours | null {
  const weekday = (now.getDay() + 6) % 7; // JS Sunday=0 → Monday=0
  const minutes = now.getHours() * 60 + now.getMinutes();
  // A close time earlier than the opening one (12:00 – 03:00) runs past midnight.
  const wraps = (hours: DayHours) => hours.closeMinutes <= hours.openMinutes;

  const today = week[weekday];
  if (today && minutes >= today.openMinutes && (wraps(today) || minutes < today.closeMinutes)) {
    return today;
  }

  const yesterday = week[(weekday + 6) % 7];
  return yesterday && wraps(yesterday) && minutes < yesterday.closeMinutes ? yesterday : null;
}

/**
 * Returns `unknown` when the string cannot be understood, so callers can
 * avoid claiming a venue is closed when the data simply does not say.
 */
export function getOpenState(raw: string | undefined, now: Date = new Date()): OpenState {
  const parsed = parseOpeningHours(raw);
  if (!parsed) return 'unknown';
  if (parsed.alwaysOpen) return 'open';

  return currentShift(parsed.week, now) ? 'open' : 'closed';
}

/** True for hours written as round-the-clock (`Цілодобово 24/7`). */
export function isAlwaysOpen(raw: string | undefined): boolean {
  return Boolean(raw && ALWAYS_OPEN.test(raw));
}

export function isOpenNow(raw: string | undefined, now?: Date): boolean {
  return getOpenState(raw, now) === 'open';
}

/**
 * Renders a schedule in the reader's language.
 *
 * The stored string is Ukrainian (`Цілодобово 24/7`, `10:00 – 18:00 (Вихідний: Пт)`)
 * because that is what the parser reads. Showing it verbatim on the Russian or
 * Romanian pages would leak the source language, so the understood parts are
 * rebuilt from the parsed values instead.
 */
export function formatOpeningHours(
  raw: string | undefined,
  labels: { alwaysOpen: string; dayOff: string; weekdaysShort: string[] },
): string {
  const parsed = parseOpeningHours(raw);
  if (!parsed) return raw ?? '';
  if (parsed.alwaysOpen) return labels.alwaysOpen;

  const pad = (minutes: number) =>
    `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

  // Days sharing the same hours are listed together, in the order they first appear.
  const groups = new Map<string, number[]>();
  const closedDays: number[] = [];
  parsed.week.forEach((hours, day) => {
    if (!hours) {
      closedDays.push(day);
      return;
    }
    const range = `${pad(hours.openMinutes)} – ${pad(hours.closeMinutes)}`;
    groups.set(range, [...(groups.get(range) ?? []), day]);
  });

  const ranges = [...groups.entries()];
  const text =
    ranges.length === 1
      ? ranges[0][0]
      : ranges.map(([range, days]) => `${formatDays(days, labels.weekdaysShort)} ${range}`).join('; ');
  if (closedDays.length === 0) return text;

  const days = closedDays.map((day) => labels.weekdaysShort[day]).join(', ');
  return `${text} (${labels.dayOff}: ${days})`;
}

/** `[0,1,2,3,4]` → `Пн–Пт`, `[4,6]` → `Пт, Нд`. */
function formatDays(days: number[], names: string[]): string {
  const isRun = days.length > 1 && days.every((day, i) => i === 0 || day === days[i - 1] + 1);
  return isRun
    ? `${names[days[0]]}–${names[days[days.length - 1]]}`
    : days.map((day) => names[day]).join(', ');
}

/**
 * Closing time for a place that is open right now, e.g. `22:00`.
 * Returns null when it is closed, always open, or the schedule is unknown —
 * the caller then says so rather than inventing a time.
 */
export function getOpenUntil(raw: string | undefined, now: Date = new Date()): string | null {
  const parsed = parseOpeningHours(raw);
  if (!parsed || parsed.alwaysOpen) return null;

  const shift = currentShift(parsed.week, now);
  if (!shift) return null;

  const close = shift.closeMinutes;
  const hours = Math.floor(close / 60) % 24;
  return `${String(hours).padStart(2, '0')}:${String(close % 60).padStart(2, '0')}`;
}
