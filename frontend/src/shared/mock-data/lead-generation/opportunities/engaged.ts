/**
 * Engaged Opportunities
 * Active opportunities with multiple touchpoints ($90k-$150k)
 */

import { Opportunity } from './types'

export const engagedOpportunities: Opportunity[] = [
  {
    id: 'ENG_OPP_001_DEAL',
    name: 'Manufacturing Platform Integration',
    user_id: 'LEAD_007',
    conversion_id: 'conv_ENG_OPP_001',
    company_name: 'Global Manufacturing Corp',
    contact_name: 'Thomas Anderson',
    contact_email: 'thomas.anderson@globalmanufacturing.com',
    contact_phone: '+1-555-0301',
    amount: 95000,
    probability: 75,
    stage: 'PROPOSAL',
    status: 'OPEN',
    assigned_rep: 'Mike Chen',
    sales_presenter: 'Jennifer Walsh',
    lead_type: 'INBOUND',
    source: 'Google Ads Enterprise',
    lead_source: 'PAID_SEARCH',
    ceo_involvement: true,
    expected_close_date: new Date('2024-04-15'),
    created_at: new Date('2024-02-01T09:00:00Z'),
    updated_at: new Date('2024-03-15T11:30:00Z'),
    notes: 'Manufacturing platform integration with multiple stakeholders'
  },
  {
    id: 'ENG_OPP_002_DEAL',
    name: 'Financial Services Transformation',
    user_id: 'ENG_OPP_002',
    conversion_id: 'conv_ENG_OPP_002',
    company_name: 'Financial Services Group',
    contact_name: 'Maria Rodriguez',
    contact_email: 'maria.rodriguez@financialservicesgroup.com',
    contact_phone: '+1-555-0302',
    amount: 140000,
    probability: 80,
    stage: 'NEGOTIATION',
    status: 'OPEN',
    assigned_rep: 'Lisa Rodriguez',
    sales_presenter: 'Robert Chen',
    lead_type: 'INBOUND',
    source: 'Partner Referral',
    lead_source: 'REFERRAL',
    ceo_involvement: true,
    expected_close_date: new Date('2024-03-30'),
    created_at: new Date('2023-12-15T10:30:00Z'),
    updated_at: new Date('2024-03-10T14:20:00Z'),
    notes: 'Financial services digital transformation project'
  },
  {
    id: 'ENG_OPP_003_DEAL',
    name: 'Healthcare Innovation Platform',
    user_id: 'ENG_OPP_003',
    conversion_id: 'conv_ENG_OPP_003',
    company_name: 'Healthcare Innovation Labs',
    contact_name: 'James Wilson',
    contact_email: 'james.wilson@healthcareinnovationlabs.com',
    contact_phone: '+1-555-0303',
    amount: 110000,
    probability: 85,
    stage: 'PROPOSAL',
    status: 'OPEN',
    assigned_rep: 'David Kim',
    sales_presenter: 'Amanda Taylor',
    lead_type: 'INBOUND',
    source: 'Whitepaper Download',
    lead_source: 'CONTENT_DOWNLOAD',
    ceo_involvement: false,
    expected_close_date: new Date('2023-01-20'),
    created_at: new Date('2022-10-10T12:00:00Z'),
    updated_at: new Date('2022-12-15T16:30:00Z'),
    notes: 'Healthcare innovation platform for patient data management'
  }
]
