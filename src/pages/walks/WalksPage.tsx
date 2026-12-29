import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useDashboard } from '@/api/dashboard/queries';
import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { useWalks } from '@/api/walk/queries';
import { PageHeader } from '@/layouts/PageLayout';
import { WalksHistory } from '@/pages/history/WalksHistory';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { TrackingTabs } from '@/shared/components/sections/TrackingTabs';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError, SubtitleBone } from '@/shared/components/ui/Feedback';
import { LogLine } from '@/shared/components/ui/LogLine';
import { Toggle } from '@/shared/components/ui/Toggle';
import { describeWalk } from '@/shared/lib/entries';
import { formatDuration, toTime } from '@/shared/lib/format';
import { useHistoryRange } from '@/shared/lib/useHistoryRange';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

function NextOuting() {
  const { data: settings } = useReminders();
  const update = useUpdateReminders();
  if (!settings || settings.walkTimes.length === 0) return null;
  const later = settings.walkTimes.find((time) => time > toTime(new Date()));
  const label = `${later ? "Aujourd'hui" : 'Demain'} à ${later ?? settings.walkTimes[0]}`;

  return (
    <>
      <h2 className="heading">Prochaine sortie</h2>
      <div className="line">
        <div className="flex-1">
          <b className="block">{label}</b>
          <span className="detail">Me prévenir {settings.walkReminderMinutesBefore} min avant</span>
        </div>
        <Toggle label="Rappels de sortie" checked={settings.walkReminderEnabled}
          onChange={(walkReminderEnabled) => update.mutate({ ...settings, walkReminderEnabled })} />
      </div>
    </>
  );
}

function RecentWalks() {
  const range = useHistoryRange();
  const { openAction } = useQuickActions();
  const { data: walks, isError } = useWalks(range.from, range.to);
  const { data: dashboard } = useDashboard();
  const [edited, setEdited] = useState<Edited>(null);
  const recent = [...(walks ?? [])].sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, 2);

  return (
    <>
      <TrackingTabs />
      <PageHeader title="Les balades"
        subtitle={!dashboard ? <SubtitleBone /> : (dashboard.walks.thisWeek
          ? `${dashboard.walks.thisWeek} cette semaine, ${formatDuration(dashboard.walks.minutesThisWeek)} au total`
          : 'Aucune sortie cette semaine')} />
      {walks?.length !== 0 && (
        <Button className="w-full" onClick={() => openAction('walk')}>
          <IconPlus size={16} aria-hidden />
          Nouvelle balade
        </Button>
      )}
      <h2 className="heading">Récentes</h2>
      {isError ? <QueryError /> : !walks && <Loading />}
      {walks?.length === 0 && (
        <EmptyState hint="Pas encore de sortie. Lieu, durée et notes se rangeront ici.">
          <Button onClick={() => openAction('walk')}>Noter la première balade</Button>
        </EmptyState>
      )}
      <ul>
        {recent.map((walk) => (
          <LogLine key={walk.id} title={describeWalk(walk)} detail={walk.note ?? ''}
            editLabel={`Modifier la balade : ${describeWalk(walk)}`} onEdit={() => setEdited({ kind: 'walk', walk })} />
        ))}
      </ul>
      <Link to="/walks/history" className="link">Voir tout l'historique</Link>
      <NextOuting />
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}

export function WalksPage() {
  return useIsDesktop() ? <WalksHistory /> : <RecentWalks />;
}
