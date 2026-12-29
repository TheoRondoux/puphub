import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { MemberList } from '@/pages/access/components/MemberList';
import { Rights } from '@/pages/access/components/Rights';
import { SharePuppy } from '@/shared/components/sections/SharePuppy';
import { ButtonLink } from '@/shared/components/ui/Button';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';

export function AccessPage() {
  const puppy = usePuppy();
  const isDesktop = useIsDesktop();
  const header = {
    title: (
      <>
        Qui suit <em>{puppy.name}</em>
      </>
    ),
    subtitle: 'Les personnes qui ont accès à son carnet',
  };
  const actions = (
    <div className="mt-7 flex flex-col gap-3.5">
      {puppy.role === 'OWNER' && <SharePuppy label="Inviter quelqu'un" />}
      <ButtonLink to="/profile" variant="outline">Retour au profil</ButtonLink>
    </div>
  );

  if (!isDesktop) {
    return (
      <PageLayout {...header}>
        <MemberList />
        <Rights />
        {actions}
      </PageLayout>
    );
  }

  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          <MemberList />
        </>
      }
      right={
        <>
          <Rights />
          {actions}
        </>
      }
    />
  );
}
