import React from 'react';
import { withAd } from './ui/AdSlot';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../types';
import { ArticleCard } from './ArticleCard';
import { useT } from '../i18n';

interface ArticlesSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  /** `page` renders the standalone /articles view, with no teaser limit. */
  variant?: 'home' | 'page';
  /** Number of cards shown in the home teaser. */
  limit?: number;
  onOpenAllArticles?: () => void;
  /** Overrides the section heading — used for the per-category block. */
  heading?: string;
  subheading?: string;
  /** Shown in the grid after the first row of cards. */
  ad?: React.ReactNode;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  articles,
  onSelectArticle,
  variant = 'home',
  limit = 3,
  onOpenAllArticles,
  heading,
  subheading,
  ad,
}) => {
  const t = useT();
  const isPage = variant === 'page';
  // Newest first, so a freshly published piece (e.g. this week's event
  // write-up) actually surfaces on the homepage teaser instead of sitting
  // behind older ones in catalogue order.
  const sorted = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const visible = isPage ? sorted : sorted.slice(0, limit);

  if (visible.length === 0) return null;

  return (
    <section className={isPage ? '' : 'space-y-5'}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h2
            className={`font-extrabold text-zinc-900 font-['Outfit',sans-serif] ${
              isPage ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {heading ?? (isPage ? t.articles.indexTitle : t.articles.homeTitle)}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            {subheading ?? (isPage ? t.articles.indexSubtitle : t.articles.homeSubtitle)}
          </p>
        </div>

        {!isPage && onOpenAllArticles && (
          <button
            type="button"
            onClick={onOpenAllArticles}
            className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-zinc-900 hover:gap-2.5 transition-all self-start sm:self-auto"
          >
            {t.articles.allArticles}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="grid grid-flow-row-dense gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {withAd(
          visible.map((article) => (
            <ArticleCard key={article.id} article={article} onSelectArticle={onSelectArticle} />
          )),
          ad,
        )}
      </div>
    </section>
  );
};
