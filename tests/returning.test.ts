/** What brings a reader back: shared lists, the calendar feed, the updates block. */
import { INITIAL_ARTICLES } from '../src/data/articles';
import { INITIAL_EVENTS, INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { GUIDE_UPDATES, recentUpdates } from '../src/data/updates';
import { parsePath } from '../src/router';
import { buildCalendar, cityTimeToUtc } from '../src/utils/calendar';
import { localizeEvents } from '../src/utils/localize';
import { parseSharedList, sharedListQuery } from '../src/utils/sharedList';

let failed = 0;
const check = (name: string, ok: boolean, detail: unknown = '') => {
  if (ok) return;
  failed += 1;
  console.log(`FAIL  ${name}${detail ? ` → ${JSON.stringify(detail)}` : ''}`);
};

const list = { places: ['valea-morilor', 'tucano-coffee-kenya'], events: ['rammstein-2027'] };
check('список повертається з посилання таким самим',
  JSON.stringify(parseSharedList(new URLSearchParams(sharedListQuery(list)))) === JSON.stringify(list));
check('без параметрів — це власне обране', parseSharedList(new URLSearchParams('')) === null);
check('сміття в посиланні відкидається', parseSharedList(new URLSearchParams('list=<script>,,')) === null);
check('слаги всіх місць і подій проходять у посилання',
  [...INITIAL_PLACES, ...INITIAL_EVENTS].every((item) => /^[a-z0-9-]+$/.test(item.slug)));

check('20:00 взимку — 18:00 UTC', cityTimeToUtc('2027-01-15', '20:00') === '20270115T180000Z', cityTimeToUtc('2027-01-15', '20:00'));
check('20:00 влітку — 17:00 UTC', cityTimeToUtc('2027-07-15', '20:00') === '20270715T170000Z', cityTimeToUtc('2027-07-15', '20:00'));

for (const locale of ['uk', 'ru', 'ro'] as const) {
  const ics = buildCalendar(localizeEvents(INITIAL_EVENTS, locale), 'Афіша', locale);
  const lines = ics.split('\r\n');
  check('кожна подія потрапила в календар', ics.match(/BEGIN:VEVENT/g)?.length === INITIAL_EVENTS.length);
  check('рядки не довші за 75 байтів', lines.every((line) => new TextEncoder().encode(line).length <= 75));
  check('кожен рядок — поле або продовження', lines.every((line) => line === '' || /^( |[A-Z-]+[:;])/.test(line)),
    lines.find((line) => line && !/^( |[A-Z-]+[:;])/.test(line)));
  check('дати справжні', !/Invalid|NaN|undefined/.test(ics));
}

const articleSlugs = new Set(INITIAL_ARTICLES.map((article) => article.slug));
for (const update of GUIDE_UPDATES) {
  const route = parsePath(update.path);
  const exists =
    route.view === 'article' ? articleSlugs.has(route.slug)
    : route.view === 'place' ? INITIAL_PLACES.some((place) => place.slug === route.slug && place.category === route.category)
    : route.view === 'event' ? INITIAL_EVENTS.some((event) => event.slug === route.slug)
    : route.view !== 'notfound';
  check('оновлення веде на наявну сторінку', exists, update.path);
  check('оновлення перекладене', Boolean(update.text.uk && update.text.ru && update.text.ro), update.path);
}
check('старі оновлення не показуються', recentUpdates(new Date(2030, 0, 1)).length === 0);

console.log(failed === 0 ? '\nReturning-reader cases pass.' : `\n${failed} failing case(s).`);
process.exit(failed === 0 ? 0 : 1);
