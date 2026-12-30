import { usePuppy } from '@/shared/puppy/puppyContext';
import { toIsoDate } from './format';

/** From the arrival of the puppy to today; a year back when that date is unknown or still to come. */
export function useHistoryRange() {
  const puppy = usePuppy();
  const now = new Date();
  const today = toIsoDate(now);
  const yearAgo = toIsoDate(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()));
  const start = puppy.arrivalDate ?? puppy.birthDate;
  return { from: start && start <= today ? start : yearAgo, to: today };
}
