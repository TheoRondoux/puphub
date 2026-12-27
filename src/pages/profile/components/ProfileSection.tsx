import { IconCheck, IconPaw } from '@tabler/icons-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router';
import { usePuppy, useUpdatePuppy } from '@/api/queries';
import { Button } from '@/shared/components/ui/Button';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Modal } from '@/shared/components/ui/Modal';
import { formatDate, getAge, toIsoDate } from '@/shared/lib/format';
import type { Puppy } from '@/api/types';

function ProfileForm({ puppy, onSaved }: { puppy: Puppy; onSaved: () => void }) {
  const updatePuppy = useUpdatePuppy();
  const [photoUrl, setPhotoUrl] = useState(puppy.photoUrl);
  const [birthDate, setBirthDate] = useState(puppy.birthDate ?? '');
  const age = birthDate ? getAge(birthDate, toIsoDate(new Date())) : null;

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(String(reader.result));
    reader.readAsDataURL(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    updatePuppy.mutate(
      {
        name: String(data.get('name')),
        birthDate: birthDate || null,
        ageAtArrivalMonths: data.get('ageAtArrival') ? Number(data.get('ageAtArrival')) : null,
        arrivalDate: String(data.get('arrivalDate')),
        photoUrl,
      },
      { onSuccess: onSaved },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label className="flex cursor-pointer items-center gap-3.5">
        <span className="grid size-18 shrink-0 place-items-center overflow-hidden rounded-full bg-linear-135 from-caramel to-ochre">
          {photoUrl ? <img src={photoUrl} alt="" className="size-full object-cover" /> : <IconPaw size={32} aria-hidden />}
        </span>
        <span className="font-bold text-ochre">{photoUrl ? 'Changer la photo' : 'Ajouter une photo'}</span>
        <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
      </label>
      <Field label="Nom du chien">
        <input name="name" required defaultValue={puppy.name} className="field" />
      </Field>
      <Field label="Date de naissance">
        <input type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} className="field" />
      </Field>
      <Field label="Âge à l'arrivée en mois (si date inconnue)">
        <input name="ageAtArrival" type="number" min={0} defaultValue={puppy.ageAtArrivalMonths ?? ''} className="field" />
      </Field>
      <Field label="Date d'arrivée à la maison">
        <input name="arrivalDate" type="date" required defaultValue={puppy.arrivalDate} className="field" />
      </Field>
      {age && (
        <p className="rounded-xl bg-sand p-3 font-bold">
          Âge actuel : {age.months} mois et {age.days} jours
        </p>
      )}
      <MutationError visible={updatePuppy.isError} />
      <Button type="submit" disabled={updatePuppy.isPending}>Enregistrer</Button>
    </form>
  );
}

function ProfileSummary({ puppy }: { puppy: Puppy }) {
  const age = puppy.birthDate ? getAge(puppy.birthDate, toIsoDate(new Date())) : null;
  const rows = [
    { label: 'Nom du chien', value: puppy.name },
    { label: 'Date de naissance', value: puppy.birthDate ? formatDate(puppy.birthDate) : 'Inconnue' },
    { label: "Âge à l'arrivée", value: puppy.ageAtArrivalMonths === null ? '—' : `${puppy.ageAtArrivalMonths} mois` },
    { label: "Date d'arrivée à la maison", value: formatDate(puppy.arrivalDate) },
  ];

  return (
    <>
      <span className="grid size-18 place-items-center overflow-hidden rounded-full bg-linear-135 from-caramel to-ochre">
        {puppy.photoUrl ? <img src={puppy.photoUrl} alt="" className="size-full object-cover" /> : <IconPaw size={32} aria-hidden />}
      </span>
      <dl className="flex flex-col gap-2">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-sm font-bold">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
      {age && (
        <p className="rounded-xl bg-sand p-3 font-bold">
          Âge actuel : {age.months} mois et {age.days} jours
        </p>
      )}
    </>
  );
}

export function ProfileSection() {
  const { data: puppy, isError } = usePuppy();
  const [isEditing, setIsEditing] = useState(false);
  if (isError) return <QueryError />;
  if (!puppy) return <Loading />;
  return (
    <section aria-label="Profil" className="flex flex-col gap-3">
      <ProfileSummary puppy={puppy} />
      <Button onClick={() => setIsEditing(true)}>Modifier le profil</Button>
      <Link to="/checklist" className="flex items-center justify-center gap-2 rounded-2xl border border-caramel bg-sand p-3 font-extrabold lg:hidden">
        <IconCheck size={18} aria-hidden />
        Checklist avant l'arrivée
      </Link>
      {isEditing && (
        <Modal title="Modifier le profil" onClose={() => setIsEditing(false)}>
          {(close) => <ProfileForm puppy={puppy} onSaved={() => close()} />}
        </Modal>
      )}
    </section>
  );
}
