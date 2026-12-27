import { IconTrophy, IconWalk } from '@tabler/icons-react';
import { describeAchievement } from '@/shared/achievements';
import { Card } from '@/shared/components/ui/Card';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';
import { formatDuration } from '@/shared/lib/format';
import type { Achievement, Walk } from '@/api/types';

interface TrophiesAndLastWalkProps {
  achievements: Achievement[];
  lastWalk?: Walk;
}

export function TrophiesAndLastWalk({ achievements, lastWalk }: TrophiesAndLastWalkProps) {
  return (
    <Card>
      <SectionTitle icon={IconTrophy}>Succès</SectionTitle>
      <ul className="grid grid-cols-2 gap-3">
        {achievements.map((achievement) => (
          <li
            key={achievement.id}
            className={`rounded-2xl p-3.5 ${achievement.status === 'UNLOCKED' ? 'bg-brand' : 'border-2 border-dashed border-caramel'}`}
          >
            <div className="font-extrabold">{achievement.title}</div>
            <div className="text-[13px]">{describeAchievement(achievement)}</div>
          </li>
        ))}
      </ul>
      {lastWalk && (
        <>
          <SectionTitle icon={IconWalk} className="mt-2">Dernière balade</SectionTitle>
          <div className="rounded-2xl bg-sand p-3.5">
            <div className="font-bold">{lastWalk.place} · {formatDuration(lastWalk.durationMinutes)}</div>
            {lastWalk.note && <div className="mt-1 text-sm">Note : {lastWalk.note}</div>}
          </div>
        </>
      )}
    </Card>
  );
}
