import { delay, http, HttpResponse } from 'msw';
import { toIsoDate, toTime } from '@/shared/lib/format';
import type {
  ChecklistItem,
  Command,
  Dashboard,
  DayStep,
  DayStepInput,
  Exercise,
  Goals,
  Need,
  NewExercise,
  NewNeed,
  NewWalk,
  PuppyInput,
  ReminderSettings,
  SolitudeStep,
} from '../api/types';
import { createDatabase } from './db';

const db = createDatabase();
let photo: File | null = null;
// Lets a test start with an account that has no puppy yet.
let hasPuppy = globalThis.localStorage?.getItem('mock:no-puppy') === null;

const root = '/api/v1/puppies';
const base = `${root}/:puppyId`;

const nextId = (items: { id: number }[]) => Math.max(0, ...items.map((item) => item.id)) + 1;
const problem = (status: number, detail: string) => HttpResponse.json({ status, detail }, { status });
const notFound = () => problem(404, 'Not found');
const noContent = () => new HttpResponse(null, { status: 204 });
const created = <T>(body: T) => HttpResponse.json(body as object, { status: 201 });

/** Records whose date falls within the inclusive `from` and `to` parameters, newest first. */
function inRange<T>(request: Request, items: T[], getDateTime: (item: T) => string) {
  const params = new URL(request.url).searchParams;
  const from = params.get('from');
  const to = params.get('to');
  return items
    .filter((item) => {
      const date = getDateTime(item).slice(0, 10);
      return (!from || date >= from) && (!to || date <= to);
    })
    .sort((first, second) => getDateTime(second).localeCompare(getDateTime(first)));
}

function buildPuppy(input: PuppyInput) {
  return { ...db.puppy, ...input, hasPhoto: photo !== null };
}

function buildDay(date: string) {
  const steps = db.daySteps
    .filter((step) => step.date === date)
    .sort((first, second) => first.plannedTime.localeCompare(second.plannedTime));
  return { date, steps, totalCount: steps.length, doneCount: steps.filter((step) => step.status === 'DONE').length };
}

function buildDashboard(): Dashboard {
  const today = toIsoDate(new Date());
  const monday = new Date();
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const weekWalks = db.walks.filter((walk) => walk.startedAt >= toIsoDate(monday));
  const todayNeeds = db.needs.filter((need) => need.occurredAt.startsWith(today));
  const newest = <T>(items: T[], getDateTime: (item: T) => string) =>
    [...items].sort((first, second) => getDateTime(second).localeCompare(getDateTime(first)));

  return {
    date: today,
    puppy: db.puppy,
    cleanliness: {
      outdoorToday: todayNeeds.filter((need) => need.outdoor).length,
      totalToday: todayNeeds.length,
      dryNightsLastWeek: 5,
    },
    walks: {
      today: weekWalks.filter((walk) => walk.startedAt.startsWith(today)).length,
      thisWeek: weekWalks.length,
      minutesThisWeek: weekWalks.reduce((total, walk) => total + walk.durationMinutes, 0),
    },
    solitude: {
      reachedMinutes: db.solitudeSteps.filter((step) => step.reached).at(-1)?.minutes ?? null,
      nextMinutes: db.solitudeSteps.find((step) => !step.reached)?.minutes ?? null,
    },
    upcomingSteps: buildDay(today)
      .steps.filter((step) => step.status === 'TODO' && step.plannedTime >= toTime(new Date()))
      .slice(0, 4),
    latestNeeds: newest(db.needs, (need) => need.occurredAt).slice(0, 3),
    latestWalk: newest(db.walks, (walk) => walk.startedAt)[0] ?? null,
    achievements: db.achievements,
    newAchievements: db.achievements.filter((item) => item.status === 'UNLOCKED' && !item.acknowledged),
  };
}

export const handlers = [
  http.all('/api/*', async () => {
    await delay(50);
  }),

  http.get(root, () => (hasPuppy ? HttpResponse.json(db.puppy) : notFound())),
  http.post(root, async ({ request }) => {
    hasPuppy = true;
    db.puppy = buildPuppy((await request.json()) as PuppyInput);
    return created(db.puppy);
  }),
  http.put(base, async ({ request }) => {
    db.puppy = buildPuppy((await request.json()) as PuppyInput);
    return HttpResponse.json(db.puppy);
  }),
  http.put(`${base}/photo`, async ({ request }) => {
    photo = (await request.formData()).get('file') as File;
    db.puppy.hasPhoto = true;
    return noContent();
  }),
  http.get(`${base}/photo`, async () =>
    photo ? new HttpResponse(await photo.arrayBuffer(), { headers: { 'Content-Type': photo.type } }) : notFound(),
  ),

  http.get(`${base}/dashboard`, () => HttpResponse.json(buildDashboard())),

  http.get(`${base}/needs`, ({ request }) =>
    HttpResponse.json(inRange(request, db.needs, (need) => need.occurredAt)),
  ),
  http.post(`${base}/needs`, async ({ request }) => {
    const need: Need = { ...((await request.json()) as NewNeed), id: nextId(db.needs) };
    db.needs.push(need);
    return created(need);
  }),

  http.get(`${base}/walks`, ({ request }) =>
    HttpResponse.json(inRange(request, db.walks, (walk) => walk.startedAt)),
  ),
  http.post(`${base}/walks`, async ({ request }) => {
    const walk = { ...((await request.json()) as NewWalk), id: nextId(db.walks) };
    db.walks.push(walk);
    return created(walk);
  }),

  http.get(`${base}/exercises`, ({ request }) =>
    HttpResponse.json(inRange(request, db.exercises, (exercise) => exercise.occurredAt)),
  ),
  http.post(`${base}/exercises`, async ({ request }) => {
    const input = (await request.json()) as NewExercise;
    const today = toIsoDate(new Date());
    const exercise: Exercise = {
      ...input,
      id: nextId(db.exercises),
      commandName: db.commands.find((command) => command.id === input.commandId)?.name ?? null,
      occurredAt: `${today}T${toTime(new Date())}:00`,
    };
    db.exercises.push(exercise);

    const step = db.solitudeSteps.find((candidate) => !candidate.reached);
    if (step && exercise.success && (exercise.aloneMinutes ?? 0) >= step.minutes) {
      step.reached = true;
      const achievement = db.achievements.find((item) => item.targetMinutes === step.minutes);
      if (achievement) {
        Object.assign(achievement, { status: 'UNLOCKED', progressPercent: 100, unlockedOn: today });
      }
    }
    return created(exercise);
  }),

  http.get(`${base}/days/:date`, ({ params }) => HttpResponse.json(buildDay(String(params.date)))),
  http.post(`${base}/days/:date/steps`, async ({ request, params }) => {
    const input = (await request.json()) as DayStepInput;
    const step: DayStep = { ...input, id: nextId(db.daySteps), date: String(params.date) };
    db.daySteps.push(step);
    return created(step);
  }),
  http.put(`${base}/days/steps/:stepId`, async ({ request, params }) => {
    const step = db.daySteps.find((candidate) => candidate.id === Number(params.stepId));
    if (!step) return notFound();
    Object.assign(step, (await request.json()) as DayStepInput);
    return HttpResponse.json(step);
  }),
  http.delete(`${base}/days/steps/:stepId`, ({ params }) => {
    db.daySteps = db.daySteps.filter((step) => step.id !== Number(params.stepId));
    return noContent();
  }),

  http.get(`${base}/reminder-settings`, () => HttpResponse.json(db.reminders)),
  http.put(`${base}/reminder-settings`, async ({ request }) => {
    db.reminders = (await request.json()) as ReminderSettings;
    return HttpResponse.json(db.reminders);
  }),

  http.get(`${base}/goals`, () => HttpResponse.json(db.goals)),
  http.put(`${base}/goals`, async ({ request }) => {
    db.goals = (await request.json()) as Goals;
    return HttpResponse.json(db.goals);
  }),

  http.get(`${base}/commands`, () => HttpResponse.json(db.commands)),
  http.post(`${base}/commands`, async ({ request }) => {
    const { name } = (await request.json()) as { name: string };
    if (db.commands.some((command) => command.name === name)) return problem(409, 'Conflicting or invalid data');
    const command: Command = { id: nextId(db.commands), name, recentSuccesses: 0, recentAttempts: 0 };
    db.commands.push(command);
    return created(command);
  }),

  http.get(`${base}/solitude-steps`, () => HttpResponse.json(db.solitudeSteps)),
  http.post(`${base}/solitude-steps`, async ({ request }) => {
    const { minutes } = (await request.json()) as { minutes: number };
    if (db.solitudeSteps.some((step) => step.minutes === minutes)) return problem(409, 'Conflicting or invalid data');
    const step: SolitudeStep = { id: nextId(db.solitudeSteps), minutes, reached: false };
    db.solitudeSteps.push(step);
    db.solitudeSteps.sort((first, second) => first.minutes - second.minutes);
    return created(step);
  }),

  http.get(`${base}/achievements`, () =>
    HttpResponse.json({
      achievements: db.achievements,
      totalCount: db.achievements.length,
      unlockedCount: db.achievements.filter((item) => item.status === 'UNLOCKED').length,
    }),
  ),
  http.post(`${base}/achievements/:code/acknowledge`, ({ request, params }) => {
    const query = new URL(request.url).searchParams;
    const achievement = db.achievements.find(
      (item) =>
        item.code === params.code &&
        String(item.targetMinutes ?? '') === (query.get('targetMinutes') ?? '') &&
        String(item.commandId ?? '') === (query.get('commandId') ?? ''),
    );
    if (!achievement) return notFound();
    achievement.acknowledged = true;
    return noContent();
  }),

  http.get(`${base}/checklist`, () => HttpResponse.json(db.checklist)),
  http.post(`${base}/checklist`, async ({ request }) => {
    const item: ChecklistItem = { ...((await request.json()) as ChecklistItem), id: nextId(db.checklist) };
    db.checklist.push(item);
    return created(item);
  }),
  http.put(`${base}/checklist/:itemId`, async ({ request, params }) => {
    const item = db.checklist.find((candidate) => candidate.id === Number(params.itemId));
    if (!item) return notFound();
    Object.assign(item, (await request.json()) as ChecklistItem);
    return HttpResponse.json(item);
  }),
];
