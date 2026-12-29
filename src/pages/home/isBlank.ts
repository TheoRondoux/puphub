import type { Dashboard } from '@/api/dashboard/types';

/** Nothing recorded yet: the notebook is blank. */
export const isBlank = ({ latestNeeds, latestWalk }: Dashboard) => latestNeeds.length === 0 && !latestWalk;
