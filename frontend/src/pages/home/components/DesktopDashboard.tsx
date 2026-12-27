import { useAchievements, useDashboard, useDaySteps, useNeeds, usePuppy, useWalks } from '@/api/queries';
import { QuickActionBar } from '@/pages/home/components/QuickActionBar';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { formatLongDate, toIsoDate } from '@/shared/lib/format';
import { RecentNeeds } from './RecentNeeds';
import { StatsGrid } from './StatsGrid';
import { TodayReminders } from './TodayReminders';
import { TrophiesAndLastWalk } from './TrophiesAndLastWalk';

export function DesktopDashboard() {
  const today = toIsoDate(new Date());
  const { data: puppy } = usePuppy();
  const { data: dashboard, isError } = useDashboard(today);
  const { data: steps = [] } = useDaySteps(today);
  const { data: needs = [] } = useNeeds(today);
  const { data: walks = [] } = useWalks();
  const { data: achievements = [] } = useAchievements();

  if (isError) return <QueryError />;
  if (!dashboard || !puppy) return <Loading />;

  const upcomingSteps = steps.filter((step) => step.status === 'TODO').slice(0, 4);
  const highlighted = achievements
    .filter((achievement) => achievement.status !== 'LOCKED' && achievement.category !== 'OBEDIENCE')
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[34px] font-extrabold">Bonjour ! {puppy.name} a bien travaillé</h1>
          <p>
            {formatLongDate(today)} · {dashboard.outingsToday} sortie{dashboard.outingsToday > 1 ? 's' : ''} aujourd'hui
          </p>
        </div>
        <QuickActionBar shape="pill" />
      </header>
      <StatsGrid dashboard={dashboard} />
      <TodayReminders steps={upcomingSteps} />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <RecentNeeds needs={needs.slice(-3)} />
        <TrophiesAndLastWalk achievements={highlighted} lastWalk={walks[0]} />
      </div>
    </div>
  );
}
