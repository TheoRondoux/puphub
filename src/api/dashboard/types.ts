import type { Achievement } from '../achievement/types';
import type { DayStep } from '../day/types';
import type { Need } from '../need/types';
import type { Puppy } from '../puppy/types';
import type { Walk } from '../walk/types';

export interface Dashboard {
  date: string;
  puppy: Puppy;
  cleanliness: { outdoorToday: number; totalToday: number; dryNightsLastWeek: number };
  walks: { today: number; thisWeek: number; minutesThisWeek: number };
  solitude: { reachedMinutes: number | null; nextMinutes: number | null };
  upcomingSteps: DayStep[];
  latestNeeds: Need[];
  latestWalk: Walk | null;
  achievements: Achievement[];
  newAchievements: Achievement[];
}
