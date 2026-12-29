import type { DayStep, StepStatus, StepTitleCode } from '@/api/day/types';
import { toTime } from '@/shared/lib/format';

export const statusLabels: Record<StepStatus, string> = {
  TODO: 'À faire',
  DONE: 'Faite',
  PARTIAL: 'Partielle',
  MISSED: 'Manquée',
};

const titleLabels: Record<StepTitleCode, string> = {
  BREAKFAST: 'Petit-déjeuner',
  LUNCH: 'Repas du midi',
  DINNER: 'Repas du soir',
  MORNING_WALK: 'Sortie du matin',
  WALK: 'Sortie',
  LAST_WALK: 'Dernière sortie',
  SOLITUDE_SESSION: 'Séance seul',
};

export const getStepTitle = ({ title, titleCode }: DayStep) => title ?? (titleCode ? titleLabels[titleCode] : '');

/** The first step still to do from now on, or else the first one left. */
export function getNextStep(steps: DayStep[]) {
  const todo = steps.filter((step) => step.status === 'TODO');
  const now = toTime(new Date());
  return todo.find((step) => step.plannedTime >= now) ?? todo[0];
}
