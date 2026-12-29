import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useDay } from '@/api/day/queries';
import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { DayStepForm } from '@/shared/components/forms/DayStepForm';
import { DayThread } from '@/shared/components/sections/DayThread';
import { StepDialog, type StepSelection } from '@/shared/components/sections/StepDialog';
import { Button } from '@/shared/components/ui/Button';
import { Loading, QueryError, SubtitleBone } from '@/shared/components/ui/Feedback';
import { getNextStep, getStepTitle } from '@/shared/dayStep';
import { toIsoDate } from '@/shared/lib/format';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';

export function DayPage() {
  const today = toIsoDate(new Date());
  const isDesktop = useIsDesktop();
  const { data: day, isError } = useDay(today);
  const [selection, setSelection] = useState<StepSelection>(null);

  if (isError || !day) {
    return (
      <PageLayout title="Ma journée" subtitle={!isError && <SubtitleBone />} back={isDesktop ? undefined : { to: '/', label: 'Carnet' }}>
        <div className="mt-6">{isError ? <QueryError /> : <Loading shape="thread" />}</div>
      </PageLayout>
    );
  }

  // Large screens edit on the right page, where the next step is open by default.
  const chosenId = typeof selection === 'object' ? selection?.id : undefined;
  const shown = day.steps.find((step) => step.id === chosenId) ?? getNextStep(day.steps) ?? day.steps[0];
  const header = { title: 'Ma journée', subtitle: day.steps.length > 0 && `${day.doneCount} étapes faites sur ${day.steps.length}` };
  const list = (
    <section aria-label="Étapes" className="flex flex-col gap-4">
      <DayThread steps={day.steps} selectedId={isDesktop ? shown?.id : undefined} onSelect={setSelection}
        action={<Button onClick={() => setSelection('new')}>Ajouter une étape</Button>} />
      {day.steps.length > 0 && (
        <Button variant="outline" onClick={() => setSelection('new')}>
          <IconPlus size={16} aria-hidden />
          Ajouter une étape
        </Button>
      )}
    </section>
  );

  if (!isDesktop) {
    return (
      <PageLayout {...header} back={{ to: '/', label: 'Carnet' }}>
        {list}
        <StepDialog selection={selection} date={today} onClose={() => setSelection(null)} />
      </PageLayout>
    );
  }

  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          {list}
        </>
      }
      right={
        <>
          {shown && (
            <section aria-label="Étape choisie">
              <h2 className="heading">{getStepTitle(shown)}</h2>
              <DayStepForm key={shown.id} step={shown} date={today} onDone={() => setSelection(null)} />
            </section>
          )}
          <StepDialog selection={selection === 'new' ? 'new' : null} date={today} onClose={() => setSelection(null)} />
        </>
      }
    />
  );
}
