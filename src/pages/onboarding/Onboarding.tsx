import { IconCheck, IconDroplet, IconPaw, IconRubberStamp, IconWalk } from '@tabler/icons-react';
import { useState, type ReactNode } from 'react';
import { useAddCommand, useCommands, useDeleteCommand } from '@/api/command/queries';
import type { Puppy } from '@/api/puppy/types';
import { usePhoto } from '@/api/puppyPhoto/queries';
import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { useAddSolitudeStep, useDeleteSolitudeStep, useSolitudeSteps } from '@/api/solitudeStep/queries';
import logoMark from '@/assets/logo-mark.png';
import logo from '@/assets/logo.png';
import { useChecklistSections } from '@/shared/components/sections/ChecklistSection';
import { TimeChips } from '@/shared/components/sections/TimeChips';
import { ProfileForm } from '@/shared/components/forms/ProfileForm';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Button } from '@/shared/components/ui/Button';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { formatDuration } from '@/shared/lib/format';
import { PuppyContext } from '@/shared/puppy/puppyContext';

const STEPS = [
  { title: 'Le chiot', detail: 'Son nom et son âge', heading: 'Faisons connaissance', lead: 'Quelques informations pour ouvrir son carnet.' },
  { title: 'Les sorties', detail: 'Sorties et repas', heading: 'Ses horaires', lead: 'Des heures proposées, à ajuster quand tu veux.' },
  { title: 'Les objectifs', detail: 'Dressage et solitude', heading: "Ce qu'il va apprendre", lead: 'Entoure ce que tu veux suivre.' },
  { title: "L'arrivée", detail: 'La maison à préparer', heading: 'Avant son arrivée', lead: "Coche ce qui est déjà prêt. Tu pourras finir plus tard." },
];

const COMMANDS = ['Assis', 'Couché', 'Au pied', 'Panier', 'Reste', 'Rappel'];
const SOLITUDE_MINUTES = [30, 60, 120, 240];

function Welcome({ onStart }: { onStart: () => void }) {
  const perks = [
    { Icon: IconDroplet, title: 'La propreté', text: "Chaque besoin noté, jusqu'aux nuits au sec" },
    { Icon: IconWalk, title: 'Les balades', text: 'Durée, lieu et notes' },
    { Icon: IconPaw, title: 'Le dressage', text: 'Commandes et solitude, pas à pas' },
    { Icon: IconRubberStamp, title: 'Les tampons', text: 'Tes victoires à débloquer' },
  ];
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-5xl content-center gap-8 px-[26px] py-8 lg:grid-cols-2">
      <header className="flex flex-col items-center justify-center text-center">
        <img src={logoMark} alt="" className="size-32" />
        <h1 className="title mt-5">
          Bienvenue sur <em>PupHub</em>
        </h1>
        <p className="lead max-w-xs">Le carnet de ton chiot, de son arrivée à ses premiers exploits.</p>
      </header>
      <section className="mx-auto w-full max-w-md self-center">
        <h2 className="heading">Dans ce carnet, on suit</h2>
        <ul>
          {perks.map(({ Icon, title, text }) => (
            <li key={title} className="line min-h-16">
              <Icon aria-hidden className="shrink-0 text-ochre" />
              <div>
                <b className="block">{title}</b>
                <span className="detail">{text}</span>
              </div>
            </li>
          ))}
        </ul>
        <Button className="mt-7 w-full" onClick={onStart}>Commencer</Button>
      </section>
    </main>
  );
}

/** The table of contents on large screens, progress marks above each step. */
function Frame({ step, children }: { step: number; children: ReactNode }) {
  const { heading, lead } = STEPS[step];
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-6xl lg:grid-cols-2">
      <aside className="hidden px-10 py-7 lg:block">
        <img src={logo} alt="PupHub" className="h-10" />
        <p className="title mt-14">
          Un nouveau <em>carnet</em>
        </p>
        <p className="lead">Quatre étapes avant de commencer le suivi.</p>
        <ol className="flex flex-col gap-4">
          {STEPS.map(({ title, detail }, index) => (
            <li key={title} aria-current={index === step ? 'step' : undefined}
              className={`entry grid-cols-[36px_1fr] ${index < step ? 'done' : index === step ? 'next' : ''}`}>
              <span className="dot">{index < step && <IconCheck aria-hidden />}</span>
              <span>
                <span className="what">{title}</span>
                <span className="detail">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </aside>
      <section className="w-full max-w-xl px-[26px] py-7 lg:border-l-2 lg:border-dashed lg:border-rule lg:px-10">
        <div role="img" aria-label={`Étape ${step + 1} sur ${STEPS.length}`} className="mb-4 flex gap-2">
          {STEPS.map(({ title }, index) => (
            <i key={title} className={`h-1.5 w-11 -rotate-2 rounded-full ${index <= step ? 'bg-ochre' : 'bg-rule'}`} />
          ))}
        </div>
        <h1 className="title">{heading}</h1>
        <p className="lead">{lead}</p>
        {children}
      </section>
    </main>
  );
}

function Schedule() {
  const { data: settings, isError } = useReminders();
  const update = useUpdateReminders();
  if (isError) return <QueryError />;
  if (!settings) return <Loading shape="chips" heading />;
  return (
    <>
      <h2 className="heading">Sorties</h2>
      <TimeChips label="Heures de sortie" article="la" noun="sortie" times={settings.walkTimes} max={24}
        onChange={(walkTimes) => update.mutate({ ...settings, walkTimes })} />
      <h2 className="heading">Repas</h2>
      <TimeChips label="Heures de repas" article="le" noun="repas" times={settings.mealTimes} max={12}
        onChange={(mealTimes) => update.mutate({ ...settings, mealTimes })} />
      <MutationError visible={update.isError} />
    </>
  );
}

/** Circling a chip tracks the command or step, circling it again drops it. */
function Learning() {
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

function Arrival() {
  const { status, sections, error } = useChecklistSections();
  return (
    <>
      {status ?? sections}
      {error}
    </>
  );
}

function FirstStep({ puppy, onSaved }: { puppy?: Puppy; onSaved: () => void }) {
  // `usePhoto` needs a puppy, which does not exist on the first visit.
  if (puppy) return <EditFirstStep puppy={puppy} onSaved={onSaved} />;
  return <ProfileForm onSaved={onSaved} submitLabel="Continuer" />;
}

function EditFirstStep({ puppy, onSaved }: { puppy: Puppy; onSaved: () => void }) {
  const photo = usePhoto(puppy);
  return <ProfileForm puppy={puppy} currentPhoto={photo} onSaved={onSaved} submitLabel="Continuer" />;
}

interface OnboardingProps {
  /** Absent until the first step is saved. */
  puppy?: Puppy;
  onStart: () => void;
  onDone: () => void;
}

/** A welcome page, then four steps to open the notebook of a new puppy. */
export function Onboarding({ puppy, onStart, onDone }: OnboardingProps) {
  const [step, setStep] = useState<number | null>(null);

  if (step === null) {
    return (
      <Welcome
        onStart={() => {
          onStart();
          setStep(0);
        }}
      />
    );
  }

  const isLast = step === STEPS.length - 1;
  return (
    <Frame step={step}>
      {step === 0 || !puppy ? (
        <FirstStep puppy={puppy} onSaved={() => setStep(1)} />
      ) : (
        <PuppyContext value={puppy}>
          {step === 1 && <Schedule />}
          {step === 2 && <Learning />}
          {step === 3 && <Arrival />}
          <div className="mt-8 flex flex-col gap-3">
            <Button onClick={() => (isLast ? onDone() : setStep(step + 1))}>{isLast ? 'Ouvrir le carnet' : 'Continuer'}</Button>
            <Button variant="outline" onClick={() => setStep(step - 1)}>Retour</Button>
          </div>
        </PuppyContext>
      )}
    </Frame>
  );
}
