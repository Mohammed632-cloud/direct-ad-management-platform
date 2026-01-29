/**
 * Product field definitions for bulk update operations
 */

export interface FieldOperation {
  value: string
  label: string
}

export interface ProductFieldDefinition {
  key: string
  label: string
  type: 'advanced-text' | 'number' | 'select' | 'multi-select' | 'activity-calls' | 'activity-meetings'
  operations?: FieldOperation[]
  options?: (string | { value: any; label: string })[]
}

export const PRODUCT_FIELDS: ProductFieldDefinition[] = [
  // Category Field
  { 
    key: 'category', 
    label: 'Category', 
    type: 'select',
    options: [
      'Technology',
      'Healthcare',
      'Finance',
      'Manufacturing',
      'Retail',
      'Education',
      'Government',
      'Non-Profit',
      'Real Estate',
      'Media & Entertainment',
      'Transportation',
      'Energy',
      'Telecommunications',
      'Consulting',
      'Other'
    ]
  },
  
  // Current Prospect Stage Field
  { 
    key: 'prospectingStage', 
    label: 'Current Prospect Stage', 
    type: 'select',
    options: [
      { value: 'initial-contact', label: 'Initial Contact' },
      { value: 'qualifying', label: 'Qualifying' },
      { value: 'demo-scheduled', label: 'Demo Scheduled' },
      { value: 'proposal-sent', label: 'Proposal Sent' },
      { value: 'negotiation', label: 'Negotiation' },
      { value: 'closed-won', label: 'Closed Won' },
      { value: 'closed-lost', label: 'Closed Lost' },
      { value: 'nurturing', label: 'Nurturing' },
      { value: 'follow-up', label: 'Follow-up Required' }
    ]
  },
  
  // Priority Field
  { 
    key: 'priority', 
    label: 'Priority', 
    type: 'select',
    options: [
      'Low',
      'Medium',
      'High',
      'Urgent',
      'Critical'
    ]
  },
  
  // Lead Type Field
  { 
    key: 'leadType', 
    label: 'Lead Type', 
    type: 'select',
    options: [
      { value: 'cold', label: 'Cold Lead' },
      { value: 'warm', label: 'Warm Lead' },
      { value: 'hot', label: 'Hot Lead' },
      { value: 'referral', label: 'Referral' },
      { value: 'inbound', label: 'Inbound' },
      { value: 'mql', label: 'Marketing Qualified Lead (MQL)' },
      { value: 'sql', label: 'Sales Qualified Lead (SQL)' }
    ]
  },
  
  // Contact Group Field
  { 
    key: 'contactGroup', 
    label: 'Contact Group', 
    type: 'multi-select',
    operations: [
      { value: 'add', label: 'Add to groups' },
      { value: 'remove', label: 'Remove from groups' },
      { value: 'clear', label: 'Remove from all groups' }
    ],
    options: [
      'VIP Clients',
      'Enterprise Prospects',
      'SMB Leads',
      'Cold Outreach',
      'Hot Leads',
      'Nurture Campaign',
      'Event Attendees',
      'Referral Network',
      'Past Customers',
      'Demo Requested',
      'Trial Users',
      'High Value',
      'Re-engagement',
      'Partners'
    ]
  },
  
  // Tags Field
  { 
    key: 'tags', 
    label: 'Tags', 
    type: 'multi-select',
    operations: [
      { value: 'set', label: 'Set tags to' },
      { value: 'add', label: 'Add tags' },
      { value: 'remove', label: 'Remove tags' },
      { value: 'clear', label: 'Clear all tags' }
    ],
    options: [
      'premium',
      'featured',
      'bestseller',
      'new',
      'sale',
      'limited',
      'custom',
      'standard',
      'digital',
      'print',
      'eco-friendly',
      'rush',
      'bulk',
      'seasonal'
    ]
  },
  
  // Calls Activity Field
  {
    key: 'calls',
    label: 'Calls',
    type: 'activity-calls',
  },
  
  // Meetings Activity Field
  {
    key: 'meetings',
    label: 'Meetings',
    type: 'activity-meetings',
  }
]