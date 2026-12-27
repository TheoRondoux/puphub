import type {
  Achievement,
  ChecklistItem,
  DayStep,
  Exercise,
  Goals,
  Need,
  Puppy,
  ReminderSettings,
  Walk,
} from '../api/types';
import { toIsoDate } from '../lib/format';

/** In-memory data reproducing the mockup. It is reset on every page load. */
export function createDatabase() {
  const today = toIsoDate(new Date());
  const daysAgo = (count: number) => {
    const date = new Date();
    date.setDate(date.getDate() - count);
    return toIsoDate(date);
  };

  const puppy: Puppy = {
    name: 'Milo',
    birthDate: '2026-08-14',
    ageAtArrivalMonths: 2,
    arrivalDate: '2026-10-14',
    photoUrl: null,
  };

  const need = (id: number, type: Need['type'], time: string, place: string, note: string, accident = false): Need =>
    ({ id, type, date: today, time, place, note, accident });
  const needs: Need[] = [
    need(1, 'PEE', '08:12', 'Dehors, jardin', 'Très content'),
    need(2, 'POO', '11:40', 'Dehors, parc', 'Rien à signaler'),
    need(3, 'PEE', '15:05', 'Accident dans le salon', 'Après la sieste', true),
  ];

  const walks: Walk[] = [
    { id: 1, date: daysAgo(1), durationMinutes: 45, place: 'Parc des Berges', note: 'A bien tiré sur la laisse, rappel réussi 3 fois.' },
  ];

  const exercises: Exercise[] = [
    { id: 1, date: today, command: 'Assis', success: true, aloneMinutes: null, note: 'Dès le premier essai' },
    { id: 2, date: today, command: 'Seul', success: true, aloneMinutes: 30, note: 'Calme à la fin' },
  ];

  const step = (
    id: number,
    type: DayStep['type'],
    plannedTime: string,
    title: string,
    status: DayStep['status'] = 'TODO',
    note = '',
    place = '',
  ): DayStep => ({ id, date: today, type, title, plannedTime, actualTime: null, place, note, status });
  const daySteps: DayStep[] = [
    step(1, 'MEAL', '07:30', 'Petit-déjeuner', 'DONE', 'Gamelle terminée', 'Cuisine'),
    step(2, 'WALK', '08:00', 'Sortie du matin', 'DONE', 'Pipi dehors · 20 min'),
    step(3, 'EXERCISE', '10:00', 'Exercice « assis »', 'MISSED', 'Non fait'),
    { ...step(4, 'MEAL', '12:00', 'Repas du midi', 'PARTIAL', 'A mangé la moitié', 'Cuisine'), actualTime: '12:15' },
    step(5, 'WALK', '14:20', 'Sortie au parc', 'TODO', '', 'Parc des Berges'),
    step(6, 'SOLITUDE', '16:00', 'Seul 30 min'),
    step(7, 'MEAL', '18:30', 'Repas du soir'),
    step(8, 'WALK', '21:00', 'Dernière sortie'),
  ];

  const reminders: ReminderSettings = {
    outingTimes: ['08:00', '12:30', '14:20', '17:00', '21:00'],
    outingReminderEnabled: true,
    outingLeadMinutes: 10,
    mealTimes: ['07:30', '12:00', '18:30'],
    mealReminderEnabled: true,
    solitudeTime: '16:00',
    solitudeReminderEnabled: true,
    quietStart: '22:00',
    quietEnd: '07:00',
    quietEnabled: false,
  };

  const goals: Goals = {
    commands: ['Assis', 'Couché', 'Au pied', 'Panier', 'Reste', 'Rappel'],
    solitudeTiers: [
      { minutes: 30, unlocked: true },
      { minutes: 60, unlocked: false },
      { minutes: 120, unlocked: false },
      { minutes: 240, unlocked: false },
    ],
  };

  const achievement = (
    id: string,
    category: Achievement['category'],
    icon: Achievement['icon'],
    title: string,
    status: Achievement['status'],
    extra: Partial<Achievement> = {},
  ): Achievement => ({ id, category, icon, title, status, description: '', progress: status === 'UNLOCKED' ? 100 : 0, unlockedOn: null, ...extra });
  const achievements: Achievement[] = [
    achievement('dry-nights', 'CLEANLINESS', 'MOON', 'Propre la nuit', 'UNLOCKED', { unlockedOn: '2026-12-12' }),
    achievement('dry-days', 'CLEANLINESS', 'SUN', 'Propre le jour', 'UNLOCKED', { unlockedOn: '2026-12-20' }),
    achievement('alone-30', 'SOLITUDE', 'CLOCK', 'Seul 30 min', 'UNLOCKED', { unlockedOn: '2026-12-22' }),
    achievement('alone-60', 'SOLITUDE', 'CLOCK', 'Seul 1 h', 'IN_PROGRESS', { progress: 60 }),
    achievement('alone-120', 'SOLITUDE', 'CLOCK', 'Seul 2 h', 'LOCKED', { description: 'Après Seul 1 h' }),
    achievement('alone-240', 'SOLITUDE', 'CLOCK', 'Seul 4 h', 'LOCKED', { description: 'Après Seul 2 h' }),
    achievement('sit', 'OBEDIENCE', 'PAW', 'Assis', 'UNLOCKED', { unlockedOn: '2026-11-02' }),
    achievement('down', 'OBEDIENCE', 'PAW', 'Couché', 'UNLOCKED', { unlockedOn: '2026-11-18' }),
    achievement('heel', 'OBEDIENCE', 'WALK', 'Au pied', 'IN_PROGRESS', { progress: 40 }),
    achievement('basket', 'OBEDIENCE', 'HOME', 'Panier', 'LOCKED', { description: 'Pas encore commencé' }),
    achievement('perfect-puppy', 'FINAL', 'TROPHY', 'Chiot parfait', 'LOCKED', { description: 'Débloquer tous les autres succès' }),
  ];

  const checklist: ChecklistItem[] = [1, 2, 3, 4, 5].map((id) => ({
    id,
    label: `Élément ${id} à compléter`,
    done: false,
  }));

  return { puppy, needs, walks, exercises, daySteps, reminders, goals, achievements, checklist };
}
