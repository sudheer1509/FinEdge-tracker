import { format, parseISO } from 'date-fns';

export const formatDate = (date: string | Date, pattern: string = 'MMM dd, yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, pattern);
};

export const formatDateForApi = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

export const getCurrentMonth = (): number => {
  return new Date().getMonth() + 1; // 1-12
};

export const getCurrentYear = (): number => {
  return new Date().getFullYear();
};
