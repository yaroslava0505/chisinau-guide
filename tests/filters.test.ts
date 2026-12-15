import { INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { INITIAL_FILTERS, filterPlaces } from '../src/utils/filters';

/**
 * The "around the clock" filter and the way an all-night service (a
 * drive-through that outlives the hall's hours) interacts with "open now".
 */
const night = new Date('2026-12-16T03:30:00'); // Wednesday, every hall is shut
const slugs = (list: { slug: string }[]) => list.map((place) => place.slug).sort();

const aroundTheClock = filterPlaces(INITIAL_PLACES, 'food', { ...INITIAL_FILTERS, aroundTheClock: true });
const openAtNight = filterPlaces(
  INITIAL_PLACES,
  'food',
  { ...INITIAL_FILTERS, openNowOnly: true },
  { now: night },
);

const nightMcDonalds = [
  'mcdonalds-botanica', 'mcdonalds-buiucani', 'mcdonalds-ciocana', 'mcdonalds-codru',
  'mcdonalds-riscani', 'mcdonalds-unic', 'mcdonalds-zity',
];
const hallOnly = ['mcdonalds-stefan-cel-mare', 'mcdonalds-malldova', 'mcdonalds-port-mall', 'mcdonalds-telecentru'];

const checks: [string, boolean][] = [
  [
    'цілодобово: усі сім ресторанів з нічним вікном',
    nightMcDonalds.every((slug) => slugs(aroundTheClock).includes(slug)),
  ],
  [
    'цілодобово: ресторани лише із залом не потрапляють',
    hallOnly.every((slug) => !slugs(aroundTheClock).includes(slug)),
  ],
  [
    'цілодобово: у видачі тільки 24/7 або з нічним сервісом',
    aroundTheClock.every((place) => /цілодобово|24\/7/i.test(place.opening_hours) || Boolean(place.all_night_service)),
  ],
  [
    'відчинено зараз о 03:30: нічні вікна рахуються',
    nightMcDonalds.every((slug) => slugs(openAtNight).includes(slug)),
  ],
  [
    'відчинено зараз о 03:30: зачинені зали не рахуються',
    hallOnly.every((slug) => !slugs(openAtNight).includes(slug)),
  ],
  [
    'без фільтра нічого не відсіюється',
    filterPlaces(INITIAL_PLACES, 'food', INITIAL_FILTERS).length >
      aroundTheClock.length,
  ],
];

let failed = 0;
for (const [name, ok] of checks) {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
}
console.log(`\n«Цілодобово» в їжі: ${slugs(aroundTheClock).join(', ')}`);
console.log(failed === 0 ? '\nAll filter cases pass.' : `\n${failed} failing case(s).`);
