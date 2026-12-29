import { SharePuppy } from '@/shared/components/sections/SharePuppy';
import { ButtonLink } from '@/shared/components/ui/Button';
import { usePuppy } from '@/shared/puppy/puppyContext';

/** Under the profile: invite someone, and see who already follows the puppy. */
export function Sharing() {
  const puppy = usePuppy();
  const isOwner = puppy.role === 'OWNER';

  return (
    <div className="mt-6 flex flex-col gap-3.5">
      {isOwner && <SharePuppy label={`Partager le profil de ${puppy.name}`} variant="outline" />}
      <ButtonLink to="/profile/access" variant="outline">
        {isOwner ? 'Gérer les accès' : `Qui suit ${puppy.name}`}
      </ButtonLink>
    </div>
  );
}
