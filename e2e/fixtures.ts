import { test as base, expect, type Page } from '@playwright/test';
import type { Dashboard } from '../src/api/dashboard/types';
import type { Puppy } from '../src/api/puppy/types';

export const PUPPY: Puppy = {
  id: 1,
  name: 'Milo',
  birthDate: '2026-08-14',
  ageAtArrivalMonths: 2,
  arrivalDate: '2026-10-14',
  age: { months: 4, days: 13 },
  hasPhoto: false,
  role: 'OWNER',
};

export const EMPTY_DASHBOARD: Dashboard = {
  date: '2026-12-27',
  puppy: PUPPY,
  cleanliness: { outdoorToday: 0, totalToday: 0, dryNightsLastWeek: 0 },
  walks: { today: 0, thisWeek: 0, minutesThisWeek: 0 },
  solitude: { reachedMinutes: null, nextMinutes: null },
  upcomingSteps: [],
  latestNeeds: [],
  latestWalk: null,
  achievements: [],
  newAchievements: [],
};

/** A JSON body, or a function of the request body when the answer depends on it or on earlier calls. */
type Answer = object | ((body: any) => object | undefined);

/**
 * Keys are `METHOD path`, the path being relative to the puppy, e.g. `GET needs`.
 * `GET /puppies`, `POST /puppies` and the `/push` routes are called without a puppy.
 */
export type Answers = Record<string, Answer>;

/** What the API answers for an account whose puppy has nothing recorded yet. */
const emptyAccount: Answers = {
  'GET /puppies': PUPPY,
  'GET /push/public-key': { publicKey: 'BA' },
  'GET /push/preferences': { walkReminderEnabled: true, mealReminderEnabled: true, solitudeReminderEnabled: true },
  'GET dashboard': EMPTY_DASHBOARD,
  'GET needs': [],
  'GET walks': [],
  'GET exercises': [],
  'GET commands': [],
  'GET solitude-steps': [],
  'GET checklist': [],
  'GET days/2026-12-27': { date: '2026-12-27', doneCount: 0, totalCount: 0, steps: [] },
  'GET goals': { nightStreakGoal: 7, dayStreakGoal: 7 },
  'GET achievements': { achievements: [], unlockedCount: 0, totalCount: 0 },
};

/** Answers the API calls of the page; anything not listed is a 404. */
export async function mockApi(page: Page, answers: Answers = {}) {
  const all = { ...emptyAccount, ...answers };
  await page.route('**/api/v1/**', async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname.replace('/api/v1', '').replace(/^\/puppies\/\d+\/?/, '');
    const key = `${request.method()} ${path}`;
    if (!(key in all)) return route.fulfill({ status: 404, json: { detail: `No answer for ${key}` } });

    const answer = all[key];
    const body = request.postData() ? request.postDataJSON() : undefined;
    const json = typeof answer === 'function' ? answer(body) : answer;
    return route.fulfill(json === undefined ? { status: 204 } : { json });
  });
}

export const SUBSCRIPTION = { endpoint: 'https://push.example.com/device', keys: { p256dh: 'key', auth: 'secret' } };

/** Stands in for the push service, which a test browser cannot reach. */
export async function fakeBrowserPush(page: Page, permission: NotificationPermission = 'default') {
  await page.addInitScript(
    ([initialPermission, json]) => {
      let subscription: object | null = null;
      const pushManager = {
        getSubscription: async () => subscription,
        subscribe: async ({ applicationServerKey }: { applicationServerKey: Uint8Array }) =>
          (subscription = {
            endpoint: json.endpoint,
            options: { applicationServerKey: applicationServerKey.buffer },
            toJSON: () => json,
            unsubscribe: async () => !(subscription = null),
          }),
      };
      const notification = {
        permission: initialPermission,
        requestPermission: async () => (notification.permission = 'granted'),
      };
      Object.defineProperty(window, 'Notification', { value: notification });
      Object.defineProperty(window, 'PushManager', { value: class {} });
      Object.defineProperty(navigator, 'serviceWorker', {
        value: {
          register: async () => ({ pushManager }),
          ready: Promise.resolve({ pushManager }),
          getRegistration: async () => ({ pushManager }),
        },
      });
    },
    [permission, SUBSCRIPTION] as const,
  );
}

/** The clock is frozen so that dates on screen are predictable. */
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.clock.setFixedTime(new Date('2026-12-27T16:20:00+01:00'));
    await use(page);
  },
});

export { expect };
