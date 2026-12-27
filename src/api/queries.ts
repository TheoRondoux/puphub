import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toShortTime } from '@/shared/lib/format';
import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from './client';
import type {
  Achievement,
  Achievements,
  ChecklistItem,
  Command,
  Dashboard,
  Day,
  DayStep,
  DayStepInput,
  Exercise,
  Goals,
  Need,
  NewExercise,
  NewNeed,
  NewWalk,
  Puppy,
  PuppyInput,
  ReminderSettings,
  SolitudeStep,
  Walk,
} from './types';

const puppyPath = (puppyId: number) => `/puppies/${puppyId}`;

// The back end may send times with seconds.
const normalizeStep = (step: DayStep): DayStep => ({
  ...step,
  plannedTime: toShortTime(step.plannedTime),
  actualTime: step.actualTime && toShortTime(step.actualTime),
});

const normalizeReminders = (settings: ReminderSettings): ReminderSettings => ({
  ...settings,
  walkTimes: settings.walkTimes.map(toShortTime).sort(),
  mealTimes: settings.mealTimes.map(toShortTime).sort(),
  solitudeTime: toShortTime(settings.solitudeTime),
  quietStart: toShortTime(settings.quietStart),
  quietEnd: toShortTime(settings.quietEnd),
});

/** The puppy of the signed-in account. The back end answers 404 when there is none yet. */
export const useOwnPuppy = () =>
  useQuery({ queryKey: ['puppy'], queryFn: () => api.get<Puppy>('/puppies') });

/** A query on a resource of the current puppy. */
function usePuppyQuery<TResult>(key: unknown[], path: string, normalize?: (result: TResult) => TResult) {
  const puppyId = usePuppyId();
  return useQuery({
    queryKey: [...key, puppyId],
    queryFn: async () => {
      const result = await api.get<TResult>(`${puppyPath(puppyId)}${path}`);
      return normalize ? normalize(result) : result;
    },
  });
}

export const useDashboard = () =>
  usePuppyQuery<Dashboard>(['dashboard'], '/dashboard', (dashboard) => ({
    ...dashboard,
    upcomingSteps: dashboard.upcomingSteps.map(normalizeStep),
  }));

export const useNeeds = (date: string) => usePuppyQuery<Need[]>(['needs', date], `/needs?from=${date}&to=${date}`);

/** Walks of the last 30 days, newest first. */
export const useWalks = () => usePuppyQuery<Walk[]>(['walks'], '/walks');

export const useExercises = (date: string) =>
  usePuppyQuery<Exercise[]>(['exercises', date], `/exercises?from=${date}&to=${date}`);

export const useDay = (date: string) =>
  usePuppyQuery<Day>(['day', date], `/days/${date}`, (day) => ({ ...day, steps: day.steps.map(normalizeStep) }));

export const useReminders = () =>
  usePuppyQuery<ReminderSettings>(['reminders'], '/reminder-settings', normalizeReminders);

export const useGoals = () => usePuppyQuery<Goals>(['goals'], '/goals');

export const useCommands = () => usePuppyQuery<Command[]>(['commands'], '/commands');

export const useSolitudeSteps = () => usePuppyQuery<SolitudeStep[]>(['solitude-steps'], '/solitude-steps');

export const useAchievements = () => usePuppyQuery<Achievements>(['achievements'], '/achievements');

export const useChecklist = () => usePuppyQuery<ChecklistItem[]>(['checklist'], '/checklist');

const readAsDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

/** The puppy photo as a data URL, or undefined when there is none. */
export function usePhoto(puppy: Puppy) {
  return useQuery({
    queryKey: ['photo', puppy.id],
    queryFn: async () => readAsDataUrl(await api.getBlob(`${puppyPath(puppy.id)}/photo`)),
    enabled: puppy.hasPhoto,
  }).data;
}

/** A mutation after which everything on screen is read again: one record changes several views. */
function useApiMutation<TInput, TResult>(mutationFn: (input: TInput) => Promise<TResult>) {
  const queryClient = useQueryClient();
  return useMutation({ mutationFn, onSuccess: () => queryClient.invalidateQueries() });
}

/** Creates the puppy when `puppyId` is absent, otherwise updates it, then sends the new photo. */
export const useSavePuppy = () =>
  useApiMutation(async ({ puppyId, input, photo }: { puppyId?: number; input: PuppyInput; photo: File | null }) => {
    const puppy =
      puppyId === undefined
        ? await api.post<Puppy>('/puppies', input)
        : await api.put<Puppy>(puppyPath(puppyId), input);
    if (photo) {
      const form = new FormData();
      form.append('file', photo);
      await api.put<void>(`${puppyPath(puppy.id)}/photo`, form);
    }
    return puppy;
  });

export function useCreateNeed() {
  const puppyId = usePuppyId();
  return useApiMutation((need: NewNeed) => api.post<Need>(`${puppyPath(puppyId)}/needs`, need));
}

export function useCreateWalk() {
  const puppyId = usePuppyId();
  return useApiMutation((walk: NewWalk) => api.post<Walk>(`${puppyPath(puppyId)}/walks`, walk));
}

export function useCreateExercise() {
  const puppyId = usePuppyId();
  return useApiMutation((exercise: NewExercise) =>
    api.post<Exercise>(`${puppyPath(puppyId)}/exercises`, exercise),
  );
}

export function useSaveDayStep(date: string) {
  const puppyId = usePuppyId();
  return useApiMutation(({ id, step }: { id?: number; step: DayStepInput }) =>
    id === undefined
      ? api.post<DayStep>(`${puppyPath(puppyId)}/days/${date}/steps`, step)
      : api.put<DayStep>(`${puppyPath(puppyId)}/days/steps/${id}`, step),
  );
}

export function useDeleteDayStep() {
  const puppyId = usePuppyId();
  return useApiMutation((id: number) => api.delete(`${puppyPath(puppyId)}/days/steps/${id}`));
}

export function useUpdateReminders() {
  const puppyId = usePuppyId();
  return useApiMutation((settings: ReminderSettings) =>
    api.put<ReminderSettings>(`${puppyPath(puppyId)}/reminder-settings`, settings),
  );
}

export function useUpdateGoals() {
  const puppyId = usePuppyId();
  return useApiMutation((goals: Goals) => api.put<Goals>(`${puppyPath(puppyId)}/goals`, goals));
}

export function useAddCommand() {
  const puppyId = usePuppyId();
  return useApiMutation((name: string) => api.post<Command>(`${puppyPath(puppyId)}/commands`, { name }));
}

export function useAddSolitudeStep() {
  const puppyId = usePuppyId();
  return useApiMutation((minutes: number) =>
    api.post<SolitudeStep>(`${puppyPath(puppyId)}/solitude-steps`, { minutes }),
  );
}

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

export function useAcknowledgeAchievement() {
  const puppyId = usePuppyId();
  return useApiMutation(({ code, targetMinutes, commandId }: Achievement) => {
    const query =
      targetMinutes !== null ? `?targetMinutes=${targetMinutes}` : commandId !== null ? `?commandId=${commandId}` : '';
    return api.post<void>(`${puppyPath(puppyId)}/achievements/${code}/acknowledge${query}`);
  });
}
