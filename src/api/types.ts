/**
 * Mirrors the DTOs of puphub-back. Dates are `YYYY-MM-DD`, times `HH:mm` and date-times
 * `YYYY-MM-DDTHH:mm:ss`; optional text fields come back as null.
 */
export interface Puppy {
  id: number;
  name: string;
  birthDate: string | null;
  ageAtArrivalMonths: number | null;
  arrivalDate: string | null;
  /** Computed by the back end. */
  age: { months: number; days: number };
  hasPhoto: boolean;
}

export type PuppyInput = Pick<Puppy, 'name' | 'birthDate' | 'ageAtArrivalMonths' | 'arrivalDate'>;

export type NeedType = 'PEE' | 'POO';

export interface Need {
  id: number;
  type: NeedType;
  occurredAt: string;
  /** False means an accident. */
  outdoor: boolean;
  location: string | null;
  note: string | null;
}

export type NewNeed = Omit<Need, 'id'>;

export interface Walk {
  id: number;
  startedAt: string;
  durationMinutes: number;
  location: string | null;
  note: string | null;
}

export type NewWalk = Omit<Walk, 'id'>;

export interface Exercise {
  id: number;
  /** Null for a session spent alone without a command. */
  commandId: number | null;
  commandName: string | null;
  aloneMinutes: number | null;
  success: boolean;
  occurredAt: string;
  note: string | null;
}

/** The back end dates the session itself when `occurredAt` is left out. */
export type NewExercise = Pick<Exercise, 'commandId' | 'aloneMinutes' | 'success' | 'note'>;

export interface Command {
  id: number;
  name: string;
  recentSuccesses: number;
  recentAttempts: number;
}

/** Consecutive nights and days without accident needed for the cleanliness achievements. */
export interface Goals {
  nightStreakGoal: number;
  dayStreakGoal: number;
}

export interface SolitudeStep {
  id: number;
  minutes: number;
  reached: boolean;
}

export type StepCategory = 'MEAL' | 'WALK' | 'EXERCISE' | 'SOLITUDE' | 'OTHER';
export type StepStatus = 'TODO' | 'DONE' | 'PARTIAL' | 'MISSED';
export type StepTitleCode =
  | 'BREAKFAST'
  | 'LUNCH'
  | 'DINNER'
  | 'MORNING_WALK'
  | 'WALK'
  | 'LAST_WALK'
  | 'SOLITUDE_SESSION';

export interface DayStep {
  id: number;
  date: string;
  /** Set on generated steps; `title`, when present, takes over. */
  titleCode: StepTitleCode | null;
  title: string | null;
  category: StepCategory;
  status: StepStatus;
  plannedTime: string;
  actualTime: string | null;
  location: string | null;
  note: string | null;
}

export type DayStepInput = Omit<DayStep, 'id' | 'date'>;

export interface Day {
  date: string;
  doneCount: number;
  totalCount: number;
  steps: DayStep[];
}

export interface ReminderSettings {
  walkTimes: string[];
  mealTimes: string[];
  walkReminderEnabled: boolean;
  walkReminderMinutesBefore: number;
  mealReminderEnabled: boolean;
  solitudeReminderEnabled: boolean;
  solitudeTime: string;
  quietHoursEnabled: boolean;
  quietStart: string;
  quietEnd: string;
}

export type AchievementCode = 'HOUSE_TRAINED_NIGHT' | 'HOUSE_TRAINED_DAY' | 'ALONE' | 'COMMAND' | 'PERFECT_PUPPY';
export type AchievementCategory = 'CLEANLINESS' | 'SOLITUDE' | 'OBEDIENCE' | 'FINAL';
export type AchievementStatus = 'UNLOCKED' | 'IN_PROGRESS' | 'NOT_STARTED' | 'LOCKED';

export interface Achievement {
  code: AchievementCode;
  category: AchievementCategory;
  status: AchievementStatus;
  progressPercent: number;
  unlockedOn: string | null;
  targetMinutes: number | null;
  commandId: number | null;
  commandName: string | null;
  requiredMinutes: number | null;
  acknowledged: boolean;
}

export interface Achievements {
  unlockedCount: number;
  totalCount: number;
  achievements: Achievement[];
}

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

export interface ChecklistItem {
  id: number;
  label: string;
  checked: boolean;
}
