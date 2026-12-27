import { formatDuration } from '@/shared/lib/format';
import type { Dashboard } from '@/api/types';
import type { ReactNode } from 'react';

function Stat({ label, value, detail, highlighted = false }: { label: string; value: ReactNode; detail: string; highlighted?: boolean }) {
  return (
    <div className={highlighted ? 'bg-brand rounded-[18px] p-5' : 'card p-5'}>
      <div className="text-sm font-semibold">{label}</div>
      <div className={`mt-1.5 text-[40px] leading-tight font-extrabold ${highlighted ? '' : 'text-ochre'}`}>{value}</div>
      <div className="text-sm">{detail}</div>
    </div>
  );
}

export function StatsGrid({ dashboard }: { dashboard: Dashboard }) {
  return (
    <section aria-label="Statistiques" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <Stat label="Propreté du jour" value={`${dashboard.cleanlinessSuccess}/${dashboard.cleanlinessTotal}`} detail="pipis et cacas dehors" />
      <Stat label="Nuits sèches" value={`${dashboard.dryNights}/${dashboard.trackedNights}`} detail="cette semaine" />
      <Stat label="Balades cette semaine" value={dashboard.weeklyWalkCount} detail={`${formatDuration(dashboard.weeklyWalkMinutes)} au total`} />
      <Stat
        highlighted
        label="Solitude"
        value={formatDuration(dashboard.currentSolitudeMinutes)}
        detail={dashboard.nextSolitudeMinutes ? `prochain palier : ${formatDuration(dashboard.nextSolitudeMinutes)}` : 'tous les paliers sont franchis'}
      />
    </section>
  );
}
