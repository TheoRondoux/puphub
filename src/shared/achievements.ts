import { IconClock, IconHome, IconMoon, IconPaw, IconSun, IconTrophy, IconWalk, type Icon } from '@tabler/icons-react';
import { formatDuration, formatShortDate } from '@/shared/lib/format';
import type { Achievement } from '@/api/achievement/types';

/** The back end sends codes only: titles and icons are chosen here. */
const commandIcons: Record<string, Icon> = { 'Au pied': IconWalk, Panier: IconHome };

export const getAchievementKey = ({ code, targetMinutes, commandId }: Achievement) =>
  `${code}-${targetMinutes ?? commandId ?? 0}`;

export function getAchievementTitle({ code, targetMinutes, commandName }: Achievement) {
  switch (code) {
    case 'HOUSE_TRAINED_NIGHT':
      return 'Propre la nuit';
    case 'HOUSE_TRAINED_DAY':
      return 'Propre le jour';
    case 'ALONE':
      return `Seul ${formatDuration(targetMinutes ?? 0)}`;
    case 'COMMAND':
      return commandName ?? 'Commande';
    case 'PERFECT_PUPPY':
      return 'Chiot parfait';
  }
}

export function getAchievementIcon({ code, commandName }: Achievement): Icon {
  switch (code) {
    case 'HOUSE_TRAINED_NIGHT':
      return IconMoon;
    case 'HOUSE_TRAINED_DAY':
      return IconSun;
    case 'ALONE':
      return IconClock;
    case 'COMMAND':
      return commandIcons[commandName ?? ''] ?? IconPaw;
    case 'PERFECT_PUPPY':
      return IconTrophy;
  }
}

export function describeAchievement({ code, status, progressPercent, unlockedOn, requiredMinutes }: Achievement) {
  if (status === 'UNLOCKED') return unlockedOn ? `Débloqué le ${formatShortDate(unlockedOn)}` : 'Débloqué';
  if (status === 'IN_PROGRESS') return `En cours · ${progressPercent} %`;
  if (status === 'LOCKED' && requiredMinutes !== null) return `Après Seul ${formatDuration(requiredMinutes)}`;
  return code === 'PERFECT_PUPPY' ? 'Débloquer tous les autres succès' : 'Pas encore commencé';
}
