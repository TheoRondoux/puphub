export type NeedType = 'PEE' | 'POO';

export interface Need {
  id: number;
  type: NeedType;
  occurredAt: string;
  /** False means an accident. */
  outdoor: boolean;
  location: string | null;
  note: string | null;
  /** Username of who recorded it. */
  createdBy: string;
}

export type NewNeed = Omit<Need, 'id' | 'createdBy'>;
