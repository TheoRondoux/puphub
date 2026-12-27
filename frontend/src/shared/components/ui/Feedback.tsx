export function QueryError() {
  return (
    <p role="alert" className="card p-4 font-bold">
      Impossible de charger les données. Vérifie ta connexion puis recharge la page.
    </p>
  );
}

export function MutationError({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <p role="alert" className="font-bold text-ochre">
      L'enregistrement a échoué. Réessaie.
    </p>
  );
}

export const Loading = () => <p role="status">Chargement…</p>;
