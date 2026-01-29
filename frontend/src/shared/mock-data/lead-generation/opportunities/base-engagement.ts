/**
 * Base Engagement Opportunities
 * Small opportunity amounts ($10k-$30k)
 */

import { Opportunity } from './types'

export const baseEngagementOpportunities: Opportunity[] = [
  {
    id: 'BASE_OPP_001',
    name: 'Basic Package Implementation',
    user_id: 'LEAD_004',
    conversion_id: 'conv_BASE_001',
    company_name: 'Small Business Solutions',
    contact_name: 'Michael Johnson',
    contact_email: 'michael.johnson@smallbusinesssolutions.com',
    contact_phone: '+1-555-0201',
    amount: 25000,
    probability: 100,
    stage: 'CLOSED_WON',
    status: 'WON',
    assigned_rep: 'David Kim',
    sales_presenter: 'Amanda Taylor',
    lead_type: 'INBOUND',
    source: 'Google Organic Search',
    lead_source: 'ORGANIC_SEARCH',
    ceo_involvement: false,
    expected_close_date: new Date('2024-02-15'),
    actual_close_date: new Date('2024-02-10'),
    created_at: new Date('2024-01-20T13:00:00Z'),
    updated_at: new Date('2024-02-10T10:30:00Z'),
    notes: 'Small business looking for basic implementation'
  },
  {
    id: 'BASE_OPP_002',
    name: 'Support Package Upgrade',
    user_id: 'LEAD_005',
    conversion_id: 'conv_BASE_002',
    company_name: 'Local Services LLC',
    contact_name: 'Sarah Williams',
    contact_email: 'sarah.williams@localservicesllc.com',
    contact_phone: '+1-555-0202',
    amount: 18000,
    probability: 100,
    stage: 'CLOSED_WON',
    status: 'WON',
    assigned_rep: 'Emily Davis',
    sales_presenter: 'Michael Brown',
    lead_type: 'INBOUND',
    source: 'Direct Support Contact',
    lead_source: 'DIRECT',
    ceo_involvement: false,
    expected_close_date: new Date('2023-10-01'),
    actual_close_date: new Date('2023-09-28'),
    created_at: new Date('2023-09-10T15:00:00Z'),
    updated_at: new Date('2023-09-28T12:15:00Z'),
    notes: 'Existing customer upgrading support package'
  },
  {
    id: 'BASE_OPP_003',
    name: 'Starter Plan Setup',
    user_id: 'LEAD_006',
    conversion_id: 'conv_BASE_003',
    company_name: 'Freelancer Hub',
    contact_name: 'David Brown',
    contact_email: 'david.brown@freelancerhub.com',
    contact_phone: '+1-555-0203',
    amount: 12000,
    probability: 100,
    stage: 'CLOSED_WON',
    status: 'WON',
    assigned_rep: 'Sarah Johnson',
    sales_presenter: 'Mark Stevens',
    lead_type: 'INBOUND',
    source: 'LinkedIn Organic',
    lead_source: 'SOCIAL_MEDIA',
    ceo_involvement: false,
    expected_close_date: new Date('2022-12-15'),
    actual_close_date: new Date('2022-12-10'),
    created_at: new Date('2022-11-25T14:30:00Z'),
    updated_at: new Date('2022-12-10T16:45:00Z'),
    notes: 'Freelancer platform looking for starter plan'
  }
]
