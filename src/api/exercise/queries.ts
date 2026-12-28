import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Exercise, NewExercise } from './types';

export const useExercises = (date: string) =>
  usePuppyQuery<Exercise[]>(['exercises', date], `/exercises?from=${date}&to=${date}`);

export function useCreateExercise() {
  const puppyId = usePuppyId();
  return useApiMutation((exercise: NewExercise) =>
    api.post<Exercise>(`${puppyPath(puppyId)}/exercises`, exercise),
  );
}

/** Replaces the session; its date is kept because it is not sent. */
export function useUpdateExercise() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, ...exercise }: NewExercise & { id: number }) =>
    api.put<Exercise>(`${puppyPath(puppyId)}/exercises/${id}`, exercise),
  );
}

export function useDeleteExercise() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/exercises/${id}`));
}
