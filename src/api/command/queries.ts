import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Command } from './types';

export const useCommands = () => usePuppyQuery<Command[]>(['commands'], '/commands');

export function useAddCommand() {
  const puppyId = usePuppyId();
  return useApiMutation((name: string) => api.post<Command>(`${puppyPath(puppyId)}/commands`, { name }));
}

export function useRenameCommand() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, name }: { id: number; name: string }) =>
    api.put<Command>(`${puppyPath(puppyId)}/commands/${id}`, { name }),
  );
}

/** The back end archives the command: its past sessions keep their name. */
export function useDeleteCommand() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/commands/${id}`));
}
