import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Compass, Heart, Share2, Trash2 } from 'lucide-react';
import type { CityEvent, Place, PlaceCategoryId } from '../types';
import { PlaceCard } from './PlaceCard';
import { EventCard } from './EventsSection';
import { CATEGORY_META } from '../data/taxonomy';
import { useLocale } from '../i18n';
import { absoluteUrl, buildPath } from '../router';
import { sharedListQuery } from '../utils/sharedList';
import { categoryName } from '../i18n/labels';

interface FavoritesViewProps {
  favoritesPlaces: Place[];
  /** Upcoming only, soonest first. */
  savedEvents: CityEvent[];
  /** Ids already in this visitor's own favourites. */
  favorites: string[];
  /** Somebody else's list, opened from a link; it is not theirs to edit. */
  shared?: boolean;
  onSaveShared: () => void;
  onOpenOwn: () => void;
  onSelectPlace: (place: Place) => void;
  onSelectEvent: (event: CityEvent) => void;
  onToggleFavorite: (id: string) => void;
  onClearAll: () => void;
  onBackToExplore: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoritesPlaces,
  savedEvents,
  favorites,
  shared = false,
  onSaveShared,
  onOpenOwn,
  onSelectPlace,
  onSelectEvent,
  onToggleFavorite,
  onClearAll,
  onBackToExplore,
}) => {
  const { locale, t } = useLocale();
  const [copied, setCopied] = useState(false);
  const total = favoritesPlaces.length + savedEvents.length;

  const share = async () => {
    const query = sharedListQuery({
      places: favoritesPlaces.map((place) => place.slug),
      events: savedEvents.map((event) => event.slug),
    });
    const url = `${absoluteUrl(buildPath({ view: 'favorites' }, locale))}?${query}`;

    // The phone's own share sheet where there is one, the clipboard elsewhere.
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title: t.favorites.shareTitle, url });
      } catch {
        // The visitor closed the sheet.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(t.detail.copyPrompt, url);
    }
  };

  // Favourites are grouped by category so the page reads as sections
  // (місця, кафе, прогулянки, активності) rather than one flat grid.
  const groups = useMemo(() => {
    return CATEGORY_META.filter((category) => category.id !== 'events')
      .map((category) => ({
        category,
        places: favoritesPlaces.filter((place) => place.category === (category.id as PlaceCategoryId)),
      }))
      .filter((group) => group.places.length > 0);
  }, [favoritesPlaces]);

  return (
    <div className="py-6 sm:py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
        <div>
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-zinc-900 mb-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t.favorites.backToGuide}
          </button>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
            {shared ? t.favorites.sharedTitle : t.favorites.title}
          </h1>
          <p className="text-sm text-zinc-500 mt-1.5">
            {shared
              ? t.favorites.sharedSubtitle(total)
              : total > 0
                ? t.favorites.subtitle(total)
                : t.favorites.subtitleEmpty}
          </p>
        </div>

        {shared && (
          <div className="flex flex-wrap gap-2 self-start">
            <button
              type="button"
              onClick={onSaveShared}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900 text-white text-sm font-bold hover:bg-zinc-800 transition-colors min-h-[48px]"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {t.favorites.saveShared}
            </button>
            <button
              type="button"
              onClick={onOpenOwn}
              className="px-5 py-3 rounded-2xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-800 hover:border-zinc-400 transition-colors min-h-[48px]"
            >
              {t.favorites.title}
            </button>
          </div>
        )}

        {!shared && total > 0 && (
          <div className="flex flex-wrap gap-2 self-start">
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-sm font-bold hover:bg-zinc-800 transition-colors min-h-[44px]"
          >
            {copied ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Share2 className="w-4 h-4" aria-hidden="true" />
            )}
            {copied ? t.favorites.linkCopied : t.favorites.share}
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors self-start min-h-[44px]"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            {t.favorites.clearAll}
          </button>
          </div>
        )}
      </header>

      {savedEvents.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
            {t.favorites.eventsTitle}
            <span className="ml-2 text-sm font-semibold text-zinc-400">{savedEvents.length}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedEvents.map((event) => (
              <EventCard key={event.id} event={event} t={t} onSelectEvent={onSelectEvent} />
            ))}
          </div>
        </section>
      )}

      {total === 0 ? (
        <div className="py-16 text-center max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-zinc-100 text-zinc-400 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-zinc-900">
            {t.favorites.emptyTitle}
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed">{t.favorites.emptyText}</p>
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors min-h-[48px]"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            {t.favorites.explore}
          </button>
        </div>
      ) : (
        groups.map(({ category, places }) => (
          <section key={category.id} className="space-y-4">
            <h2 className="text-xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
              {categoryName(t, category.id)}
              <span className="ml-2 text-sm font-semibold text-zinc-400">{places.length}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {places.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  isFavorite={!shared || favorites.includes(place.id)}
                  onToggleFavorite={(id, event) => {
                    event.stopPropagation();
                    event.preventDefault();
                    onToggleFavorite(id);
                  }}
                  onSelectPlace={onSelectPlace}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
};
