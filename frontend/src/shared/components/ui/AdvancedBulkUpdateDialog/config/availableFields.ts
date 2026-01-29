import { FieldDefinition } from '../types'

export const AVAILABLE_FIELDS: FieldDefinition[] = [
  { 
    key: 'name', 
    label: 'Schedule Name', 
    type: 'advanced-text',
    operations: [
      { value: 'set', label: 'Set to' },
      { value: 'prepend', label: 'Prepend text' },
      { value: 'append', label: 'Append text' },
      { value: 'find-replace', label: 'Find & Replace' },
      { value: 'format', label: 'Format text' }
    ]
  },
  { 
    key: 'date', 
    label: 'Product Fulfillment Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'cascade', label: 'Cascade to related dates' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years'],
    cascadeTargets: [
      // Core workflow dates
      'materialDue', 'contentReview', 'digitalAssetsDue', 'platformUpload', 'seoMetadataComplete', 'socialMediaLaunch', 'analyticsReview', 'accountingComplete', 'onSaleDate',
      // Editorial workflow
      'editorialBrief', 'firstDraft', 'finalDraft', 'copyEdit', 'factCheck',
      // Design workflow  
      'designBrief', 'layoutDraft', 'proofReview', 'finalProof', 'printReady',
      // Visual content
      'photoShoot', 'photoEdit', 'videoProduction',
      // Marketing workflow
      'marketingBrief', 'pressRelease', 'emailCampaign', 'influencerOutreach',
      // Distribution
      'distributorDeadline', 'retailAvailable', 'subscriptionMail',
      // Quality & compliance
      'legalReview', 'complianceCheck', 'accessibilityAudit',
      // Analytics & reporting
      'performanceReview', 'quarterlyReport', 'archiveDate'
    ]
  },
  { 
    key: 'materialDue', 
    label: 'Material Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'contentReview', 
    label: 'Content Review', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'digitalAssetsDue', 
    label: 'Digital Assets Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'platformUpload', 
    label: 'Platform Upload', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'seoMetadataComplete', 
    label: 'SEO/Metadata Complete', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'socialMediaLaunch', 
    label: 'Social Media Launch', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'analyticsReview', 
    label: 'Analytics Review', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'accountingComplete', 
    label: 'Accounting Close', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'onSaleDate', 
    label: 'Live Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Editorial & Content Dates
  { 
    key: 'editorialBrief', 
    label: 'Editorial Brief Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'firstDraft', 
    label: 'First Draft Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'finalDraft', 
    label: 'Final Draft Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'copyEdit', 
    label: 'Copy Edit Complete', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'factCheck', 
    label: 'Fact Check Complete', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Design & Production Dates
  { 
    key: 'designBrief', 
    label: 'Design Brief Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'layoutDraft', 
    label: 'Layout Draft Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'proofReview', 
    label: 'Proof Review', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'finalProof', 
    label: 'Final Proof Approval', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'printReady', 
    label: 'Print Ready Files', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Photography & Visual Content
  { 
    key: 'photoShoot', 
    label: 'Photo Shoot Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'photoEdit', 
    label: 'Photo Editing Complete', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'videoProduction', 
    label: 'Video Production Complete', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Marketing & Distribution
  { 
    key: 'marketingBrief', 
    label: 'Marketing Brief Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'pressRelease', 
    label: 'Press Release Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'emailCampaign', 
    label: 'Email Campaign Launch', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'influencerOutreach', 
    label: 'Influencer Outreach', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Distribution & Sales
  { 
    key: 'distributorDeadline', 
    label: 'Distributor Deadline', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'retailAvailable', 
    label: 'Retail Available Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'subscriptionMail', 
    label: 'Subscription Mail Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Quality & Compliance
  { 
    key: 'legalReview', 
    label: 'Legal Review Complete', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'complianceCheck', 
    label: 'Compliance Check', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'accessibilityAudit', 
    label: 'Accessibility Audit', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  // Performance & Analytics
  { 
    key: 'performanceReview', 
    label: 'Performance Review', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'quarterlyReport', 
    label: 'Quarterly Report Due', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },
  { 
    key: 'archiveDate', 
    label: 'Archive Date', 
    type: 'advanced-date',
    operations: [
      { value: 'set', label: 'Set to specific date' },
      { value: 'add', label: 'Add time period' },
      { value: 'conditional', label: 'Conditional update' }
    ],
    units: ['days', 'weeks', 'months', 'years']
  },

  { key: 'category', label: 'Category', type: 'text' },
  { key: 'isActive', label: 'Status', type: 'boolean' }
]