export interface Exercise {
  id: number;
  /** Null for a session spent alone without a command. */
  commandId: number | null;
  commandName: string | null;
  aloneMinutes: number | null;
  success: boolean;
  occurredAt: string;
  note: string | null;
  /** Username of who recorded it. */
  createdBy: string;
}

/** The back end dates the session itself when `occurredAt` is left out. */
export type NewExercise = Pick<Exercise, 'commandId' | 'aloneMinutes' | 'success' | 'note'>;
