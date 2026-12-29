import { Button, ButtonLink } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function BlankNotebook() {
  const { openAction } = useQuickActions();
  return (
    <EmptyState hint="Rien de noté pour le moment. Le premier pipi dehors mérite bien sa ligne.">
      <Button onClick={() => openAction('need')}>Noter le premier besoin</Button>
      <ButtonLink to="/day" variant="outline">
        Préparer sa journée
      </ButtonLink>
    </EmptyState>
  );
}
