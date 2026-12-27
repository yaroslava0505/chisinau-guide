import React from 'react';
import { SCENARIOS } from '../data/taxonomy';
import type { ScenarioId } from '../types';
import { useT } from '../i18n';

interface HeroSearchProps {
  onScenarioSelect: (id: ScenarioId) => void;
  activeScenario: ScenarioId | null;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({ onScenarioSelect, activeScenario }) => {
  const t = useT();

  return (
    <section className="relative overflow-hidden bg-zinc-900">
      <div aria-hidden="true" className="absolute inset-0 bg-[url('/images/articles/arcul-de-triumf-chisinau.jpg')] bg-cover bg-[center_45%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/70 via-black/65 to-black/55" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-8 sm:pt-7 sm:pb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit',sans-serif] leading-[1.05]">
          {t.hero.h1}
        </h1>

        <p className="mt-2 text-sm sm:text-lg text-zinc-100 max-w-2xl mx-auto leading-relaxed">
          {t.hero.subtitle}
        </p>

        <div className="mt-3 sm:mt-4">
          <div className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="mx-auto flex w-max gap-1.5">
            {SCENARIOS.map((scenario) => {
              const isActive = activeScenario === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onScenarioSelect(scenario.id)}
                  title={t.scenarios[scenario.id].hint}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap border transition-all min-h-[40px] ${
                    isActive
                      ? 'bg-zinc-900 text-white border-white shadow-sm'
                      : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  <span aria-hidden="true">{scenario.emoji}</span>
                  {t.scenarios[scenario.id].label}
                </button>
              );
            })}
            </div>
          </div>
        </div>
      </div>
      <a
        href="https://commons.wikimedia.org/wiki/File:Arcul_de_triumf_(Chi%C8%99in%C4%83u).jpg"
        className="absolute bottom-1.5 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white/90 underline underline-offset-2 sm:right-4"
      >
        ValentinVrz · CC BY-SA 4.0
      </a>
    </section>
  );
};
