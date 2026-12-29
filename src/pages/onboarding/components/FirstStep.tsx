import type { Puppy } from '@/api/puppy/types';
import { ProfileForm } from '@/shared/components/forms/ProfileForm';
import { EditFirstStep } from '@/pages/onboarding/components/EditFirstStep';

export function FirstStep({ puppy, onSaved }: { puppy?: Puppy; onSaved: () => void }) {
  // `usePhoto` needs a puppy, which does not exist on the first visit.
  if (puppy) return <EditFirstStep puppy={puppy} onSaved={onSaved} />;
  return <ProfileForm onSaved={onSaved} submitLabel="Continuer" />;
}
