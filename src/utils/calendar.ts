import type { CityEvent } from '../types';
import type { Locale } from '../i18n/types';
import { absoluteUrl, buildPath } from '../router';
import { CITY_TIME_ZONE } from './cityTime';

/**
 * The afisha as iCalendar: one file per event for "add to calendar", and one
 * feed per language that a phone re-reads by itself. Both are static files
 * written at build time, so a subscriber gets new events after every deploy.
 */

export const calendarFeedPath = (locale: Locale): string => `/calendar/${locale}.ics`;
export const calendarEventPath = (slug: string, locale: Locale): string => `/calendar/${locale}/${slug}.ics`;

/** Google Calendar adds a feed by its address; Apple and others open `webcal:`. */
export const googleFeedUrl = (locale: Locale): string =>
  `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalFeedUrl(locale))}`;
export const webcalFeedUrl = (locale: Locale): string =>
  absoluteUrl(calendarFeedPath(locale)).replace(/^https?:/, 'webcal:');

const escapeText = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

/** RFC 5545 caps a line at 75 octets; Cyrillic letters take two each. */
function fold(line: string): string {
  const encoder = new TextEncoder();
  let out = '';
  let width = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    if (width + size > 73) {
      out += '\r\n ';
      width = 1;
    }
    out += char;
    width += size;
  }
  return out;
}

const compact = (iso: string): string => iso.replace(/-/g, '');

function nextDay(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

/** Chișinău wall-clock time as a UTC stamp, daylight saving included. */
export function cityTimeToUtc(iso: string, hhmm: string): string {
  const wanted = Date.parse(`${iso}T${hhmm}:00Z`);
  const shown = new Date(wanted).toLocaleString('sv-SE', { timeZone: CITY_TIME_ZONE });
  const offset = Date.parse(`${shown.replace(' ', 'T')}Z`) - wanted;
  return `${new Date(wanted - offset).toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
}

function eventLines(event: CityEvent, locale: Locale, stamp: string): string[] {
  const url = absoluteUrl(buildPath({ view: 'event', slug: event.slug }, locale));
  const lastDay = event.end_date_iso ?? event.date_iso;
  const startTime = lastDay === event.date_iso ? event.time.match(/^\d{1,2}:\d{2}/)?.[0].padStart(5, '0') : undefined;

  // The end of a concert is rarely announced, so no DTEND is made up for it.
  // An exhibition spans whole days; its DTEND is exclusive by the standard.
  const when = startTime
    ? [`DTSTART:${cityTimeToUtc(event.date_iso, startTime)}`]
    : [`DTSTART;VALUE=DATE:${compact(event.date_iso)}`, `DTEND;VALUE=DATE:${compact(nextDay(lastDay))}`];

  return [
    'BEGIN:VEVENT',
    `UID:${event.slug}@chisinau-guide.com`,
    `DTSTAMP:${stamp}`,
    ...when,
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText([event.location_name, event.address].filter(Boolean).join(', '))}`,
    `DESCRIPTION:${escapeText([event.time, event.price, url].filter(Boolean).join('\n'))}`,
    `URL:${url}`,
    // A run of several weeks should not paint the whole calendar as busy.
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
  ];
}

/** `events` must already be localized. */
export function buildCalendar(events: CityEvent[], name: string, locale: Locale, now: Date = new Date()): string {
  const stamp = `${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
  return `${[
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//chisinau-guide.com//Afisha//UK',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(name)}`,
    `X-WR-TIMEZONE:${CITY_TIME_ZONE}`,
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
    ...events.flatMap((event) => eventLines(event, locale, stamp)),
    'END:VCALENDAR',
  ]
    .map(fold)
    .join('\r\n')}\r\n`;
}
