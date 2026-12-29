import { useAddCommand, useCommands, useDeleteCommand } from '@/api/command/queries';
import { useAddSolitudeStep, useDeleteSolitudeStep, useSolitudeSteps } from '@/api/solitudeStep/queries';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { formatDuration } from '@/shared/lib/format';

const COMMANDS = ['Assis', 'Couché', 'Au pied', 'Panier', 'Reste', 'Rappel'];
const SOLITUDE_MINUTES = [30, 60, 120, 240];

/** Circling a chip tracks the command or step, circling it again drops it. */
export function Learning() {
  const commands = useCommands();
  const steps = useSolitudeSteps();
  const addCommand = useAddCommand();
  const deleteCommand = useDeleteCommand();
  const addStep = useAddSolitudeStep();
  const deleteStep = useDeleteSolitudeStep();
  if (commands.isError || steps.isError) return <QueryError />;
  if (!commands.data || !steps.data) return <Loading shape="chips" heading />;

  const names = [...new Set([...COMMANDS, ...commands.data.map((item) => item.name)])];
  const durations = [...new Set([...SOLITUDE_MINUTES, ...steps.data.map((item) => item.minutes)])].sort((a, b) => a - b);

  return (
    <>
      <h2 className="heading">Commandes</h2>
      <div className="chips">
        {names.map((name) => {
          const tracked = commands.data.find((item) => item.name === name);
          return (
            <button key={name} type="button" className="chip" aria-pressed={Boolean(tracked)}
              onClick={() => (tracked ? deleteCommand.mutate(tracked.id) : addCommand.mutate(name))}>
              {name}
            </button>
          );
        })}
        <AddDialog buttonLabel="Ajouter" ariaLabel="Ajouter une commande" title="Nouvelle commande"
          inputLabel="Nom de la commande" onAdd={(name) => addCommand.mutate(name)} />
      </div>
      <h2 className="heading">Paliers de solitude</h2>
      <div className="chips">
        {durations.map((minutes) => {
          const tracked = steps.data.find((item) => item.minutes === minutes);
          return (
            <button key={minutes} type="button" className="chip" aria-pressed={Boolean(tracked)}
              onClick={() => (tracked ? deleteStep.mutate(tracked.id) : addStep.mutate(minutes))}>
              {formatDuration(minutes)}
            </button>
          );
        })}
        <AddDialog buttonLabel="Ajouter" ariaLabel="Ajouter un palier" title="Nouveau palier de solitude"
          inputLabel="Durée en minutes" inputType="number" onAdd={(minutes) => addStep.mutate(Number(minutes))} />
      </div>
      <MutationError visible={addCommand.isError || deleteCommand.isError || addStep.isError || deleteStep.isError} />
    </>
  );
}
