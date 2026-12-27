import React from 'react';
import { SCENARIOS } from '../data/taxonomy';
import type { ScenarioId } from '../types';
import { useT } from '../i18n';

interface ScenarioChipsProps {
  onScenarioSelect: (id: ScenarioId) => void;
  activeScenario: ScenarioId | null;
}

/** Small "what do you feel like" shortcuts under the poster strip. */
export const ScenarioChips: React.FC<ScenarioChipsProps> = ({ onScenarioSelect, activeScenario }) => {
  const t = useT();

  return (
    <nav aria-label={t.hero.scenariosLabel}>
      <p className="mb-2.5 text-xs font-semibold text-zinc-500">{t.hero.scenariosLabel}</p>
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
        {SCENARIOS.map((scenario) => {
          const isActive = activeScenario === scenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onScenarioSelect(scenario.id)}
              title={t.scenarios[scenario.id].hint}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap border transition-colors ${
                isActive
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-400'
              }`}
            >
              <span aria-hidden="true">{scenario.emoji}</span>
              {t.scenarios[scenario.id].label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
