import { toShortTime } from '@/shared/lib/format';
import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Day, DayStep, DayStepInput } from './types';

// The back end may send times with seconds.
export const normalizeStep = (step: DayStep): DayStep => ({
  ...step,
  plannedTime: toShortTime(step.plannedTime),
  actualTime: step.actualTime && toShortTime(step.actualTime),
});

export const useDay = (date: string) =>
  usePuppyQuery<Day>(['day', date], `/days/${date}`, (day) => ({ ...day, steps: day.steps.map(normalizeStep) }));

export function useSaveDayStep(date: string) {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, step }: { id?: number; step: DayStepInput }) =>
    id === undefined
      ? api.post<DayStep>(`${puppyPath(puppyId)}/days/${date}/steps`, step)
      : api.put<DayStep>(`${puppyPath(puppyId)}/days/steps/${id}`, step),
  );
}

export function useDeleteDayStep() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/days/steps/${id}`), 'Étape supprimée.');
}
