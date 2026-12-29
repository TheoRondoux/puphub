export interface Walk {
  id: number;
  startedAt: string;
  durationMinutes: number;
  location: string | null;
  note: string | null;
  /** Username of who recorded it. */
  createdBy: string;
}

export type NewWalk = Omit<Walk, 'id' | 'createdBy'>;
