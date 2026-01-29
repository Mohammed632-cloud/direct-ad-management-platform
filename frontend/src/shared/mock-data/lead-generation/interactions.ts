// Interaction interface matching the interactions table
export interface Interaction {
  id: string
  user_id: string
  action_date: Date
  action_type: 'CAMPAIGN_SENT' | 'EMAIL_OPEN' | 'EMAIL_CLICK' | 'PAGE_VIEW' | 'FORM_SUBMISSION' | 'WEBINAR_REGISTRATION' | 'DEMO_SCHEDULED' | 'DEMO_ATTENDED'
  description?: string
  url?: string
  lead: 'YES' | 'NO'
  source: 'ORGANIC_SEARCH' | 'PAID_SEARCH' | 'SOCIAL_MEDIA' | 'EMAIL_CAMPAIGN' | 'WEBINAR' | 'CONTENT_DOWNLOAD' | 'REFERRAL' | 'DIRECT'
  referrer_or_campaign_name?: string
  created_at: Date
}

// Legacy interface for backward compatibility
export interface LegacyInteraction {
  id: string
  leadId: string
  type: string
  data?: any
  timestamp: Date
  createdAt: Date
}

import { mockLeads } from './leads'

// Mock interactions data organized by lead ID (comprehensive for leads 1–10)
const staticMockInteractions: Record<string, Interaction[]> = {
  'lead-1': [
    {
      id: '1',
      leadId: 'lead-1',
      type: 'website_visit',
      data: { url: '/products/enterprise' },
      timestamp: new Date('2023-09-15T10:30:00'),
      createdAt: new Date('2023-09-15T10:30:00')
    },
    {
      id: '2',
      leadId: 'lead-1',
      type: 'form_fill',
      data: { formType: 'Contact Us', fields: { message: 'Interested in enterprise plan' } },
      timestamp: new Date('2023-09-15T10:45:00'),
      createdAt: new Date('2023-09-15T10:45:00')
    },
    {
      id: '3',
      leadId: 'lead-1',
      type: 'email_open',
      data: { emailId: 'welcome-email', subject: 'Welcome to MM Reporting Suite' },
      timestamp: new Date('2023-09-16T09:15:00'),
      createdAt: new Date('2023-09-16T09:15:00')
    },
    {
      id: '4',
      leadId: 'lead-1',
      type: 'call',
      data: { duration: '15 minutes', description: 'Discussed enterprise features and pricing' },
      timestamp: new Date('2023-09-17T14:00:00'),
      createdAt: new Date('2023-09-17T14:00:00')
    },
    {
      id: '12',
      leadId: 'lead-1',
      type: 'email_click',
      data: { emailId: 'follow-up', link: '/pricing/enterprise' },
      timestamp: new Date('2023-09-18T10:20:00'),
      createdAt: new Date('2023-09-18T10:20:00')
    },
    {
      id: '13',
      leadId: 'lead-1',
      type: 'note',
      data: { description: 'Decision maker wants ROI details before moving forward' },
      timestamp: new Date('2023-09-19T09:00:00'),
      createdAt: new Date('2023-09-19T09:00:00')
    },
    {
      id: '14',
      leadId: 'lead-1',
      type: 'meeting',
      data: { duration: '45 minutes', description: 'Discovery call with procurement and marketing' },
      timestamp: new Date('2023-09-20T13:30:00'),
      createdAt: new Date('2023-09-20T13:30:00')
    },
    {
      id: '15',
      leadId: 'lead-1',
      type: 'call',
      data: { duration: '10 minutes', description: 'Scheduled next demo; sent calendar invite' },
      timestamp: new Date('2023-09-21T16:00:00'),
      createdAt: new Date('2023-09-21T16:00:00')
    }
  ],
  'lead-2': [
    {
      id: '5',
      leadId: 'lead-2',
      type: 'website_visit',
      data: { url: '/pricing' },
      timestamp: new Date('2023-09-10T16:20:00'),
      createdAt: new Date('2023-09-10T16:20:00')
    },
    {
      id: '6',
      leadId: 'lead-2',
      type: 'email_click',
      data: { emailId: 'promo-email', link: '/special-offer' },
      timestamp: new Date('2023-09-12T11:05:00'),
      createdAt: new Date('2023-09-12T11:05:00')
    },
    {
      id: '16',
      leadId: 'lead-2',
      type: 'form_fill',
      data: { formType: 'Webinar Registration', fields: { topic: 'Lead Gen 101' } },
      timestamp: new Date('2023-09-12T12:00:00'),
      createdAt: new Date('2023-09-12T12:00:00')
    },
    {
      id: '17',
      leadId: 'lead-2',
      type: 'call',
      data: { duration: '8 minutes', description: 'Confirmed attendance and shared agenda' },
      timestamp: new Date('2023-09-13T09:40:00'),
      createdAt: new Date('2023-09-13T09:40:00')
    },
    {
      id: '18',
      leadId: 'lead-2',
      type: 'website_visit',
      data: { url: '/resources/case-studies' },
      timestamp: new Date('2023-09-14T17:10:00'),
      createdAt: new Date('2023-09-14T17:10:00')
    },
    {
      id: '19',
      leadId: 'lead-2',
      type: 'meeting',
      data: { duration: '30 minutes', description: 'Post-webinar Q&A session' },
      timestamp: new Date('2023-09-15T15:30:00'),
      createdAt: new Date('2023-09-15T15:30:00')
    }
  ],
  'lead-3': [
    {
      id: '7',
      leadId: 'lead-3',
      type: 'note',
      data: { description: 'Lead expressed interest in analytics features' },
      timestamp: new Date('2023-09-14T13:45:00'),
      createdAt: new Date('2023-09-14T13:45:00')
    },
    {
      id: '8',
      leadId: 'lead-3',
      type: 'meeting',
      data: { duration: '30 minutes', description: 'Product demo with marketing team' },
      timestamp: new Date('2023-09-18T10:00:00'),
      createdAt: new Date('2023-09-18T10:00:00')
    },
    {
      id: '20',
      leadId: 'lead-3',
      type: 'email_open',
      data: { emailId: 'post-demo', subject: 'Thanks for joining the demo' },
      timestamp: new Date('2023-09-18T12:15:00'),
      createdAt: new Date('2023-09-18T12:15:00')
    },
    {
      id: '21',
      leadId: 'lead-3',
      type: 'email_click',
      data: { emailId: 'post-demo', link: '/pricing/smb' },
      timestamp: new Date('2023-09-18T12:18:00'),
      createdAt: new Date('2023-09-18T12:18:00')
    },
    {
      id: '22',
      leadId: 'lead-3',
      type: 'form_fill',
      data: { formType: 'Contact Sales', fields: { message: 'Need budget-friendly plan' } },
      timestamp: new Date('2023-09-19T09:35:00'),
      createdAt: new Date('2023-09-19T09:35:00')
    },
    {
      id: '23',
      leadId: 'lead-3',
      type: 'call',
      data: { duration: '12 minutes', description: 'Clarified pricing tiers; sent brochure' },
      timestamp: new Date('2023-09-19T16:00:00'),
      createdAt: new Date('2023-09-19T16:00:00')
    }
  ],
  'lead-4': [
    {
      id: '9',
      leadId: 'lead-4',
      type: 'website_visit',
      data: { url: '/blog/marketing-analytics' },
      timestamp: new Date('2023-09-05T09:10:00'),
      createdAt: new Date('2023-09-05T09:10:00')
    },
    {
      id: '10',
      leadId: 'lead-4',
      type: 'form_fill',
      data: { formType: 'Webinar Registration', fields: { webinarId: 'analytics-101' } },
      timestamp: new Date('2023-09-05T09:15:00'),
      createdAt: new Date('2023-09-05T09:15:00')
    },
    {
      id: '11',
      leadId: 'lead-4',
      type: 'email_open',
      data: { emailId: 'webinar-confirmation', subject: 'Your Webinar Registration Confirmation' },
      timestamp: new Date('2023-09-05T09:20:00'),
      createdAt: new Date('2023-09-05T09:20:00')
    },
    {
      id: '24',
      leadId: 'lead-4',
      type: 'note',
      data: { description: 'Interested in cross-team analytics; needs SSO support' },
      timestamp: new Date('2023-09-06T11:45:00'),
      createdAt: new Date('2023-09-06T11:45:00')
    },
    {
      id: '25',
      leadId: 'lead-4',
      type: 'meeting',
      data: { duration: '60 minutes', description: 'Technical deep-dive and SSO requirements' },
      timestamp: new Date('2023-09-08T15:00:00'),
      createdAt: new Date('2023-09-08T15:00:00')
    },
    {
      id: '26',
      leadId: 'lead-4',
      type: 'call',
      data: { duration: '20 minutes', description: 'Confirmed pilot timeline and access' },
      timestamp: new Date('2023-09-09T10:15:00'),
      createdAt: new Date('2023-09-09T10:15:00')
    }
  ],
  'lead-5': [
    {
      id: '27',
      leadId: 'lead-5',
      type: 'website_visit',
      data: { url: '/enterprise-demo' },
      timestamp: new Date('2024-02-15T10:00:00'),
      createdAt: new Date('2024-02-15T10:00:00')
    },
    {
      id: '28',
      leadId: 'lead-5',
      type: 'form_fill',
      data: { formType: 'Demo Request', fields: { teamSize: '100+', timeline: 'Q2' } },
      timestamp: new Date('2024-02-15T10:10:00'),
      createdAt: new Date('2024-02-15T10:10:00')
    },
    {
      id: '29',
      leadId: 'lead-5',
      type: 'email_open',
      data: { emailId: 'demo-confirmation', subject: 'Your Demo is Confirmed' },
      timestamp: new Date('2024-02-15T10:20:00'),
      createdAt: new Date('2024-02-15T10:20:00')
    },
    {
      id: '30',
      leadId: 'lead-5',
      type: 'meeting',
      data: { duration: '30 minutes', description: 'Initial demo and stakeholder intro' },
      timestamp: new Date('2024-02-16T09:00:00'),
      createdAt: new Date('2024-02-16T09:00:00')
    },
    {
      id: '31',
      leadId: 'lead-5',
      type: 'note',
      data: { description: 'High intent; needs integration with existing CRM' },
      timestamp: new Date('2024-02-16T12:30:00'),
      createdAt: new Date('2024-02-16T12:30:00')
    },
    {
      id: '32',
      leadId: 'lead-5',
      type: 'call',
      data: { duration: '18 minutes', description: 'Discussed API limits and sandbox' },
      timestamp: new Date('2024-02-17T11:15:00'),
      createdAt: new Date('2024-02-17T11:15:00')
    }
  ],
  'lead-6': [
    {
      id: '33',
      leadId: 'lead-6',
      type: 'website_visit',
      data: { url: '/webinar/product' },
      timestamp: new Date('2024-02-20T08:45:00'),
      createdAt: new Date('2024-02-20T08:45:00')
    },
    {
      id: '34',
      leadId: 'lead-6',
      type: 'form_fill',
      data: { formType: 'Webinar Registration', fields: { session: 'AM' } },
      timestamp: new Date('2024-02-20T09:00:00'),
      createdAt: new Date('2024-02-20T09:00:00')
    },
    {
      id: '35',
      leadId: 'lead-6',
      type: 'email_open',
      data: { emailId: 'webinar-confirmation', subject: 'Thanks for registering' },
      timestamp: new Date('2024-02-20T09:15:00'),
      createdAt: new Date('2024-02-20T09:15:00')
    },
    {
      id: '36',
      leadId: 'lead-6',
      type: 'email_click',
      data: { emailId: 'webinar-confirmation', link: '/resources/slides' },
      timestamp: new Date('2024-02-20T09:18:00'),
      createdAt: new Date('2024-02-20T09:18:00')
    },
    {
      id: '37',
      leadId: 'lead-6',
      type: 'note',
      data: { description: 'Interested in AI features; moderate budget' },
      timestamp: new Date('2024-02-21T14:10:00'),
      createdAt: new Date('2024-02-21T14:10:00')
    },
    {
      id: '38',
      leadId: 'lead-6',
      type: 'call',
      data: { duration: '9 minutes', description: 'Scheduled live demo; identified stakeholders' },
      timestamp: new Date('2024-02-22T10:00:00'),
      createdAt: new Date('2024-02-22T10:00:00')
    }
  ],
  'lead-7': [
    {
      id: '39',
      leadId: 'lead-7',
      type: 'website_visit',
      data: { url: '/insights' },
      timestamp: new Date('2024-03-01T08:10:00'),
      createdAt: new Date('2024-03-01T08:10:00')
    },
    {
      id: '40',
      leadId: 'lead-7',
      type: 'form_fill',
      data: { formType: 'Blog Subscription', fields: { frequency: 'Weekly' } },
      timestamp: new Date('2024-03-01T08:12:00'),
      createdAt: new Date('2024-03-01T08:12:00')
    },
    {
      id: '41',
      leadId: 'lead-7',
      type: 'email_open',
      data: { emailId: 'welcome-series-1', subject: 'Welcome to our newsletter' },
      timestamp: new Date('2024-03-01T09:00:00'),
      createdAt: new Date('2024-03-01T09:00:00')
    },
    {
      id: '42',
      leadId: 'lead-7',
      type: 'email_click',
      data: { emailId: 'welcome-series-1', link: '/blog/top-10' },
      timestamp: new Date('2024-03-01T09:05:00'),
      createdAt: new Date('2024-03-01T09:05:00')
    },
    {
      id: '43',
      leadId: 'lead-7',
      type: 'note',
      data: { description: 'Early-stage interest; nurtured via content series' },
      timestamp: new Date('2024-03-02T10:30:00'),
      createdAt: new Date('2024-03-02T10:30:00')
    },
    {
      id: '44',
      leadId: 'lead-7',
      type: 'call',
      data: { duration: '6 minutes', description: 'Brief intro; suggested webinar attendance' },
      timestamp: new Date('2024-03-03T11:45:00'),
      createdAt: new Date('2024-03-03T11:45:00')
    }
  ],
  'lead-8': [
    {
      id: '45',
      leadId: 'lead-8',
      type: 'website_visit',
      data: { url: '/success-stories' },
      timestamp: new Date('2024-03-05T10:00:00'),
      createdAt: new Date('2024-03-05T10:00:00')
    },
    {
      id: '46',
      leadId: 'lead-8',
      type: 'form_fill',
      data: { formType: 'Case Study Download', fields: { industry: 'Retail' } },
      timestamp: new Date('2024-03-05T10:05:00'),
      createdAt: new Date('2024-03-05T10:05:00')
    },
    {
      id: '47',
      leadId: 'lead-8',
      type: 'email_open',
      data: { emailId: 'case-study', subject: 'Retail ROI case studies' },
      timestamp: new Date('2024-03-05T10:20:00'),
      createdAt: new Date('2024-03-05T10:20:00')
    },
    {
      id: '48',
      leadId: 'lead-8',
      type: 'meeting',
      data: { duration: '40 minutes', description: 'Retail-focused demo with merchandising team' },
      timestamp: new Date('2024-03-06T14:00:00'),
      createdAt: new Date('2024-03-06T14:00:00')
    },
    {
      id: '49',
      leadId: 'lead-8',
      type: 'note',
      data: { description: 'Needs multi-location reporting and store-level KPIs' },
      timestamp: new Date('2024-03-06T16:30:00'),
      createdAt: new Date('2024-03-06T16:30:00')
    },
    {
      id: '50',
      leadId: 'lead-8',
      type: 'call',
      data: { duration: '14 minutes', description: 'Aligned on trial scope; sent NDA' },
      timestamp: new Date('2024-03-07T09:30:00'),
      createdAt: new Date('2024-03-07T09:30:00')
    }
  ],
  'lead-9': [
    {
      id: '51',
      leadId: 'lead-9',
      type: 'website_visit',
      data: { url: '/smb-demo' },
      timestamp: new Date('2024-03-12T08:20:00'),
      createdAt: new Date('2024-03-12T08:20:00')
    },
    {
      id: '52',
      leadId: 'lead-9',
      type: 'form_fill',
      data: { formType: 'Demo Request', fields: { teamSize: '25', intent: 'Evaluate' } },
      timestamp: new Date('2024-03-12T08:25:00'),
      createdAt: new Date('2024-03-12T08:25:00')
    },
    {
      id: '53',
      leadId: 'lead-9',
      type: 'email_open',
      data: { emailId: 'demo-confirmation', subject: 'SMB Demo Details' },
      timestamp: new Date('2024-03-12T09:00:00'),
      createdAt: new Date('2024-03-12T09:00:00')
    },
    {
      id: '54',
      leadId: 'lead-9',
      type: 'email_click',
      data: { emailId: 'demo-confirmation', link: '/resources/faq' },
      timestamp: new Date('2024-03-12T09:05:00'),
      createdAt: new Date('2024-03-12T09:05:00')
    },
    {
      id: '55',
      leadId: 'lead-9',
      type: 'meeting',
      data: { duration: '35 minutes', description: 'SMB demo and Q&A' },
      timestamp: new Date('2024-03-13T11:00:00'),
      createdAt: new Date('2024-03-13T11:00:00')
    },
    {
      id: '56',
      leadId: 'lead-9',
      type: 'note',
      data: { description: 'Needs simple onboarding and limited customizations' },
      timestamp: new Date('2024-03-13T12:30:00'),
      createdAt: new Date('2024-03-13T12:30:00')
    }
  ],
  'lead-10': [
    {
      id: '57',
      leadId: 'lead-10',
      type: 'website_visit',
      data: { url: '/webinar/ai' },
      timestamp: new Date('2024-03-18T07:50:00'),
      createdAt: new Date('2024-03-18T07:50:00')
    },
    {
      id: '58',
      leadId: 'lead-10',
      type: 'form_fill',
      data: { formType: 'Webinar Registration', fields: { interest: 'AI Analytics' } },
      timestamp: new Date('2024-03-18T08:00:00'),
      createdAt: new Date('2024-03-18T08:00:00')
    },
    {
      id: '59',
      leadId: 'lead-10',
      type: 'email_open',
      data: { emailId: 'webinar-reminder', subject: 'Reminder: AI Webinar' },
      timestamp: new Date('2024-03-18T08:15:00'),
      createdAt: new Date('2024-03-18T08:15:00')
    },
    {
      id: '60',
      leadId: 'lead-10',
      type: 'email_click',
      data: { emailId: 'webinar-reminder', link: '/resources/ai-slides' },
      timestamp: new Date('2024-03-18T08:18:00'),
      createdAt: new Date('2024-03-18T08:18:00')
    },
    {
      id: '61',
      leadId: 'lead-10',
      type: 'meeting',
      data: { duration: '50 minutes', description: 'AI use-cases discussion with data team' },
      timestamp: new Date('2024-03-19T10:00:00'),
      createdAt: new Date('2024-03-19T10:00:00')
    },
    {
      id: '62',
      leadId: 'lead-10',
      type: 'call',
      data: { duration: '7 minutes', description: 'Planned next steps and pilot goals' },
      timestamp: new Date('2024-03-19T11:20:00'),
      createdAt: new Date('2024-03-19T11:20:00')
    }
  ]
};

// Generate comprehensive interactions timelines for all leads
function generateInteractionsForLead(leadId: string, submissionDate: Date, isOpportunity: boolean): Interaction[] {
  const base = new Date(submissionDate.getTime())
  const addDays = (d: number) => new Date(base.getTime() + d * 24 * 60 * 60 * 1000)

  const interactions: Interaction[] = []
  const idPrefix = `${leadId}-`

  // Always present basic journey
  interactions.push({
    id: idPrefix + 'wv',
    leadId,
    type: 'website_visit',
    data: { url: '/pricing' },
    timestamp: addDays(0),
    createdAt: addDays(0),
  })
  interactions.push({
    id: idPrefix + 'ff',
    leadId,
    type: 'form_fill',
    data: { formType: 'Contact Sales', fields: { message: 'Interested in product features' } },
    timestamp: addDays(1),
    createdAt: addDays(1),
  })
  interactions.push({
    id: idPrefix + 'eo',
    leadId,
    type: 'email_open',
    data: { emailId: 'welcome', subject: 'Welcome to MM Reporting Suite' },
    timestamp: addDays(2),
    createdAt: addDays(2),
  })

  // If an opportunity, enrich timeline with deeper engagement
  if (isOpportunity) {
    interactions.push({
      id: idPrefix + 'ec',
      leadId,
      type: 'email_click',
      data: { emailId: 'welcome', link: '/resources/case-studies' },
      timestamp: addDays(2),
      createdAt: addDays(2),
    })
    interactions.push({
      id: idPrefix + 'meet',
      leadId,
      type: 'meeting',
      data: { duration: '45 minutes', description: 'Discovery and requirements gathering' },
      timestamp: addDays(5),
      createdAt: addDays(5),
    })
    interactions.push({
      id: idPrefix + 'call',
      leadId,
      type: 'call',
      data: { duration: '15 minutes', description: 'Follow-up on action items' },
      timestamp: addDays(6),
      createdAt: addDays(6),
    })
    interactions.push({
      id: idPrefix + 'note',
      leadId,
      type: 'note',
      data: { description: 'High intent; budget confirmed' },
      timestamp: addDays(7),
      createdAt: addDays(7),
    })
  } else {
    interactions.push({
      id: idPrefix + 'note',
      leadId,
      type: 'note',
      data: { description: 'Early-stage; continue nurture via newsletter' },
      timestamp: addDays(3),
      createdAt: addDays(3),
    })
  }

  return interactions
}

// Build generated interactions for all leads not covered in static map
const generatedInteractionsEntries: [string, Interaction[]][] = mockLeads.map((lead) => {
  const key = lead.id // keys in interactions are exact ids like in leads
  const existing = (staticMockInteractions as any)[key] || (staticMockInteractions as any)[`lead-${key}`]
  if (existing) {
    return [key, existing]
  }
  return [key, generateInteractionsForLead(lead.id, lead.submissionDate, lead.isOpportunity)]
})

export const mockInteractions: Record<string, Interaction[]> = Object.fromEntries([
  ...Object.entries(staticMockInteractions),
  ...generatedInteractionsEntries,
])