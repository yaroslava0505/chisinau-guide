import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, ImageOff, MapPin } from 'lucide-react';
import type { CityEvent } from '../types';
import { featuredEvents, formatDate, occurrenceLabel, runningUntil } from '../utils/events';
import { getEventImage } from '../utils/illustrations';
import { useT } from '../i18n';

/** How long one poster stays on screen before the strip moves on. */
const SLIDE_MS = 6500;

/* On phones the controls are one thin line: bare chevrons 28px tall, with the
   tap area stretched to 44px by ::before. The circles start at md. */
const ARROW =
  "relative flex h-7 w-11 items-center justify-center text-zinc-900 transition before:absolute before:-inset-y-2 before:inset-x-0 before:content-[''] active:scale-95 md:h-11 md:rounded-full md:border md:border-zinc-200 md:bg-white md:before:hidden md:hover:border-zinc-900";

interface EventPostersProps {
  events: CityEvent[];
  onSelectEvent: (event: CityEvent) => void;
}

/**
 * The main events of the coming days at the top of the home page, one at a time.
 * There is no card: the photo dissolves into the page background (.poster-fade)
 * and the text sits on the page itself. It moves on by itself (the progress bar under the active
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
    <section
      aria-roledescription="carousel"
      aria-label={copy.title}
      className="group/posters relative overflow-hidden select-none touch-pan-y"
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
      {/* Slides are stacked in one grid cell and cross-fade in place. */}
      <div className="grid">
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
              className={`min-w-0 [grid-area:1/1] ${active ? '' : 'pointer-events-none'}`}
            >
              <button
                type="button"
                tabIndex={active ? 0 : -1}
                onClick={() => onSelectEvent(event)}
                className="relative flex h-full w-full flex-col justify-start text-left cursor-pointer"
              >
                <span
                  className={`poster-fade relative block min-h-[340px] w-full flex-1 overflow-hidden transition-opacity duration-1000 motion-reduce:transition-none sm:min-h-[400px] md:absolute md:inset-y-0 md:right-0 md:min-h-0 md:w-[66%] md:max-w-[1100px] 2xl:right-[calc(50%-48rem)] ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={getEventImage(event)}
                    alt={
                      event.image_caption ||
                      (event.image_credit ? event.title : `${t.common.illustrative}: ${event.category}`)
                    }
                    loading={i === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                    style={{ objectPosition: event.image_focus }}
                    className={`absolute inset-0 h-full w-full object-cover transition-transform ease-out duration-[8000ms] motion-reduce:transition-none ${
                      active ? 'scale-100' : 'scale-105'
                    }`}
                  />
                </span>

                <span
                  className={`relative mx-auto block w-full max-w-7xl px-4 transition-all motion-reduce:transition-none sm:px-6 md:flex md:h-[360px] md:items-center md:pb-14 lg:px-8 ${
                    active ? 'opacity-100 translate-y-0 duration-700 delay-300' : 'opacity-0 translate-y-3 duration-200'
                  }`}
                >
                  <span className="-mt-[104px] block md:mt-0 md:w-[44%] md:max-w-lg">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-bold text-zinc-900">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {until ? `${copy.until} ${formatDate(until, t)}` : occurrenceLabel(event, t)}
                      {event.time && !until ? <span className="text-zinc-500">· {event.time}</span> : null}
                    </span>
                    <span className="mt-2.5 block text-xl font-extrabold leading-tight text-zinc-900 font-['Outfit',sans-serif] [text-wrap:balance] sm:text-2xl lg:text-[2rem] line-clamp-3">
                      {event.title}
                    </span>
                    <span className="mt-2 flex items-center gap-1.5 text-sm text-zinc-600">
                      <MapPin className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
                      <span className="truncate">{event.location_name}</span>
                    </span>
                    <span className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-zinc-900 underline decoration-zinc-300 decoration-2 underline-offset-4 transition-all group-hover/posters:gap-2.5 group-hover/posters:decoration-zinc-900">
                      {copy.details}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </span>

                <span
                  className={`absolute right-3 top-3 2xl:right-[calc(50%-38rem)] inline-flex items-center gap-1 rounded-md bg-white/75 px-2 py-0.5 text-[10px] font-medium text-zinc-700 backdrop-blur-sm transition-opacity duration-700 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {event.image_credit ? (
                    `${t.common.photo}: ${event.image_credit.author} · ${event.image_credit.license}`
                  ) : (
                    <>
                      <ImageOff className="h-3 w-3" aria-hidden="true" />
                      {t.common.illustrative}
                    </>
                  )}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {many && (
        <div className="pointer-events-none relative mx-auto mt-2 max-w-7xl px-4 pb-2 sm:px-6 md:pb-0 md:absolute md:inset-x-0 md:bottom-3 md:mt-0 lg:px-8">
          <div className="pointer-events-auto -mx-3 flex items-center justify-between gap-3 md:mx-0 md:w-fit md:justify-start">
            <button type="button" onClick={() => go(current - 1)} aria-label={copy.prev} className={ARROW}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2">
              {slides.map((event, i) => {
                const active = i === current;
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={copy.goTo(i + 1, total)}
                    aria-current={active}
                    className={`relative h-[3px] overflow-hidden rounded-full bg-zinc-300 md:h-1.5 transition-all duration-500 ${
                      active ? 'w-10' : 'w-4 hover:bg-zinc-400'
                    }`}
                  >
                    {active && (
                      <span
                        key={`${current}-${reduceMotion ? 'still' : 'run'}`}
                        className={`absolute inset-y-0 left-0 rounded-full bg-zinc-900 ${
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
            <button type="button" onClick={() => go(current + 1)} aria-label={copy.next} className={ARROW}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
