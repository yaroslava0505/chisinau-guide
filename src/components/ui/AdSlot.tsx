import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { navigate, withLocale } from '../../router';
import { useLocale } from '../../i18n';

/**
 * The single ad slot on the site.
 *
 * Renders the AdSense unit when a publisher and slot id are known, and the
 * guide's own "this space is for rent" card pointing at /business when they
 * are not — so the slot is never an empty hole. Either way the block is
 * labelled, and its height is reserved up front so nothing below it jumps
 * when the ad loads.
 */
// Both are public values that ship in the bundle anyway (the loader for the
// same publisher id sits in index.html), so they are defaults rather than
// required configuration; the env vars stay as an override.
const CLIENT = (import.meta.env?.VITE_ADSENSE_CLIENT as string | undefined) ?? 'ca-pub-4826700990844211';
const DEFAULT_SLOT = (import.meta.env?.VITE_ADSENSE_SLOT_ARTICLE as string | undefined) ?? '1225107166';

/** One unit per placement, so AdSense reports which one actually earns. */
export const AD_SLOTS = {
  article: DEFAULT_SLOT,
  events: '4627672267',
  home: '6605426352',
} as const;

interface AdSlotProps {
  /** AdSense slot id for this placement; falls back to the in-house card. */
  slot?: string;
  /**
   * A short banner instead of the tall rectangle. For pages where the ad sits
   * among the content rather than at the end of a read: it has to be visible
   * without pushing what the reader came for off the screen.
   */
  compact?: boolean;
  className?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ slot = DEFAULT_SLOT, compact = false, className = '' }) => {
  const { locale, t } = useLocale();
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const useAdsense = Boolean(CLIENT && slot);
  // AdSense marks a unit it had nothing to fill as data-ad-status="unfilled".
  // The site's own report says that is most of the time — 124 impressions on
  // 697 page views in a week — and a reserved empty band under the word
  // "Advertising" looks like something broke. So the whole block goes.
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    const ins = insRef.current;
    if (!useAdsense || !ins) return;

    const status = () => ins.getAttribute('data-ad-status');

    // Three ways the block can turn out empty, and each needs its own check.
    // AdSense answers "unfilled" — the observer catches it. It answered before
    // this effect ran — the observer never fires, so we look once right away.
    // Or nothing answers at all, because an ad blocker ate the script or the
    // request never came back; then the element just sits there with no answer
    // on it, so after a few seconds the block is kept only if AdSense has said
    // in its own words that it put an ad in.
    const observer = new MutationObserver(() => {
      if (status() === 'unfilled') setEmpty(true);
    });
    observer.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
    if (status() === 'unfilled') setEmpty(true);

    const deadline = window.setTimeout(() => {
      if (status() !== 'filled') setEmpty(true);
    }, 4000);

    // Only the request is once-per-slot. Everything above re-runs freely: an
    // effect that re-ran must still get its own observer and its own deadline,
    // or a second run would leave the block with nothing watching it.
    if (!pushed.current) {
      // The library is only fetched when an ad is actually configured.
      const SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`;
      if (!document.querySelector('script[src^="https://pagead2.googlesyndication.com"]')) {
        const script = document.createElement('script');
        script.src = SRC;
        script.async = true;
        script.crossOrigin = 'anonymous';
        document.head.appendChild(script);
      }

      try {
        ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ||= []).push({});
        pushed.current = true;
      } catch {
        // A blocked or failed ad must never break the page around it.
      }
    }

    return () => {
      observer.disconnect();
      window.clearTimeout(deadline);
    };
  }, [useAdsense]);

  if (useAdsense && empty) return null;

  return (
    <aside className={`space-y-2 ${className}`} aria-label={t.ads.label}>
      <p className="text-[11px] uppercase tracking-wider text-zinc-400">{t.ads.label}</p>

      {useAdsense ? (
        <ins
          ref={insRef}
          className={`adsbygoogle block w-full ${compact ? 'min-h-[110px]' : 'min-h-[280px]'}`}
          data-ad-client={CLIENT}
          data-ad-slot={slot}
          data-ad-format={compact ? 'horizontal' : 'auto'}
          data-full-width-responsive="true"
        />
      ) : (
        <div className={`rounded-3xl border border-dashed border-zinc-300 bg-white p-6 flex flex-col justify-center gap-3 ${compact ? 'min-h-[110px]' : 'min-h-[180px]'}`}>
          <p className="text-lg font-bold text-zinc-900 font-['Outfit',sans-serif]">{t.ads.ownTitle}</p>
          <p className="text-sm text-zinc-600 leading-relaxed max-w-prose">{t.ads.ownText}</p>
          <a
            href={withLocale('/business', locale)}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              navigate(withLocale('/business', locale));
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:gap-2.5 transition-all self-start"
          >
            {t.ads.ownCta}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </aside>
  );
};
