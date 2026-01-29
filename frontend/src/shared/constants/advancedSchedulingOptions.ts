// Advanced scheduling options for business and publication workflows

export interface SchedulingOption {
  id: string
  category: 'monthly' | 'business' | 'custom' | 'quarterly' | 'workflow'
  label: string
  description: string
  example: string
  businessUse: string
  complexity: 'simple' | 'moderate' | 'advanced'
}

export const ADVANCED_SCHEDULING_OPTIONS: SchedulingOption[] = [
  // Monthly Date-Based Options
  {
    id: 'first-of-month',
    category: 'monthly',
    label: 'First of Every Month',
    description: 'Always on the 1st day of each month',
    example: 'Jan 1, Feb 1, Mar 1, Apr 1...',
    businessUse: 'Monthly reports, billing cycles, subscription renewals',
    complexity: 'simple'
  },
  {
    id: 'mid-month',
    category: 'monthly',
    label: '15th of Every Month',
    description: 'Always on the 15th day of each month',
    example: 'Jan 15, Feb 15, Mar 15, Apr 15...',
    businessUse: 'Mid-month reviews, payroll, magazine deadlines',
    complexity: 'simple'
  },
  {
    id: 'last-of-month',
    category: 'monthly',
    label: 'Last Day of Every Month',
    description: 'Always the final day of each month (handles varying month lengths)',
    example: 'Jan 31, Feb 28/29, Mar 31, Apr 30...',
    businessUse: 'Month-end closing, final deadlines, inventory counts',
    complexity: 'simple'
  },
  {
    id: 'custom-day-of-month',
    category: 'monthly',
    label: 'Specific Day of Month',
    description: 'Choose any day (1-31) of each month',
    example: '5th of each month: Jan 5, Feb 5, Mar 5...',
    businessUse: 'Custom billing dates, recurring meetings, deadlines',
    complexity: 'simple'
  },

  // Business Day Options
  {
    id: 'first-business-day',
    category: 'business',
    label: 'First Business Day of Month',
    description: 'First weekday (Mon-Fri) of each month, skips weekends',
    example: 'If 1st is Saturday, then Monday 3rd',
    businessUse: 'Business meetings, financial reporting, vendor payments',
    complexity: 'moderate'
  },
  {
    id: 'last-business-day',
    category: 'business',
    label: 'Last Business Day of Month',
    description: 'Last weekday (Mon-Fri) of each month, skips weekends',
    example: 'If 31st is Sunday, then Friday 29th',
    businessUse: 'Month-end processing, final approvals, deadline submissions',
    complexity: 'moderate'
  },
  {
    id: 'nth-business-day',
    category: 'business',
    label: 'Nth Business Day of Month',
    description: 'Count business days from start of month (e.g., 5th business day)',
    example: '5th business day: Usually around the 7th-9th of month',
    businessUse: 'Payroll processing, regulatory filings, vendor schedules',
    complexity: 'moderate'
  },
  {
    id: 'business-days-before-month-end',
    category: 'business',
    label: 'X Business Days Before Month End',
    description: 'Count backwards from month end, skipping weekends',
    example: '5 business days before end: Usually around 24th-26th',
    businessUse: 'Preparation deadlines, review cycles, approval workflows',
    complexity: 'moderate'
  },

  // Weekday-Based Monthly Options
  {
    id: 'first-monday',
    category: 'monthly',
    label: 'First Monday of Month',
    description: 'Always the first Monday of each month',
    example: 'First Monday in Jan, Feb, Mar...',
    businessUse: 'Weekly team meetings, project kickoffs, planning sessions',
    complexity: 'simple'
  },
  {
    id: 'last-friday',
    category: 'monthly',
    label: 'Last Friday of Month',
    description: 'Always the last Friday of each month',
    example: 'Last Friday in Jan, Feb, Mar...',
    businessUse: 'Month-end reviews, team celebrations, deadline submissions',
    complexity: 'simple'
  },
  {
    id: 'second-tuesday',
    category: 'monthly',
    label: 'Second Tuesday of Month',
    description: 'Always the second Tuesday of each month',
    example: 'Second Tuesday in Jan, Feb, Mar...',
    businessUse: 'Board meetings, recurring presentations, vendor meetings',
    complexity: 'simple'
  },
  {
    id: 'third-wednesday',
    category: 'monthly',
    label: 'Third Wednesday of Month',
    description: 'Always the third Wednesday of each month',
    example: 'Third Wednesday in Jan, Feb, Mar...',
    businessUse: 'Mid-month reviews, client meetings, project updates',
    complexity: 'simple'
  },
  {
    id: 'fourth-thursday',
    category: 'monthly',
    label: 'Fourth Thursday of Month',
    description: 'Always the fourth Thursday of each month',
    example: 'Fourth Thursday in Jan, Feb, Mar...',
    businessUse: 'Late-month planning, preparation meetings, final reviews',
    complexity: 'simple'
  },

  // Advanced Business Logic
  {
    id: '5-business-days-after-first',
    category: 'custom',
    label: '5 Business Days After 1st',
    description: 'Count 5 business days from the 1st of each month',
    example: 'If 1st is Monday, then following Monday (6th)',
    businessUse: 'Processing deadlines, approval workflows, vendor schedules',
    complexity: 'advanced'
  },
  {
    id: '10-business-days-after-15th',
    category: 'custom',
    label: '10 Business Days After 15th',
    description: 'Count 10 business days from the 15th of each month',
    example: 'Usually falls around the 29th-31st of month',
    businessUse: 'Extended processing cycles, complex approval chains',
    complexity: 'advanced'
  },
  {
    id: 'x-days-before-month-end',
    category: 'custom',
    label: 'X Days Before Month End',
    description: 'Configurable number of days before the last day of month',
    example: '3 days before = Jan 28, Feb 25/26, Mar 28...',
    businessUse: 'Preparation deadlines, buffer time for processing',
    complexity: 'moderate'
  },
  {
    id: 'x-days-after-month-start',
    category: 'custom',
    label: 'X Days After Month Start',
    description: 'Configurable number of days after the 1st of month',
    example: '7 days after = Jan 8, Feb 8, Mar 8...',
    businessUse: 'Grace periods, delayed processing, buffer time',
    complexity: 'moderate'
  },

  // Quarterly Options
  {
    id: 'first-of-quarter',
    category: 'quarterly',
    label: 'First Day of Quarter',
    description: 'Jan 1, Apr 1, Jul 1, Oct 1',
    example: 'Q1: Jan 1, Q2: Apr 1, Q3: Jul 1, Q4: Oct 1',
    businessUse: 'Quarterly reports, budget cycles, strategic planning',
    complexity: 'simple'
  },
  {
    id: 'last-of-quarter',
    category: 'quarterly',
    label: 'Last Day of Quarter',
    description: 'Mar 31, Jun 30, Sep 30, Dec 31',
    example: 'Q1: Mar 31, Q2: Jun 30, Q3: Sep 30, Q4: Dec 31',
    businessUse: 'Quarterly closings, performance reviews, compliance deadlines',
    complexity: 'simple'
  },
  {
    id: 'first-monday-of-quarter',
    category: 'quarterly',
    label: 'First Monday of Quarter',
    description: 'First Monday of Jan, Apr, Jul, Oct',
    example: 'Jan 2, Apr 3, Jul 1, Oct 2 (example year)',
    businessUse: 'Quarterly kickoffs, planning meetings, goal setting',
    complexity: 'moderate'
  },
  {
    id: 'third-thursday-quarterly',
    category: 'quarterly',
    label: 'Third Thursday of Quarter End Month',
    description: 'Third Thursday of Mar, Jun, Sep, Dec',
    example: 'Mar 16, Jun 15, Sep 21, Dec 21 (example year)',
    businessUse: 'Quarterly reviews, board meetings, investor calls',
    complexity: 'moderate'
  },
  {
    id: '15-days-before-quarter-end',
    category: 'quarterly',
    label: '15 Days Before Quarter End',
    description: 'Count backwards 15 days from end of quarter',
    example: 'Mar 16, Jun 15, Sep 15, Dec 16 (example year)',
    businessUse: 'Preparation deadlines, data collection, review cycles',
    complexity: 'moderate'
  },

  // Workflow-Based Options
  {
    id: 'bi-weekly-from-start',
    category: 'workflow',
    label: 'Every 2 Weeks from Start Date',
    description: 'Exactly 14 days from your chosen start date, regardless of month boundaries',
    example: 'If start is Jan 5: Jan 5, Jan 19, Feb 2, Feb 16, Mar 2...',
    businessUse: 'Sprint cycles, payroll, recurring deliverables',
    complexity: 'moderate'
  },
  {
    id: 'every-21-days',
    category: 'workflow',
    label: 'Every 21 Days',
    description: 'Exactly 21 days from start date, creates rotating schedule',
    example: 'Jan 1, Jan 22, Feb 12, Mar 5, Mar 26...',
    businessUse: 'Maintenance cycles, rotating schedules, specialized workflows',
    complexity: 'moderate'
  },
  {
    id: 'monthly-plus-offset',
    category: 'workflow',
    label: 'Monthly + Offset Days',
    description: 'Monthly schedule with additional days offset',
    example: 'Monthly + 3 days: Jan 4, Feb 4, Mar 4... (if start was Jan 1)',
    businessUse: 'Staggered deadlines, cascading workflows, buffer scheduling',
    complexity: 'advanced'
  },

  // Publication-Specific Options
  {
    id: 'print-deadline-workflow',
    category: 'workflow',
    label: 'Print Deadline Workflow',
    description: 'Material due 30 days before, proofs 14 days before, shipping 3 days before',
    example: 'For Feb 1 issue: Material due Jan 2, Proofs Jan 18, Ship Jan 29',
    businessUse: 'Magazine publishing, catalog production, marketing materials',
    complexity: 'advanced'
  },
  {
    id: 'seasonal-quarterly',
    category: 'quarterly',
    label: 'Seasonal Schedule',
    description: 'Aligned with seasons: Mar 20, Jun 21, Sep 22, Dec 21',
    example: 'Spring, Summer, Fall, Winter equinoxes/solstices',
    businessUse: 'Seasonal catalogs, fashion cycles, seasonal planning',
    complexity: 'simple'
  }
]

// Helper functions for categorizing and filtering options
export const getOptionsByCategory = (category: SchedulingOption['category']) => {
  return ADVANCED_SCHEDULING_OPTIONS.filter(option => option.category === category)
}

export const getOptionsByComplexity = (complexity: SchedulingOption['complexity']) => {
  return ADVANCED_SCHEDULING_OPTIONS.filter(option => option.complexity === complexity)
}

export const getSimpleOptions = () => getOptionsByComplexity('simple')
export const getAdvancedOptions = () => getOptionsByComplexity('advanced')

export const searchOptions = (query: string) => {
  const lowercaseQuery = query.toLowerCase()
  return ADVANCED_SCHEDULING_OPTIONS.filter(option => 
    option.label.toLowerCase().includes(lowercaseQuery) ||
    option.description.toLowerCase().includes(lowercaseQuery) ||
    option.businessUse.toLowerCase().includes(lowercaseQuery)
  )
}

// Common business scenarios mapped to recommended options
export const BUSINESS_SCENARIOS = {
  'magazine-publishing': [
    'mid-month',
    'last-of-month', 
    '5-business-days-after-first',
    'print-deadline-workflow'
  ],
  'financial-reporting': [
    'first-of-month',
    'last-business-day',
    'first-business-day',
    'first-of-quarter'
  ],
  'payroll-processing': [
    'mid-month',
    'last-of-month',
    'bi-weekly-from-start',
    'nth-business-day'
  ],
  'project-management': [
    'first-monday',
    'bi-weekly-from-start',
    'every-21-days',
    'third-wednesday'
  ],
  'compliance-deadlines': [
    'last-business-day',
    'business-days-before-month-end',
    'last-of-quarter',
    '15-days-before-quarter-end'
  ]
}

export const getRecommendedOptions = (scenario: keyof typeof BUSINESS_SCENARIOS) => {
  const optionIds = BUSINESS_SCENARIOS[scenario] || []
  return ADVANCED_SCHEDULING_OPTIONS.filter(option => optionIds.includes(option.gsCustomersID))
}