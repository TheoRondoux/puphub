import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Need, NewNeed } from './types';

export const useNeeds = (date: string) => usePuppyQuery<Need[]>(['needs', date], `/needs?from=${date}&to=${date}`);

export function useCreateNeed() {
  const puppyId = usePuppyId();
  return useApiMutation((need: NewNeed) => api.post<Need>(`${puppyPath(puppyId)}/needs`, need));
}

export function useUpdateNeed() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, ...need }: Need) => api.put<Need>(`${puppyPath(puppyId)}/needs/${id}`, need));
}

export function useDeleteNeed() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/needs/${id}`));
}
