import { IconPaw } from '@tabler/icons-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useSavePuppy } from '@/api/puppy/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { toIsoDate } from '@/shared/lib/format';
import type { Puppy } from '@/api/puppy/types';

/** Limit set by the back end. */
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

interface ProfileFormProps {
  /** Absent when adding the puppy. */
  puppy?: Puppy;
  currentPhoto?: string;
  onSaved: () => void;
  submitLabel?: string;
}

export function ProfileForm({ puppy, currentPhoto, onSaved, submitLabel = 'Enregistrer' }: ProfileFormProps) {
  const savePuppy = useSavePuppy();
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isPhotoTooLarge, setIsPhotoTooLarge] = useState(false);
  const [birthDate, setBirthDate] = useState(puppy?.birthDate ?? '');
  const shownPhoto = preview ?? currentPhoto;

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsPhotoTooLarge(file.size > MAX_PHOTO_BYTES);
    if (file.size > MAX_PHOTO_BYTES) return;
    setPhoto(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(String(reader.result));
    reader.readAsDataURL(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    savePuppy.mutate(
      {
        puppyId: puppy?.id,
        input: {
          name: String(data.get('name')),
          birthDate: birthDate || null,
          ageAtArrivalMonths: data.get('ageAtArrival') ? Number(data.get('ageAtArrival')) : null,
          arrivalDate: String(data.get('arrivalDate')) || null,
        },
        photo,
      },
      { onSuccess: onSaved },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-3.5">
        <span className="grid size-18 shrink-0 place-items-center overflow-hidden rounded-(--hand) border-2 border-ochre text-ochre">
          {shownPhoto ? <img src={shownPhoto} alt="" className="size-full object-cover" /> : <IconPaw size={32} aria-hidden />}
        </span>
        <span className="link">{shownPhoto ? 'Changer la photo' : 'Ajouter une photo'}</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhoto} className="sr-only" />
      </label>
      {isPhotoTooLarge && <p role="alert" className="snack snack-warning">La photo dépasse 5 Mo.</p>}
      <Field label="Nom du chien">
        <input name="name" required maxLength={60} defaultValue={puppy?.name} className="field" />
      </Field>
      <Field label="Date de naissance">
        <input type="date" max={toIsoDate(new Date())} value={birthDate}
          onChange={(event) => setBirthDate(event.target.value)} className="field" />
      </Field>
      {/* Without a birth date, the age is estimated from the two fields below. */}
      <Field label="Âge à l'arrivée en mois (si date inconnue)">
        <input name="ageAtArrival" type="number" min={0} max={240} required={!birthDate}
          defaultValue={puppy?.ageAtArrivalMonths ?? ''} className="field" />
      </Field>
      <Field label="Date d'arrivée à la maison">
        <input name="arrivalDate" type="date" required={!birthDate} defaultValue={puppy?.arrivalDate ?? ''} className="field" />
      </Field>
      <MutationError visible={savePuppy.isError} />
      <Button type="submit" disabled={savePuppy.isPending}>{submitLabel}</Button>
    </form>
  );
}
