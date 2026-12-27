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
    <section aria-roledescription="carousel" aria-label={copy.title} className="space-y-4">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 font-['Outfit',sans-serif]">
        {copy.title}
      </h2>

      <div
        className="group/posters relative overflow-hidden rounded-3xl bg-zinc-900 shadow-xl shadow-zinc-900/10 select-none [container-type:inline-size]"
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
        <div
          className="flex transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${current * 100}%)` }}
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
                className="relative w-full shrink-0 basis-full"
              >
                <button
                  type="button"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onSelectEvent(event)}
                  className="flex w-full flex-col bg-zinc-900 text-left cursor-pointer md:aspect-[2.6/1] md:flex-row"
                >
                  <span className="relative block aspect-[16/9] shrink-0 overflow-hidden md:order-2 md:h-full">
                    <img
                      src={getEventImage(event)}
                      alt={
                        event.image_caption ||
                        (event.image_credit ? event.title : `${t.common.illustrative}: ${event.category}`)
                      }
                      loading={i === 0 ? 'eager' : 'lazy'}
                      draggable={false}
                      className={`h-full w-full object-cover transition-transform ease-out duration-[8000ms] motion-reduce:transition-none ${
                        active ? 'scale-100' : 'scale-110'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 hidden w-14 bg-linear-to-r from-zinc-900 to-transparent md:block"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-black/55 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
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
                    className={`relative flex flex-1 flex-col justify-center px-5 pt-5 pb-12 text-white transition-all duration-700 delay-300 motion-reduce:transition-none md:py-6 md:pl-20 md:pr-4 ${
                      active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                    }`}
                  >
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-zinc-900">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {until ? `${copy.until} ${formatDate(until, t)}` : occurrenceLabel(event, t)}
                      {event.time && !until ? <span className="text-zinc-500">· {event.time}</span> : null}
                    </span>
                    <span className="mt-3 block text-xl font-extrabold leading-tight font-['Outfit',sans-serif] [text-wrap:balance] sm:text-2xl lg:text-3xl line-clamp-4">
                      {event.title}
                    </span>
                    <span className="mt-2 flex items-center gap-1.5 text-sm text-white/80">
                      <MapPin className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                      <span className="truncate">{event.location_name}</span>
                    </span>
                    <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-zinc-900 transition-all group-hover/posters:gap-3">
                      {copy.details}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
              className="absolute left-3 top-[28cqw] md:top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white active:scale-95 sm:left-5 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(current + 1)}
              aria-label={copy.next}
              className="absolute right-3 top-[28cqw] md:top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg backdrop-blur transition hover:scale-110 hover:bg-white active:scale-95 sm:right-5 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2 px-16 md:bottom-5 md:justify-start md:pl-20 md:pr-0">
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
