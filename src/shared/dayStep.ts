import { IconClock, IconDogBowl, IconPaw, IconWalk, type Icon } from '@tabler/icons-react';
import type { StepStatus, StepType } from '@/api/types';

export const stepIcons: Record<StepType, Icon> = {
  MEAL: IconDogBowl,
  WALK: IconWalk,
  EXERCISE: IconPaw,
  SOLITUDE: IconClock,
};

export const statusLabels: Record<StepStatus, string> = {
  TODO: 'À faire',
  DONE: 'Faite',
  PARTIAL: 'Partielle',
  MISSED: 'Manquée',
};
