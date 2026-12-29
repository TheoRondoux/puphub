import { useAchievements } from '@/api/achievement/queries';
import { getAchievementIcon, getAchievementKey, getAchievementTitle } from '@/shared/achievements';
import { ButtonLink, Button } from '@/shared/components/ui/Button';
import { type CloseModal } from '@/shared/components/ui/Modal';
import { usePuppy } from '@/shared/puppy/puppyContext';

/** The final trophy recalls every stamp that led to it. */
export function PerfectPuppy({ close }: { close: CloseModal }) {
  const puppy = usePuppy();
  const { data } = useAchievements();
  const others = data?.achievements.filter((item) => item.category !== 'FINAL') ?? [];

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p>{puppy.name} a gagné ses {others.length} tampons : propreté, solitude et obéissance. Bravo à vous deux !</p>
      <ul className="grid w-full grid-cols-5 gap-y-4">
        {others.map((item) => {
          const Icon = getAchievementIcon(item);
          return (
            <li key={getAchievementKey(item)} className="flex flex-col items-center gap-1 text-[11px] font-bold">
              <span className="grid size-11 -rotate-6 place-items-center rounded-(--hand) bg-ochre text-cream">
                <Icon size={22} aria-hidden />
              </span>
              {getAchievementTitle(item)}
            </li>
          );
        })}
      </ul>
      <ButtonLink to="/achievements" className="w-full" onClick={() => close()}>Voir mes tampons</ButtonLink>
      <Button variant="outline" className="w-full" onClick={() => close()}>Retour au carnet</Button>
    </div>
  );
}
