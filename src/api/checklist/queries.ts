import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { ChecklistItem } from './types';

export const useChecklist = () => usePuppyQuery<ChecklistItem[]>(['checklist'], '/checklist');

export function useAddChecklistItem() {
  const puppyId = usePuppyId();
  return useApiMutation((label: string) =>
    api.post<ChecklistItem>(`${puppyPath(puppyId)}/checklist`, { label, checked: false }),
  );
}

export function useUpdateChecklistItem() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, label, checked }: ChecklistItem) =>
    api.put<ChecklistItem>(`${puppyPath(puppyId)}/checklist/${id}`, { label, checked }),
  );
}
