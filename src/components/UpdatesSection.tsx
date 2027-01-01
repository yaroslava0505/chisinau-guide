import React from 'react';
import { recentUpdates } from '../data/updates';
import { navigate, withLocale } from '../router';
import { useLocale } from '../i18n';
import { cityNow } from '../utils/cityTime';
import { formatDate, parseIsoDate } from '../utils/events';

/** What changed in the guide lately — a reason to look in again. */
export const UpdatesSection: React.FC = () => {
  const { locale, t } = useLocale();
  const updates = recentUpdates(cityNow());
  if (updates.length === 0) return null;

  const latest = parseIsoDate(updates[0].date)!;

  return (
    <section>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
        {t.updates.title(latest.getMonth())}
      </h2>
      <ul className="mt-4 border-t border-zinc-200">
        {updates.map((update) => {
          const href = withLocale(update.path, locale);
          return (
            <li key={update.path + update.date} className="border-b border-zinc-200">
              <a
                href={href}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  navigate(href);
                }}
                className="flex flex-col sm:flex-row sm:items-baseline gap-x-6 gap-y-0.5 py-3.5 group"
              >
                <time dateTime={update.date} className="shrink-0 sm:w-24 text-sm text-zinc-500">
                  {formatDate(parseIsoDate(update.date)!, t)}
                </time>
                <span className="text-base text-zinc-900 group-hover:underline underline-offset-4">
                  {update.text[locale]}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
