import { IconCheck } from '@tabler/icons-react';
import { getStepTitle, statusLabels, stepIcons } from '@/shared/dayStep';
import type { DayStep, StepStatus } from '@/api/day/types';

const statusClasses: Record<StepStatus, string> = {
  TODO: 'border-caramel bg-milk',
  DONE: 'border-ochre bg-caramel/35',
  PARTIAL: 'border-ochre bg-sand',
  MISSED: 'border-2 border-dashed border-ochre bg-milk',
};

interface StepListProps {
  steps: DayStep[];
  selectedId?: number;
  onSelect: (step: DayStep) => void;
}

export function StepList({ steps, selectedId, onSelect }: StepListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {steps.map((step) => {
        const Icon = stepIcons[step.category];
        return (
          <li key={step.id}>
            <button
              type="button"
              aria-current={step.id === selectedId}
              aria-label={`${step.plannedTime} ${getStepTitle(step)}, ${statusLabels[step.status]}`}
              onClick={() => onSelect(step)}
              className={`flex w-full items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left aria-[current=true]:ring-3 aria-[current=true]:ring-ochre ${statusClasses[step.status]}`}
            >
              <Icon size={22} aria-hidden className="shrink-0 text-ochre" />
              <span className="min-w-12 font-extrabold">{step.plannedTime}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{getStepTitle(step)}</span>
                <span className="block text-xs">{step.note || (step.status === 'TODO' ? 'À venir' : '')}</span>
              </span>
              {step.status === 'DONE' && <IconCheck aria-hidden className="text-ochre" />}
              {step.status === 'TODO' && <span aria-hidden className="size-[18px] rounded-full border-2 border-ochre" />}
              {(step.status === 'PARTIAL' || step.status === 'MISSED') && (
                <span className="text-xs font-extrabold text-ochre">{statusLabels[step.status]}</span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
