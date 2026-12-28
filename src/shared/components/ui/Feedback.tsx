export function QueryError() {
  return (
    <p role="alert" className="card p-4 font-bold">
      Impossible de charger les données. Vérifiez votre connexion puis rechargez la page.
    </p>
  );
}

export function MutationError({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <p role="alert" className="font-bold text-ochre">
      L'enregistrement a échoué. Veuillez réessayer.
    </p>
  );
}

export const Loading = () => <p role="status">Chargement…</p>;
