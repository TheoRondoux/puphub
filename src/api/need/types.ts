export type NeedType = 'PEE' | 'POO';

export interface Need {
  id: number;
  type: NeedType;
  occurredAt: string;
  /** False means an accident. */
  outdoor: boolean;
  location: string | null;
  note: string | null;
}

export type NewNeed = Omit<Need, 'id'>;
