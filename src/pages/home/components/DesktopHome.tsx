import { useState } from 'react';
import type { Dashboard } from '@/api/dashboard/types';
import { SplitLayout } from '@/layouts/SplitLayout';
import { HomeHeader } from '@/pages/home/components/HomeHeader';
import { TodayThread } from '@/pages/home/components/TodayThread';
import { isBlank } from '@/pages/home/isBlank';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { QuickActionBar } from '@/shared/components/sections/QuickActionBar';
import { LogLine } from '@/shared/components/ui/LogLine';
import { describeNeed, describeWalk } from '@/shared/lib/entries';
import { formatDuration, getTimePart } from '@/shared/lib/format';

function Figure({ value, children }: { value?: string; children: string }) {
  return (
    <div className="line">
      <span className={`figure ${value ? '' : 'blank'}`}>{value ?? '–'}</span>
      <span className="flex-1">{children}</span>
    </div>
  );
}

export function DesktopHome({ dashboard }: { dashboard: Dashboard }) {
  const [edited, setEdited] = useState<Edited>(null);
  const { cleanliness, solitude, latestNeeds, latestWalk } = dashboard;

  return (
    <SplitLayout
      left={
        <>
          <HomeHeader dashboard={dashboard} />
          <TodayThread />
        </>
      }
      right={
        <>
          <QuickActionBar />
          {isBlank(dashboard) ? (
            <>
              <h2 className="heading">En chiffres</h2>
              <Figure>besoins faits dehors aujourd'hui</Figure>
              <Figure>nuits au sec cette semaine</Figure>
              <Figure>seul à la maison</Figure>
              <h2 className="heading">Derniers besoins</h2>
              <p className="hint">Ils apparaîtront ici dès la première note.</p>
              <h2 className="heading">Dernière balade</h2>
              <p className="hint">Pas encore de sortie. Lieu, durée et notes se rangeront ici.</p>
            </>
          ) : (
            <>
              <section aria-label="Statistiques">
                <h2 className="heading">En chiffres</h2>
                <Figure value={`${cleanliness.outdoorToday}/${cleanliness.totalToday}`}>besoins faits dehors aujourd'hui</Figure>
                <Figure value={`${cleanliness.dryNightsLastWeek}/7`}>nuits au sec cette semaine</Figure>
                <Figure value={formatDuration(solitude.reachedMinutes ?? 0)}>
                  {solitude.nextMinutes
                    ? `seul à la maison, prochain palier : ${formatDuration(solitude.nextMinutes)}`
                    : 'seul à la maison, tous les paliers sont franchis'}
                </Figure>
              </section>
              <h2 className="heading">Derniers besoins</h2>
              <ul>
                {latestNeeds.slice(0, 2).map((need) => (
                  <LogLine
                    key={need.id}
                    title={`${getTimePart(need.occurredAt)}, ${describeNeed(need)}`}
                    detail={need.note ?? ''}
                    editLabel={`Modifier le besoin de ${getTimePart(need.occurredAt)}`}
                    onEdit={() => setEdited({ kind: 'need', need })}
                  />
                ))}
              </ul>
              {latestNeeds.length === 0 && <p className="hint">Ils apparaîtront ici dès la première note.</p>}
              <h2 className="heading">Dernière balade</h2>
              {latestWalk ? (
                <ul>
                  <LogLine
                    title={describeWalk(latestWalk)}
                    detail={latestWalk.note ?? ''}
                    editLabel="Modifier la dernière balade"
                    onEdit={() => setEdited({ kind: 'walk', walk: latestWalk })}
                  />
                </ul>
              ) : (
                <p className="hint">Pas encore de sortie. Lieu, durée et notes se rangeront ici.</p>
              )}
              <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
            </>
          )}
        </>
      }
    />
  );
}
