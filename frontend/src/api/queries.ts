import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './client';
import type {
  Achievement,
  ChecklistItem,
  Dashboard,
  DayStep,
  Exercise,
  ExerciseResult,
  Goals,
  Need,
  NewDayStep,
  NewExercise,
  NewNeed,
  NewWalk,
  Puppy,
  ReminderSettings,
  Walk,
} from './types';

export const queryKeys = {
  puppy: ['puppy'],
  dashboard: (date: string) => ['dashboard', date],
  needs: (date: string) => ['needs', date],
  walks: ['walks'],
  exercises: (date: string) => ['exercises', date],
  daySteps: (date: string) => ['day-steps', date],
  reminders: ['reminders'],
  goals: ['goals'],
  achievements: ['achievements'],
  checklist: ['checklist'],
} as const;

export const usePuppy = () =>
  useQuery({ queryKey: queryKeys.puppy, queryFn: () => api.get<Puppy>('/puppy') });

export const useDashboard = (date: string) =>
  useQuery({
    queryKey: queryKeys.dashboard(date),
    queryFn: () => api.get<Dashboard>(`/dashboard?date=${date}`),
  });

export const useNeeds = (date: string) =>
  useQuery({
    queryKey: queryKeys.needs(date),
    queryFn: () => api.get<Need[]>(`/needs?date=${date}`),
  });

export const useWalks = () =>
  useQuery({ queryKey: queryKeys.walks, queryFn: () => api.get<Walk[]>('/walks') });

export const useExercises = (date: string) =>
  useQuery({
    queryKey: queryKeys.exercises(date),
    queryFn: () => api.get<Exercise[]>(`/exercises?date=${date}`),
  });

export const useDaySteps = (date: string) =>
  useQuery({
    queryKey: queryKeys.daySteps(date),
    queryFn: () => api.get<DayStep[]>(`/day-steps?date=${date}`),
  });

export const useReminders = () =>
  useQuery({
    queryKey: queryKeys.reminders,
    queryFn: () => api.get<ReminderSettings>('/reminders'),
  });

export const useGoals = () =>
  useQuery({ queryKey: queryKeys.goals, queryFn: () => api.get<Goals>('/goals') });

export const useAchievements = () =>
  useQuery({
    queryKey: queryKeys.achievements,
    queryFn: () => api.get<Achievement[]>('/achievements'),
  });

export const useChecklist = () =>
  useQuery({
    queryKey: queryKeys.checklist,
    queryFn: () => api.get<ChecklistItem[]>('/checklist'),
  });

/** A mutation that refreshes the listed query families once it succeeds. */
function useApiMutation<TInput, TResult>(
  mutationFn: (input: TInput) => Promise<TResult>,
  invalidatedKeys: string[],
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () =>
      Promise.all(invalidatedKeys.map((key) => queryClient.invalidateQueries({ queryKey: [key] }))),
  });
}

export const useUpdatePuppy = () =>
  useApiMutation((puppy: Puppy) => api.put<Puppy>('/puppy', puppy), ['puppy']);

export const useCreateNeed = () =>
  useApiMutation(
    (need: NewNeed) => api.post<Need>('/needs', need),
    ['needs', 'dashboard', 'achievements'],
  );

export const useCreateWalk = () =>
  useApiMutation((walk: NewWalk) => api.post<Walk>('/walks', walk), ['walks', 'dashboard']);

export const useCreateExercise = () =>
  useApiMutation(
    (exercise: NewExercise) => api.post<ExerciseResult>('/exercises', exercise),
    ['exercises', 'dashboard', 'achievements', 'goals'],
  );

export const useSaveDayStep = () =>
  useApiMutation(
    ({ id, ...step }: NewDayStep & { id?: number }) =>
      id === undefined
        ? api.post<DayStep>('/day-steps', step)
        : api.put<DayStep>(`/day-steps/${id}`, { id, ...step }),
    ['day-steps'],
  );

export const useDeleteDayStep = () =>
  useApiMutation((id: number) => api.delete(`/day-steps/${id}`), ['day-steps']);

export const useUpdateReminders = () =>
  useApiMutation(
    (settings: ReminderSettings) => api.put<ReminderSettings>('/reminders', settings),
    ['reminders'],
  );

export const useAddCommand = () =>
  useApiMutation((name: string) => api.post<Goals>('/goals/commands', { name }), ['goals']);

export const useAddSolitudeTier = () =>
  useApiMutation(
    (minutes: number) => api.post<Goals>('/goals/solitude-tiers', { minutes }),
    ['goals', 'achievements', 'dashboard'],
  );

export const useAddChecklistItem = () =>
  useApiMutation(
    (label: string) => api.post<ChecklistItem>('/checklist', { label }),
    ['checklist'],
  );

export const useToggleChecklistItem = () =>
  useApiMutation(
    ({ id, done }: { id: number; done: boolean }) =>
      api.patch<ChecklistItem>(`/checklist/${id}`, { done }),
    ['checklist'],
  );
