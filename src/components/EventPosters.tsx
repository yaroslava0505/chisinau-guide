import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, ImageOff, MapPin } from 'lucide-react';
import type { CityEvent } from '../types';
import { featuredEvents, formatDate, occurrenceLabel, runningUntil } from '../utils/events';
import { getEventImage } from '../utils/illustrations';
import { useT } from '../i18n';

/** How long one poster stays on screen before the strip moves on. */
const SLIDE_MS = 6500;

interface EventPostersProps {
  events: CityEvent[];
  onSelectEvent: (event: CityEvent) => void;
}

/**
 * The poster strip under the hero: the main events of the coming days, one big
 * poster at a time. It moves on by itself (the progress bar under the active
 * dot drives it, so there is no timer to drift), stops while the pointer or
 * keyboard focus is on it, and does not autoplay at all for people who asked
 * their system for reduced motion.
 */
export const EventPosters: React.FC<EventPostersProps> = ({ events, onSelectEvent }) => {
  const t = useT();
  const slides = useMemo(() => featuredEvents(events), [events]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const total = slides.length;
  const current = Math.min(index, Math.max(total - 1, 0));
  const go = useCallback((next: number) => setIndex(((next % total) + total) % total), [total]);

  if (total === 0) return null;
  const many = total > 1;
  const copy = t.events.posters;
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <section aria-roledescription="carousel" aria-label={copy.title} className="-mx-4 -mt-8 md:mx-0 md:mt-0">
      <div
        className="group/posters relative overflow-hidden bg-zinc-900 select-none touch-pan-y [container-type:inline-size] md:rounded-3xl md:shadow-xl md:shadow-zinc-900/10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          touchX.current = null;
          setPaused(false);
          if (start === null || !many) return;
          const dx = e.changedTouches[0].clientX - start;
          if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
        }}
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === 'ArrowRight') go(current + 1);
          if (e.key === 'ArrowLeft') go(current - 1);
        }}
      >
        {/* Phones: slides are stacked and cross-fade in place. From md up: a sliding strip. */}
        <div
          className="grid md:flex md:translate-x-[var(--poster-x)] md:transition-transform md:duration-[900ms] md:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ '--poster-x': `-${current * 100}%` } as React.CSSProperties}
        >
          {slides.map((event, i) => {
            const active = i === current;
            const until = runningUntil(event);
            return (
              <div
                key={event.id}
                role="group"
                aria-roledescription="slide"
                aria-label={copy.goTo(i + 1, total)}
                aria-hidden={!active}
                className={`relative w-full min-w-0 [grid-area:1/1] transition-opacity duration-700 motion-reduce:transition-none md:shrink-0 md:basis-full md:opacity-100 ${
                  active ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <button
                  type="button"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onSelectEvent(event)}
                  className="block w-full bg-zinc-900 text-left cursor-pointer"
                >
                  <span className="relative block h-[calc(100svh-13.5rem)] min-h-[400px] max-h-[640px] overflow-hidden md:h-auto md:min-h-0 md:max-h-none md:aspect-[2/1]">
                    <img
                      src={getEventImage(event)}
                      alt={
                        event.image_caption ||
                        (event.image_credit ? event.title : `${t.common.illustrative}: ${event.category}`)
                      }
                      loading={i === 0 ? 'eager' : 'lazy'}
                      draggable={false}
                      style={{ objectPosition: event.image_focus }}
                      className={`h-full w-full object-cover transition-transform ease-out duration-[8000ms] motion-reduce:transition-none ${
                        active ? 'scale-100' : 'scale-110'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/90 via-black/55 to-transparent md:h-1/4 md:from-black/60 md:via-transparent"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-black/55 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                      {event.image_credit ? (
                        `${t.common.photo}: ${event.image_credit.author} · ${event.image_credit.license}`
                      ) : (
                        <>
                          <ImageOff className="h-3 w-3" aria-hidden="true" />
                          {t.common.illustrative}
                        </>
                      )}
                    </span>
                  </span>

                  <span
                    className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-9 text-white transition-all duration-700 delay-300 motion-reduce:transition-none md:static md:items-center md:gap-8 md:px-9 md:py-5 ${
                      active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-zinc-900">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {until ? `${copy.until} ${formatDate(until, t)}` : occurrenceLabel(event, t)}
                        {event.time && !until ? <span className="text-zinc-500">· {event.time}</span> : null}
                      </span>
                      <span className="mt-2 block text-xl font-extrabold leading-tight font-['Outfit',sans-serif] [text-wrap:balance] sm:text-2xl md:text-3xl line-clamp-3 md:line-clamp-2">
                        {event.title}
                      </span>
                      <span className="mt-1.5 flex items-center gap-1.5 text-sm text-white/75">
                        <MapPin className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                        <span className="truncate">{event.location_name}</span>
                      </span>
                    </span>
                    <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold md:gap-2 md:px-5 md:py-2.5 md:text-sm text-zinc-900 transition-all group-hover/posters:gap-3">
                      {copy.details}
                      <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(current - 1)}
              aria-label={copy.prev}
              className="absolute left-3 top-[38%] md:top-[25cqw] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white active:scale-95 sm:left-5 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(current + 1)}
              aria-label={copy.next}
              className="absolute right-3 top-[38%] md:top-[25cqw] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white active:scale-95 sm:right-5 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>

            <span
              aria-hidden="true"
              className="absolute left-3 top-3 z-10 rounded-lg bg-black/55 px-2 py-1 text-[11px] font-bold tabular-nums text-white backdrop-blur-sm md:hidden"
            >
              {current + 1} / {total}
            </span>

            <div className="absolute inset-x-0 bottom-4 md:bottom-auto md:top-[calc(50cqw-1.75rem)] z-10 flex justify-center gap-2 px-16">
              {slides.map((event, i) => {
                const active = i === current;
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={copy.goTo(i + 1, total)}
                    aria-current={active}
                    className={`relative h-1.5 overflow-hidden rounded-full bg-white/40 transition-all duration-500 ${
                      active ? 'w-10' : 'w-4 hover:bg-white/70'
                    }`}
                  >
                    {active && (
                      <span
                        key={`${current}-${reduceMotion ? 'still' : 'run'}`}
                        className={`absolute inset-y-0 left-0 rounded-full bg-white ${
                          reduceMotion ? 'w-full' : 'poster-progress'
                        }`}
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => go(current + 1)}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
