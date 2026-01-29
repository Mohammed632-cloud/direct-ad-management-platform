/**
 * Date Utility Functions
 * Reusable date formatting and manipulation functions
 */

/**
 * Format a date string or timestamp to a localized date
 */
export function formatDate(
  date: string | number | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  };

  return dateObj.toLocaleDateString('en-US', defaultOptions);
}

/**
 * Format a timestamp to "time ago" format (e.g., "5 minutes ago")
 */
export function formatTimeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return 'just now';
  } else if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  } else if (hours < 24) {
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  } else if (days < 30) {
    return `${days} day${days === 1 ? '' : 's'} ago`;
  } else {
    return formatDate(timestamp);
  }
}

/**
 * Format a date with time
 */
export function formatDateTime(
  date: string | number | Date,
  options?: Intl.DateTimeFormatOptions
): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    ...options,
  };

  return dateObj.toLocaleDateString('en-US', defaultOptions);
}

/**
 * Format a date range
 */
export function formatDateRange(
  startDate: string | number | Date,
  endDate: string | number | Date
): string {
  const start = formatDate(startDate);
  const end = formatDate(endDate);
  return `${start} - ${end}`;
}

/**
 * Check if a date is today
 */
export function isToday(date: string | number | Date): boolean {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;
  const today = new Date();
  
  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if a date is in the past
 */
export function isPast(date: string | number | Date): boolean {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;
  return dateObj < new Date();
}

/**
 * Check if a date is in the future
 */
export function isFuture(date: string | number | Date): boolean {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;
  return dateObj > new Date();
}

/**
 * Get the difference between two dates in days
 */
export function getDaysDifference(
  date1: string | number | Date,
  date2: string | number | Date
): number {
  const d1 = typeof date1 === 'string' || typeof date1 === 'number' 
    ? new Date(date1) 
    : date1;
  const d2 = typeof date2 === 'string' || typeof date2 === 'number' 
    ? new Date(date2) 
    : date2;

  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Add days to a date
 */
export function addDays(date: string | number | Date, days: number): Date {
  const result = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Subtract days from a date
 */
export function subtractDays(date: string | number | Date, days: number): Date {
  return addDays(date, -days);
}

/**
 * Get the start of day (00:00:00)
 */
export function startOfDay(date: string | number | Date): Date {
  const result = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

/**
 * Get the end of day (23:59:59)
 */
export function endOfDay(date: string | number | Date): Date {
  const result = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
}

/**
 * Parse ISO date string to Date object
 */
export function parseISODate(dateString: string): Date {
  return new Date(dateString);
}

/**
 * Format date to ISO string (YYYY-MM-DD)
 */
export function toISODateString(date: string | number | Date): string {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;
  return dateObj.toISOString().split('T')[0];
}

/**
 * Format date in short format (e.g., "Jan 15, 2024")
 */
export function formatDateShort(date: string | number | Date): string {
  return formatDate(date, { 
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Get the first day of the month for a given date
 */
export function getFirstDayOfMonth(date: string | number | Date): Date {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : new Date(date);
  return new Date(dateObj.getFullYear(), dateObj.getMonth(), 1);
}

/**
 * Get the last day of the month for a given date
 */
export function getLastDayOfMonth(date: string | number | Date): Date {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : new Date(date);
  return new Date(dateObj.getFullYear(), dateObj.getMonth() + 1, 0);
}