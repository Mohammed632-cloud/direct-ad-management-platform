/**
 * High Value Buyer Opportunities
 * Large opportunity amounts (>$150k)
 */

import { Opportunity } from './types'

export const highValueOpportunities: Opportunity[] = [
  {
    id: 'HVB_OPP_001',
    name: 'Enterprise Platform Implementation',
    user_id: 'LEAD_001',
    conversion_id: 'conv_HVB_001',
    company_name: 'Fortune 100 Enterprise',
    contact_name: 'Elizabeth Thompson',
    contact_email: 'elizabeth.thompson@fortune100.com',
    contact_phone: '+1-555-0101',
    amount: 250000,
    probability: 95,
    stage: 'CLOSED_WON',
    status: 'WON',
    assigned_rep: 'Sarah Johnson',
    sales_presenter: 'Mark Stevens',
    lead_type: 'INBOUND',
    source: 'Direct CEO Referral',
    lead_source: 'DIRECT',
    ceo_involvement: true,
    expected_close_date: new Date('2024-02-01'),
    actual_close_date: new Date('2024-01-28'),
    created_at: new Date('2024-01-05T10:00:00Z'),
    updated_at: new Date('2024-01-28T16:30:00Z'),
    notes: 'High-priority enterprise client with multi-year contract potential'
  },
  {
    id: 'HVB_OPP_002',
    name: 'Strategic Partnership Deal',
    user_id: 'LEAD_002',
    conversion_id: 'conv_HVB_002',
    company_name: 'Global Tech Consortium',
    contact_name: 'Robert Chen',
    contact_email: 'robert.chen@globaltechconsortium.com',
    contact_phone: '+1-555-0102',
    amount: 180000,
    probability: 90,
    stage: 'CLOSED_WON',
    status: 'WON',
    assigned_rep: 'Mike Chen',
    sales_presenter: 'Jennifer Walsh',
    lead_type: 'INBOUND',
    source: 'Strategic Partner Referral',
    lead_source: 'REFERRAL',
    ceo_involvement: true,
    expected_close_date: new Date('2023-09-15'),
    actual_close_date: new Date('2023-09-10'),
    created_at: new Date('2023-08-20T09:00:00Z'),
    updated_at: new Date('2023-09-10T14:20:00Z'),
    notes: 'Strategic partnership with long-term growth potential'
  },
  {
    id: 'HVB_OPP_003',
    name: 'Multi-Year Enterprise Contract',
    user_id: 'LEAD_003',
    conversion_id: 'conv_HVB_003',
    company_name: 'International Corp',
    contact_name: 'Jennifer Davis',
    contact_email: 'jennifer.davis@internationalcorp.com',
    contact_phone: '+1-555-0103',
    amount: 320000,
    probability: 100,
    stage: 'CLOSED_WON',
    status: 'WON',
    assigned_rep: 'Lisa Rodriguez',
    sales_presenter: 'Robert Chen',
    lead_type: 'INBOUND',
    source: 'Premium Google Ads',
    lead_source: 'PAID_SEARCH',
    ceo_involvement: true,
    expected_close_date: new Date('2022-07-01'),
    actual_close_date: new Date('2022-06-28'),
    created_at: new Date('2022-06-15T11:00:00Z'),
    updated_at: new Date('2022-06-28T17:45:00Z'),
    notes: 'Multi-year enterprise contract with expansion opportunities'
  }
]
