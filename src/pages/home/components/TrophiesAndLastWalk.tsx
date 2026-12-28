import { IconTrophy, IconWalk } from '@tabler/icons-react';
import { describeAchievement, getAchievementKey, getAchievementTitle } from '@/shared/achievements';
import { Card } from '@/shared/components/ui/Card';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';
import { formatDuration } from '@/shared/lib/format';
import type { Achievement } from '@/api/achievement/types';
import type { Walk } from '@/api/walk/types';

interface TrophiesAndLastWalkProps {
  achievements: Achievement[];
  lastWalk: Walk | null;
}

export function TrophiesAndLastWalk({ achievements, lastWalk }: TrophiesAndLastWalkProps) {
  return (
    <Card>
      <SectionTitle icon={IconTrophy}>Succès</SectionTitle>
      {achievements.length === 0 && <EmptyState Icon={IconTrophy} title="Aucun succès en cours" />}
      <ul className="grid grid-cols-2 gap-3 empty:hidden">
        {achievements.map((achievement) => (
          <li
            key={getAchievementKey(achievement)}
            className={`rounded-2xl p-3.5 ${achievement.status === 'UNLOCKED' ? 'bg-caramel' : 'border-2 border-dashed border-caramel'}`}
          >
            <div className="font-extrabold">{getAchievementTitle(achievement)}</div>
            <div className="text-[13px]">{describeAchievement(achievement)}</div>
          </li>
        ))}
      </ul>
      <SectionTitle icon={IconWalk} className="mt-2">Dernière balade</SectionTitle>
      {lastWalk ? (
          <div className="rounded-2xl bg-sand p-3.5">
            <div className="font-bold">{lastWalk.location && `${lastWalk.location} · `}{formatDuration(lastWalk.durationMinutes)}</div>
            {lastWalk.note && <div className="mt-1 text-sm">Note : {lastWalk.note}</div>}
          </div>
      ) : (
        <EmptyState Icon={IconWalk} title="Aucune balade enregistrée" />
      )}
    </Card>
  );
}
