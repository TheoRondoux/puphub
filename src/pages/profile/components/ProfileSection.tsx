import { IconCheck, IconPaw } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { usePhoto } from '@/api/puppyPhoto/queries';
import { ProfileForm } from '@/shared/components/forms/ProfileForm';
import { Button } from '@/shared/components/ui/Button';
import { Modal } from '@/shared/components/ui/Modal';
import { formatDate } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';

export function ProfileSection() {
  const puppy = usePuppy();
  const photo = usePhoto(puppy);
  const [isEditing, setIsEditing] = useState(false);
  const rows = [
    { label: 'Nom du chien', value: puppy.name },
    { label: 'Date de naissance', value: puppy.birthDate ? formatDate(puppy.birthDate) : 'Inconnue' },
    { label: "Âge à l'arrivée", value: puppy.ageAtArrivalMonths === null ? '—' : `${puppy.ageAtArrivalMonths} mois` },
    { label: "Date d'arrivée à la maison", value: puppy.arrivalDate ? formatDate(puppy.arrivalDate) : '—' },
  ];

  return (
    <section aria-label="Profil" className="flex flex-col gap-3">
      <span className="grid size-18 place-items-center overflow-hidden rounded-full bg-linear-135 from-caramel to-ochre">
        {photo ? <img src={photo} alt="" className="size-full object-cover" /> : <IconPaw size={32} aria-hidden />}
      </span>
      <dl className="flex flex-col gap-2">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-sm font-bold">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="rounded-xl bg-sand p-3 font-bold">
        Âge actuel : {puppy.age.months} mois et {puppy.age.days} jours
      </p>
      <Button onClick={() => setIsEditing(true)}>Modifier le profil</Button>
      <Link to="/checklist" className="flex items-center justify-center gap-2 rounded-2xl border border-caramel bg-sand p-3 font-extrabold lg:hidden">
        <IconCheck size={18} aria-hidden />
        Checklist avant l'arrivée
      </Link>
      {isEditing && (
        <Modal title="Modifier le profil" onClose={() => setIsEditing(false)}>
          {(close) => <ProfileForm puppy={puppy} currentPhoto={photo} onSaved={() => close()} />}
        </Modal>
      )}
    </section>
  );
}
