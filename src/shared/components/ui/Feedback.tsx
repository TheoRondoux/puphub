import { IconAlertCircle } from '@tabler/icons-react';
import { useQueryClient } from '@tanstack/react-query';

export function QueryError() {
  const queryClient = useQueryClient();
  return (
    <div role="alert" className="snack snack-error">
      <IconAlertCircle size={22} aria-hidden />
      <span>Impossible de charger les données. Vérifiez votre connexion.</span>
      <button type="button" className="min-h-11 px-3 font-extrabold underline" onClick={() => queryClient.refetchQueries({ type: 'active' })}>
        Réessayer
      </button>
    </div>
  );
}

export function MutationError({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <p role="alert" className="snack snack-error">
      <IconAlertCircle size={22} aria-hidden />
      <span>L'enregistrement a échoué. Veuillez réessayer.</span>
    </p>
  );
}

/** Widths of the two lines sketched on each row, so that no two rows look alike. */
const rows = [
  ['62%', '45%'],
  ['55%', '54%'],
  ['48%', '63%'],
  ['41%', '72%'],
  ['59%', '51%'],
];
const chipWidths = [72, 96, 64, 88, 80];

function TextBones({ widths: [title, detail] }: { widths: string[] }) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <i className="bone pill" style={{ width: title }} />
      <i className="bone pill h-2.5!" style={{ width: detail }} />
    </div>
  );
}

const sketches = {
  /** The day, step after step. */
  thread: rows.map((widths) => (
    <div key={widths[0]} className="mb-8 grid grid-cols-[42px_24px_1fr] items-start gap-3.5">
      <i className="bone pill w-10" />
      <i className="bone h-[21px] w-[23px]" />
      <TextBones widths={widths} />
    </div>
  )),
  /** Recorded events and settings, one per line. */
  lines: rows.slice(0, 4).map((widths) => (
    <div key={widths[0]} className="line">
      <TextBones widths={widths} />
      <i className="bone size-8" />
    </div>
  )),
  /** Things to tick off. */
  checks: rows.map(([width]) => (
    <div key={width} className="line">
      <i className="bone size-6" />
      <i className="bone pill" style={{ width }} />
    </div>
  )),
  chips: (
    <div className="chips">
      {chipWidths.map((width) => (
        <i key={width} className="bone h-11" style={{ width }} />
      ))}
    </div>
  ),
  stamps: (
    <div className="stamps">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="flex flex-col items-center gap-2">
          <i className="bone size-[76px]" />
          <i className="bone pill w-16" />
        </div>
      ))}
    </div>
  ),
};

/** The line under a title, while what it sums up is not known. */
export const SubtitleBone = () => <i className="bone pill my-1 w-3/5" />;

interface LoadingProps {
  shape?: keyof typeof sketches;
  /** Sketches the heading too, where the section brings its own. */
  heading?: boolean;
}

/** What is coming, sketched in pencil in the shape it will take. */
export const Loading = ({ shape = 'lines', heading = false }: LoadingProps) => (
  <div role="status" aria-label="Chargement de la page" className="w-full">
    {heading && <i className="bone pill mt-6 mb-4 w-2/5" />}
    {sketches[shape]}
  </div>
);
