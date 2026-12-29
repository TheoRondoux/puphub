import { IconTrophy } from '@tabler/icons-react';
import { useEffect, useId, useRef } from 'react';
import { useAchievements } from '@/api/achievement/queries';
import { getAchievementIcon, getAchievementKey, getAchievementTitle } from '@/shared/achievements';
import { Button, ButtonLink } from '@/shared/components/ui/Button';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { Confetti } from './Confetti';
import { Halo } from './Halo';

/** The final trophy takes the whole screen and recalls every stamp that led to it. */
export function PerfectPuppy({ onClose }: { onClose: () => void }) {
  const puppy = usePuppy();
  const { data } = useAchievements();
  const others = data?.achievements.filter((item) => item.category !== 'FINAL') ?? [];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    // Otherwise the browser focuses the first button.
    dialog?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // The browser can close the dialog by itself (e.g. Escape pressed twice).
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      className="win"
    >
      <Confetti />
      {/* Takes the free height so that the content is centred, and scrolls when it is too tall. */}
      <div className="relative m-auto flex w-full flex-col items-center px-[26px] pt-7 pb-[max(env(safe-area-inset-bottom),32px)] text-center">
        <Halo>
          <span className="medal">
            <IconTrophy size={96} stroke={1.8} aria-hidden />
          </span>
        </Halo>
        <p className="text-[15px] font-extrabold">Le trophée final est débloqué</p>
        <h2 id={titleId} className="mt-2 text-[52px] leading-none font-bold">Chiot parfait</h2>
        <p className="mt-3.5 max-w-md text-[17px]">
          {puppy.name} a gagné ses {others.length} tampons : propreté, solitude et obéissance. Bravo à vous deux !
        </p>
        <ul className="mt-7 grid w-full max-w-sm grid-cols-5 gap-x-2 gap-y-3.5 lg:flex lg:max-w-4xl lg:flex-wrap lg:justify-center">
          {others.map((item) => {
            const Icon = getAchievementIcon(item);
            return (
              <li key={getAchievementKey(item)} className="flex min-w-0 flex-col items-center gap-1.5 text-[11px] leading-tight lg:w-[72px]">
                <span className="grid size-11 -rotate-6 place-items-center rounded-full border-[1.5px] border-cream">
                  <Icon size={22} aria-hidden />
                </span>
                {getAchievementTitle(item)}
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex w-full max-w-[340px] flex-col gap-3">
          <ButtonLink to="/achievements" className="border-cream bg-cream text-ink" onClick={onClose}>Voir mes tampons</ButtonLink>
          <Button variant="outline" className="border-cream text-cream" onClick={onClose}>Retour au carnet</Button>
        </div>
      </div>
    </dialog>
  );
}
