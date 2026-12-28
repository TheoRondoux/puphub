import { IconCheck, IconListCheck, IconShoppingBag, type Icon } from '@tabler/icons-react';
import { useAddChecklistItem, useChecklist, useUpdateChecklistItem } from '@/api/checklist/queries';
import type { ChecklistCategory } from '@/api/checklist/types';
import { PageLayout } from '@/layouts/PageLayout';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';

const SECTIONS: { category: ChecklistCategory; title: string; Icon: Icon; addLabel: string; dialogTitle: string }[] = [
  {
    category: 'EQUIPMENT',
    title: 'Équipement à acheter',
    Icon: IconShoppingBag,
    addLabel: 'Ajouter un équipement',
    dialogTitle: 'Nouvel équipement',
  },
  {
    category: 'PREPARATION',
    title: 'Préparation',
    Icon: IconListCheck,
    addLabel: 'Ajouter une étape',
    dialogTitle: 'Nouvelle étape',
  },
];

export function ChecklistPage() {
  const { data: items, isError } = useChecklist();
  const updateItem = useUpdateChecklistItem();
  const addItem = useAddChecklistItem();
  if (isError) return <QueryError />;
  if (!items) return <Loading />;

  return (
    <PageLayout title="Avant l'arrivée" subtitle="Ce qu'il faut préparer pour le chiot" width="narrow">
      {items.length === 0 && (
        <div className="mb-6">
          <EmptyState Icon={IconCheck} title="La liste est vide" hint="Ajoutez ce qu'il reste à préparer." />
        </div>
      )}
      {SECTIONS.map(({ category, title, Icon, addLabel, dialogTitle }) => (
        <section key={category} aria-label={title} className="mb-6">
          <SectionTitle icon={Icon} className="mb-2.5">{title}</SectionTitle>
          <ul className="mb-2.5 flex flex-col gap-2.5 empty:hidden">
            {items.filter((item) => (item.category ?? 'PREPARATION') === category).map((item) => (
              <li key={item.id}>
                <label className="flex items-center gap-3.5 rounded-2xl border border-caramel bg-milk px-4 py-4 font-bold">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(event) => updateItem.mutate({ ...item, checked: event.target.checked })}
                    className="size-[22px] shrink-0 accent-caramel"
                  />
                  <span className={item.checked ? 'line-through' : ''}>{item.label}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="flex flex-col">
            <AddDialog
              buttonLabel={addLabel}
              title={dialogTitle}
              inputLabel="Intitulé"
              onAdd={(label) => addItem.mutate({ label, category })}
            />
          </div>
        </section>
      ))}
      <MutationError visible={updateItem.isError || addItem.isError} />
    </PageLayout>
  );
}
