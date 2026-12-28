import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Achievement, Achievements } from './types';

export const useAchievements = () => usePuppyQuery<Achievements>(['achievements'], '/achievements');

export function useAcknowledgeAchievement() {
  const puppyId = usePuppyId();
  return useApiMutation(({ code, targetMinutes, commandId }: Achievement) => {
    const query =
      targetMinutes !== null ? `?targetMinutes=${targetMinutes}` : commandId !== null ? `?commandId=${commandId}` : '';
    return api.post<void>(`${puppyPath(puppyId)}/achievements/${code}/acknowledge${query}`);
  });
}
