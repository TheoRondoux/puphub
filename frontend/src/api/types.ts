export interface Puppy {
  name: string;
  birthDate: string | null;
  ageAtArrivalMonths: number | null;
  arrivalDate: string;
  photoUrl: string | null;
}

export type NeedType = 'PEE' | 'POO';

export interface Need {
  id: number;
  type: NeedType;
  date: string;
  time: string;
  place: string;
  note: string;
  accident: boolean;
}

export type NewNeed = Omit<Need, 'id'>;

export interface Walk {
  id: number;
  date: string;
  durationMinutes: number;
  place: string;
  note: string;
}

export type NewWalk = Omit<Walk, 'id'>;

export interface Exercise {
  id: number;
  date: string;
  command: string;
  success: boolean;
  aloneMinutes: number | null;
  note: string;
}

export type NewExercise = Omit<Exercise, 'id'>;

export type StepType = 'MEAL' | 'WALK' | 'EXERCISE' | 'SOLITUDE';
export type StepStatus = 'TODO' | 'DONE' | 'PARTIAL' | 'MISSED';

export interface DayStep {
  id: number;
  date: string;
  type: StepType;
  title: string;
  plannedTime: string;
  actualTime: string | null;
  place: string;
  note: string;
  status: StepStatus;
}

export type NewDayStep = Omit<DayStep, 'id'>;

export interface ReminderSettings {
  outingTimes: string[];
  outingReminderEnabled: boolean;
  outingLeadMinutes: number;
  mealTimes: string[];
  mealReminderEnabled: boolean;
  solitudeTime: string;
  solitudeReminderEnabled: boolean;
  quietStart: string;
  quietEnd: string;
  quietEnabled: boolean;
}

export interface SolitudeTier {
  minutes: number;
  unlocked: boolean;
}

export interface Goals {
  commands: string[];
  solitudeTiers: SolitudeTier[];
}

export type AchievementCategory = 'CLEANLINESS' | 'SOLITUDE' | 'OBEDIENCE' | 'FINAL';
export type AchievementStatus = 'UNLOCKED' | 'IN_PROGRESS' | 'LOCKED';
export type AchievementIcon = 'MOON' | 'SUN' | 'CLOCK' | 'PAW' | 'WALK' | 'HOME' | 'TROPHY';

export interface Achievement {
  id: string;
  category: AchievementCategory;
  icon: AchievementIcon;
  title: string;
  description: string;
  status: AchievementStatus;
  progress: number;
  unlockedOn: string | null;
}

export interface Dashboard {
  cleanlinessSuccess: number;
  cleanlinessTotal: number;
  dryNights: number;
  trackedNights: number;
  weeklyWalkCount: number;
  weeklyWalkMinutes: number;
  currentSolitudeMinutes: number;
  nextSolitudeMinutes: number | null;
  outingsToday: number;
}

export interface ChecklistItem {
  id: number;
  label: string;
  done: boolean;
}

export interface ExerciseResult {
  exercise: Exercise;
  unlockedAchievement: Achievement | null;
}
