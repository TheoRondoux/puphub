import { useChecklistSections } from '@/shared/components/sections/ChecklistSection';

export function Arrival() {
  const { status, sections, error } = useChecklistSections();
  return (
    <>
      {status ?? sections}
      {error}
    </>
  );
}
