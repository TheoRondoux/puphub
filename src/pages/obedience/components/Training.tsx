import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useCommands } from '@/api/command/queries';
import { useExercises } from '@/api/exercise/queries';
import { PageHeader } from '@/layouts/PageLayout';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { Button, ButtonLink } from '@/shared/components/ui/Button';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { LogLine } from '@/shared/components/ui/LogLine';
import { describeExercise } from '@/shared/lib/entries';
import { toIsoDate } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';
import { ALL } from '@/pages/obedience/filters';
import { SOLITUDE } from '@/pages/obedience/filters';
import { SolitudeProgress } from '@/pages/obedience/components/SolitudeProgress';

export function Training() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const puppy = usePuppy();
  const { data: commands, isError } = useCommands();
  const { data: exercises = [] } = useExercises(today, today);
  const [filter, setFilter] = useState(ALL);
  const [edited, setEdited] = useState<Edited>(null);

  const header = <PageHeader title="Le dressage" subtitle={`Ce que ${puppy.name} apprend`} />;
  if (isError) return <QueryError />;
  if (!commands) {
    return (
      <>
        {header}
        <div className="mb-6">
          <Loading shape="chips" />
        </div>
        <Loading heading />
      </>
    );
  }

  const practised = commands.filter((command) => command.recentAttempts > 0);
  const untouched = commands.filter((command) => command.recentAttempts === 0);
  const chosen = commands.find((command) => command.name === filter);
  const shown = exercises.filter(
    (exercise) => filter === ALL || (filter === SOLITUDE ? exercise.commandId === null : exercise.commandName === filter),
  );
  const figure = (value: string, name: string, detail: string) => (
    <div key={name} className="line">
      <span className={`figure ${value === '–' ? 'blank' : ''}`}>{value}</span>
      <span className="flex-1">
        <b className="block">{name}</b>
        <span className="detail">{detail}</span>
      </span>
    </div>
  );
  const score = (command: (typeof commands)[number]) =>
    figure(`${command.recentSuccesses}/${command.recentAttempts}`, command.name, 'essais réussis');

  return (
    <>
      {header}
      <div className="mb-6">
        <ChipPicker label="Exercices affichés" options={[ALL, ...commands.map((command) => command.name), SOLITUDE]}
          value={filter} onChange={setFilter} />
      </div>
      <Button className="w-full"
        onClick={() => openAction('exercise', { command: filter === ALL || filter === SOLITUDE ? undefined : filter })}>
        <IconPlus size={16} aria-hidden />
        Noter un exercice
      </Button>
      {filter === ALL && (
        <>
          <h2 className="heading">Commandes</h2>
          {practised.map(score)}
          {untouched.length > 0 && figure('–', untouched.map((command) => command.name).join(', '), 'Aucun essai récent')}
          {commands.length === 0 && (
            <EmptyState hint="Aucune commande suivie. Choisis ce que ton chiot va apprendre.">
              <ButtonLink to="/goals">Choisir les commandes</ButtonLink>
            </EmptyState>
          )}
        </>
      )}
      {chosen && (
        <>
          <h2 className="heading">{chosen.name}</h2>
          {chosen.recentAttempts > 0 ? score(chosen) : figure('–', chosen.name, 'Aucun essai récent')}
        </>
      )}
      {filter === SOLITUDE && <SolitudeProgress />}
      {shown.length > 0 && (
        <>
          <h2 className="heading">Aujourd'hui</h2>
          <ul>
            {shown.map((exercise) => (
              <LogLine key={exercise.id} title={describeExercise(exercise)} detail={exercise.note ?? ''}
                editLabel={`Modifier : ${describeExercise(exercise)}`} onEdit={() => setEdited({ kind: 'exercise', exercise })} />
            ))}
          </ul>
        </>
      )}
      <Link to="/obedience/history" className="link mt-2">Voir tout l'historique</Link>
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}
