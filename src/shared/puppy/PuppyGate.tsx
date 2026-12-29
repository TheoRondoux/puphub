import { useState, type ReactNode } from 'react';
import { ApiError } from '@/api/client';
import { useOwnPuppy } from '@/api/puppy/queries';
import { Onboarding } from '@/pages/onboarding/Onboarding';
import { QueryError } from '@/shared/components/ui/Feedback';
import { PuppyContext } from './puppyContext';
import { LaunchScreen } from './LaunchScreen';

/** Every screen is about one puppy: load it first, or open a new notebook. */
export function PuppyGate({ children }: { children: ReactNode }) {
  const { data, error } = useOwnPuppy();
  // The puppy exists from the first step on: the steps go on until the last one.
  const [isOnboarding, setIsOnboarding] = useState(false);
  const status = error instanceof ApiError ? error.status : null;
  // A 404 wins over the cached puppy: the owner may have taken the access back, or erased it.
  const puppy = status === 404 ? undefined : data;

  if (isOnboarding || (!puppy && status === 404)) {
    return <Onboarding puppy={puppy} onStart={() => setIsOnboarding(true)} onDone={() => setIsOnboarding(false)} />;
  }
  if (puppy) return <PuppyContext value={puppy}>{children}</PuppyContext>;
  if (!error) return <LaunchScreen />;

  return (
    <main className="p-5">
      {status === 401 ? (
        <p role="alert" className="snack snack-warning">Connectez-vous pour accéder à PupHub.</p>
      ) : (
        <QueryError />
      )}
    </main>
  );
}
