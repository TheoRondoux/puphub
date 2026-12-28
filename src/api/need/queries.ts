import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Need, NewNeed } from './types';

export const useNeeds = (date: string) => usePuppyQuery<Need[]>(['needs', date], `/needs?from=${date}&to=${date}`);

export function useCreateNeed() {
  const puppyId = usePuppyId();
  return useApiMutation((need: NewNeed) => api.post<Need>(`${puppyPath(puppyId)}/needs`, need));
}
