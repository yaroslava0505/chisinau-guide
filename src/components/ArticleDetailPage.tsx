import React, { Suspense, lazy } from 'react';
import { ArrowLeft, ArrowRight, Calendar, ImageOff, Ticket } from 'lucide-react';
import type { Article, CityEvent, Place } from '../types';
import { getArticleImage } from '../utils/seo';
import { categoryName } from '../i18n/labels';
import { useLocale } from '../i18n';
import { withLocale } from '../router';
import { PlaceCard } from './PlaceCard';
import { ArticleCard } from './ArticleCard';
import { Breadcrumbs } from './ui/Breadcrumbs';
import { AdSlot } from './ui/AdSlot';
import { PartnerCallout } from './ui/PartnerCallout';
import { ArticleGallery } from './ui/ArticleGallery';

// Leaflet is heavy and only a few articles carry a map, so it loads on demand.
const ArticleMap = lazy(() =>
  import('./ui/ArticleMap').then((module) => ({ default: module.ArticleMap })),
);
import { occurrenceLabel } from '../utils/events';
import { adPosition, parseArticleBlock, parseInline } from '../utils/articleBlocks';

const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {parseInline(text).map((part, i) =>
      part.href ? (
        <a key={i} href={part.href} className="font-semibold text-rose-600 underline underline-offset-2 hover:text-rose-700">
          {part.text}
        </a>
      ) : (
        <React.Fragment key={i}>{part.text}</React.Fragment>
      ),
    )}
  </>
);

/** One entry of `Article.body`: a paragraph, or a heading, list or table. */
const BodyBlock: React.FC<{ raw: string; index: number }> = ({ raw, index }) => {
  const block = parseArticleBlock(raw, index);
  switch (block.type) {
    case 'h2':
      return (
        <h2 id={block.id} className="pt-4 text-2xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
          {block.text}
        </h2>
      );
    case 'h3':
      return <h3 className="pt-2 text-lg font-bold text-zinc-900">{block.text}</h3>;
    case 'ul':
      return (
        <ul className="list-disc pl-6 space-y-1.5">
          {block.items.map((item, i) => (
            <li key={i}><Inline text={item} /></li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="list-decimal pl-6 space-y-1.5">
          {block.items.map((item, i) => (
            <li key={i}><Inline text={item} /></li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="overflow-x-auto -mx-1">
          <table className="min-w-full text-sm border-collapse">
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} className="text-left font-bold text-zinc-900 border-b-2 border-zinc-200 px-2 py-2 align-bottom">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-zinc-100">
                  {row.map((cell, i) => (
                    <td key={i} className="px-2 py-2 align-top"><Inline text={cell} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p><Inline text={block.text} /></p>;
  }
};

interface ArticleDetailPageProps {
  article: Article;
  places: Place[];
  events: CityEvent[];
  favorites: string[];
  onToggleFavorite: (id: string, event: React.MouseEvent) => void;
  onSelectPlace: (place: Place) => void;
  onSelectEvent: (event: CityEvent) => void;
  onBackToArticles: () => void;
  onOpenCategory: () => void;
  /** Other guides to read next — keeps a search visitor on the site. */
  moreArticles: Article[];
  onSelectArticle: (article: Article) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  places,
  events,
  favorites,
  onToggleFavorite,
  onSelectPlace,
  onSelectEvent,
  onBackToArticles,
  onOpenCategory,
  moreArticles,
  onSelectArticle,
}) => {
  const { locale, t } = useLocale();

  const relatedPlaces = article.placeSlugs
    .map((slug) => places.find((place) => place.slug === slug))
    .filter((place): place is Place => Boolean(place));

  const mapPoints = [
    ...(article.mapPoints ?? []),
    // A catalogue place already carries its coordinates, so an article that
    // maps its own places repeats nothing.
    ...(article.mapFromPlaces
      ? relatedPlaces.map((place) => ({
          name: place.name,
          latitude: place.latitude,
          longitude: place.longitude,
          note: place.address,
          href: withLocale(`/${place.category.replace('_', '-')}/${place.slug}`, locale),
        }))
      : []),
  ];
  // Where the map sits in the text. Clamped, so a bad index never swallows
  // paragraphs or pushes the map past the end of the piece.
  const mapSplit =
    mapPoints.length > 0
      ? Math.min(Math.max(article.mapAfterParagraph ?? 2, 1), article.body.length)
      : article.body.length;
  const bodyAboveMap = article.body.slice(0, mapSplit);
  const bodyBelowMap = article.body.slice(mapSplit);

  // One ad early in the text, where it is actually seen. A second one at the
  // end only when there is a good stretch of reading between the two.
  const adAt = adPosition(article.body, mapPoints.length > 0 ? mapSplit : -1);
  const adAtEnd = adAt < 0 || article.body.length - adAt >= 10;
  const block = (raw: string, index: number) => (
    <React.Fragment key={index}>
      {index === adAt && <AdSlot key={article.slug} className="py-4" />}
      <BodyBlock raw={raw} index={index} />
    </React.Fragment>
  );

  const relatedEvent = article.eventSlug
    ? events.find((event) => event.slug === article.eventSlug)
    : undefined;

  return (
    <div className="py-8 sm:py-10 max-w-3xl mx-auto space-y-8">
      <Breadcrumbs
        items={[
          { label: t.common.home, path: '/' },
          { label: t.articles.indexTitle, path: '/articles' },
          { label: article.title },
        ]}
      />

      <button
        type="button"
        onClick={onBackToArticles}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        {t.articles.backToArticles}
      </button>

      <header className="space-y-3">
        <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-100 text-zinc-700">
          {categoryName(t, article.category)}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-['Outfit',sans-serif] leading-tight">
          {article.title}
        </h1>
        <p className="text-base text-zinc-600 leading-relaxed">{article.excerpt}</p>
        <p className="flex items-center gap-1.5 text-xs text-zinc-400">
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          {t.articles.publishedOn(article.publishedAt)}
        </p>
      </header>

      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-zinc-100">
        <img
          src={getArticleImage(article)}
          alt={article.image ? article.imageCaption || article.title : `${t.common.illustrative}: ${categoryName(t, article.category)}`}
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        {article.imageCredit ? (
          <a
            href={article.imageCredit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 left-3 inline-flex items-center px-2 py-1 rounded-lg bg-black/55 backdrop-blur-sm text-white text-[10px] font-semibold hover:bg-black/70"
          >
            {t.common.photo}: {article.imageCredit.author} · {article.imageCredit.license}
          </a>
        ) : (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-black/55 backdrop-blur-sm text-white text-[10px] font-semibold">
            <ImageOff className="w-3 h-3" aria-hidden="true" />
            {t.common.illustrative}
          </span>
        )}
      </div>
      {article.imageCaption && (
        <p className="-mt-3 text-xs text-zinc-500">{article.imageCaption}</p>
      )}

      {relatedEvent && (
        <section className="bg-zinc-900 text-white rounded-3xl p-5 sm:p-6 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            {t.events.whenWhere}
          </h2>
          <dl className="grid sm:grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-zinc-400 text-xs">{t.admin.columns.date}</dt>
              <dd className="font-bold">{occurrenceLabel(relatedEvent, t)} · {relatedEvent.time}</dd>
            </div>
            <div>
              <dt className="text-zinc-400 text-xs">{t.admin.columns.place}</dt>
              <dd className="font-bold">{relatedEvent.location_name}</dd>
            </div>
            <div>
              <dt className="text-zinc-400 text-xs">{t.admin.columns.price}</dt>
              <dd className="font-bold">{relatedEvent.price}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {relatedEvent.ticket_url && (
              <a
                href={relatedEvent.ticket_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-zinc-900 font-bold text-sm px-5 py-3 rounded-2xl hover:bg-zinc-100 transition-colors"
              >
                <Ticket className="w-4 h-4" aria-hidden="true" />
                {t.events.tickets}
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelectEvent(relatedEvent)}
              className="text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              {t.common.details}
            </button>
          </div>
        </section>
      )}

      <div className="space-y-4 text-base text-zinc-700 leading-relaxed">
        {bodyAboveMap.map((paragraph, index) => block(paragraph, index))}
      </div>

      {mapPoints.length > 0 && (
        <Suspense fallback={<div className="h-72 sm:h-96 rounded-2xl bg-zinc-100" />}>
          <ArticleMap points={mapPoints} />
        </Suspense>
      )}

      {bodyBelowMap.length > 0 && (
        <div className="space-y-4 text-base text-zinc-700 leading-relaxed">
          {bodyBelowMap.map((paragraph, index) => block(paragraph, mapSplit + index))}
        </div>
      )}

      {article.gallery && article.gallery.length > 0 && (
        <ArticleGallery images={article.gallery} />
      )}

      {article.partner && <PartnerCallout partner={article.partner} />}

      {adAtEnd && <AdSlot key={article.slug} />}

      {relatedPlaces.length > 0 && (
        <section className="space-y-5 pt-2">
          <h2 className="text-xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
            {t.articles.relatedPlacesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {relatedPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isFavorite={favorites.includes(place.id)}
                onToggleFavorite={onToggleFavorite}
                onSelectPlace={onSelectPlace}
              />
            ))}
          </div>
        </section>
      )}

      {moreArticles.length > 0 && (
        <section className="space-y-5 pt-2">
          <h2 className="text-xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
            {t.articles.readAlso}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {moreArticles.map((item) => (
              <ArticleCard key={item.id} article={item} onSelectArticle={onSelectArticle} />
            ))}
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={onOpenCategory}
        className="inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold transition-colors"
      >
        {categoryName(t, article.category)}
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
