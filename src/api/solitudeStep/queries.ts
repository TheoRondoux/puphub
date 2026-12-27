import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { SolitudeStep } from './types';

export const useSolitudeSteps = () => usePuppyQuery<SolitudeStep[]>(['solitude-steps'], '/solitude-steps');

export function useAddSolitudeStep() {
  const puppyId = usePuppyId();
  return useApiMutation((minutes: number) =>
    api.post<SolitudeStep>(`${puppyPath(puppyId)}/solitude-steps`, { minutes }),
  );
}
