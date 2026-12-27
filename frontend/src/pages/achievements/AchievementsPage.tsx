import { IconTrophy } from '@tabler/icons-react';
import { Link } from 'react-router';
import { useAchievements, usePuppy } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { AchievementCard } from '@/pages/achievements/components/AchievementCard';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import type { AchievementCategory } from '@/api/types';

const categories: { value: AchievementCategory; title: string }[] = [
  { value: 'CLEANLINESS', title: 'Propreté' },
  { value: 'SOLITUDE', title: 'Solitude' },
  { value: 'OBEDIENCE', title: 'Obéissance' },
  { value: 'FINAL', title: 'Trophée final' },
];

export function AchievementsPage() {
  const { data: puppy } = usePuppy();
  const { data: achievements, isError } = useAchievements();
  if (isError) return <QueryError />;
  if (!achievements) return <Loading />;

  const unlockedCount = achievements.filter((achievement) => achievement.status === 'UNLOCKED').length;

  return (
    <PageLayout title="Succès" subtitle={puppy && `Les trophées de ${puppy.name}`}>
      <div className="mb-4 flex items-center gap-3.5 rounded-[18px] bg-night p-4 text-cream">
        <IconTrophy size={32} aria-hidden className="text-caramel" />
        <div className="flex-1">
          <p className="mb-2 text-lg font-extrabold">{unlockedCount} succès sur {achievements.length}</p>
          <ProgressBar label="Succès débloqués" value={(unlockedCount / achievements.length) * 100} />
        </div>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-3">
        {categories.map(({ value, title }) => (
          <section key={value} aria-label={title} className={value === 'FINAL' ? 'lg:col-span-3' : ''}>
            <h2 className="mb-2 text-[17px] font-extrabold">{title}</h2>
            <ul className="flex flex-col gap-2">
              {achievements
                .filter((achievement) => achievement.category === value)
                .map((achievement) => (
                  <AchievementCard key={achievement.id} achievement={achievement} />
                ))}
            </ul>
          </section>
        ))}
      </div>
      <Link to="/goals" className="mt-4 block text-center font-bold text-ochre underline">
        Personnaliser les objectifs
      </Link>
    </PageLayout>
  );
}
