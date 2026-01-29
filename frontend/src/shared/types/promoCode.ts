/**
 * Shared Promo Code Types
 * 
 * Base types and interfaces for promotional codes used across the application.
 * Features can extend these base types for their specific needs.
 */

/**
 * All supported discount types across the application
 */
export type PromoCodeDiscountType = 
  | 'percentage'        // % off (e.g., 20% off)
  | 'fixed_amount'      // Fixed dollar amount off (e.g., $50 off)
  | 'bogo'              // Buy One Get One
  | 'free_shipping'     // Free shipping (event-checkout specific)
  | 'free_tickets'      // Free tickets (event-checkout specific)
  | 'free_trial'        // Free trial extension (subscription specific)

/**
 * Duration options for how long a discount applies
 */
export type PromoCodeDuration = 
  | 'once'              // One-time use
  | 'repeating'         // Repeats for X months
  | 'forever'           // Applies forever

/**
 * Base promo code interface - shared fields across all features
 */
export interface BasePromoCode {
  // Identity
  id: string
  code: string                          // The actual promo code (e.g., "SAVE20")
  name?: string                         // Display name
  description: string                   // User-facing description
  
  // Discount Configuration
  discountType: PromoCodeDiscountType
  discountValue: number                 // Percentage (0-100) or amount in cents
  currency?: string                     // Currency code (default: USD)
  
  // Amount Restrictions
  minPurchaseAmount?: number            // Minimum order value (in cents)
  maxDiscountAmount?: number            // Cap on discount amount (in cents)
  
  // Usage Limits
  maxRedemptions?: number               // Total redemption limit (undefined = unlimited)
  currentRedemptions: number            // Current usage count
  perUserLimit?: number                 // Limit per user (undefined = unlimited)
  
  // Validity Period
  startsAt?: Date                       // When promo becomes active
  expiresAt?: Date                      // When promo expires
  timezone?: string                     // Timezone for validity (default: UTC)
  
  // Status
  isActive: boolean                     // Whether promo is currently active
  
  // Metadata
  createdAt: Date
  updatedAt: Date
  createdBy: string
  
  // Statistics (optional)
  usageStats?: {
    totalRevenue: number
    totalDiscountGiven: number
    averageOrderValue: number
  }
}

/**
 * Event Checkout specific promo code
 * Extends base with event/ticket targeting
 */
export interface EventPromoCode extends BasePromoCode {
  // Applicability - what items this promo applies to
  applicableItems?: {
    eventIds?: string[]
    ticketTypeIds?: string[]
    sponsorshipPackageIds?: string[]
  }
  
  // Restrictions
  restrictions?: {
    firstTimeCustomersOnly?: boolean
    specificEmails?: string[]
    excludedEmails?: string[]
    requiresAuthentication?: boolean
  }
  
  // Legacy status field (for backward compatibility with existing event-checkout code)
  // Can derive: 'active' | 'inactive' | 'expired' | 'depleted' from isActive, expiresAt, etc.
  status?: 'active' | 'inactive' | 'expired' | 'depleted'
}

/**
 * Subscription Management specific promo code
 * Extends base with subscription/plan targeting and duration
 */
export interface SubscriptionPromoCode extends BasePromoCode {
  // Applicability - what subscriptions/plans this applies to
  applicableProducts?: string[]
  applicablePlans?: string[]
  
  // Duration - how long discount lasts
  duration?: PromoCodeDuration
  durationInMonths?: number             // Required if duration = 'repeating'
}

/**
 * Promo code validation result
 */
export interface PromoCodeValidationResult {
  isValid: boolean
  promoCode?: BasePromoCode
  error?: string
  errorCode?: 
    | 'NOT_FOUND' 
    | 'EXPIRED' 
    | 'INACTIVE' 
    | 'DEPLETED' 
    | 'MIN_PURCHASE' 
    | 'NOT_APPLICABLE' 
    | 'USER_LIMIT'
    | 'MAX_DISCOUNT_EXCEEDED'
  discount?: {
    amount: number                      // Calculated discount in cents
    type: PromoCodeDiscountType
    appliedTo: string[]                 // IDs of items discount was applied to
  }
}

/**
 * Applied promo code record
 */
export interface AppliedPromoCode {
  code: string
  promoCodeId: string
  discountAmount: number
  discountType: PromoCodeDiscountType
  appliedAt: Date
}

/**
 * Helper to derive computed status from base fields
 */
export function getPromoCodeStatus(promo: BasePromoCode): 'active' | 'inactive' | 'expired' | 'depleted' {
  if (!promo.isActive) return 'inactive'
  
  if (promo.expiresAt && promo.expiresAt < new Date()) {
    return 'expired'
  }
  
  if (promo.maxRedemptions && promo.currentRedemptions >= promo.maxRedemptions) {
    return 'depleted'
  }
  
  return 'active'
}

/**
 * Helper to check if promo code is currently usable
 */
export function isPromoCodeUsable(promo: BasePromoCode): boolean {
  const status = getPromoCodeStatus(promo)
  return status === 'active'
}

/**
 * Helper to calculate discount amount
 */
export function calculatePromoDiscount(
  promo: BasePromoCode,
  subtotal: number
): number {
  let discount = 0
  
  // Check minimum purchase amount
  if (promo.minPurchaseAmount && subtotal < promo.minPurchaseAmount) {
    return 0
  }
  
  // Calculate discount based on type
  switch (promo.discountType) {
    case 'percentage':
      discount = Math.round((subtotal * promo.discountValue) / 100)
      break
    case 'fixed_amount':
      discount = promo.discountValue
      break
    case 'bogo':
    case 'free_tickets':
    case 'free_shipping':
    case 'free_trial':
      // These require custom logic based on cart items
      return 0
  }
  
  // Apply maximum discount cap if set
  if (promo.maxDiscountAmount && discount > promo.maxDiscountAmount) {
    discount = promo.maxDiscountAmount
  }
  
  // Discount cannot exceed subtotal
  return Math.min(discount, subtotal)
}

















