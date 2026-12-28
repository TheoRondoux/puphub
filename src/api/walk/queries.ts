import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { NewWalk, Walk } from './types';

/** Walks between two dates, both included, newest first. */
export const useWalks = (from: string, to: string) =>
  usePuppyQuery<Walk[]>(['walks', from, to], `/walks?from=${from}&to=${to}`);

export function useCreateWalk() {
  const puppyId = usePuppyId();
  return useApiMutation((walk: NewWalk) => api.post<Walk>(`${puppyPath(puppyId)}/walks`, walk));
}

export function useUpdateWalk() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, ...walk }: Walk) => api.put<Walk>(`${puppyPath(puppyId)}/walks/${id}`, walk));
}

export function useDeleteWalk() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/walks/${id}`));
}
