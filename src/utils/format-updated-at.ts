import { formatDistanceStrict } from 'date-fns';

export const formatUpdatedAt = (date: string, now: number, prefix: string = 'Edited') => {
  const seconds = formatDistanceStrict(new Date(now), new Date(date), {
    roundingMethod: 'floor',
  });

  if (seconds === '0 seconds') {
    return `${prefix} just now`;
  }

  return `${prefix} ${seconds} ago`;
};
