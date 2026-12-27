import { useDashboard } from '@/api/dashboard/queries';
import { QuickActionBar } from '@/pages/home/components/QuickActionBar';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { formatLongDate } from '@/shared/lib/format';
import { RecentNeeds } from './RecentNeeds';
import { StatsGrid } from './StatsGrid';
import { TodayReminders } from './TodayReminders';
import { TrophiesAndLastWalk } from './TrophiesAndLastWalk';

export function DesktopDashboard() {
  const { data: dashboard, isError } = useDashboard();

  if (isError) return <QueryError />;
  if (!dashboard) return <Loading />;

  const highlighted = dashboard.achievements
    .filter((achievement) => achievement.category === 'CLEANLINESS' || achievement.category === 'SOLITUDE')
    .filter((achievement) => achievement.status === 'UNLOCKED' || achievement.status === 'IN_PROGRESS')
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[34px] font-extrabold">Bonjour ! {dashboard.puppy.name} a bien travaillé</h1>
          <p>
            {formatLongDate(dashboard.date)} · {dashboard.walks.today} sortie{dashboard.walks.today > 1 ? 's' : ''} aujourd'hui
          </p>
        </div>
        <QuickActionBar shape="pill" />
      </header>
      <StatsGrid dashboard={dashboard} />
      <TodayReminders steps={dashboard.upcomingSteps} />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        {/* Received newest first, listed in the order of the day. */}
        <RecentNeeds needs={[...dashboard.latestNeeds].reverse()} />
        <TrophiesAndLastWalk achievements={highlighted} lastWalk={dashboard.latestWalk} />
      </div>
    </div>
  );
}
