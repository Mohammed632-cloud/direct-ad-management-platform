/**
 * Attribution Weights Configuration
 * Defines the importance/weight of each touchpoint type
 */

import { AttributionWeight, TouchpointType } from './types'

export const ATTRIBUTION_WEIGHTS: Record<TouchpointType, number> = {
  // High-intent actions (highest weight)
  'DEMO_REQUEST': 0.95,
  'PROPOSAL_SENT': 0.90,
  'MEETING': 0.85,
  'SALES_CALL': 0.80,
  
  // Medium-intent actions
  'LANDING_PAGE_FORM': 0.75,
  'TRADE_SHOW': 0.70,
  'WEBINAR_ATTENDANCE': 0.65,
  'CONTENT_DOWNLOAD': 0.60,
  
  // Lower-intent actions
  'EMAIL_CLICK': 0.45,
  'FOLLOW_UP': 0.40,
  'EMAIL_OPEN': 0.30,
  'PAGE_VISIT': 0.25,
}

export const ATTRIBUTION_WEIGHT_DETAILS: AttributionWeight[] = [
  {
    touchpointType: 'DEMO_REQUEST',
    weight: 0.95,
    description: 'High-intent action showing strong purchase interest'
  },
  {
    touchpointType: 'PROPOSAL_SENT',
    weight: 0.90,
    description: 'Direct sales engagement with formal proposal'
  },
  {
    touchpointType: 'MEETING',
    weight: 0.85,
    description: 'Face-to-face or virtual meeting with sales team'
  },
  {
    touchpointType: 'SALES_CALL',
    weight: 0.80,
    description: 'Direct phone conversation with sales representative'
  },
  {
    touchpointType: 'LANDING_PAGE_FORM',
    weight: 0.75,
    description: 'Lead capture through landing page form submission'
  },
  {
    touchpointType: 'TRADE_SHOW',
    weight: 0.70,
    description: 'In-person interaction at trade show or event'
  },
  {
    touchpointType: 'WEBINAR_ATTENDANCE',
    weight: 0.65,
    description: 'Attended educational webinar or online event'
  },
  {
    touchpointType: 'CONTENT_DOWNLOAD',
    weight: 0.60,
    description: 'Downloaded whitepaper, case study, or other content'
  },
  {
    touchpointType: 'EMAIL_CLICK',
    weight: 0.45,
    description: 'Clicked link in marketing email'
  },
  {
    touchpointType: 'FOLLOW_UP',
    weight: 0.40,
    description: 'Follow-up communication from sales team'
  },
  {
    touchpointType: 'EMAIL_OPEN',
    weight: 0.30,
    description: 'Opened marketing email'
  },
  {
    touchpointType: 'PAGE_VISIT',
    weight: 0.25,
    description: 'Visited website page'
  }
]

/**
 * Position-based weights for different attribution models
 */
export const POSITION_WEIGHTS = {
  // U-Shaped: First and last touches get more credit
  U_SHAPED: {
    first: 0.40,
    last: 0.40,
    middle: 0.20
  },
  
  // W-Shaped: First, middle (opportunity creation), and last get credit
  W_SHAPED: {
    first: 0.30,
    middle: 0.40,
    last: 0.30
  },
  
  // Time Decay: More recent touches get more credit
  TIME_DECAY: {
    halfLife: 7 // days - touches lose half their value every 7 days
  }
}
