import { IconCalendarEvent, IconClock, IconDogBowl, IconPaw, IconWalk, type Icon } from '@tabler/icons-react';
import type { DayStep, StepCategory, StepStatus, StepTitleCode } from '@/api/day/types';

export const stepIcons: Record<StepCategory, Icon> = {
  MEAL: IconDogBowl,
  WALK: IconWalk,
  EXERCISE: IconPaw,
  SOLITUDE: IconClock,
  OTHER: IconCalendarEvent,
};

export const statusLabels: Record<StepStatus, string> = {
  TODO: 'À faire',
  DONE: 'Faite',
  PARTIAL: 'Partielle',
  MISSED: 'Manquée',
};

const titleLabels: Record<StepTitleCode, string> = {
  BREAKFAST: 'Petit-déjeuner',
  LUNCH: 'Repas du midi',
  DINNER: 'Repas du soir',
  MORNING_WALK: 'Sortie du matin',
  WALK: 'Sortie',
  LAST_WALK: 'Dernière sortie',
  SOLITUDE_SESSION: 'Séance seul',
};

export const getStepTitle = ({ title, titleCode }: DayStep) => title ?? (titleCode ? titleLabels[titleCode] : '');
