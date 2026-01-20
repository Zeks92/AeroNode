import { format, parseISO } from 'date-fns';

export const formatTime = (dateString: string) => {
  return format(parseISO(dateString), 'HH:mm');
};

export const formatDuration = (duration: string) => {
  return duration.replace('PT', '').replace('H', 'h ').replace('M', 'm').toLowerCase();
};