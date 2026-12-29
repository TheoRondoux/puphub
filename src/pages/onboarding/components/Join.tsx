import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { ApiError } from '@/api/client';
import { useAcceptInvitation } from '@/api/sharing/queries';
import logoMark from '@/assets/logo-mark.png';
import { JoinSuccess } from '@/pages/onboarding/components/JoinSuccess';
import { Button } from '@/shared/components/ui/Button';
import { Field } from '@/shared/components/ui/Field';
import { dismissSnack, showSnack } from '@/shared/snackbar/store';

function errorText(error: Error) {
  const status = error instanceof ApiError ? error.status : null;
  if (status === 404) return "Ce code n'existe pas ou a expiré.";
  if (status === 429) return "Trop d'essais. Réessaie dans 15 minutes.";
  return "Impossible de rejoindre ce carnet. Réessaie.";
}

/** Instead of opening a new notebook, joins the one of someone else with their code. */
export function Join({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const accept = useAcceptInvitation();
  const [code, setCode] = useState('');
  const errorSnack = useRef<number | null>(null);
  const clearError = () => {
    if (errorSnack.current !== null) dismissSnack(errorSnack.current);
  };
  // An error message stays until closed: it must not follow into the notebook or the welcome page.
  useEffect(() => clearError, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    clearError();
    accept.mutate(code, {
      onError: (error) => {
        errorSnack.current = showSnack({ tone: 'error', text: errorText(error) });
        // The account already has a puppy, created elsewhere since: show it.
        if (error instanceof ApiError && error.status === 409) queryClient.invalidateQueries({ queryKey: ['puppy'] }).then(onDone);
      },
    });
  };

  const openNotebook = () => {
    navigate('/', { replace: true });
    onDone();
  };

  if (accept.data) return <JoinSuccess puppy={accept.data} onOpen={openNotebook} />;

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-5xl content-center gap-11 px-[26px] py-8 lg:grid-cols-2 lg:gap-8">
      <header className="flex flex-col items-center justify-center text-center">
        <img src={logoMark} alt="" className="size-24 -rotate-4 lg:size-36" />
        <h1 className="title mt-5">
          On m'a partagé <em>un chiot</em>
        </h1>
        <p className="lead max-w-xs">Saisis le code que la personne t'a envoyé pour suivre son chiot.</p>
      </header>
      <form onSubmit={submit} className="mx-auto flex w-full max-w-md flex-col gap-3.5 self-center">
        <h2 className="heading mt-0 max-lg:sr-only">Son code</h2>
        <Field label="Code de partage">
          <input className="field text-center text-[30px] font-extrabold tracking-[4px]" placeholder="Ex. : K7P-4QD"
            required maxLength={7} autoComplete="off" autoCapitalize="characters" spellCheck={false}
            value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} />
        </Field>
        <Button type="submit" className="mt-3.5" disabled={accept.isPending}>Rejoindre son carnet</Button>
        <Button variant="outline" onClick={onBack}>Retour</Button>
      </form>
    </main>
  );
}
