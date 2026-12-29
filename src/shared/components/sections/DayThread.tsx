import { IconCheck } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import type { DayStep } from '@/api/day/types';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { getNextStep, getStepTitle, statusLabels } from '@/shared/dayStep';

interface DayThreadProps {
  steps: DayStep[];
  selectedId?: number;
  onSelect: (step: DayStep) => void;
  /** Button offered when the day has no step. */
  action?: ReactNode;
}

/** The steps of the day, strung along a pen stroke. */
export function DayThread({ steps, selectedId, onSelect, action }: DayThreadProps) {
  if (steps.length === 0) {
    return (
      <EmptyState hint="Aucune étape aujourd'hui. Les repas et les sorties rythment bien une journée.">{action}</EmptyState>
    );
  }
  const nextId = getNextStep(steps)?.id;

  return (
    <ul className="thread">
      {steps.map((step) => {
        const state =
          step.status === 'DONE' ? 'done' : step.status === 'MISSED' ? 'missed' : step.id === nextId ? 'next' : '';
        const detail = step.note || step.location || (step.status === 'TODO' ? 'À venir' : '');
        return (
          <li key={step.id}>
            <button
              type="button"
              aria-current={step.id === selectedId}
              aria-label={`${step.plannedTime} ${getStepTitle(step)}, ${statusLabels[step.status]}`}
              onClick={() => onSelect(step)}
              className={`entry ${state}`}
            >
              <span className="time">{step.plannedTime}</span>
              <span className="dot">{step.status === 'DONE' && <IconCheck aria-hidden />}</span>
              <span className="min-w-0">
                <span className="what">{getStepTitle(step)}</span>
                <span className="detail">{detail}</span>
              </span>
              <span className="mark">
                {step.status === 'MISSED' ? 'manqué' : step.status === 'PARTIAL' ? 'partiel' : ''}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
