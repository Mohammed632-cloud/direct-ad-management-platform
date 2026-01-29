/**
 * Utility functions for calculating relative dates based on business logic
 */

export interface RelativeDateRule {
  type: 'offset' | 'calculated'
  offsetDays?: number
  businessLogic?: string
}

/**
 * Parse a date string in MM/DD/YYYY format
 */
export const parseScheduleDate = (dateStr: string): Date | null => {
  if (!dateStr) return null
  
  const [month, day, year] = dateStr.split('/')
  if (!month || !day || !year) return null
  
  return new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
}

/**
 * Format a date to MM/DD/YYYY format
 */
export const formatScheduleDate = (date: Date): string => {
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const year = date.getFullYear().toString()
  return `${month}/${day}/${year}`
}

/**
 * Add days to a date (calendar days)
 */
export const addCalendarDays = (date: Date, days: number): Date => {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/**
 * Add business days to a date (skipping weekends)
 */
export const addBusinessDays = (date: Date, days: number): Date => {
  const result = new Date(date)
  let daysToAdd = Math.abs(days)
  const direction = days >= 0 ? 1 : -1
  
  while (daysToAdd > 0) {
    result.setDate(result.getDate() + direction)
    
    // Skip weekends (0 = Sunday, 6 = Saturday)
    if (result.getDay() !== 0 && result.getDay() !== 6) {
      daysToAdd--
    }
  }
  
  return result
}

/**
 * Get the first business day after a given date
 */
export const getFirstBusinessDayAfter = (date: Date): Date => {
  const result = new Date(date)
  result.setDate(result.getDate() + 1)
  
  // Keep adding days until we hit a business day
  while (result.getDay() === 0 || result.getDay() === 6) {
    result.setDate(result.getDate() + 1)
  }
  
  return result
}

/**
 * Calculate a relative date based on the rule and source date
 */
export const calculateRelativeDate = (
  sourceDate: string,
  rule: RelativeDateRule
): string | null => {
  const parsedDate = parseScheduleDate(sourceDate)
  if (!parsedDate) return null
  
  let calculatedDate: Date
  
  switch (rule.type) {
    case 'offset':
      if (rule.offsetDays === undefined) return null
      calculatedDate = addCalendarDays(parsedDate, rule.offsetDays)
      break
      
    case 'calculated':
      switch (rule.businessLogic) {
        case 'first-business-day-after':
          calculatedDate = getFirstBusinessDayAfter(parsedDate)
          break
        default:
          return null
      }
      break
      
    default:
      return null
  }
  
  return formatScheduleDate(calculatedDate)
}

/**
 * Parse date logic string to get calculation rule
 */
export const parseRelativeDateLogic = (logic: string): RelativeDateRule | null => {
  if (!logic) return null
  
  // Handle "Product Date + X days" or "Product Date - X days"
  const offsetMatch = logic.match(/Product Date ([+-]) (\d+) days?/)
  if (offsetMatch) {
    const sign = offsetMatch[1] === '+' ? 1 : -1
    const days = parseInt(offsetMatch[2] || '0')
    return {
      type: 'offset',
      offsetDays: sign * days
    }
  }
  
  // Handle business logic patterns
  if (logic.includes('First business day after')) {
    return {
      type: 'calculated',
      businessLogic: 'first-business-day-after'
    }
  }
  
  return null
}

/**
 * Get all relative date rules for asset schedule fields
 */
export const getAssetScheduleRules = () => ({
  billingDate: {
    type: 'offset' as const,
    offsetDays: -14
  },
  reservationDate: {
    type: 'offset' as const,
    offsetDays: -30
  },
  materialDue: {
    type: 'calculated' as const,
    businessLogic: 'first-business-day-after'
  },
  accountingDate: {
    type: 'offset' as const,
    offsetDays: -45
  },
  liveDate: {
    type: 'offset' as const,
    offsetDays: 5
  }
})