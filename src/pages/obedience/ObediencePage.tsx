import { IconCheck, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useCommands } from '@/api/command/queries';
import { useExercises } from '@/api/exercise/queries';
import { useSolitudeSteps } from '@/api/solitudeStep/queries';
import { PageHeader } from '@/layouts/PageLayout';
import { ExercisesHistory } from '@/pages/history/ExercisesHistory';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { Button, ButtonLink } from '@/shared/components/ui/Button';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { LogLine } from '@/shared/components/ui/LogLine';
import { Meter } from '@/shared/components/ui/Meter';
import { describeExercise } from '@/shared/lib/entries';
import { formatDuration, toIsoDate } from '@/shared/lib/format';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

const ALL = 'Tous';
const SOLITUDE = 'Solitude';

function SolitudeProgress() {
  const { data: steps } = useSolitudeSteps();
  if (!steps) return null;
  const sorted = [...steps].sort((a, b) => a.minutes - b.minutes);
  const next = sorted.find((step) => !step.reached);
  const reached = sorted.filter((step) => step.reached).at(-1)?.minutes ?? 0;

  return (
    <section aria-label={SOLITUDE}>
      <h2 className="heading">{SOLITUDE}</h2>
      {next && (
        <div className="line">
          <div className="flex-1">
            <b className="block">{formatDuration(reached)} sur {formatDuration(next.minutes)}</b>
            <span className="detail mb-1">Palier suivant</span>
            <Meter label="Palier suivant" value={(reached / next.minutes) * 100} />
          </div>
        </div>
      )}
      <h2 className="heading">Paliers</h2>
      <ol className="grid grid-cols-4 gap-y-4 text-center">
        {sorted.map((step) => (
          <li key={step.id} className={`flex flex-col items-center gap-2 ${step.reached ? 'done' : step === next ? 'next' : ''}`}>
            <span className="dot m-0" role="img" aria-label={step.reached ? 'Réussi' : step === next ? 'En cours' : 'À venir'}>
              {step.reached && <IconCheck aria-hidden />}
            </span>
            <b className={step === next ? 'text-ochre' : ''}>{formatDuration(step.minutes)}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Training() {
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

export function ObediencePage() {
  return useIsDesktop() ? <ExercisesHistory /> : <Training />;
}
