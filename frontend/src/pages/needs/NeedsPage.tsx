import { useNeeds, usePuppy } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { NeedForm } from '@/shared/components/forms/NeedForm';
import { Card } from '@/shared/components/ui/Card';
import { QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { toIsoDate } from '@/shared/lib/format';

export function NeedsPage() {
  const { data: puppy } = usePuppy();
  const { data: needs = [], isError } = useNeeds(toIsoDate(new Date()));
  const entries = needs.map((need) => ({
    id: need.id,
    title: `${need.time} · ${need.type === 'PEE' ? 'Pipi' : 'Caca'} · ${need.place}`,
    detail: need.note,
  }));

  return (
    <PageLayout title="Suivi des besoins" subtitle={puppy && `${puppy.name} · ajouter un besoin`}>
      <SplitLayout
        main={
          <Card>
            <NeedForm />
          </Card>
        }
        aside={
          <section aria-label="Ce jour">
            <h2 className="mb-2.5 text-lg font-extrabold">Ce jour</h2>
            {isError && <QueryError />}
            <LogList entries={entries} />
          </section>
        }
      />
    </PageLayout>
  );
}
