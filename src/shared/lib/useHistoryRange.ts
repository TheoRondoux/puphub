import { usePuppy } from '@/shared/puppy/puppyContext';
import { toIsoDate } from './format';

/**
 * From the birth of the puppy to today. Without a birth date, it is estimated from the age at arrival;
 * a year back when that is not possible either.
 */
export function useHistoryRange() {
  const { birthDate, arrivalDate, ageAtArrivalMonths } = usePuppy();
  const now = new Date();
  const today = toIsoDate(now);
  let start = birthDate;
  if (!start && arrivalDate && ageAtArrivalMonths !== null) {
    const [year, month, day] = arrivalDate.split('-').map(Number);
    start = toIsoDate(new Date(year, month - 1 - ageAtArrivalMonths, day));
  }
  start ??= toIsoDate(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()));
  // A puppy still to be born would give a range that ends before it starts.
  return { from: start < today ? start : today, to: today };
}
