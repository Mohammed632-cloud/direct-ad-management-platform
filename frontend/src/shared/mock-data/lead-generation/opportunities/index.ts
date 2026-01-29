/**
 * Opportunities Mock Data - Centralized Export
 * 
 * This file exports all opportunity data from modular category files
 */

// Export types
export * from './types'

// Export category-specific opportunities
export { highValueOpportunities } from './high-value'
export { baseEngagementOpportunities } from './base-engagement'
export { engagedOpportunities } from './engaged'

// Import standard opportunities from original file temporarily
// TODO: Create standard.ts file with remaining opportunities
import { mockOpportunities as originalOpportunities } from '../opportunities'

// Filter out the opportunities we've already split
const splitIds = new Set([
  'HVB_OPP_001', 'HVB_OPP_002', 'HVB_OPP_003',
  'BASE_OPP_001', 'BASE_OPP_002', 'BASE_OPP_003',
  'ENG_OPP_001_DEAL', 'ENG_OPP_002_DEAL', 'ENG_OPP_003_DEAL'
])

export const standardOpportunities = originalOpportunities.filter(
  opp => !splitIds.has(opp.id)
)

// Combined export for backward compatibility
import { highValueOpportunities } from './high-value'
import { baseEngagementOpportunities } from './base-engagement'
import { engagedOpportunities } from './engaged'

export const mockOpportunities = [
  ...highValueOpportunities,
  ...baseEngagementOpportunities,
  ...engagedOpportunities,
  ...standardOpportunities
]

// Re-export Opportunity type for convenience
export type { Opportunity } from './types'
