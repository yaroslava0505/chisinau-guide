import { INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { PLACE_DETAILS } from '../src/data/placeDetails';

let failed = 0;
const t = (label: string, actual: string[]) => {
  const ok = actual.length === 0;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${ok ? '' : ` → ${actual.join(', ')}`}`);
};

const slugs = INITIAL_PLACES.map((place) => place.slug);
const entries = Object.entries(PLACE_DETAILS);
const all = entries.flatMap(([slug, texts]) =>
  Object.entries(texts).map(([locale, text]) => ({ id: `${slug}/${locale}`, slug, locale, text })),
);

t('кожен заклад має розширений опис у src/data/placeDetails.ts (новому додайте uk, ru, ro)', slugs.filter((slug) => !PLACE_DETAILS[slug]));
t('немає описів для неіснуючих закладів',
  entries.map(([slug]) => slug).filter((slug) => !slugs.includes(slug)));
t('опис є трьома мовами й не порожній',
  slugs.filter((slug) => (['uk', 'ru', 'ro'] as const).some((l) => (PLACE_DETAILS[slug]?.[l] ?? '').length < 100)));
t('українські літери не потрапили в інші мови',
  all.filter((d) => d.locale !== 'uk' && /[іїєґ]/i.test(d.text)).map((d) => d.id));
t('російські літери не потрапили в український текст',
  all.filter((d) => d.locale === 'uk' && /[ыэъё]/i.test(d.text)).map((d) => d.id));
t('описи не повторюються',
  all.filter((d, i) => all.findIndex((other) => other.text === d.text) !== i).map((d) => d.id));

console.log(failed === 0 ? '\nAll place-detail cases pass.' : `\n${failed} failing case(s).`);
