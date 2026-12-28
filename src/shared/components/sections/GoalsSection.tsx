import { IconCheck, IconClock, IconLock, IconPaw, IconPencil } from '@tabler/icons-react';
import { useState } from 'react';
import { useAddCommand, useCommands, useDeleteCommand, useRenameCommand } from '@/api/command/queries';
import { useAddSolitudeStep, useSolitudeSteps } from '@/api/solitudeStep/queries';
import type { Command } from '@/api/command/types';
import { CleanlinessGoals } from '@/shared/components/sections/CleanlinessGoals';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Button } from '@/shared/components/ui/Button';
import { EditDialog } from '@/shared/components/ui/EditDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { formatDuration } from '@/shared/lib/format';

const titleClass = 'flex items-center gap-2 text-[17px] font-extrabold';

export function GoalsSection() {
  const { data: commands, isError: hasCommandsFailed } = useCommands();
  const { data: solitudeSteps, isError: hasStepsFailed } = useSolitudeSteps();
  const addCommand = useAddCommand();
  const addStep = useAddSolitudeStep();
  const renameCommand = useRenameCommand();
  const deleteCommand = useDeleteCommand();
  const [edited, setEdited] = useState<Command | null>(null);
  const [removed, setRemoved] = useState<Command | null>(null);
  if (hasCommandsFailed || hasStepsFailed) return <QueryError />;
  if (!commands || !solitudeSteps) return <Loading />;

  return (
    <section aria-label="Objectifs" className="flex flex-col gap-2.5">
      <h3 className={titleClass}>
        <IconPaw size={20} aria-hidden className="text-ink" />
        Commandes suivies
      </h3>
      <div className="flex flex-wrap gap-2">
        {commands.map((command) => (
          <button
            key={command.id}
            type="button"
            aria-label={`Modifier la commande ${command.name}`}
            onClick={() => setEdited(command)}
            className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-sm font-bold"
          >
            {command.name}
            <IconPencil size={14} aria-hidden />
          </button>
        ))}
        <AddDialog buttonLabel="Ajouter" title="Nouvelle commande" inputLabel="Nom de la commande" onAdd={(name) => addCommand.mutate(name)} />
      </div>
      <h3 className={`mt-4 ${titleClass}`}>
        <IconClock size={20} aria-hidden className="text-ink" />
        Paliers de solitude
      </h3>
      <div className="flex flex-wrap gap-2">
        {solitudeSteps.map((step) => (
          <span
            key={step.id}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold ${step.reached ? 'border-caramel bg-caramel' : 'border-sand bg-milk'}`}
          >
            {formatDuration(step.minutes)}
            {step.reached ? <IconCheck size={16} aria-label="Débloqué" /> : <IconLock size={16} aria-label="Verrouillé" />}
          </span>
        ))}
        <AddDialog
          buttonLabel="Ajouter"
          title="Nouveau palier de solitude"
          inputLabel="Durée en minutes"
          inputType="number"
          onAdd={(minutes) => addStep.mutate(Number(minutes))}
        />
      </div>
      <CleanlinessGoals />
      <MutationError visible={addCommand.isError || addStep.isError || renameCommand.isError || deleteCommand.isError} />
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
            <div className="flex flex-col gap-3">
              <p>La commande ne sera plus suivie. Les séances déjà notées sont conservées.</p>
              <Button
                onClick={() => {
                  deleteCommand.mutate(removed.id);
                  close();
                }}
              >
                Supprimer
              </Button>
              <Button variant="secondary" onClick={() => close()}>Annuler</Button>
            </div>
          )}
        </Modal>
      )}
    </section>
  );
}
