import { useEffect, useReducer } from 'react';
import { loadArticle } from '../data/longTexts';
import type { Route } from '../router';
import type { Article } from '../types';

/** Articles whose text has arrived, in the source language. Kept for the visit. */
const loaded = new Map<string, Article>();

/** Articles whose text this page prints: its own, or the ones about its event. */
export function articleSlugsFor(route: Route, articles: Article[]): string[] {
  if (route.view !== 'article' && route.view !== 'event') return [];
  return articles
    .filter((article) => (route.view === 'article' ? article.slug : article.eventSlug) === route.slug)
    .map((article) => article.slug);
}

export async function preloadArticles(slugs: string[]): Promise<void> {
  await Promise.all(
    slugs.map(async (slug) => {
      if (loaded.has(slug)) return;
      const article = await loadArticle(slug);
      if (article) loaded.set(slug, article);
    }),
  );
}

const RELOADED_KEY = 'chisinau_reloaded_for';

/**
 * A tab left open across a deploy asks for a file that no longer exists. The
 * address is already the right one, so loading it afresh fixes that; once per
 * address, so being offline does not turn into a loop.
 */
function reloadOnce(): void {
  try {
    const here = window.location.pathname;
    if (sessionStorage.getItem(RELOADED_KEY) === here) return;
    sessionStorage.setItem(RELOADED_KEY, here);
    window.location.reload();
  } catch {
    // Without storage there is no way to tell a retry from a loop.
  }
}

/**
 * The full records behind these slugs, or `null` until all of them are here.
 * Texts already loaded (see main.tsx) are returned on the first render.
 */
export function useFullArticles(slugs: string[]): Article[] | null {
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  const key = slugs.join(' ');

  useEffect(() => {
    const wanted = key ? key.split(' ') : [];
    if (wanted.every((slug) => loaded.has(slug))) return;
    let cancelled = false;
    preloadArticles(wanted).then(
      () => {
        if (!cancelled) refresh();
      },
      () => {
        if (!cancelled) reloadOnce();
      },
    );
    return () => {
      cancelled = true;
    };
  }, [key]);

  const found = slugs.map((slug) => loaded.get(slug));
  return found.every((article): article is Article => Boolean(article)) ? found : null;
}
