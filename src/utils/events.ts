import type { CityEvent, EventWhen } from '../types';
import type { Dictionary } from '../i18n/dictionaries/uk';
import { cityNow } from './cityTime';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Midnight of the given date, in local time. */
export function startOfDay(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function toIsoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * For a weekly event, the next occurrence on or after `from`.
 * For a one-off event, its own start date.
 */
export function nextOccurrence(event: CityEvent, from: Date = cityNow()): Date | null {
  const start = parseIsoDate(event.date_iso);
  if (!start) return null;
  if (!event.recurring_weekly) return start;

  const today = startOfDay(from);
  if (start >= today) return start;

  const daysSince = Math.floor((today.getTime() - start.getTime()) / DAY_MS);
  const offset = (7 - (daysSince % 7)) % 7;
  return new Date(today.getTime() + offset * DAY_MS);
}

/** Inclusive end date of an event (falls back to its start). */
function occurrenceEnd(event: CityEvent, occurrence: Date): Date {
  if (event.recurring_weekly) return occurrence;
  const end = event.end_date_iso ? parseIsoDate(event.end_date_iso) : null;
  return end && end > occurrence ? end : occurrence;
}

/** Saturday and Sunday of the current (or upcoming) weekend. */
export function weekendRange(from: Date = cityNow()): { start: Date; end: Date } {
  const today = startOfDay(from);
  const weekday = (today.getDay() + 6) % 7; // Monday = 0
  const daysUntilSaturday = weekday <= 5 ? 5 - weekday : 0;
  const start = new Date(today.getTime() + daysUntilSaturday * DAY_MS);
  const end = weekday === 6 ? today : new Date(start.getTime() + DAY_MS);
  return { start, end };
}

export function matchesWhen(event: CityEvent, when: EventWhen, now: Date = cityNow()): boolean {
  if (when === 'all') return true;

  const occurrence = nextOccurrence(event, now);
  if (!occurrence) return false;
  const end = occurrenceEnd(event, occurrence);

  const today = startOfDay(now);
  const covers = (day: Date) => occurrence <= day && day <= end;

  switch (when) {
    case 'today':
      return covers(today);
    case 'tomorrow':
      return covers(new Date(today.getTime() + DAY_MS));
    case 'weekend': {
      const { start, end: weekendEnd } = weekendRange(now);
      return occurrence <= weekendEnd && end >= start;
    }
    case 'week': {
      const weekEnd = new Date(today.getTime() + 7 * DAY_MS);
      return occurrence <= weekEnd && end >= today;
    }
    default:
      return true;
  }
}

/** Upcoming first; past one-off events sink to the bottom. */
export function sortEvents(events: CityEvent[], now: Date = cityNow()): CityEvent[] {
  const today = startOfDay(now);
  return [...events].sort((a, b) => {
    const dateA = nextOccurrence(a, now);
    const dateB = nextOccurrence(b, now);
    if (!dateA) return 1;
    if (!dateB) return -1;
    const pastA = occurrenceEnd(a, dateA) < today ? 1 : 0;
    const pastB = occurrenceEnd(b, dateB) < today ? 1 : 0;
    if (pastA !== pastB) return pastA - pastB;
    return dateA.getTime() - dateB.getTime();
  });
}

export function isPastEvent(event: CityEvent, now: Date = cityNow()): boolean {
  const occurrence = nextOccurrence(event, now);
  if (!occurrence) return false;
  return occurrenceEnd(event, occurrence) < startOfDay(now);
}

/**
 * The events any listing may show: everything that has not finished yet.
 *
 * A finished event keeps its page — old links and the articles written about
 * it must not break — but it leaves the afisha, the sitemap and every teaser
 * the moment it is over. Every listing goes through this one function so that
 * "removed from the afisha" cannot drift apart between the app, the
 * prerendered HTML and the sitemap.
 */
export function upcomingEvents(events: CityEvent[], now: Date = cityNow()): CityEvent[] {
  return events.filter((event) => !isPastEvent(event, now));
}

export const WHEN_VALUES: EventWhen[] = ['all', 'today', 'tomorrow', 'weekend', 'week'];

export const whenOptions = (t: Dictionary): { value: EventWhen; label: string }[] =>
  WHEN_VALUES.map((value) => ({ value, label: t.events.when[value] }));

/** `2026-09-12` → `12 вересня` / `12 сентября` / `12 septembrie`. */
export function formatDate(date: Date, t: Dictionary, withYear = false): string {
  const base = `${date.getDate()} ${t.events.months[date.getMonth()]}`;
  return withYear ? `${base} ${date.getFullYear()}` : base;
}

/** Display label for an event's next occurrence — "today", "tomorrow" or a date. */
export function occurrenceLabel(event: CityEvent, t: Dictionary, now: Date = cityNow()): string {
  const occurrence = nextOccurrence(event, now);
  if (!occurrence) return event.date;

  // A show already on: the day it closes matters, the day it opened does not.
  const until = runningUntil(event, now);
  if (until) return `${t.events.posters.until} ${formatDate(until, t)}`;

  const today = startOfDay(now);
  const diffDays = Math.round((occurrence.getTime() - today.getTime()) / DAY_MS);

  if (event.recurring_weekly) {
    return `${t.events.weekly[occurrence.getDay()]} · ${t.events.nextOn(formatDate(occurrence, t))}`;
  }
  if (diffDays === 0) return t.events.today;
  if (diffDays === 1) return t.events.tomorrow;
  return formatDate(occurrence, t, occurrence.getFullYear() !== now.getFullYear());
}

/**
 * Events for the poster strip on the home page: what is on in the next week,
 * plus a couple of long-running shows that are open right now, topped up with
 * the nearest later events so the strip is never nearly empty in a quiet week.
 * Weekly repeats are left out — they are always "on" and would crowd out
 * one-off events. Ordered by the day each one becomes relevant.
 */
export function featuredEvents(events: CityEvent[], now: Date = cityNow(), max = 6): CityEvent[] {
  const today = startOfDay(now);
  const weekEnd = new Date(today.getTime() + 7 * DAY_MS);

  const items = upcomingEvents(events, now)
    .filter((event) => !event.recurring_weekly)
    .map((event) => {
      const start = parseIsoDate(event.date_iso);
      const end = (event.end_date_iso && parseIsoDate(event.end_date_iso)) || start;
      if (!start || !end) return null;
      const longRunning = (end.getTime() - start.getTime()) / DAY_MS > 14;
      const day = start > today ? start : today;
      return { event, day, end, longRunning };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const soon = items
    .filter((item) => !item.longRunning && item.day <= weekEnd)
    .sort((a, b) => a.day.getTime() - b.day.getTime());
  // Open-now shows, the ones closing first: they are the most urgent.
  const running = items
    .filter((item) => item.longRunning && item.day <= weekEnd)
    .sort((a, b) => a.end.getTime() - b.end.getTime())
    .slice(0, 2);
  const later = items
    .filter((item) => !item.longRunning && item.day > weekEnd)
    .sort((a, b) => a.day.getTime() - b.day.getTime());

  const picked = [...soon.slice(0, max), ...running];
  for (const item of later) {
    if (picked.length >= max) break;
    picked.push(item);
  }

  return picked
    .sort((a, b) => a.day.getTime() - b.day.getTime() || Number(a.longRunning) - Number(b.longRunning))
    .slice(0, max)
    .map((item) => item.event);
}

/** "until 17 January" label for a show that has already started, else null. */
export function runningUntil(event: CityEvent, now: Date = cityNow()): Date | null {
  const start = parseIsoDate(event.date_iso);
  const end = event.end_date_iso ? parseIsoDate(event.end_date_iso) : null;
  if (!start || !end || event.recurring_weekly) return null;
  return start <= startOfDay(now) && end > start ? end : null;
}
