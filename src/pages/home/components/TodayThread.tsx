import { useState } from 'react';
import { useDay } from '@/api/day/queries';
import { DayThread } from '@/shared/components/sections/DayThread';
import { StepDialog, type StepSelection } from '@/shared/components/sections/StepDialog';
import { Button } from '@/shared/components/ui/Button';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { toIsoDate } from '@/shared/lib/format';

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
