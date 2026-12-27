import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Place } from '../types';
import { PlaceCard } from './PlaceCard';
import { useT } from '../i18n';

interface CafesSectionProps {
  places: Place[];
  favorites: string[];
  onSelectPlace: (place: Place) => void;
  onToggleFavorite: (id: string, event: React.MouseEvent) => void;
  onOpenCafes: () => void;
  limit?: number;
}

/** Fisher–Yates on a copy, so the same cafes do not lead every visit. */
function pickRandom<T>(items: T[], count: number): T[] {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

/**
 * A handful of cafes under the articles, drawn at random each time the home
 * page is opened. The draw is made once per visit (not on every render) so the
 * cards do not shuffle under the reader's cursor.
 */
export const CafesSection: React.FC<CafesSectionProps> = ({
  places,
  favorites,
  onSelectPlace,
  onToggleFavorite,
  onOpenCafes,
  limit = 5,
}) => {
  const t = useT();
  const [cafeIds] = useState<string[]>(() =>
    pickRandom<Place>(
      places.filter((place) => place.category === 'cafes'),
      limit,
    ).map((place) => place.id),
  );

  const cafes: Place[] = [];
  for (const id of cafeIds) {
    const place = places.find((item) => item.id === id);
    if (place) cafes.push(place);
  }
  if (cafes.length === 0) return null;

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
            {t.cafesSection.title}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">{t.cafesSection.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onOpenCafes}
          className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-zinc-900 hover:gap-2.5 transition-all self-start sm:self-auto"
        >
          {t.cafesSection.all}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cafes.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            variant="compact"
            isFavorite={favorites.includes(place.id)}
            onToggleFavorite={onToggleFavorite}
            onSelectPlace={onSelectPlace}
          />
        ))}
      </div>
    </section>
  );
};
