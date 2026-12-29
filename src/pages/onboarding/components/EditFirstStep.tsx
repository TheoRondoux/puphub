import type { Puppy } from '@/api/puppy/types';
import { usePhoto } from '@/api/puppyPhoto/queries';
import { ProfileForm } from '@/shared/components/forms/ProfileForm';

export function EditFirstStep({ puppy, onSaved }: { puppy: Puppy; onSaved: () => void }) {
  const photo = usePhoto(puppy);
  return <ProfileForm puppy={puppy} currentPhoto={photo} onSaved={onSaved} submitLabel="Continuer" />;
}
