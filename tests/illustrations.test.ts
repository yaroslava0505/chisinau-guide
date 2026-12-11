/**
 * Cards sit next to each other on the page, so two neighbours sharing one
 * stock image is immediately visible — and it happened repeatedly while the
 * per-category pools held only two images each.
 */
import { INITIAL_ARTICLES } from '../src/data/articles';
import { INITIAL_EVENTS } from '../src/data/chisinauPlaces';
import { getArticleImage } from '../src/utils/seo';
import { getEventImage } from '../src/utils/illustrations';

let failures = 0;
const t = (name: string, actual: unknown, expected: unknown) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures += 1;
  console.log(`    ${ok ? 'PASS' : 'FAIL'}  ${name} → ${JSON.stringify(actual)}`);
};

// Articles, in the order every listing renders them: newest first.
const articles = [...INITIAL_ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
const articleRepeats = articles
  .map((article, i) => (i > 0 && getArticleImage(article) === getArticleImage(articles[i - 1]) ? article.slug : null))
  .filter(Boolean);
t('сусідні статті не ділять ілюстрацію', articleRepeats, []);

// Events, in the order the listing shows them: soonest first.
const events = [...INITIAL_EVENTS].sort((a, b) => a.date_iso.localeCompare(b.date_iso));
const eventRepeats = events
  .map((event, i) => (i > 0 && getEventImage(event) === getEventImage(events[i - 1]) ? event.slug : null))
  .filter(Boolean);
t('сусідні події не ділять ілюстрацію', eventRepeats, []);

// A pool so short that repeats are unavoidable is the root cause, not a symptom.
const used = new Set(articles.map(getArticleImage));
t('статті використовують щонайменше 20 різних ілюстрацій', used.size >= 20, true);

console.log(failures ? `\n    ${failures} failing case(s).\n` : '    All illustration cases pass.');
if (failures) process.exit(1);
