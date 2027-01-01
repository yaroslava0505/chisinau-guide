import React from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import type { CityEvent } from '../types';
import { navigate, withLocale } from '../router';
import { useLocale } from '../i18n';
import { occurrenceLabel } from '../utils/events';

/**
 * One line for a returning visitor: what they saved and what comes first.
 * Renders nothing for everybody else.
 */
export const SavedStrip: React.FC<{ placesCount: number; savedEvents: CityEvent[] }> = ({
  placesCount,
  savedEvents,
}) => {
  const { locale, t } = useLocale();
  if (placesCount + savedEvents.length === 0) return null;

  const href = withLocale('/favorites', locale);
  const next = savedEvents[0];

  return (
    <a
      href={href}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        navigate(href);
      }}
      className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm hover:border-zinc-400 transition-colors"
    >
      <Heart className="w-4 h-4 shrink-0 text-rose-500 fill-current" aria-hidden="true" />
      <span className="min-w-0 flex-1 text-zinc-600">
        <span className="font-bold text-zinc-900">
          {t.favorites.strip(placesCount + savedEvents.length)}
        </span>
        {next && ` ${t.favorites.stripNext(next.title, occurrenceLabel(next, t))}`}
      </span>
      <ArrowRight className="w-4 h-4 shrink-0 text-zinc-400" aria-hidden="true" />
    </a>
  );
};
