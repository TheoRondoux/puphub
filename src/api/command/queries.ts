import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Command } from './types';

export const useCommands = () => usePuppyQuery<Command[]>(['commands'], '/commands');

export function useAddCommand() {
  const puppyId = usePuppyId();
  return useApiMutation((name: string) => api.post<Command>(`${puppyPath(puppyId)}/commands`, { name }));
}
