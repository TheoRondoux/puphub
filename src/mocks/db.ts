import { toIsoDate, toTime } from '@/shared/lib/format';
import type {
  Achievement,
  ChecklistItem,
  Command,
  DayStep,
  Exercise,
  Goals,
  Need,
  Puppy,
  ReminderSettings,
  SolitudeStep,
  Walk,
} from '../api/types';

/** In-memory data reproducing the mockup, shaped like the answers of puphub-back. Reset on every page load. */
export function createDatabase() {
  const today = toIsoDate(new Date());
  const daysAgo = (count: number) => {
    const date = new Date();
    date.setDate(date.getDate() - count);
    return toIsoDate(date);
  };

  const puppy: Puppy = {
    id: 1,
    name: 'Milo',
    birthDate: '2026-08-14',
    ageAtArrivalMonths: 2,
    arrivalDate: '2026-10-14',
    age: { months: 4, days: 13 },
    hasPhoto: false,
  };

  const need = (id: number, type: Need['type'], time: string, location: string, note: string, outdoor = true): Need =>
    ({ id, type, occurredAt: `${today}T${time}:00`, outdoor, location, note });
  const needs: Need[] = [
    need(1, 'PEE', '08:12', 'Dehors, jardin', 'Très content'),
    need(2, 'POO', '11:40', 'Dehors, parc', 'Rien à signaler'),
    need(3, 'PEE', '15:05', 'Salon', 'Après la sieste', false),
  ];

  const walks: Walk[] = [
    {
      id: 1,
      startedAt: `${daysAgo(1)}T${toTime(new Date())}:00`,
      durationMinutes: 45,
      location: 'Parc des Berges',
      note: 'A bien tiré sur la laisse, rappel réussi 3 fois.',
    },
  ];

  const commands: Command[] = ['Assis', 'Couché', 'Au pied', 'Panier', 'Reste', 'Rappel'].map((name, index) => ({
    id: index + 1,
    name,
    recentSuccesses: 0,
    recentAttempts: 0,
  }));

  const exercises: Exercise[] = [
    { id: 1, commandId: 1, commandName: 'Assis', success: true, aloneMinutes: null, occurredAt: `${today}T10:00:00`, note: 'Dès le premier essai' },
    { id: 2, commandId: null, commandName: null, success: true, aloneMinutes: 30, occurredAt: `${today}T14:00:00`, note: 'Calme à la fin' },
  ];

  const step = (
    id: number,
    category: DayStep['category'],
    plannedTime: string,
    titleCode: DayStep['titleCode'],
    extra: Partial<DayStep> = {},
  ): DayStep => ({
    id, date: today, category, plannedTime, titleCode,
    title: null, status: 'TODO', actualTime: null, location: null, note: null, ...extra,
  });
  const daySteps: DayStep[] = [
    step(1, 'MEAL', '07:30', 'BREAKFAST', { status: 'DONE', note: 'Gamelle terminée', location: 'Cuisine' }),
    step(2, 'WALK', '08:00', 'MORNING_WALK', { status: 'DONE', note: 'Pipi dehors · 20 min' }),
    step(3, 'EXERCISE', '10:00', null, { title: 'Exercice « assis »', status: 'MISSED', note: 'Non fait' }),
    step(4, 'MEAL', '12:00', 'LUNCH', { status: 'PARTIAL', note: 'A mangé la moitié', location: 'Cuisine', actualTime: '12:15' }),
    step(5, 'WALK', '14:20', null, { title: 'Sortie au parc', location: 'Parc des Berges' }),
    step(6, 'SOLITUDE', '16:00', 'SOLITUDE_SESSION'),
    step(7, 'MEAL', '18:30', 'DINNER'),
    step(8, 'WALK', '21:00', 'LAST_WALK'),
  ];

  const reminders: ReminderSettings = {
    walkTimes: ['08:00', '12:30', '14:20', '17:00', '21:00'],
    walkReminderEnabled: true,
    walkReminderMinutesBefore: 10,
    mealTimes: ['07:30', '12:00', '18:30'],
    mealReminderEnabled: true,
    solitudeTime: '16:00',
    solitudeReminderEnabled: true,
    quietStart: '22:00',
    quietEnd: '07:00',
    quietHoursEnabled: false,
  };

  const solitudeSteps: SolitudeStep[] = [30, 60, 120, 240].map((minutes, index) => ({
    id: index + 1,
    minutes,
    reached: minutes === 30,
  }));

  const goals: Goals = { nightStreakGoal: 7, dayStreakGoal: 7 };

  const achievement = (
    code: Achievement['code'],
    category: Achievement['category'],
    status: Achievement['status'],
    extra: Partial<Achievement> = {},
  ): Achievement => ({
    code, category, status,
    progressPercent: status === 'UNLOCKED' ? 100 : 0,
    unlockedOn: null, targetMinutes: null, commandId: null, commandName: null, requiredMinutes: null,
    acknowledged: status === 'UNLOCKED',
    ...extra,
  });
  const alone = (targetMinutes: number, status: Achievement['status'], extra: Partial<Achievement> = {}) =>
    achievement('ALONE', 'SOLITUDE', status, { targetMinutes, ...extra });
  const obedience = (commandId: number, status: Achievement['status'], extra: Partial<Achievement> = {}) =>
    achievement('COMMAND', 'OBEDIENCE', status, { commandId, commandName: commands[commandId - 1].name, ...extra });
  const achievements: Achievement[] = [
    achievement('HOUSE_TRAINED_NIGHT', 'CLEANLINESS', 'UNLOCKED', { unlockedOn: '2026-12-12' }),
    achievement('HOUSE_TRAINED_DAY', 'CLEANLINESS', 'UNLOCKED', { unlockedOn: '2026-12-20' }),
    alone(30, 'UNLOCKED', { unlockedOn: '2026-12-22' }),
    alone(60, 'IN_PROGRESS', { progressPercent: 50 }),
    alone(120, 'LOCKED', { requiredMinutes: 60 }),
    alone(240, 'LOCKED', { requiredMinutes: 120 }),
    obedience(1, 'UNLOCKED', { unlockedOn: '2026-11-02' }),
    obedience(2, 'UNLOCKED', { unlockedOn: '2026-11-18' }),
    obedience(3, 'IN_PROGRESS', { progressPercent: 40 }),
    obedience(4, 'NOT_STARTED'),
    achievement('PERFECT_PUPPY', 'FINAL', 'IN_PROGRESS', { progressPercent: 50 }),
  ];

  const checklist: ChecklistItem[] = [1, 2, 3, 4, 5].map((id) => ({
    id,
    label: `Élément ${id} à compléter`,
    checked: false,
  }));

  return { puppy, needs, walks, commands, exercises, daySteps, reminders, solitudeSteps, goals, achievements, checklist };
}
