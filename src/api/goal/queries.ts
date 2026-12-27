import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Goals } from './types';

export const useGoals = () => usePuppyQuery<Goals>(['goals'], '/goals');

export function useUpdateGoals() {
  const puppyId = usePuppyId();
  return useApiMutation((goals: Goals) => api.put<Goals>(`${puppyPath(puppyId)}/goals`, goals));
}
