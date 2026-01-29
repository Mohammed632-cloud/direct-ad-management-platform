/**
 * Interaction/Touchpoint Types for Multi-Touch Attribution
 */

export type TouchpointType = 
  | 'PAGE_VISIT'
  | 'LANDING_PAGE_FORM'
  | 'TRADE_SHOW'
  | 'EMAIL_OPEN'
  | 'EMAIL_CLICK'
  | 'DEMO_REQUEST'
  | 'WEBINAR_ATTENDANCE'
  | 'CONTENT_DOWNLOAD'
  | 'SALES_CALL'
  | 'MEETING'
  | 'PROPOSAL_SENT'
  | 'FOLLOW_UP'

export interface Touchpoint {
  id: string
  leadId: string
  type: TouchpointType
  source: string // e.g., "Google Ads", "LinkedIn", "Trade Show - Tech Summit 2024"
  timestamp: Date
  metadata?: {
    pageUrl?: string
    formName?: string
    eventName?: string
    emailSubject?: string
    repName?: string
    notes?: string
    duration?: number // in minutes
    outcome?: string
  }
}

export interface LeadJourney {
  leadId: string
  touchpoints: Touchpoint[]
  firstTouch: Touchpoint
  lastTouch: Touchpoint
  totalTouches: number
  journeyDuration: number // in days
}

export interface AttributionWeight {
  touchpointType: TouchpointType
  weight: number // 0-1
  description: string
}

export interface ComputedAttribution {
  opportunityId: string
  leadId: string
  attributions: {
    source: string
    weight: number // 0-1, total should sum to 1
    touchpoints: string[] // touchpoint IDs
    reasoning: string
  }[]
  primarySource: string // Source with highest weight
  confidence: number // 0-1, how confident we are in the attribution
  model: 'LINEAR' | 'TIME_DECAY' | 'U_SHAPED' | 'W_SHAPED' | 'CUSTOM'
}
