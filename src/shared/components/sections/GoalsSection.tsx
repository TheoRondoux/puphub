import { IconCheck, IconClock, IconLock, IconPaw } from '@tabler/icons-react';
import { useAddCommand, useAddSolitudeTier, useGoals } from '@/api/queries';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Tag } from '@/shared/components/ui/Tag';
import { formatDuration } from '@/shared/lib/format';

const titleClass = 'flex items-center gap-2 text-[17px] font-extrabold';

export function GoalsSection() {
  const { data: goals, isError } = useGoals();
  const addCommand = useAddCommand();
  const addTier = useAddSolitudeTier();
  if (isError) return <QueryError />;
  if (!goals) return <Loading />;

  return (
    <section aria-label="Objectifs" className="flex flex-col gap-2.5">
      <h3 className={titleClass}>
        <IconPaw size={20} aria-hidden className="text-ochre" />
        Commandes suivies
      </h3>
      <div className="flex flex-wrap gap-2">
        {goals.commands.map((command) => (
          <Tag key={command}>{command}</Tag>
        ))}
        <AddDialog buttonLabel="Ajouter" title="Nouvelle commande" inputLabel="Nom de la commande" onAdd={(name) => addCommand.mutate(name)} />
      </div>
      <h3 className={titleClass}>
        <IconClock size={20} aria-hidden className="text-ochre" />
        Paliers de solitude
      </h3>
      <div className="flex flex-wrap gap-2">
        {goals.solitudeTiers.map((tier) => (
          <span
            key={tier.minutes}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-bold ${tier.unlocked ? 'bg-unlocked border-ochre' : 'border-sand bg-milk'}`}
          >
            {formatDuration(tier.minutes)}
            {tier.unlocked ? <IconCheck size={16} aria-label="Débloqué" /> : <IconLock size={16} aria-label="Verrouillé" />}
          </span>
        ))}
        <AddDialog
          buttonLabel="Ajouter"
          title="Nouveau palier de solitude"
          inputLabel="Durée en minutes"
          inputType="number"
          onAdd={(minutes) => addTier.mutate(Number(minutes))}
        />
      </div>
      <MutationError visible={addCommand.isError || addTier.isError} />
    </section>
  );
}
