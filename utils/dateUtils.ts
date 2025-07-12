/**
 * Format a date into a readable string
 * @param date The date to format
 * @returns Formatted date string (e.g., "Jan 1, 2023")
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Get the difference in days between two dates
 * @param date1 First date
 * @param date2 Second date (reference date, typically today)
 * @returns Number of days between the dates (negative if date1 is before date2)
 */
export const getDaysDifference = (date1: Date, date2: Date): number => {
  const diffTime = date1.getTime() - date2.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Check if a date is in the past
 * @param date The date to check
 * @returns True if the date is in the past
 */
export const isDateInPast = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
};

/**
 * Check if a date is today
 * @param date The date to check
 * @returns True if the date is today
 */
export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Format a date as a relative time (e.g., "2 days ago", "in 3 days")
 * @param date The date to format
 * @returns Formatted relative time string
 */
export const getRelativeTimeString = (date: Date): string => {
  const now = new Date();
  const diffInDays = getDaysDifference(date, now);
  
  if (isToday(date)) return 'Today';
  
  if (date < now) {
    if (Math.abs(diffInDays) === 1) return 'Yesterday';
    if (Math.abs(diffInDays) < 7) return `${Math.abs(diffInDays)} days ago`;
    if (Math.abs(diffInDays) < 30) return `${Math.floor(Math.abs(diffInDays) / 7)} weeks ago`;
    return formatDate(date);
  } else {
    if (Math.abs(diffInDays) === 1) return 'Tomorrow';
    if (Math.abs(diffInDays) < 7) return `In ${Math.abs(diffInDays)} days`;
    if (Math.abs(diffInDays) < 30) return `In ${Math.floor(Math.abs(diffInDays) / 7)} weeks`;
    return formatDate(date);
  }
};