import { IconPlus } from '@tabler/icons-react';
import { useNeeds, usePuppy } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { toIsoDate } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function NeedsPage() {
  const { openAction } = useQuickActions();
  const { data: puppy } = usePuppy();
  const { data: needs = [], isError } = useNeeds(toIsoDate(new Date()));
  const entries = needs.map((need) => ({
    id: need.id,
    title: `${need.time} · ${need.type === 'PEE' ? 'Pipi' : 'Caca'} · ${need.place}`,
    detail: need.note,
  }));

  return (
    <PageLayout
      title="Suivi des besoins"
      subtitle={puppy && `${puppy.name} · ses besoins`}
      width="narrow"
      action={
        <Button variant="accent" onClick={() => openAction('need')}>
          <IconPlus size={16} aria-hidden />
          Ajouter un besoin
        </Button>
      }
    >
      <section aria-label="Ce jour">
        <h2 className="mb-2.5 text-lg font-extrabold">Ce jour</h2>
        {isError && <QueryError />}
        <LogList entries={entries} />
      </section>
    </PageLayout>
  );
}
