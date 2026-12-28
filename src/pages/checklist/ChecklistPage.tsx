import { IconCheck } from '@tabler/icons-react';
import { useAddChecklistItem, useChecklist, useUpdateChecklistItem } from '@/api/checklist/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';

export function ChecklistPage() {
  const { data: items, isError } = useChecklist();
  const updateItem = useUpdateChecklistItem();
  const addItem = useAddChecklistItem();
  if (isError) return <QueryError />;
  if (!items) return <Loading />;

  return (
    <PageLayout title="Avant l'arrivée" subtitle="Ce qu'il faut préparer pour le chiot" width="narrow">
      {items.length === 0 && (
        <div className="mb-2.5">
          <EmptyState Icon={IconCheck} title="La liste est vide" hint="Ajoutez ce qu'il reste à préparer." />
        </div>
      )}
      <ul className="mb-2.5 flex flex-col gap-2.5 empty:hidden">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex items-center gap-3.5 rounded-2xl border border-caramel bg-milk px-4 py-4 font-bold">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(event) => updateItem.mutate({ ...item, checked: event.target.checked })}
                className="size-[22px] accent-caramel"
              />
              <span className={item.checked ? 'line-through' : ''}>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="flex flex-col">
        <AddDialog buttonLabel="Ajouter un élément" title="Nouvel élément" inputLabel="Nom de l'élément" onAdd={(label) => addItem.mutate(label)} />
      </div>
      <MutationError visible={updateItem.isError || addItem.isError} />
    </PageLayout>
  );
}
