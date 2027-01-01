import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowRight, Calendar, ArrowLeft, ImageOff, MapPin } from 'lucide-react';
import type { CityEvent } from '../types';
import { featuredEvents, formatDate, occurrenceLabel, runningUntil } from '../utils/events';
import { getEventImage } from '../utils/illustrations';
import { useT } from '../i18n';

/** How long one poster stays on screen before the strip moves on. */
const SLIDE_MS = 6500;

const ARROW = 'pointer-events-auto flex h-16 w-11 items-center justify-center border border-white/25 bg-black/35 text-white hover:bg-black/70 md:h-24 md:w-14';

interface EventPostersProps {
  events: CityEvent[];
  onSelectEvent: (event: CityEvent) => void;
}

/**
 * The main events of the coming days at the top of the home page, one at a time.
 * The progress bar under the active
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
      className="poster-edge group/posters relative mx-auto max-w-[1312px] bg-zinc-950 text-white overflow-hidden select-none touch-pan-y"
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
                className="relative flex h-full min-h-[530px] md:min-h-[clamp(540px,46vw,640px)] w-full flex-col justify-center text-left cursor-pointer"
              >
                <span
                  className={`poster-art absolute inset-0 overflow-hidden transition-opacity duration-1000 motion-reduce:transition-none ${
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
                  className={`relative block w-full px-[52px] pt-20 pb-36 md:px-[max(10%,128px)] md:pt-24 md:pb-40 transition-all motion-reduce:transition-none ${
                    active ? 'opacity-100 translate-y-0 duration-700 delay-300' : 'opacity-0 translate-y-3 duration-200'
                  }`}
                >
                  <span className="block md:w-[69%] lg:max-w-[640px]">
                    <span className="inline-flex items-center gap-2 bg-[#e6fc78] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-zinc-950">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {until ? `${copy.until} ${formatDate(until, t)}` : occurrenceLabel(event, t)}
                      {event.time && !until ? <span className="text-zinc-800">· {event.time}</span> : null}
                    </span>
                    <span className="mt-6 block font-bold leading-[1.03] tracking-[-0.04em] text-white text-[clamp(1.75rem,8vw,2.75rem)] md:text-[clamp(2.5rem,4.2vw,3.5rem)] [overflow-wrap:anywhere] [text-wrap:balance]">
                      {event.title.slice(0, event.title.lastIndexOf(' ') + 1)}
                      <em className="font-serif font-normal text-[#e6fc78]">{event.title.slice(event.title.lastIndexOf(' ') + 1)}</em>
                    </span>
                    <span className="mt-5 flex items-center gap-2 text-sm text-white md:text-base">
                      <MapPin className="h-4 w-4 shrink-0 text-[#e6fc78]" aria-hidden="true" />
                      <span className="line-clamp-2">{event.location_name}</span>
                    </span>
                    <span className="mt-7 inline-flex items-center gap-10 bg-[#e6fc78] px-5 py-3.5 text-sm font-bold text-zinc-950 transition group-hover/posters:bg-white">
                      {copy.details}
                      <ArrowRight className="h-5 w-5 -rotate-45" aria-hidden="true" />
                    </span>
                  </span>
                </span>

                <span
                  className={`absolute bottom-28 left-[52px] max-w-[62%] md:left-[max(10%,128px)] inline-flex items-center gap-1 text-[10px] text-white/80 transition-opacity duration-700 ${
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
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between md:px-14">
            <button type="button" onClick={() => go(current - 1)} aria-label={copy.prev} className={ARROW}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="absolute bottom-28 right-[52px] text-xs md:right-[max(10%,128px)] tracking-widest tabular-nums">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="pointer-events-auto absolute inset-x-0 bottom-16 mx-auto flex w-fit justify-center gap-1.5">
              {slides.map((event, i) => {
                const active = i === current;
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={copy.goTo(i + 1, total)}
                    aria-current={active}
                    className="relative h-10 w-8 before:absolute before:inset-x-0 before:top-1/2 before:h-1 before:bg-white/35 md:w-12"
                  >
                    {active && (
                      <span
                        key={`${current}-${reduceMotion ? 'still' : 'run'}`}
                        className={`absolute top-1/2 left-0 h-1 bg-[#e6fc78] ${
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
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
        </div>
      )}
    </section>
  );
};
