import { useState } from 'react';
import { useDay } from '@/api/day/queries';
import type { Dashboard } from '@/api/dashboard/types';
import { PageHeader } from '@/layouts/PageLayout';
import { DayThread } from '@/shared/components/sections/DayThread';
import { StepDialog, type StepSelection } from '@/shared/components/sections/StepDialog';
import { Button, ButtonLink } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { formatLongDate, toIsoDate } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

/** Nothing recorded yet: the notebook is blank. */
export const isBlank = ({ latestNeeds, latestWalk }: Dashboard) => latestNeeds.length === 0 && !latestWalk;

export function HomeHeader({ dashboard }: { dashboard: Dashboard }) {
  const { name, age, arrivalDate } = dashboard.puppy;
  const moment =
    arrivalDate === dashboard.date ? 'son premier jour à la maison' : `${age.months} mois et ${age.days} jours`;
  return (
    <PageHeader
      title={
        <>
          Le carnet de <em>{name}</em>
        </>
      }
      subtitle={`${formatLongDate(dashboard.date)}, ${moment}`}
    />
  );
}

export function BlankNotebook() {
  const { openAction } = useQuickActions();
  return (
    <EmptyState hint="Rien de noté pour le moment. Le premier pipi dehors mérite bien sa ligne.">
      <Button onClick={() => openAction('need')}>Noter le premier besoin</Button>
      <ButtonLink to="/day" variant="outline">
        Préparer sa journée
      </ButtonLink>
    </EmptyState>
  );
}

export function TodayThread() {
  const today = toIsoDate(new Date());
  const { data: day, isError } = useDay(today);
  const [selection, setSelection] = useState<StepSelection>(null);
  if (isError) return <QueryError />;
  if (!day) return <Loading shape="thread" />;

  return (
    <section aria-label="Ma journée">
      <DayThread steps={day.steps} onSelect={setSelection}
        action={<Button onClick={() => setSelection('new')}>Ajouter une étape</Button>} />
      <StepDialog selection={selection} date={today} onClose={() => setSelection(null)} />
    </section>
  );
}
