import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { useChecklistSections } from '@/shared/components/sections/ChecklistSection';
import { ButtonLink } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';

const header = { title: "Avant l'arrivée", subtitle: "Ce qu'il faut préparer" };

export function ChecklistPage() {
  const isDesktop = useIsDesktop();
  const { status, sections, error, isEmpty } = useChecklistSections();
  const empty = isEmpty && <EmptyState hint="La liste est vide. Ajoute ce qu'il reste à préparer." />;

  if (status || !isDesktop) {
    return (
      <PageLayout {...header}>
        {status ?? (
          <>
            {empty}
            {sections}
          </>
        )}
        {error}
        <ButtonLink to="/profile" variant="outline" className="mt-8">Retour au profil</ButtonLink>
      </PageLayout>
    );
  }
  const [equipment, preparation] = sections;
  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          {empty}
          {equipment}
          {error}
        </>
      }
      right={<div className="mt-14">{preparation}</div>}
    />
  );
}
