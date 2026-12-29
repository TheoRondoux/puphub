import { ExercisesHistory } from '@/pages/history/ExercisesHistory';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { Training } from '@/pages/obedience/components/Training';

export function ObediencePage() {
  return useIsDesktop() ? <ExercisesHistory /> : <Training />;
}
