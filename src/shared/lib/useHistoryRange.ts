import { usePuppy } from '@/shared/puppy/puppyContext';
import { toIsoDate } from './format';

/** From the arrival of the puppy to today; a year back when that date is unknown. */
export function useHistoryRange() {
  const puppy = usePuppy();
  const now = new Date();
  const yearAgo = toIsoDate(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()));
  return { from: puppy.arrivalDate ?? puppy.birthDate ?? yearAgo, to: toIsoDate(now) };
}
