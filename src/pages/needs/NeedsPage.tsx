import { IconCheck, IconPencil, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useDashboard } from '@/api/dashboard/queries';
import { useNeeds } from '@/api/need/queries';
import { PageHeader } from '@/layouts/PageLayout';
import { NeedsHistory } from '@/pages/history/NeedsHistory';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { TrackingTabs } from '@/shared/components/sections/TrackingTabs';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError, SubtitleBone } from '@/shared/components/ui/Feedback';
import { describeNeed } from '@/shared/lib/entries';
import { getTimePart, toIsoDate } from '@/shared/lib/format';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

function TodayNeeds() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const { data: needs, isError } = useNeeds(today, today);
  const { data: dashboard } = useDashboard();
  const [edited, setEdited] = useState<Edited>(null);
  const sorted = [...(needs ?? [])].sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));
  const outdoor = sorted.filter((need) => need.outdoor).length;

  return (
    <>
      <TrackingTabs />
      <PageHeader title="Les besoins" subtitle={!needs ? !isError && <SubtitleBone /> : (needs.length ? `${outdoor} sur ${needs.length} dehors aujourd'hui` : "Rien de noté aujourd'hui")} />
      {needs?.length !== 0 && (
        <Button className="w-full" onClick={() => openAction('need')}>
          <IconPlus size={16} aria-hidden />
          Noter un besoin
        </Button>
      )}
      <h2 className="heading">Aujourd'hui</h2>
      {isError ? <QueryError /> : !needs && <Loading />}
      {needs?.length === 0 && (
        <EmptyState hint="Aucun besoin noté aujourd'hui. Le premier pipi dehors mérite bien sa ligne.">
          <Button onClick={() => openAction('need')}>Noter un besoin</Button>
        </EmptyState>
      )}
      <ul className="thread">
        {sorted.map((need) => (
          <li key={need.id} className={`entry ${need.outdoor ? 'done' : 'missed'}`}>
            <span className="time">{getTimePart(need.occurredAt)}</span>
            <span className="dot">{need.outdoor && <IconCheck aria-hidden />}</span>
            <span className="min-w-0">
              <span className="what">{describeNeed(need)}</span>
              <span className="detail">{need.note}</span>
            </span>
            <button type="button" className="icon-button" aria-label={`Modifier le besoin de ${getTimePart(need.occurredAt)}`}
              onClick={() => setEdited({ kind: 'need', need })}>
              <IconPencil size={18} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <Link to="/needs/history" className="link">Voir tout l'historique</Link>
      {dashboard && (
        <>
          <h2 className="heading">Cette semaine</h2>
          <div className="line">
            <span className="figure">{dashboard.cleanliness.dryNightsLastWeek}/7</span>
            <span className="flex-1">nuits au sec</span>
          </div>
        </>
      )}
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}

/** Large screens open the whole history; phones show the day. */
export function NeedsPage() {
  return useIsDesktop() ? <NeedsHistory /> : <TodayNeeds />;
}
