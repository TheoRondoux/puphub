import type { Exercise } from '@/api/exercise/types';
import type { Need } from '@/api/need/types';
import type { Walk } from '@/api/walk/types';
import { ALONE } from '@/shared/exercise';
import { formatDuration } from './format';

/** How recorded events are written, wherever they are listed. */
/** "Pipi, dehors", or the place when one was noted. */
export const describeNeed = ({ type, outdoor, location }: Need) =>
  [type === 'PEE' ? 'Pipi' : 'Caca', !outdoor && 'accident', location || (outdoor && 'dehors')].filter(Boolean).join(', ');

export const describeWalk = ({ location, durationMinutes }: Walk) =>
  [location, formatDuration(durationMinutes)].filter(Boolean).join(', ');

export const describeExercise = ({ commandName, aloneMinutes, success }: Exercise) =>
  `${commandName ?? `${ALONE} ${formatDuration(aloneMinutes ?? 0)}`}, ${success ? 'réussi' : 'raté'}`;
