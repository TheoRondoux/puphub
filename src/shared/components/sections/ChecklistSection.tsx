import { useAddChecklistItem, useChecklist, useUpdateChecklistItem } from '@/api/checklist/queries';
import type { ChecklistCategory, ChecklistItem } from '@/api/checklist/types';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';

const SECTIONS: { category: ChecklistCategory; title: string; dialogTitle: string }[] = [
  { category: 'EQUIPMENT', title: 'Équipement', dialogTitle: 'Nouvel équipement' },
  { category: 'PREPARATION', title: 'Préparation', dialogTitle: 'Nouvelle étape' },
];

const inCategory = (items: ChecklistItem[], category: ChecklistCategory) =>
  items.filter((item) => (item.category ?? 'PREPARATION') === category);

/** `split` gives each category its own page of the open notebook. */
export function useChecklistSections() {
  const { data: items, isError } = useChecklist();
  const updateItem = useUpdateChecklistItem();
  const addItem = useAddChecklistItem();

  const status = isError ? <QueryError /> : !items ? <Loading shape="checks" heading /> : null;
  const sections = SECTIONS.map(({ category, title, dialogTitle }) => (
    <section key={category} aria-label={title}>
      <h2 className="heading">{title}</h2>
      <ul>
        {inCategory(items ?? [], category).map((item) => (
          <li key={item.id}>
            <label className="line cursor-pointer font-extrabold">
              <input type="checkbox" className="box" checked={item.checked}
                onChange={(event) => updateItem.mutate({ ...item, checked: event.target.checked })} />
              <span>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="chips mt-3">
        <AddDialog buttonLabel="Ajouter" ariaLabel={`Ajouter dans ${title}`} title={dialogTitle} inputLabel="Intitulé"
          onAdd={(label) => addItem.mutate({ label, category })} />
      </div>
    </section>
  ));
  const error = <MutationError visible={updateItem.isError || addItem.isError} />;

  return { status, sections, error, isEmpty: items?.length === 0 };
}
