import React from 'react';
import { CalendarPlus } from 'lucide-react';
import { useLocale } from '../i18n';
import { googleFeedUrl, webcalFeedUrl } from '../utils/calendar';

/** Subscribe once and the whole afisha keeps itself up to date in the phone. */
export const CalendarSubscribe: React.FC = () => {
  const { locale, t } = useLocale();
  const link =
    'inline-flex items-center px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm font-semibold text-zinc-900 hover:border-zinc-400 transition-colors';

  return (
    <aside className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-zinc-100 p-5 sm:px-6">
      <div className="flex gap-3">
        <CalendarPlus className="w-5 h-5 mt-0.5 shrink-0 text-zinc-500" aria-hidden="true" />
        <div>
          <h2 className="font-bold text-zinc-900">{t.calendar.title}</h2>
          <p className="text-sm text-zinc-600 mt-0.5 max-w-xl">{t.calendar.text}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 shrink-0">
        <a href={googleFeedUrl(locale)} target="_blank" rel="noopener noreferrer" className={link}>
          {t.calendar.google}
        </a>
        <a href={webcalFeedUrl(locale)} className={link}>
          {t.calendar.apple}
        </a>
      </div>
    </aside>
  );
};
