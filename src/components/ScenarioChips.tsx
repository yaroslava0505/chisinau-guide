import React from 'react';
import { SCENARIOS } from '../data/taxonomy';
import type { ScenarioId } from '../types';
import { useT } from '../i18n';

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
              onClick={() => onScenarioSelect(scenario.id)}
              title={t.scenarios[scenario.id].hint}
              aria-pressed={isActive}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 min-h-[48px] px-1 sm:px-2 py-2 rounded-2xl text-[13px] sm:text-sm font-semibold leading-tight border transition-colors ${
                isActive
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-zinc-50 text-zinc-900 border-zinc-200 hover:bg-white hover:border-zinc-400'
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
