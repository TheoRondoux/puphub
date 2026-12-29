import { IconCheck } from '@tabler/icons-react';
import { useEffect } from 'react';
import type { Puppy } from '@/api/puppy/types';
import { Button } from '@/shared/components/ui/Button';

/** How long the success stays on screen before the notebook opens by itself. */
const DURATION = 2500;

export function JoinSuccess({ puppy, onOpen }: { puppy: Puppy; onOpen: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onOpen, DURATION);
    return () => clearTimeout(timer);
    // Started once: a new render must not postpone the opening.
  }, []);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-[26px] py-8 text-center">
      <span aria-hidden className="launch-symbol">
        <span className="grid size-28 -rotate-6 place-items-center rounded-(--hand) border-4 border-double border-cream bg-ochre text-cream outline-2 outline-ochre">
          <IconCheck size={56} stroke={2.5} />
        </span>
      </span>
      <h1 className="title mt-8">
        Te voilà dans le carnet de <em>{puppy.name}</em>
      </h1>
      <p className="lead mt-2">On l'ouvre pour toi.</p>
      <Button className="w-full" onClick={onOpen}>Ouvrir le carnet</Button>
    </main>
  );
}
