const rights = [
  { title: 'Propriétaire', detail: "Invite, retire des personnes et peut supprimer le profil" },
  { title: 'Invité', detail: 'Voit tout le carnet et note comme le propriétaire' },
];

export function Rights() {
  return (
    <>
      <h2 className="heading">Les droits</h2>
      <ul>
        {rights.map(({ title, detail }) => (
          <li key={title} className="line py-3">
            <span>
              <b className="block">{title}</b>
              <span className="detail">{detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
