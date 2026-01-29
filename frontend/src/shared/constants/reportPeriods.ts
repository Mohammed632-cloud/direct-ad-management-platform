/**
 * Standard Report Period Options
 * Consistent period options for all reports across the application
 */

export interface PeriodOption {
  value: string;
  label: string;
  category?: 'recent' | 'calendar' | 'extended' | 'special';
  isHeader?: boolean;
}

export interface PeriodCategory {
  label: string;
  options: PeriodOption[];
}

/**
 * Standard period options organized by category
 */
export const STANDARD_PERIOD_OPTIONS: PeriodOption[] = [
  // Recent periods (no category header)
  { value: 'today', label: 'Today', category: 'recent' },
  { value: 'yesterday', label: 'Yesterday', category: 'recent' },
  { value: 'last-7-days', label: 'Last 7 Days', category: 'recent' },
  { value: 'last-14-days', label: 'Last 14 Days', category: 'recent' },
  { value: 'last-30-days', label: 'Last 30 Days', category: 'recent' },
  { value: 'last-60-days', label: 'Last 60 Days', category: 'recent' },
  
  // Calendar section
  { value: 'calendar-header', label: 'Calendar', isHeader: true },
  { value: 'this-week', label: 'This Week', category: 'calendar' },
  { value: 'last-week', label: 'Last Week', category: 'calendar' },
  { value: 'this-month', label: 'This Month', category: 'calendar' },
  { value: 'last-month', label: 'Last Month', category: 'calendar' },
  { value: 'month-to-date', label: 'Month to Date', category: 'calendar' },
  { value: 'this-quarter', label: 'This Quarter', category: 'calendar' },
  { value: 'last-quarter', label: 'Last Quarter', category: 'calendar' },
  { value: 'quarter-to-date', label: 'Quarter to Date', category: 'calendar' },
  { value: 'this-year', label: 'This Year', category: 'calendar' },
  { value: 'last-year', label: 'Last Year', category: 'calendar' },
  { value: 'year-to-date', label: 'Year to Date', category: 'calendar' },
  
  // Extended section
  { value: 'extended-header', label: 'Extended', isHeader: true },
  { value: 'last-3-months', label: 'Last 3 Months', category: 'extended' },
  { value: 'last-6-months', label: 'Last 6 Months', category: 'extended' },
  { value: 'last-90-days', label: 'Last 90 Days', category: 'extended' },
  { value: 'last-12-months', label: 'Last 12 Months', category: 'extended' },
  { value: 'last-18-months', label: 'Last 18 Months', category: 'extended' },
  { value: 'last-24-months', label: 'Last 24 Months', category: 'extended' },
  { value: 'last-2-years', label: 'Last 2 Years', category: 'extended' },
  
  // Special section
  { value: 'special-header', label: 'Special', isHeader: true },
  { value: 'all-time', label: 'All Time', category: 'special' }
];

/**
 * Get period options grouped by category
 */
export const getPeriodCategories = (): PeriodCategory[] => {
  return [
    {
      label: 'Recent',
      options: STANDARD_PERIOD_OPTIONS.filter(opt => opt.category === 'recent')
    },
    {
      label: 'Calendar',
      options: STANDARD_PERIOD_OPTIONS.filter(opt => opt.category === 'calendar')
    },
    {
      label: 'Extended',
      options: STANDARD_PERIOD_OPTIONS.filter(opt => opt.category === 'extended')
    },
    {
      label: 'Special',
      options: STANDARD_PERIOD_OPTIONS.filter(opt => opt.category === 'special')
    }
  ];
};

/**
 * Get flat list of period options (for simple dropdowns)
 */
export const getFlatPeriodOptions = (): Array<{ value: string; label: string }> => {
  return STANDARD_PERIOD_OPTIONS
    .filter(opt => !opt.isHeader)
    .map(opt => ({ value: opt.value, label: opt.label }));
};

/**
 * Calculate date range based on period value
 */
export const calculateDateRange = (period: string): { startDate: Date; endDate: Date } => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  switch (period) {
    // Recent
    case 'today': {
      return { startDate: today, endDate: today };
    }
    case 'yesterday': {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      return { startDate: yesterday, endDate: yesterday };
    }
    case 'last-7-days': {
      const start = new Date(today);
      start.setDate(start.getDate() - 7);
      return { startDate: start, endDate: today };
    }
    case 'last-14-days': {
      const start = new Date(today);
      start.setDate(start.getDate() - 14);
      return { startDate: start, endDate: today };
    }
    case 'last-30-days': {
      const start = new Date(today);
      start.setDate(start.getDate() - 30);
      return { startDate: start, endDate: today };
    }
    case 'last-60-days': {
      const start = new Date(today);
      start.setDate(start.getDate() - 60);
      return { startDate: start, endDate: today };
    }
    
    // Calendar - Week
    case 'this-week': {
      const start = new Date(today);
      const day = start.getDay();
      const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
      start.setDate(diff);
      return { startDate: start, endDate: today };
    }
    case 'last-week': {
      const end = new Date(today);
      const day = end.getDay();
      const diff = end.getDate() - day + (day === 0 ? -6 : 1);
      end.setDate(diff - 1); // Last Sunday
      const start = new Date(end);
      start.setDate(start.getDate() - 6); // Previous Monday
      return { startDate: start, endDate: end };
    }
    
    // Calendar - Month
    case 'this-month': {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      return { startDate: start, endDate: today };
    }
    case 'last-month': {
      const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const end = new Date(now.getFullYear(), now.getMonth(), 0);
      return { startDate: start, endDate: end };
    }
    case 'month-to-date': {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      return { startDate: start, endDate: today };
    }
    
    // Calendar - Quarter
    case 'this-quarter': {
      const quarter = Math.floor(now.getMonth() / 3);
      const start = new Date(now.getFullYear(), quarter * 3, 1);
      return { startDate: start, endDate: today };
    }
    case 'last-quarter': {
      const quarter = Math.floor(now.getMonth() / 3);
      const start = new Date(now.getFullYear(), (quarter - 1) * 3, 1);
      const end = new Date(now.getFullYear(), quarter * 3, 0);
      return { startDate: start, endDate: end };
    }
    case 'quarter-to-date': {
      const quarter = Math.floor(now.getMonth() / 3);
      const start = new Date(now.getFullYear(), quarter * 3, 1);
      return { startDate: start, endDate: today };
    }
    
    // Calendar - Year
    case 'this-year': {
      const start = new Date(now.getFullYear(), 0, 1);
      return { startDate: start, endDate: today };
    }
    case 'last-year': {
      const start = new Date(now.getFullYear() - 1, 0, 1);
      const end = new Date(now.getFullYear() - 1, 11, 31);
      return { startDate: start, endDate: end };
    }
    case 'year-to-date': {
      const start = new Date(now.getFullYear(), 0, 1);
      return { startDate: start, endDate: today };
    }
    
    // Extended
    case 'last-3-months': {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 3);
      return { startDate: start, endDate: today };
    }
    case 'last-6-months': {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 6);
      return { startDate: start, endDate: today };
    }
    case 'last-90-days': {
      const start = new Date(today);
      start.setDate(start.getDate() - 90);
      return { startDate: start, endDate: today };
    }
    case 'last-12-months': {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 12);
      return { startDate: start, endDate: today };
    }
    case 'last-18-months': {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 18);
      return { startDate: start, endDate: today };
    }
    case 'last-24-months': {
      const start = new Date(today);
      start.setMonth(start.getMonth() - 24);
      return { startDate: start, endDate: today };
    }
    case 'last-2-years': {
      const start = new Date(today);
      start.setFullYear(start.getFullYear() - 2);
      return { startDate: start, endDate: today };
    }
    
    // Special
    case 'all-time': {
      const start = new Date(2020, 0, 1); // Arbitrary start date
      return { startDate: start, endDate: today };
    }
    
    default:
      // Default to last 30 days
      const defaultStart = new Date(today);
      defaultStart.setDate(defaultStart.getDate() - 30);
      return { startDate: defaultStart, endDate: today };
  }
};

/**
 * Format date range for display
 */
export const formatDateRangeDisplay = (period: string): string => {
  const { startDate, endDate } = calculateDateRange(period);
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  if (startDate.getTime() === endDate.getTime()) {
    return formatDate(startDate);
  }
  
  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};

/**
 * Report-specific period option sets
 * Based on: SUBSCRIPTION_REPORTS_PERIODICITY_AUDIT.md
 */

// Core Financial - MRR/ARR (15 options)
export const MRR_PERIOD_OPTIONS = [
  'last-7-days',
  'last-30-days',
  'last-90-days',
  'this-month',
  'last-month',
  'this-quarter',
  'last-quarter',
  'this-year',
  'last-year',
  'last-6-months',
  'last-12-months',
  'last-18-months',
  'last-24-months',
  'last-2-years',
  'year-to-date'
];

// Transaction-Level Reports - New Subscribers (15 options)
export const NEW_SUBSCRIBER_PERIOD_OPTIONS = [
  'today',
  'yesterday',
  'last-7-days',
  'last-14-days',
  'last-30-days',
  'this-week',
  'last-week',
  'this-month',
  'last-month',
  'this-quarter',
  'last-quarter',
  'last-90-days',
  'this-year',
  'last-year',
  'last-12-months'
];

// Deferred Revenue / Compliance (12 options)
export const DEFERRED_REVENUE_PERIOD_OPTIONS = [
  'last-3-months',
  'last-6-months',
  'this-quarter',
  'last-quarter',
  'this-year',
  'last-year',
  'year-to-date',
  'last-12-months',
  'last-18-months',
  'last-24-months',
  'last-2-years',
  'all-time'
];

/**
 * Helper to convert option values to dropdown options
 */
export const createPeriodOptions = (optionValues: string[]): Array<{ value: string; label: string }> => {
  return STANDARD_PERIOD_OPTIONS
    .filter(opt => optionValues.includes(opt.value) && !opt.isHeader)
    .map(opt => ({ value: opt.value, label: opt.label }));
};

