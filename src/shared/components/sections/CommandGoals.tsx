import { useState } from 'react';
import { useAddCommand, useCommands, useDeleteCommand, useRenameCommand } from '@/api/command/queries';
import type { Command } from '@/api/command/types';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Button } from '@/shared/components/ui/Button';
import { EditDialog } from '@/shared/components/ui/EditDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';

export function CommandGoals() {
  const { data: commands, isError } = useCommands();
  const addCommand = useAddCommand();
  const renameCommand = useRenameCommand();
  const deleteCommand = useDeleteCommand();
  const [edited, setEdited] = useState<Command | null>(null);
  const [removed, setRemoved] = useState<Command | null>(null);
  if (isError) return <QueryError />;
  if (!commands) return <Loading shape="chips" heading />;

  return (
    <section aria-label="Commandes suivies">
      <h2 className="heading">Commandes suivies</h2>
      <div className="chips">
        {commands.map((command) => (
          <button key={command.id} type="button" className="chip" aria-label={`Modifier la commande ${command.name}`}
            onClick={() => setEdited(command)}>
            {command.name}
          </button>
        ))}
        <AddDialog buttonLabel="Ajouter" ariaLabel="Ajouter une commande" title="Nouvelle commande"
          inputLabel="Nom de la commande" onAdd={(name) => addCommand.mutate(name)} />
      </div>
      <MutationError visible={addCommand.isError || renameCommand.isError || deleteCommand.isError} />
      {edited && (
        <EditDialog
          title="Modifier la commande"
          fields={[{ name: 'name', label: 'Nom de la commande', maxLength: 60, defaultValue: edited.name }]}
          onSave={(values) => {
            const name = values.name.trim();
            if (name && name !== edited.name) renameCommand.mutate({ id: edited.id, name });
          }}
          onDelete={() => setRemoved(edited)}
          onClose={() => setEdited(null)}
        />
      )}
      {removed && (
        <Modal title={`Supprimer « ${removed.name} » ?`} onClose={() => setRemoved(null)}>
          {(close) => (
            <div className="flex flex-col gap-4">
              <p>La commande ne sera plus suivie. Les séances déjà notées sont conservées.</p>
              <Button onClick={() => { deleteCommand.mutate(removed.id); close(); }}>Supprimer</Button>
              <Button variant="outline" onClick={() => close()}>Annuler</Button>
            </div>
          )}
        </Modal>
      )}
    </section>
  );
}
