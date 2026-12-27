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
