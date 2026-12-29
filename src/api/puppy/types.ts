import type { MemberRole } from '../sharing/types';

/**
 * Mirrors the DTOs of puphub-back. Dates are `YYYY-MM-DD`, times `HH:mm` and date-times
 * `YYYY-MM-DDTHH:mm:ss`; optional text fields come back as null.
 */
export interface Puppy {
  id: number;
  name: string;
  birthDate: string | null;
  ageAtArrivalMonths: number | null;
  arrivalDate: string | null;
  /** Computed by the back end. */
  age: { months: number; days: number };
  hasPhoto: boolean;
  /** Role of the signed-in account on this puppy. */
  role: MemberRole;
}

export type PuppyInput = Pick<Puppy, 'name' | 'birthDate' | 'ageAtArrivalMonths' | 'arrivalDate'>;
