import React from 'react';
import { SCENARIOS } from '../data/taxonomy';
import type { ScenarioId } from '../types';
import { useT } from '../i18n';

const icons: Record<ScenarioId, React.ReactNode> = {
  work: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="9" y="10" width="30" height="23" rx="3" fill="white"/>
    <path fill="#bfc0c6" d="M9 32h30l5 6q0 2-3 2H7q-3 0-3-2z"/>
    <path d="M21 36h6M20 18l-4 4 4 3m8-7 4 4-4 3M26 16l-4 11"/>
    </g>),
  relax: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path fill="#bfc0c6" d="M10 36Q1 11 40 6C35 15 45 40 10 36Z"/>
    <path d="M6 42Q13 29 31 16M17 29l2-10m-2 10 12-1"/>
    </g>),
  coffee: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M35 20q14-3 6 8l-8 2M6 39h33"/>
    <path data-steam="" d="M16 13c-5-4 4-5 0-9m9 9c-5-4 4-5 0-9"/>
    <path fill="#bfc0c6" d="M7 18h29q0 19-14 19T7 18Z"/>
    <path stroke="white" d="M13 23q0 5 4 7"/>
    </g>),
  eat: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M6 9v30M2 9v10q4 6 8 0V9M43 39V9q-6 4-5 17h5"/>
    <circle cx="24" cy="24" r="12" fill="white"/>
    <circle cx="24" cy="24" r="7" fill="#bfc0c6"/>
    </g>),
  walk: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <g transform="rotate(-12 24 24)">
    <path fill="#bfc0c6" d="M5 34V15h6q4 9 10 0l12 11q10 1 10 8Z"/>
    <path fill="white" d="M5 34h38v5H5z"/>
    <path d="M24 19l-4 4m9 0-4 4M6 26q7 0 9 8"/>
    </g>
    <path d="M30 10l2-5m3 9 6-3"/>
    </g>),
  date: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path fill="#bfc0c6" d="M24 41C19 37 4 26 4 17 4 6 17 3 24 14 31 3 44 6 44 17 44 26 29 37 24 41Z"/>
    <path d="M10 18q0-5 5-5" stroke="white"/>
    </g>),
  fun: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path fill="#bfc0c6" d="M24 5a19 19 0 1 0 0 38c11 0-4-12 9-13C51 30 42 5 24 5Z"/>
    <g fill="white">
    <circle cx="13" cy="29" r="3"/>
    <circle cx="14" cy="18" r="3"/>
    <circle cx="24" cy="13" r="3"/>
    <circle cx="34" cy="19" r="3"/>
    </g>
    </g>),
  events: (<g stroke="#26262a" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="6" y="9" width="36" height="32" rx="5" fill="white"/>
    <path fill="#bfc0c6" d="M6 19v-5q0-5 5-5h26q5 0 5 5v5Z"/>
    <path d="M15 5v8m18-8v8"/>
    <path fill="#bfc0c6" strokeWidth="1.5" d="M24 22l2 5 6 1-4 4 1 5-5-3-5 3 1-5-4-4 6-1Z"/>
    </g>),
};

const moves: Record<ScenarioId, string[]> = {
 work:['scaleY(.82)','scaleY(1.06)'],
 relax:['rotate(-14deg)','rotate(9deg)','rotate(-4deg)'],
 coffee:['translateY(-2px)','translateY(-6px)'],
 eat:['rotate(-12deg)','rotate(12deg)','rotate(-5deg)'],
 walk:['translate(-3px,-4px) rotate(-12deg)','translate(4px,-2px) rotate(8deg)'],
 date:['scale(1.18)','scale(1)','scale(1.12)'],
 fun:['rotate(22deg)','rotate(-10deg)'],
 events:['translateY(-5px) rotate(6deg)','translateY(0) rotate(-4deg)']
};

function animateIcon(button: HTMLButtonElement, id: ScenarioId) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const steam = id === 'coffee';
  const target = button.querySelector(steam ? '[data-steam]' : 'svg');
  if (!target?.animate) return;
  target.getAnimations().forEach(animation => animation.cancel());
  target.animate({
    transform: ['none', ...moves[id], 'none'],
    ...(steam ? { opacity: [1, 0.85, 0, 0, 1] } : {}),
  }, { duration: steam ? 900 : 620, easing: 'ease-in-out' });
}

interface ScenarioChipsProps {
  onScenarioSelect: (id: ScenarioId) => void;
  activeScenario: ScenarioId | null;
}

/** "What do you feel like" shortcuts: eight equal tiles, 2×4 on phones and 4×2 from tablets up. */
export const ScenarioChips: React.FC<ScenarioChipsProps> = ({ onScenarioSelect, activeScenario }) => {
  const t = useT();

  return (
    <nav aria-label={t.hero.scenariosLabel}>
      <p className="mb-2.5 text-xs font-semibold text-zinc-500">{t.hero.scenariosLabel}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
        {SCENARIOS.map((scenario) => {
          const isActive = activeScenario === scenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              onPointerEnter={e => {
                if (e.pointerType === 'mouse') animateIcon(e.currentTarget, scenario.id);
              }}
              onFocus={e => {
                if (e.currentTarget.matches(':focus-visible')) animateIcon(e.currentTarget, scenario.id);
              }}
              onClick={e => {
                animateIcon(e.currentTarget, scenario.id);
                onScenarioSelect(scenario.id);
              }}
              title={t.scenarios[scenario.id].hint}
              aria-pressed={isActive}
              className={`flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-2 lg:gap-3 px-2 lg:px-3 py-3 rounded-2xl text-[13px] sm:text-sm font-semibold leading-tight border transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 hover:shadow-sm ${
                isActive
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-zinc-50 text-zinc-900 border-zinc-200 hover:bg-white hover:border-zinc-400'
              }`}
            >
              <span aria-hidden="true" className="shrink-0 rounded-xl bg-zinc-200 p-1.5">
                <svg viewBox="0 0 48 48" className="size-8 origin-[50%_65%]">
                  {icons[scenario.id]}
                </svg>
              </span>
              {t.scenarios[scenario.id].label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
