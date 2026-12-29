import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { ChecklistCategory, ChecklistItem } from './types';

export const useChecklist = () => usePuppyQuery<ChecklistItem[]>(['checklist'], '/checklist');

export function useAddChecklistItem() {
  const puppyId = usePuppyId();
  return useApiMutation(({ label, category }: { label: string; category: ChecklistCategory }) =>
    api.post<ChecklistItem>(`${puppyPath(puppyId)}/checklist`, { label, category, checked: false }),
  );
}

export function useUpdateChecklistItem() {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, label, checked, category }: ChecklistItem) =>
    api.put<ChecklistItem>(`${puppyPath(puppyId)}/checklist/${id}`, { label, checked, category }),
  );
}
