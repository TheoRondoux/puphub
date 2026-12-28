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
