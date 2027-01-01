import type { Locale } from '../i18n/types';
import type { Article } from '../types';

/**
 * The long texts, fetched one page at a time.
 *
 * Authors keep writing in `articles.ts` and `placeDetails.ts`, each a single
 * file. What is below serves Node (prerender, tests) and is the reference for
 * the browser version: `scripts/splitContent.ts` swaps this module for one
 * with a separate small file per article and per place, and cuts the article
 * texts out of `INITIAL_ARTICLES` — see `INDEX_OMITS` there.
 */
export async function loadArticle(slug: string): Promise<Article | undefined> {
  const { INITIAL_ARTICLES } = await import('./articles');
  return INITIAL_ARTICLES.find((article) => article.slug === slug);
}

export async function loadAllArticles(): Promise<Article[]> {
  return (await import('./articles')).INITIAL_ARTICLES;
}

export async function loadPlaceDetails(slug: string): Promise<Record<Locale, string> | undefined> {
  return (await import('./placeDetails')).PLACE_DETAILS[slug];
}
