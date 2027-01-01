import React from 'react';
import { Heart } from 'lucide-react';
import type { CityEvent } from '../../types';
import { useT } from '../../i18n';
import { toggleSavedEvent, useSavedEvents } from '../../utils/savedEvents';

/** The same heart places have: round over a picture, or a labelled button. */
export const SaveEventButton: React.FC<{ event: CityEvent; variant: 'overlay' | 'button' }> = ({
  event,
  variant,
}) => {
  const t = useT();
  const saved = useSavedEvents().includes(event.slug);

  return (
    <button
      type="button"
      onClick={(click) => {
        click.preventDefault();
        click.stopPropagation();
        toggleSavedEvent(event.slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? t.detail.removeFromFavorites(event.title) : t.detail.addToFavorites(event.title)}
      className={
        variant === 'overlay'
          ? `absolute top-2 right-2 p-3 rounded-full backdrop-blur-md transition-transform active:scale-90 ${
              saved ? 'bg-rose-500 text-white shadow-md' : 'bg-white/90 text-zinc-700 hover:text-rose-500 shadow-sm'
            }`
          : `inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold border transition-colors ${
              saved
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400'
            }`
      }
    >
      <Heart
        className={`${variant === 'overlay' ? 'w-5 h-5' : 'w-4 h-4'} ${saved ? 'fill-current' : ''}`}
        aria-hidden="true"
      />
      {variant === 'button' && (saved ? t.detail.saved : t.detail.save)}
    </button>
  );
};
