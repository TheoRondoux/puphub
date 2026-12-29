import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Need, NewNeed } from './types';

/** Needs between two dates, both included, newest first. */
export const useNeeds = (from: string, to: string) =>
  usePuppyQuery<Need[]>(['needs', from, to], `/needs?from=${from}&to=${to}`);

export function useCreateNeed() {
  const puppyId = usePuppyId();
  return useApiMutation((need: NewNeed) => api.post<Need>(`${puppyPath(puppyId)}/needs`, need), 'Besoin enregistré.');
}

export function useUpdateNeed() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, ...need }: NewNeed & { id: number }) => api.put<Need>(`${puppyPath(puppyId)}/needs/${id}`, need), 'Besoin enregistré.');
}

export function useDeleteNeed() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/needs/${id}`));
}
