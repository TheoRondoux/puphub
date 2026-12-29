import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Exercise, NewExercise } from './types';

/** Sessions between two dates, both included, newest first. */
export const useExercises = (from: string, to: string) =>
  usePuppyQuery<Exercise[]>(['exercises', from, to], `/exercises?from=${from}&to=${to}`);

export function useCreateExercise() {
  const puppyId = usePuppyId();
  return useApiMutation((exercise: NewExercise) =>
    api.post<Exercise>(`${puppyPath(puppyId)}/exercises`, exercise), 'Exercice enregistré.');
}

/** Replaces the session; its date is kept because it is not sent. */
export function useUpdateExercise() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, ...exercise }: NewExercise & { id: number }) =>
    api.put<Exercise>(`${puppyPath(puppyId)}/exercises/${id}`, exercise), 'Exercice enregistré.');
}

export function useDeleteExercise() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/exercises/${id}`), 'Exercice supprimé.');
}
