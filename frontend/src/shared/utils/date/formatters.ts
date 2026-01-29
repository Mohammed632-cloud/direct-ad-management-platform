/**
 * Format a Date into MM/DD/YYYY
 */
export function formatMMDDYYYY(d?: Date): string {
  if (!d) return '';
  const mm = (d.getMonth() + 1).toString().padStart(2, '0');
  const dd = d.getDate().toString().padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

/**
 * Parse a date-like input safely. Returns undefined if invalid.
 */
export function safeParseDate(value: unknown): Date | undefined {
  if (typeof value === 'string' || typeof value === 'number' || value instanceof Date) {
    const d = new Date(value as any);
    return isNaN(d.getTime()) ? undefined : d;
  }
  return undefined;
}


