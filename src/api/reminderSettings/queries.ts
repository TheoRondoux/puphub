import { toShortTime } from '@/shared/lib/format';
import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { ReminderSettings } from './types';

const normalizeReminders = (settings: ReminderSettings): ReminderSettings => ({
  ...settings,
  walkTimes: settings.walkTimes.map(toShortTime).sort(),
  mealTimes: settings.mealTimes.map(toShortTime).sort(),
  solitudeTime: toShortTime(settings.solitudeTime),
  quietStart: toShortTime(settings.quietStart),
  quietEnd: toShortTime(settings.quietEnd),
});

export const useReminders = () =>
  usePuppyQuery<ReminderSettings>(['reminders'], '/reminder-settings', normalizeReminders);

export function useUpdateReminders() {
  const puppyId = usePuppyId();
  return useApiMutation((settings: ReminderSettings) =>
    api.put<ReminderSettings>(`${puppyPath(puppyId)}/reminder-settings`, settings),
  );
}
