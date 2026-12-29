import { IconPlus } from '@tabler/icons-react';
import { Button } from '@/shared/components/ui/Button';
import { useQuickActions, type QuickAction } from '@/shared/quickActions/quickActionContext';

const actions: { action: QuickAction; label: string }[] = [
  { action: 'need', label: 'Besoin' },
  { action: 'walk', label: 'Balade' },
  { action: 'exercise', label: 'Exercice' },
];

export function QuickActionBar() {
  const { openAction } = useQuickActions();
  return (
    <div className="flex flex-wrap gap-2.5">
      {actions.map(({ action, label }) => (
        <Button key={action} variant={action === 'need' ? 'primary' : 'outline'} onClick={() => openAction(action)} className="flex-1 px-2">
          <IconPlus size={16} aria-hidden />
          {label}
        </Button>
      ))}
    </div>
  );
}
