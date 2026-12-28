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
