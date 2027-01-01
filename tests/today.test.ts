/**
 * "Open now" has to be honest: Chișinău's clock rather than the reader's, and
 * no promise on a public holiday unless the venue announced its hours.
 */
import { INITIAL_EVENTS, INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { cityNow } from '../src/utils/cityTime';
import { orthodoxEaster, publicHoliday } from '../src/utils/holidays';
import { getTodayStatus, openingHoursSchema, parseOpeningHours } from '../src/utils/openingHours';
import { INITIAL_FILTERS, filterPlaces, usefulAmenityFilters } from '../src/utils/filters';
import { localizePlace } from '../src/utils/localize';

let failed = 0;
const check = (name: string, ok: boolean, detail: unknown = '') => {
  if (ok) return;
  failed += 1;
  console.log(`FAIL  ${name}${detail ? ` → ${JSON.stringify(detail)}` : ''}`);
};
const place = (slug: string) => INITIAL_PLACES.find((item) => item.slug === slug)!;
const usual = { opening_hours: '09:00 – 21:00' };

const winter = cityNow(new Date('2027-01-01T22:30:00Z'));
check('взимку Кишинів — UTC+2', winter.getDate() === 2 && winter.getHours() === 0, winter.toString());
check('улітку Кишинів — UTC+3', cityNow(new Date('2027-07-01T09:00:00Z')).getHours() === 12);

const easter = orthodoxEaster(2027);
check('Великдень 2027 — 2 травня', easter.getMonth() === 4 && easter.getDate() === 2, easter.toString());
check('10 травня 2027 — поминальний понеділок', publicHoliday(new Date(2027, 4, 10)) === 'memorialEaster');
check('7 січня — свято', publicHoliday(new Date(2027, 0, 7)) === 'orthodoxChristmas');
check('5 січня — будній день', publicHoliday(new Date(2027, 0, 5)) === null);

const noon = new Date(2027, 0, 1, 12);
check('у свято звичайний графік не означає «відчинено»', getTodayStatus(usual, noon).state === 'usual');
check('у будні — відчинено', getTodayStatus(usual, new Date(2027, 0, 5, 12)).state === 'open');
check('цілодобове лишається відчиненим', getTodayStatus({ opening_hours: '24/7' }, noon).state === 'open');
check('MallDova 1 січня о 12:00 ще зачинена', getTodayStatus(place('malldova-shopping-center'), noon).state === 'closed');
check('MallDova 1 січня о 15:00 відчинена', getTodayStatus(place('malldova-shopping-center'), new Date(2027, 0, 1, 15)).state === 'open');
check('UNIC 1 січня зачинено', getTodayStatus(place('unic-stefan-cel-mare-chisinau'), noon).state === 'closed');

const [schema] = openingHoursSchema('09:00 – 21:00 (Ср-Пн)');
check('розмітка: дні англійською, вівторка немає', (schema.dayOfWeek as string[]).length === 6 && !JSON.stringify(schema).includes('Tuesday'), schema);
check('розмітка: час HH:MM', schema.opens === '09:00' && schema.closes === '21:00', schema);

const all = usefulAmenityFilters(INITIAL_PLACES, 'all');
for (const key of all) {
  check('фільтр щось знаходить', filterPlaces(INITIAL_PLACES, 'all', { ...INITIAL_FILTERS, [key]: true }).length > 0, key);
}
check('порожній фільтр не пропонується', !usefulAmenityFilters([place('uptown-cafe-puskin')], 'all').has('wheelchair'));

for (const item of INITIAL_PLACES) {
  if (item.opening_hours) check('графік читається', parseOpeningHours(item.opening_hours) !== null, [item.slug, item.opening_hours]);
  for (const locale of ['ru', 'ro'] as const) {
    const text = Object.entries(localizePlace(item, locale))
      .filter(([key]) => ['name', 'subcategory', 'description', 'photo_caption', 'seo_title'].includes(key))
      .map(([, value]) => value)
      .join(' ');
    check(`без української в ${locale}`, !/[іїєґ]/i.test(text.replace(/[ʼ']/g, '')), [item.slug, text.match(/\S*[іїєґ]\S*/i)?.[0]]);
  }
}
for (const event of INITIAL_EVENTS) {
  if (/[а-яіїєґ]/i.test(event.time)) {
    check('час події з текстом перекладено', Boolean(event.i18n?.ru?.time && event.i18n?.ro?.time), event.slug);
  }
}

console.log(failed === 0 ? '\nToday, holidays and hours: all cases pass.' : `\n${failed} failing case(s).`);
process.exit(failed === 0 ? 0 : 1);
