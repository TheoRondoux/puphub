export interface Walk {
  id: number;
  startedAt: string;
  durationMinutes: number;
  location: string | null;
  note: string | null;
}

export type NewWalk = Omit<Walk, 'id'>;
