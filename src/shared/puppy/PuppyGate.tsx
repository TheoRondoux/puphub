import { useState, type ReactNode } from 'react';
import { ApiError } from '@/api/client';
import { useOwnPuppy } from '@/api/puppy/queries';
import logo from '@/assets/logo-mark.png';
import { ProfileForm } from '@/shared/components/forms/ProfileForm';
import { Button } from '@/shared/components/ui/Button';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { PuppyContext } from './puppyContext';

/** Every screen is about one puppy: load it first, or offer to add it. */
export function PuppyGate({ children }: { children: ReactNode }) {
  const { data: puppy, error } = useOwnPuppy();
  const [isAdding, setIsAdding] = useState(false);

  if (puppy) return <PuppyContext value={puppy}>{children}</PuppyContext>;

  const status = error instanceof ApiError ? error.status : null;
  if (status === 404) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center gap-4 px-5 text-center">
        <img src={logo} alt="" className="size-24 rounded-full bg-night p-3" />
        <h1 className="text-[26px] font-extrabold">Bienvenue sur PupHub</h1>
        <p>Ajoutez votre chiot pour commencer à suivre son apprentissage.</p>
        <Button onClick={() => setIsAdding(true)}>Ajouter mon chiot</Button>
        {isAdding && (
          <Modal title="Mon chiot" onClose={() => setIsAdding(false)}>
            {(close) => <ProfileForm onSaved={() => close()} />}
          </Modal>
        )}
      </main>
    );
  }

  return (
    <main className="p-5">
      {status === 401 ? (
        <p role="alert" className="card p-4 font-bold">Connectez-vous pour accéder à PupHub.</p>
      ) : error ? (
        <QueryError />
      ) : (
        <Loading />
      )}
    </main>
  );
}
