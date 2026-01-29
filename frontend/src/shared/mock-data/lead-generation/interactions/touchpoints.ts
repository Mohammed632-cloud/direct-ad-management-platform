/**
 * Mock Touchpoint Data for Multi-Touch Attribution
 * Sample customer journey data for leads that converted to opportunities
 */

import { Touchpoint } from './types'

export const mockTouchpoints: Touchpoint[] = [
  // Lead LEAD_001 - Enterprise Platform Implementation (HVB_OPP_001)
  // Journey: Organic Search → Content Download → Webinar → Demo → Meeting → Won
  {
    id: 'TP_001_1',
    leadId: 'LEAD_001',
    type: 'PAGE_VISIT',
    source: 'Organic Search',
    timestamp: new Date('2024-01-02T10:30:00Z'),
    metadata: {
      pageUrl: '/solutions/enterprise',
      notes: 'Initial discovery via Google search for "enterprise CRM solutions"'
    }
  },
  {
    id: 'TP_001_2',
    leadId: 'LEAD_001',
    type: 'CONTENT_DOWNLOAD',
    source: 'Organic Search',
    timestamp: new Date('2024-01-02T10:45:00Z'),
    metadata: {
      formName: 'Enterprise Guide Download',
      notes: 'Downloaded "Enterprise Implementation Best Practices" whitepaper'
    }
  },
  {
    id: 'TP_001_3',
    leadId: 'LEAD_001',
    type: 'EMAIL_OPEN',
    source: 'Email Campaign',
    timestamp: new Date('2024-01-03T09:15:00Z'),
    metadata: {
      emailSubject: 'Your Enterprise Guide + Next Steps'
    }
  },
  {
    id: 'TP_001_4',
    leadId: 'LEAD_001',
    type: 'WEBINAR_ATTENDANCE',
    source: 'Webinar',
    timestamp: new Date('2024-01-05T14:00:00Z'),
    metadata: {
      eventName: 'Enterprise Platform Deep Dive',
      duration: 60,
      notes: 'Attended full webinar, asked questions about scalability'
    }
  },
  {
    id: 'TP_001_5',
    leadId: 'LEAD_001',
    type: 'DEMO_REQUEST',
    source: 'Direct',
    timestamp: new Date('2024-01-06T11:20:00Z'),
    metadata: {
      formName: 'Request Demo',
      notes: 'Requested personalized demo for 500+ user deployment'
    }
  },
  {
    id: 'TP_001_6',
    leadId: 'LEAD_001',
    type: 'MEETING',
    source: 'Direct',
    timestamp: new Date('2024-01-10T15:00:00Z'),
    metadata: {
      repName: 'Sarah Johnson',
      duration: 90,
      outcome: 'Very interested, discussed custom integration needs',
      notes: 'CEO attended, strong buying signals'
    }
  },
  {
    id: 'TP_001_7',
    leadId: 'LEAD_001',
    type: 'PROPOSAL_SENT',
    source: 'Direct',
    timestamp: new Date('2024-01-15T10:00:00Z'),
    metadata: {
      repName: 'Sarah Johnson',
      notes: 'Sent comprehensive proposal with custom pricing'
    }
  },

  // Lead LEAD_002 - Strategic Partnership Deal (HVB_OPP_002)
  // Journey: Trade Show → Follow-up → Meeting → Referral → Demo → Won
  {
    id: 'TP_002_1',
    leadId: 'LEAD_002',
    type: 'TRADE_SHOW',
    source: 'Trade Show - Tech Summit 2023',
    timestamp: new Date('2023-08-15T13:30:00Z'),
    metadata: {
      eventName: 'Tech Summit 2023',
      repName: 'Mike Chen',
      notes: 'Met at booth, discussed partnership opportunities'
    }
  },
  {
    id: 'TP_002_2',
    leadId: 'LEAD_002',
    type: 'FOLLOW_UP',
    source: 'Trade Show - Tech Summit 2023',
    timestamp: new Date('2023-08-17T10:00:00Z'),
    metadata: {
      repName: 'Mike Chen',
      notes: 'Follow-up email after trade show'
    }
  },
  {
    id: 'TP_002_3',
    leadId: 'LEAD_002',
    type: 'MEETING',
    source: 'Referral',
    timestamp: new Date('2023-08-22T14:00:00Z'),
    metadata: {
      repName: 'Mike Chen',
      duration: 60,
      notes: 'Referred by existing customer, discussed strategic partnership'
    }
  },
  {
    id: 'TP_002_4',
    leadId: 'LEAD_002',
    type: 'DEMO_REQUEST',
    source: 'Referral',
    timestamp: new Date('2023-08-25T09:30:00Z'),
    metadata: {
      notes: 'Requested demo of partnership integration capabilities'
    }
  },
  {
    id: 'TP_002_5',
    leadId: 'LEAD_002',
    type: 'PROPOSAL_SENT',
    source: 'Referral',
    timestamp: new Date('2023-09-01T11:00:00Z'),
    metadata: {
      repName: 'Mike Chen',
      notes: 'Partnership proposal with revenue sharing model'
    }
  },

  // Lead LEAD_003 - Multi-Year Enterprise Contract (HVB_OPP_003)
  // Journey: Paid Search → Landing Page → Email → Demo → Multiple Meetings → Won
  {
    id: 'TP_003_1',
    leadId: 'LEAD_003',
    type: 'PAGE_VISIT',
    source: 'Paid Search',
    timestamp: new Date('2022-06-10T16:20:00Z'),
    metadata: {
      pageUrl: '/enterprise-solutions',
      notes: 'Arrived via Google Ads campaign for "enterprise software"'
    }
  },
  {
    id: 'TP_003_2',
    leadId: 'LEAD_003',
    type: 'LANDING_PAGE_FORM',
    source: 'Paid Search',
    timestamp: new Date('2022-06-10T16:35:00Z'),
    metadata: {
      formName: 'Enterprise Contact Form',
      notes: 'Submitted form requesting information for 1000+ users'
    }
  },
  {
    id: 'TP_003_3',
    leadId: 'LEAD_003',
    type: 'EMAIL_CLICK',
    source: 'Email Campaign',
    timestamp: new Date('2022-06-11T10:15:00Z'),
    metadata: {
      emailSubject: 'Enterprise Solutions for International Corp'
    }
  },
  {
    id: 'TP_003_4',
    leadId: 'LEAD_003',
    type: 'DEMO_REQUEST',
    source: 'Direct',
    timestamp: new Date('2022-06-12T14:00:00Z'),
    metadata: {
      notes: 'Requested comprehensive demo with IT team'
    }
  },
  {
    id: 'TP_003_5',
    leadId: 'LEAD_003',
    type: 'MEETING',
    source: 'Direct',
    timestamp: new Date('2022-06-16T10:00:00Z'),
    metadata: {
      repName: 'Lisa Rodriguez',
      duration: 120,
      outcome: 'Positive, need to involve procurement',
      notes: 'First meeting with IT Director and CTO'
    }
  },
  {
    id: 'TP_003_6',
    leadId: 'LEAD_003',
    type: 'MEETING',
    source: 'Direct',
    timestamp: new Date('2022-06-20T15:00:00Z'),
    metadata: {
      repName: 'Lisa Rodriguez',
      duration: 90,
      outcome: 'Discussed pricing and contract terms',
      notes: 'CEO joined, strong interest in multi-year deal'
    }
  },
  {
    id: 'TP_003_7',
    leadId: 'LEAD_003',
    type: 'PROPOSAL_SENT',
    source: 'Direct',
    timestamp: new Date('2022-06-22T09:00:00Z'),
    metadata: {
      repName: 'Lisa Rodriguez',
      notes: 'Multi-year enterprise proposal with volume discounts'
    }
  }
]
