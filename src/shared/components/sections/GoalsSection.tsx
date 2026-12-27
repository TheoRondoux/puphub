import { IconCheck, IconClock, IconLock, IconPaw } from '@tabler/icons-react';
import { useAddCommand, useCommands } from '@/api/command/queries';
import { useAddSolitudeStep, useSolitudeSteps } from '@/api/solitudeStep/queries';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Tag } from '@/shared/components/ui/Tag';
import { formatDuration } from '@/shared/lib/format';

const titleClass = 'flex items-center gap-2 text-[17px] font-extrabold';

export function GoalsSection() {
  const { data: commands, isError: hasCommandsFailed } = useCommands();
  const { data: solitudeSteps, isError: hasStepsFailed } = useSolitudeSteps();
  const addCommand = useAddCommand();
  const addStep = useAddSolitudeStep();
  if (hasCommandsFailed || hasStepsFailed) return <QueryError />;
  if (!commands || !solitudeSteps) return <Loading />;

  return (
    <section aria-label="Objectifs" className="flex flex-col gap-2.5">
      <h3 className={titleClass}>
        <IconPaw size={20} aria-hidden className="text-ochre" />
        Commandes suivies
      </h3>
      <div className="flex flex-wrap gap-2">
        {commands.map((command) => (
          <Tag key={command.id}>{command.name}</Tag>
        ))}
        <AddDialog buttonLabel="Ajouter" title="Nouvelle commande" inputLabel="Nom de la commande" onAdd={(name) => addCommand.mutate(name)} />
      </div>
      <h3 className={titleClass}>
        <IconClock size={20} aria-hidden className="text-ochre" />
        Paliers de solitude
      </h3>
      <div className="flex flex-wrap gap-2">
        {solitudeSteps.map((step) => (
          <span
            key={step.id}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold ${step.reached ? 'bg-unlocked border-ochre' : 'border-sand bg-milk'}`}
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
      <MutationError visible={addCommand.isError || addStep.isError} />
    </section>
  );
}
