import { useState } from 'react';
import { toIsoDate } from './format';

const daysAgo = (days: number) => {
  const now = new Date();
  return toIsoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - days));
};

/** A period of seven days, the latest one ending today, to go back through a history. */
export function useWeek() {
  const [weeksAgo, setWeeksAgo] = useState(0);
  return {
    from: daysAgo(weeksAgo * 7 + 6),
    to: daysAgo(weeksAgo * 7),
    isLatest: weeksAgo === 0,
    goBack: () => setWeeksAgo((weeks) => weeks + 1),
    goForward: () => setWeeksAgo((weeks) => Math.max(0, weeks - 1)),
  };
}

export type Week = ReturnType<typeof useWeek>;
