/** The browser build cuts article texts out of the shared file; nothing else may go missing. */
import { articleIndexEntry, chunkName } from '../scripts/splitContent';
import { INITIAL_ARTICLES } from '../src/data/articles';
import { INITIAL_EVENTS } from '../src/data/chisinauPlaces';
import { loadArticle, loadPlaceDetails } from '../src/data/longTexts';
import { parsePath } from '../src/router';
import { articleSlugsFor } from '../src/utils/fullArticles';
import { localizeArticles } from '../src/utils/localize';
import { articlesIndexJsonLd, getArticleImage } from '../src/utils/seo';

let failed = 0;
const check = (name: string, ok: boolean, detail: unknown = '') => {
  if (ok) return;
  failed += 1;
  console.log(`FAIL  ${name}${detail ? ` → ${JSON.stringify(detail)}` : ''}`);
};

const index = INITIAL_ARTICLES.map(articleIndexEntry);

for (const locale of ['uk', 'ru', 'ro'] as const) {
  const full = localizeArticles(INITIAL_ARTICLES, locale);
  const short = localizeArticles(index, locale);
  // What ArticleCard and the lists around it print.
  const card = (a: (typeof full)[number]) =>
    JSON.stringify([a.slug, a.title, a.seoTitle, a.excerpt, a.category, a.publishedAt, a.updatedAt, a.eventSlug, a.placeSlugs, a.imageCaption, a.imageCredit, getArticleImage(a)]);
  check(`картки статей ті самі (${locale})`, full.every((article, i) => card(article) === card(short[i])),
    full.find((article, i) => card(article) !== card(short[i]))?.slug);
  check(`розмітка списку статей та сама (${locale})`,
    JSON.stringify(articlesIndexJsonLd(full, 'https://x/', locale)) === JSON.stringify(articlesIndexJsonLd(short, 'https://x/', locale)));
}
check('тексти вирізано', JSON.stringify(index).length < JSON.stringify(INITIAL_ARTICLES).length / 3);

const first = INITIAL_ARTICLES[0];
check('стаття вантажиться цілою', JSON.stringify(await loadArticle(first.slug)) === JSON.stringify(first));
check('невідома стаття — undefined', (await loadArticle('немає')) === undefined);
check('опис закладу є', Boolean((await loadPlaceDetails('tekwill-studentilor'))?.ro));
check('сторінка статті просить свій текст', articleSlugsFor(parsePath(`/ru/articles/${first.slug}`), index).join() === first.slug);
const about = INITIAL_ARTICLES.find((a) => a.eventSlug && INITIAL_EVENTS.some((e) => e.slug === a.eventSlug));
if (about) check('сторінка події просить статтю про неї', articleSlugsFor(parsePath(`/events/${about.eventSlug}`), index).includes(about.slug));
check('решта сторінок нічого не просить', ['/', '/ru/cafes', '/articles'].every((path) => articleSlugsFor(parsePath(path), index).length === 0));
check('імена файлів', chunkName('\0virtual:article/a-b') === 'article-a-b' && chunkName('\0virtual:place/c') === 'place-c' && chunkName('/x.ts') === null);

console.log(failed === 0 ? '\nSplit-content cases pass.' : `\n${failed} failing case(s).`);
process.exit(failed === 0 ? 0 : 1);
