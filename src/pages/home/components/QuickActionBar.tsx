import { IconPlus } from '@tabler/icons-react';
import { Button } from '@/shared/components/ui/Button';
import { useQuickActions, type QuickAction } from '@/shared/quickActions/quickActionContext';
import type { ButtonStyle } from '@/shared/components/ui/buttonClass';

const actions: { action: QuickAction; label: string }[] = [
  { action: 'need', label: 'Besoin' },
  { action: 'walk', label: 'Balade' },
  { action: 'exercise', label: 'Exercice' },
];

export function QuickActionBar({ shape }: { shape?: ButtonStyle['shape'] }) {
  const { openAction } = useQuickActions();
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map(({ action, label }) => (
        <Button
          key={action}
          shape={shape}
          variant={action === 'exercise' ? 'accent' : 'neutral'}
          onClick={() => openAction(action)}
          className="flex-1"
        >
          <IconPlus size={16} aria-hidden />
          {label}
        </Button>
      ))}
    </div>
  );
}
