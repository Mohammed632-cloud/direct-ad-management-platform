/**
 * Opportunity Type Definitions
 * Shared types for all opportunity mock data
 */

export interface Opportunity {
  id: string
  name: string
  user_id: string
  conversion_id?: string
  company_name: string
  contact_name: string
  contact_email: string
  contact_phone?: string
  amount: number
  probability: number
  stage: 'PROSPECTING' | 'QUALIFICATION' | 'PROPOSAL' | 'NEGOTIATION' | 'CLOSED_WON' | 'CLOSED_LOST'
  status: 'OPEN' | 'WON' | 'LOST' | 'CANCELLED'
  assigned_rep: string
  sales_presenter: string
  lead_type: 'INBOUND' | 'OUTBOUND'
  source: string
  lead_source: 'ORGANIC_SEARCH' | 'PAID_SEARCH' | 'SOCIAL_MEDIA' | 'EMAIL_CAMPAIGN' | 'WEBINAR' | 'CONTENT_DOWNLOAD' | 'REFERRAL' | 'DIRECT'
  ceo_involvement: boolean
  expected_close_date: Date
  actual_close_date?: Date
  created_at: Date
  updated_at: Date
  notes?: string
}

export type OpportunityStage = Opportunity['stage']
export type OpportunityStatus = Opportunity['status']
export type LeadType = Opportunity['lead_type']
export type LeadSource = Opportunity['lead_source']
