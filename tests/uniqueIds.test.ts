import { INITIAL_EVENTS, INITIAL_PLACES } from '../src/data/chisinauPlaces';
import { INITIAL_ARTICLES } from '../src/data/articles';

// Two records sharing an id render as duplicated cards and React key errors in
// the lists; the scheduled content runs add records by hand, so guard it.
let failed = 0;
const duplicates = (values: string[]) => values.filter((value, i) => values.indexOf(value) !== i);
const t = (label: string, actual: unknown, expected: unknown) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label} → ${JSON.stringify(actual)}`);
};

t('ids of places are unique', duplicates(INITIAL_PLACES.map((p) => p.id)), []);
t('slugs of places are unique', duplicates(INITIAL_PLACES.map((p) => p.slug)), []);
t('ids of events are unique', duplicates(INITIAL_EVENTS.map((e) => e.id)), []);
t('slugs of events are unique', duplicates(INITIAL_EVENTS.map((e) => e.slug)), []);
t('ids of articles are unique', duplicates(INITIAL_ARTICLES.map((a) => a.id)), []);
t('slugs of articles are unique', duplicates(INITIAL_ARTICLES.map((a) => a.slug)), []);

console.log(failed === 0 ? 'All id and slug checks passed.' : `${failed} failing case(s).`);
process.exit(failed === 0 ? 0 : 1);
