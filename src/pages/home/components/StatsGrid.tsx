import { formatDuration } from '@/shared/lib/format';
import type { Dashboard } from '@/api/dashboard/types';
import type { ReactNode } from 'react';

function Stat({ label, value, detail, highlighted = false }: { label: string; value: ReactNode; detail: string; highlighted?: boolean }) {
  return (
    <div className={highlighted ? 'rounded-[18px] bg-caramel p-5' : 'card p-5'}>
      <div className="text-sm font-semibold">{label}</div>
      <div className={`mt-1.5 text-[40px] leading-tight font-extrabold ${highlighted ? '' : 'text-ochre'}`}>{value}</div>
      <div className="text-sm">{detail}</div>
    </div>
  );
}

export function StatsGrid({ dashboard }: { dashboard: Dashboard }) {
  const { cleanliness, walks, solitude } = dashboard;
  return (
    <section aria-label="Statistiques" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <Stat label="Propreté du jour" value={`${cleanliness.outdoorToday}/${cleanliness.totalToday}`} detail="pipis et cacas dehors" />
      <Stat label="Nuits sèches" value={`${cleanliness.dryNightsLastWeek}/7`} detail="cette semaine" />
      <Stat label="Balades cette semaine" value={walks.thisWeek} detail={`${formatDuration(walks.minutesThisWeek)} au total`} />
      <Stat
        highlighted
        label="Solitude"
        value={formatDuration(solitude.reachedMinutes ?? 0)}
        detail={solitude.nextMinutes ? `prochain palier : ${formatDuration(solitude.nextMinutes)}` : 'tous les paliers sont franchis'}
      />
    </section>
  );
}
