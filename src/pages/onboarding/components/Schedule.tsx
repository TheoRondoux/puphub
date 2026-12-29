import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { TimeChips } from '@/shared/components/sections/TimeChips';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';

export function Schedule() {
  const { data: settings, isError } = useReminders();
  const update = useUpdateReminders();
  if (isError) return <QueryError />;
  if (!settings) return <Loading shape="chips" heading />;
  return (
    <>
      <h2 className="heading">Sorties</h2>
      <TimeChips label="Heures de sortie" article="la" noun="sortie" times={settings.walkTimes} max={24}
        onChange={(walkTimes) => update.mutate({ ...settings, walkTimes })} />
      <h2 className="heading">Repas</h2>
      <TimeChips label="Heures de repas" article="le" noun="repas" times={settings.mealTimes} max={12}
        onChange={(mealTimes) => update.mutate({ ...settings, mealTimes })} />
      <MutationError visible={update.isError} />
    </>
  );
}
