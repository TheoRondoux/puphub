import { delay, http, HttpResponse } from 'msw';
import type {
  ChecklistItem,
  Dashboard,
  DayStep,
  Exercise,
  NewDayStep,
  NewExercise,
  NewNeed,
  NewWalk,
  Puppy,
  ReminderSettings,
} from '../api/types';
import { toIsoDate } from '../lib/format';
import { createDatabase } from './db';

const db = createDatabase();

const nextId = (items: { id: number }[]) => Math.max(0, ...items.map((item) => item.id)) + 1;
const dateParam = (request: Request) => new URL(request.url).searchParams.get('date');
const notFound = () => new HttpResponse(null, { status: 404 });

export const handlers = [
  http.all('/api/*', async () => {
    await delay(50);
  }),

  http.get('/api/puppy', () => HttpResponse.json(db.puppy)),
  http.put('/api/puppy', async ({ request }) => {
    db.puppy = (await request.json()) as Puppy;
    return HttpResponse.json(db.puppy);
  }),

  http.get('/api/dashboard', ({ request }) => {
    const date = dateParam(request);
    const needs = db.needs.filter((need) => need.date === date);
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 6);
    const weekWalks = db.walks.filter((walk) => walk.date >= toIsoDate(weekStart));
    const unlocked = db.goals.solitudeTiers.filter((tier) => tier.unlocked);
    const dashboard: Dashboard = {
      cleanlinessSuccess: needs.filter((need) => !need.accident).length,
      cleanlinessTotal: needs.length,
      dryNights: 5,
      trackedNights: 7,
      weeklyWalkCount: weekWalks.length,
      weeklyWalkMinutes: weekWalks.reduce((total, walk) => total + walk.durationMinutes, 0),
      currentSolitudeMinutes: unlocked.at(-1)?.minutes ?? 0,
      nextSolitudeMinutes: db.goals.solitudeTiers.find((tier) => !tier.unlocked)?.minutes ?? null,
      outingsToday: db.daySteps.filter(
        (step) => step.date === date && step.type === 'WALK' && step.status === 'DONE',
      ).length,
    };
    return HttpResponse.json(dashboard);
  }),

  http.get('/api/needs', ({ request }) =>
    HttpResponse.json(db.needs.filter((need) => need.date === dateParam(request))),
  ),
  http.post('/api/needs', async ({ request }) => {
    const need = { ...((await request.json()) as NewNeed), id: nextId(db.needs) };
    db.needs.push(need);
    return HttpResponse.json(need, { status: 201 });
  }),

  http.get('/api/walks', () => HttpResponse.json([...db.walks].reverse())),
  http.post('/api/walks', async ({ request }) => {
    const walk = { ...((await request.json()) as NewWalk), id: nextId(db.walks) };
    db.walks.push(walk);
    return HttpResponse.json(walk, { status: 201 });
  }),

  http.get('/api/exercises', ({ request }) =>
    HttpResponse.json(db.exercises.filter((exercise) => exercise.date === dateParam(request))),
  ),
  http.post('/api/exercises', async ({ request }) => {
    const exercise: Exercise = {
      ...((await request.json()) as NewExercise),
      id: nextId(db.exercises),
    };
    db.exercises.push(exercise);

    let unlockedAchievement = null;
    const tier = db.goals.solitudeTiers.find((candidate) => !candidate.unlocked);
    if (tier && exercise.success && (exercise.aloneMinutes ?? 0) >= tier.minutes) {
      tier.unlocked = true;
      const achievement = db.achievements.find((item) => item.id === `alone-${tier.minutes}`);
      if (achievement) {
        Object.assign(achievement, { status: 'UNLOCKED', progress: 100, unlockedOn: exercise.date });
        unlockedAchievement = achievement;
      }
    }
    return HttpResponse.json({ exercise, unlockedAchievement }, { status: 201 });
  }),

  http.get('/api/day-steps', ({ request }) =>
    HttpResponse.json(
      db.daySteps
        .filter((step) => step.date === dateParam(request))
        .sort((first, second) => first.plannedTime.localeCompare(second.plannedTime)),
    ),
  ),
  http.post('/api/day-steps', async ({ request }) => {
    const step = { ...((await request.json()) as NewDayStep), id: nextId(db.daySteps) };
    db.daySteps.push(step);
    return HttpResponse.json(step, { status: 201 });
  }),
  http.put('/api/day-steps/:id', async ({ request, params }) => {
    const index = db.daySteps.findIndex((step) => step.id === Number(params.id));
    if (index < 0) return notFound();
    db.daySteps[index] = (await request.json()) as DayStep;
    return HttpResponse.json(db.daySteps[index]);
  }),
  http.delete('/api/day-steps/:id', ({ params }) => {
    db.daySteps = db.daySteps.filter((step) => step.id !== Number(params.id));
    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/reminders', () => HttpResponse.json(db.reminders)),
  http.put('/api/reminders', async ({ request }) => {
    db.reminders = (await request.json()) as ReminderSettings;
    return HttpResponse.json(db.reminders);
  }),

  http.get('/api/goals', () => HttpResponse.json(db.goals)),
  http.post('/api/goals/commands', async ({ request }) => {
    const { name } = (await request.json()) as { name: string };
    if (!db.goals.commands.includes(name)) db.goals.commands.push(name);
    return HttpResponse.json(db.goals, { status: 201 });
  }),
  http.post('/api/goals/solitude-tiers', async ({ request }) => {
    const { minutes } = (await request.json()) as { minutes: number };
    if (!db.goals.solitudeTiers.some((tier) => tier.minutes === minutes)) {
      db.goals.solitudeTiers.push({ minutes, unlocked: false });
      db.goals.solitudeTiers.sort((first, second) => first.minutes - second.minutes);
    }
    return HttpResponse.json(db.goals, { status: 201 });
  }),

  http.get('/api/achievements', () => HttpResponse.json(db.achievements)),

  http.get('/api/checklist', () => HttpResponse.json(db.checklist)),
  http.post('/api/checklist', async ({ request }) => {
    const { label } = (await request.json()) as { label: string };
    const item: ChecklistItem = { id: nextId(db.checklist), label, done: false };
    db.checklist.push(item);
    return HttpResponse.json(item, { status: 201 });
  }),
  http.patch('/api/checklist/:id', async ({ request, params }) => {
    const item = db.checklist.find((candidate) => candidate.id === Number(params.id));
    if (!item) return notFound();
    item.done = ((await request.json()) as { done: boolean }).done;
    return HttpResponse.json(item);
  }),
];
