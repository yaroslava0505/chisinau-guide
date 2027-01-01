import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { navigate, withLocale } from '../../router';
import { useLocale } from '../../i18n';

/**
 * An ad placement.
 *
 * Renders the AdSense unit when a publisher and slot id are known. When Google
 * has nothing to show, the block disappears — or, where `houseFallback` is
 * set, the guide's own "this space is for rent" card takes the spot. Either
 * way the block is labelled, and its height is reserved up front so nothing
 * below it jumps when the ad loads.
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
  /** The guide's own card holds the spot until — and unless — Google fills it. */
  houseFallback?: boolean;
  className?: string;
}

/** Ask for the ad this long before it scrolls into view. */
const PRELOAD = '600px 0px';

/** `loaded` turns true once Google's script has actually run. */
const adsLibrary = () =>
  window as unknown as { adsbygoogle?: unknown[] & { loaded?: boolean } };

export const AdSlot: React.FC<AdSlotProps> = ({
  slot = DEFAULT_SLOT,
  compact = false,
  houseFallback = false,
  className = '',
}) => {
  const { locale, t } = useLocale();
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const configured = Boolean(CLIENT && slot);
  // AdSense marks a unit it had nothing to fill as data-ad-status="unfilled",
  // and that is most of the time: 206 impressions on 771 page views in the last
  // week of 2026. A reserved empty band under the word "Advertising" looks like
  // something broke, so the band never stays.
  const [empty, setEmpty] = useState(false);
  const [filled, setFilled] = useState(false);
  // An ad asked for on page load but sitting three screens down counts as
  // "shown" and is never seen; that drags down what every ad is worth. So the
  // request waits until the reader is about to reach the block.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const ins = insRef.current;
    if (!configured || !ins || near) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true);
      },
      // scrollMargin does the same inside a scrolling sheet, where supported.
      { rootMargin: PRELOAD, scrollMargin: PRELOAD } as IntersectionObserverInit,
    );
    observer.observe(ins);
    return () => observer.disconnect();
  }, [configured, near]);

  useEffect(() => {
    const ins = insRef.current;
    if (!configured || !ins || !near) return;

    const status = () => ins.getAttribute('data-ad-status');

    // Three ways the block can turn out empty, and each needs its own check.
    // AdSense answers "unfilled" — the observer catches it. It answered before
    // this effect ran — the observer never fires, so we look once right away.
    // Or nothing answers at all. If Google's script never ran (an ad blocker),
    // four seconds is enough to give up; if it did run, a slow phone gets ten,
    // so an ad that is on its way is not thrown out just before it arrives.
    const read = () => {
      if (status() === 'unfilled') setEmpty(true);
      if (status() === 'filled') setFilled(true);
    };
    const observer = new MutationObserver(read);
    observer.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
    read();

    const blocked = window.setTimeout(() => {
      if (status() !== 'filled' && !adsLibrary().adsbygoogle?.loaded) setEmpty(true);
    }, 4000);
    const deadline = window.setTimeout(() => {
      if (status() !== 'filled') setEmpty(true);
    }, 10000);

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
        (adsLibrary().adsbygoogle ||= []).push({});
        pushed.current = true;
      } catch {
        // A blocked or failed ad must never break the page around it.
      }
    }

    return () => {
      observer.disconnect();
      window.clearTimeout(blocked);
      window.clearTimeout(deadline);
    };
  }, [configured, near]);

  if (configured && empty && !houseFallback) return null;
  const useAdsense = configured && !empty;
  const showHouse = !useAdsense || (houseFallback && !filled);

  return (
    <aside className={`space-y-2 ${className}`} aria-label={t.ads.label}>
      <p className="text-[11px] uppercase tracking-wider text-zinc-400">{t.ads.label}</p>

      {/* Both share one grid cell, so swapping the card for an ad moves nothing. */}
      <div className={`grid grid-cols-1 ${houseFallback ? 'min-h-[280px]' : ''}`}>
        {showHouse && (
          <div
            className={`[grid-area:1/1] min-w-0 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-center md:justify-between gap-5 ${compact ? 'min-h-[110px]' : 'min-h-[180px]'}`}
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-2xl sm:text-3xl font-extrabold text-zinc-900 font-['Outfit',sans-serif] leading-tight">{t.ads.ownTitle}</p>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{t.ads.ownText}</p>
            </div>
            <a
              href={withLocale('/business', locale)}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                navigate(withLocale('/business', locale));
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold transition-colors self-start md:self-auto shrink-0"
            >
              {t.ads.ownCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}

        {useAdsense && (
          <ins
            ref={insRef}
            className={`adsbygoogle [grid-area:1/1] min-w-0 block w-full ${
              houseFallback && !filled ? 'pointer-events-none' : ''
            } ${compact ? 'min-h-[110px]' : 'min-h-[280px]'}`}
            data-ad-client={CLIENT}
            data-ad-slot={slot}
            data-ad-format={compact ? 'horizontal' : 'auto'}
            // Edge-to-edge ads are taller than the card they replace, and the
            // page would jump under the reader's thumb.
            data-full-width-responsive={houseFallback ? 'false' : 'true'}
          />
        )}
      </div>
    </aside>
  );
};

/** Puts an ad into a grid of cards, after the first few of them. */
export function withAd(cards: React.ReactNode[], ad: React.ReactNode, after = 3): React.ReactNode[] {
  return ad ? [...cards.slice(0, after), ad, ...cards.slice(after)] : cards;
}
