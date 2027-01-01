import type { Plugin } from 'vite';
import { INITIAL_ARTICLES } from '../src/data/articles';
import { PLACE_DETAILS } from '../src/data/placeDetails';
import type { Article, ArticleTranslation } from '../src/types';

/**
 * Keeps the long texts out of the file every visitor downloads.
 *
 * The articles make up most of the catalogue by weight, and a reader opens one
 * or two. In the browser build `INITIAL_ARTICLES` therefore carries only what
 * lists, cards and search engines' item lists need, and the full record of an
 * article is its own file, loaded through `src/data/longTexts.ts`. The same
 * goes for the long description of a place. The sources stay as they are.
 */

/** Only the article's own page (or its event's page) reads these. */
const INDEX_OMITS = ['body', 'gallery', 'mapPoints', 'keywords'] as const;

const omit = (record: object) =>
  Object.fromEntries(
    Object.entries(record).filter(([key]) => !(INDEX_OMITS as readonly string[]).includes(key)),
  );

/** `body` stays as an empty list: the type promises one. */
export function articleIndexEntry(article: Article): Article {
  return {
    ...(omit(article) as Article),
    body: [],
    ...(article.i18n && {
      i18n: Object.fromEntries(
        Object.entries(article.i18n).map(([locale, text]) => [locale, omit(text) as ArticleTranslation]),
      ),
    }),
  };
}

const ARTICLE = 'virtual:article/';
const PLACE = 'virtual:place/';

/** File name of a text's chunk, without the hash. Prerender finds it by this. */
export const articleChunk = (slug: string) => `article-${slug}`;
export const placeChunk = (slug: string) => `place-${slug}`;

export function chunkName(moduleId: string | null): string | null {
  if (moduleId?.startsWith(`\0${ARTICLE}`)) return articleChunk(moduleId.slice(ARTICLE.length + 1));
  if (moduleId?.startsWith(`\0${PLACE}`)) return placeChunk(moduleId.slice(PLACE.length + 1));
  return null;
}

const loaders = (prefix: string, slugs: string[]) =>
  `{${slugs.map((slug) => `${JSON.stringify(slug)}:()=>import(${JSON.stringify(prefix + slug)})`).join(',')}}`;

const LONG_TEXTS = `
const articles = ${loaders(ARTICLE, INITIAL_ARTICLES.map((article) => article.slug))};
const places = ${loaders(PLACE, Object.keys(PLACE_DETAILS))};
const load = async (from, slug) => (Object.hasOwn(from, slug) ? (await from[slug]()).default : undefined);
export const loadArticle = (slug) => load(articles, slug);
export const loadAllArticles = () => Promise.all(Object.keys(articles).map(loadArticle));
export const loadPlaceDetails = (slug) => load(places, slug);
`;

export function splitContent(): Plugin {
  const bySlug = new Map(INITIAL_ARTICLES.map((article) => [article.slug, article]));
  return {
    name: 'split-content',
    enforce: 'pre',
    resolveId(id) {
      return id.startsWith(ARTICLE) || id.startsWith(PLACE) ? `\0${id}` : null;
    },
    load(id) {
      if (id.startsWith(`\0${ARTICLE}`)) {
        return `export default ${JSON.stringify(bySlug.get(id.slice(ARTICLE.length + 1)))}`;
      }
      if (id.startsWith(`\0${PLACE}`)) {
        return `export default ${JSON.stringify(PLACE_DETAILS[id.slice(PLACE.length + 1)])}`;
      }
      if (id.endsWith('/src/data/articles.ts')) {
        return `export const INITIAL_ARTICLES = ${JSON.stringify(INITIAL_ARTICLES.map(articleIndexEntry))}`;
      }
      if (id.endsWith('/src/data/longTexts.ts')) return LONG_TEXTS;
      return null;
    },
  };
}
