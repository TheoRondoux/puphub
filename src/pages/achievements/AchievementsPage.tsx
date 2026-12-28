import { IconTrophy } from '@tabler/icons-react';
import { Link } from 'react-router';
import { useAchievements } from '@/api/achievement/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { AchievementCard } from '@/pages/achievements/components/AchievementCard';
import { getAchievementKey } from '@/shared/achievements';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import { usePuppy } from '@/shared/puppy/puppyContext';
import type { AchievementCategory } from '@/api/achievement/types';

const categories: { value: AchievementCategory; title: string }[] = [
  { value: 'CLEANLINESS', title: 'Propreté' },
  { value: 'SOLITUDE', title: 'Solitude' },
  { value: 'OBEDIENCE', title: 'Exercices' },
  { value: 'FINAL', title: 'Trophée final' },
];

export function AchievementsPage() {
  const puppy = usePuppy();
  const { data, isError } = useAchievements();
  if (isError) return <QueryError />;
  if (!data) return <Loading />;

  const { achievements, unlockedCount, totalCount } = data;

  return (
    <PageLayout title="Succès" subtitle={`Les trophées de ${puppy.name}`}>
      <div className="mb-4 flex items-center gap-3.5 rounded-[18px] bg-night p-4 text-cream">
        <IconTrophy size={32} aria-hidden className="text-caramel" />
        <div className="flex-1 [&_[role=progressbar]]:bg-cream/25">
          <p className="mb-2 text-lg font-extrabold">{unlockedCount} succès sur {totalCount}</p>
          <ProgressBar label="Succès débloqués" value={(unlockedCount / totalCount) * 100} />
        </div>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-3">
        {categories.map(({ value, title }) => (
          <section key={value} aria-label={title} className={value === 'FINAL' ? 'lg:col-span-3' : ''}>
            <h2 className="mb-2 text-[17px] font-extrabold">{title}</h2>
            {!achievements.some((achievement) => achievement.category === value) && (
              <EmptyState Icon={IconTrophy} title="Aucun succès ici pour l'instant" />
            )}
            <ul className="flex flex-col gap-2 empty:hidden">
              {achievements
                .filter((achievement) => achievement.category === value)
                .map((achievement) => (
                  <AchievementCard key={getAchievementKey(achievement)} achievement={achievement} />
                ))}
            </ul>
          </section>
        ))}
      </div>
      <Link to="/goals" className="mt-4 block text-center font-bold text-ink underline">
        Personnaliser les objectifs
      </Link>
    </PageLayout>
  );
}
