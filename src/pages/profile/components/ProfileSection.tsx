import { usePhoto } from '@/api/puppyPhoto/queries';
import { ProfileForm } from '@/shared/components/forms/ProfileForm';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { showSnack } from '@/shared/snackbar/store';

export function ProfileSection() {
  const puppy = usePuppy();
  const photo = usePhoto(puppy);

  return (
    <section aria-label="Profil">
      <ProfileForm puppy={puppy} currentPhoto={photo} onSaved={() => showSnack({ tone: 'success', text: 'Profil enregistré.' })} />
      <p className="mt-4 text-[15px]">Âge actuel : {puppy.age.months} mois et {puppy.age.days} jours</p>
    </section>
  );
}
