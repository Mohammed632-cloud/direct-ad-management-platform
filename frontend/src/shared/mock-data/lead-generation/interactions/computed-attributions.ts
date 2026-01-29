/**
 * Computed Attribution Data
 * Pre-calculated multi-touch attribution for opportunities
 */

import { ComputedAttribution } from './types'

export const mockComputedAttributions: ComputedAttribution[] = [
  // HVB_OPP_001 - Enterprise Platform Implementation
  {
    opportunityId: 'HVB_OPP_001',
    leadId: 'LEAD_001',
    model: 'W_SHAPED',
    confidence: 0.92,
    primarySource: 'Organic Search + Webinar + Direct',
    attributions: [
      {
        source: 'Organic Search',
        weight: 0.30,
        touchpoints: ['TP_001_1', 'TP_001_2'],
        reasoning: 'First touch - Initial discovery and content download'
      },
      {
        source: 'Webinar',
        weight: 0.40,
        touchpoints: ['TP_001_4'],
        reasoning: 'Middle touch - Key engagement point, high-intent action'
      },
      {
        source: 'Direct',
        weight: 0.30,
        touchpoints: ['TP_001_5', 'TP_001_6', 'TP_001_7'],
        reasoning: 'Last touch - Demo request, meeting, and proposal led to close'
      }
    ]
  },

  // HVB_OPP_002 - Strategic Partnership Deal
  {
    opportunityId: 'HVB_OPP_002',
    leadId: 'LEAD_002',
    model: 'U_SHAPED',
    confidence: 0.88,
    primarySource: 'Trade Show + Referral',
    attributions: [
      {
        source: 'Trade Show - Tech Summit 2023',
        weight: 0.40,
        touchpoints: ['TP_002_1', 'TP_002_2'],
        reasoning: 'First touch - Initial relationship building at trade show'
      },
      {
        source: 'Referral',
        weight: 0.40,
        touchpoints: ['TP_002_3', 'TP_002_4', 'TP_002_5'],
        reasoning: 'Last touch - Customer referral led to meeting and close'
      },
      {
        source: 'Trade Show - Tech Summit 2023',
        weight: 0.20,
        touchpoints: ['TP_002_2'],
        reasoning: 'Middle touch - Follow-up maintained relationship'
      }
    ]
  },

  // HVB_OPP_003 - Multi-Year Enterprise Contract
  {
    opportunityId: 'HVB_OPP_003',
    leadId: 'LEAD_003',
    model: 'TIME_DECAY',
    confidence: 0.95,
    primarySource: 'Paid Search + Direct',
    attributions: [
      {
        source: 'Paid Search',
        weight: 0.25,
        touchpoints: ['TP_003_1', 'TP_003_2'],
        reasoning: 'First touch - Google Ads led to landing page form submission'
      },
      {
        source: 'Email Campaign',
        weight: 0.10,
        touchpoints: ['TP_003_3'],
        reasoning: 'Early nurture - Email engagement maintained interest'
      },
      {
        source: 'Direct',
        weight: 0.65,
        touchpoints: ['TP_003_4', 'TP_003_5', 'TP_003_6', 'TP_003_7'],
        reasoning: 'Last touches - Demo, meetings, and proposal drove decision (time-decay weighted)'
      }
    ]
  }
]
