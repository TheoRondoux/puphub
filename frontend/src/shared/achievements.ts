import type { Achievement } from '@/api/types';
import { formatShortDate } from '@/shared/lib/format';

export function describeAchievement({ status, progress, unlockedOn, description }: Achievement) {
  if (status === 'UNLOCKED') return unlockedOn ? `Débloqué le ${formatShortDate(unlockedOn)}` : 'Débloqué';
  if (status === 'IN_PROGRESS') return `En cours · ${progress} %`;
  return description;
}
