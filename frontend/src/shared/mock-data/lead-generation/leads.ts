// User interface matching the users table
export interface User {
  id: string
  email: string
  name: string
  phone_number?: string
  company_name?: string
  cognito_id?: string
  created_at: Date
  first_name?: string
  last_name?: string
  location?: string
  updated_at: Date
}

// Conversion interface matching the conversions table
export interface Conversion {
  id: string
  user_id: string
  form_type: 'DEMO_REQUEST' | 'WEBINAR' | 'BLOG_SUBSCRIPTION' | 'CASE_STUDY_DOWNLOAD' | 'WHITEPAPER_DOWNLOAD' | 'WATCH_VIDEO' | 'CONTACT_US'
  page_name: string
  company_name?: string
  location?: string
  phone_no?: string
  originating_source: 'ORGANIC_SEARCH' | 'PAID_SEARCH' | 'SOCIAL_MEDIA' | 'EMAIL_CAMPAIGN' | 'WEBINAR' | 'CONTENT_DOWNLOAD' | 'REFERRAL' | 'DIRECT'
  landing_page_source: 'ORGANIC_SEARCH' | 'PAID_SEARCH' | 'SOCIAL_MEDIA' | 'EMAIL_CAMPAIGN' | 'WEBINAR' | 'CONTENT_DOWNLOAD' | 'REFERRAL' | 'DIRECT'
  email_status: 'VALID' | 'INVALID' | 'BOUNCED' | 'UNSUBSCRIBED'
  submission_date: Date
  funnel_stage: 'AWARENESS' | 'INTEREST' | 'CONSIDERATION' | 'INTENT' | 'EVALUATION' | 'PURCHASE' | 'RETENTION' | 'ADVOCACY'
  lead_score: number
  referrer?: string
  page_url?: string
  is_customer: 'YES' | 'NO'
  created_at: Date
  is_contract: 'YES' | 'NO'
  is_opportunity: 'YES' | 'NO'
}

// Interaction interface matching the interactions table
export interface Interaction {
  id: string
  user_id: string
  action_date: Date
  action_type: 'CAMPAIGN_SENT' | 'EMAIL_OPEN' | 'EMAIL_CLICK' | 'PAGE_VIEW' | 'FORM_SUBMISSION' | 'WEBINAR_REGISTRATION' | 'WEBINAR_ATTENDANCE' | 'CONTENT_DOWNLOAD' | 'DEMO_SCHEDULED' | 'DEMO_ATTENDED' | 'TRIAL_STARTED' | 'NEWSLETTER_SIGNUP' | 'SOCIAL_SHARE' | 'BOUNCE' | 'UNSUBSCRIBE'
  description?: string
  url?: string
  lead: 'YES' | 'NO'
  source: 'ORGANIC_SEARCH' | 'PAID_SEARCH' | 'SOCIAL_MEDIA' | 'EMAIL_CAMPAIGN' | 'WEBINAR' | 'CONTENT_DOWNLOAD' | 'REFERRAL' | 'DIRECT'
  referrer_or_campaign_name?: string
  created_at: Date
}

// Combined interface for easier mock data generation (legacy compatibility)
export interface Lead {
  id: string
  formType: string
  pageName?: string
  companyName?: string
  location?: string
  firstName?: string
  lastName?: string
  phoneNo?: string
  originatingSource: string
  landingPageSource: string
  email: string
  emailStatus: string
  submissionDate: Date
  funnelStage: string
  leadScore: number
  referrer?: string
  pageUrl?: string
  isOpportunity: boolean
  isCustomer: boolean
  isContract?: boolean
  salesAccepted?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | null
  salesAcceptedBy?: string
  salesAcceptedDate?: Date
  assignedRep?: string
  createdAt: Date
  updatedAt: Date
}

const baseLeads: Lead[] = [
  // Blog Subscription Form leads
  {
    id: 'LEAD_001',
    formType: 'Blog Subscription Form',
    pageName: 'Marketing Insights Blog',
    companyName: 'TechStart Solutions',
    location: 'San Francisco, CA',
    firstName: 'Alexandra',
    lastName: 'Chen',
    phoneNo: '(555) 101-2001',
    originatingSource: 'Organic Search',
    landingPageSource: 'Organic Search',
    email: 'alexandra.chen@techstart.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-15'),
    funnelStage: 'Top',
    leadScore: 42,
    referrer: 'google.com',
    pageUrl: '/blog/marketing-insights',
    isOpportunity: false,
    isCustomer: false,
    salesAccepted: 'PENDING',
    assignedRep: 'Sarah Johnson',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'LEAD_002',
    formType: 'Blog Subscription Form',
    pageName: 'Industry Trends Blog',
    companyName: 'Digital Dynamics',
    location: 'Austin, TX',
    firstName: 'Marcus',
    lastName: 'Rodriguez',
    phoneNo: '(555) 102-2002',
    originatingSource: 'Social Media',
    landingPageSource: 'Direct',
    email: 'marcus.r@digitaldynamics.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-18'),
    funnelStage: 'Top',
    leadScore: 38,
    referrer: 'linkedin.com',
    pageUrl: '/blog/industry-trends',
    isOpportunity: false,
    isCustomer: false,
    salesAccepted: 'ACCEPTED',
    salesAcceptedBy: 'Mike Chen',
    salesAcceptedDate: new Date('2024-01-19T09:30:00Z'),
    assignedRep: 'Mike Chen',
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-01-19')
  },

  // Case Study Download leads
  {
    id: 'LEAD_003',
    formType: 'Case Study Download',
    pageName: 'Enterprise Success Stories',
    companyName: 'Global Enterprises Inc',
    location: 'New York, NY',
    firstName: 'Jennifer',
    lastName: 'Williams',
    phoneNo: '(555) 103-2003',
    originatingSource: 'Paid Search',
    landingPageSource: 'Paid Search',
    email: 'j.williams@globalent.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-22'),
    funnelStage: 'Middle',
    leadScore: 67,
    referrer: 'google.com/ads',
    pageUrl: '/case-studies/enterprise',
    isOpportunity: true,
    isCustomer: false,
    salesAccepted: 'REJECTED',
    salesAcceptedBy: 'Lisa Rodriguez',
    salesAcceptedDate: new Date('2024-01-23T14:15:00Z'),
    assignedRep: 'Lisa Rodriguez',
    createdAt: new Date('2024-01-22'),
    updatedAt: new Date('2024-01-23')
  },
  {
    id: 'LEAD_004',
    formType: 'Case Study Download',
    pageName: 'SMB Success Case Studies',
    companyName: 'Innovative SMB Corp',
    location: 'Chicago, IL',
    firstName: 'Robert',
    lastName: 'Thompson',
    phoneNo: '(555) 104-2004',
    originatingSource: 'Content Download',
    landingPageSource: 'Content Download',
    email: 'robert.thompson@innovativesmb.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-25'),
    funnelStage: 'Middle',
    leadScore: 71,
    referrer: 'content-hub.com',
    pageUrl: '/case-studies/smb',
    isOpportunity: true,
    isCustomer: false,
    salesAccepted: 'ACCEPTED',
    salesAcceptedBy: 'David Kim',
    salesAcceptedDate: new Date('2024-01-26T11:00:00Z'),
    assignedRep: 'David Kim',
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-26')
  },

  // Whitepaper Download leads
  {
    id: 'LEAD_005',
    formType: 'Whitepaper Download',
    pageName: 'AI in Business Whitepaper',
    companyName: 'Future Tech Industries',
    location: 'Seattle, WA',
    firstName: 'Sarah',
    lastName: 'Johnson',
    phoneNo: '(555) 105-2005',
    originatingSource: 'Email Campaign',
    landingPageSource: 'Organic Search',
    email: 'sarah.johnson@futuretech.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-01'),
    funnelStage: 'Middle',
    leadScore: 74,
    referrer: 'newsletter-campaign',
    pageUrl: '/whitepapers/ai-business',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: 'LEAD_006',
    formType: 'Whitepaper Download',
    pageName: 'Digital Transformation Guide',
    companyName: 'Legacy Systems Ltd',
    location: 'Boston, MA',
    firstName: 'Michael',
    lastName: 'Davis',
    phoneNo: '(555) 106-2006',
    originatingSource: 'Webinar',
    landingPageSource: 'Webinar',
    email: 'michael.davis@legacysystems.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-05'),
    funnelStage: 'Middle',
    leadScore: 78,
    referrer: 'webinar-platform',
    pageUrl: '/whitepapers/digital-transformation',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-05')
  },

  // Webinar Form leads
  {
    id: 'LEAD_007',
    formType: 'Webinar Form',
    pageName: 'Product Demo Webinar',
    companyName: 'Growth Marketing Co',
    location: 'Los Angeles, CA',
    firstName: 'Emily',
    lastName: 'Anderson',
    phoneNo: '(555) 107-2007',
    originatingSource: 'Social Media',
    landingPageSource: 'Email Campaign',
    email: 'emily.anderson@growthmarketing.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-10'),
    funnelStage: 'Middle',
    leadScore: 69,
    referrer: 'twitter.com',
    pageUrl: '/webinar/product-demo',
    isOpportunity: false,
    isCustomer: false,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: 'LEAD_008',
    formType: 'Webinar Form',
    pageName: 'Industry Trends Webinar',
    companyName: 'Strategic Consulting Group',
    location: 'Denver, CO',
    firstName: 'David',
    lastName: 'Miller',
    phoneNo: '(555) 108-2008',
    originatingSource: 'Referral',
    landingPageSource: 'Referral',
    email: 'david.miller@strategicconsulting.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-15'),
    funnelStage: 'Top',
    leadScore: 56,
    referrer: 'partner-website.com',
    pageUrl: '/webinar/industry-trends',
    isOpportunity: false,
    isCustomer: false,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15')
  },

  // Watch Video leads
  {
    id: 'LEAD_009',
    formType: 'Watch Video',
    pageName: 'Product Overview Video',
    companyName: 'Startup Accelerator',
    location: 'Miami, FL',
    firstName: 'Jessica',
    lastName: 'Garcia',
    phoneNo: '(555) 109-2009',
    originatingSource: 'Direct',
    landingPageSource: 'Direct',
    email: 'jessica.garcia@startupaccel.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-20'),
    funnelStage: 'Top',
    leadScore: 48,
    referrer: 'direct',
    pageUrl: '/videos/product-overview',
    isOpportunity: false,
    isCustomer: false,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-20')
  },
  {
    id: 'LEAD_010',
    formType: 'Watch Video',
    pageName: 'Customer Success Stories Video',
    companyName: 'Enterprise Solutions Hub',
    location: 'Phoenix, AZ',
    firstName: 'Christopher',
    lastName: 'Wilson',
    phoneNo: '(555) 110-2010',
    originatingSource: 'Organic Search',
    landingPageSource: 'Organic Search',
    email: 'chris.wilson@enterprisehub.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-25'),
    funnelStage: 'Middle',
    leadScore: 63,
    referrer: 'google.com',
    pageUrl: '/videos/customer-success',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-02-25'),
    updatedAt: new Date('2024-02-25')
  },

  // Demo Request leads
  {
    id: 'LEAD_011',
    formType: 'Demo Request',
    pageName: 'Enterprise Demo Request',
    companyName: 'Fortune 500 Corp',
    location: 'Dallas, TX',
    firstName: 'Amanda',
    lastName: 'Taylor',
    phoneNo: '(555) 111-2011',
    originatingSource: 'Paid Search',
    landingPageSource: 'Paid Search',
    email: 'amanda.taylor@fortune500.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-03-01'),
    funnelStage: 'Bottom',
    leadScore: 89,
    referrer: 'google.com/ads',
    pageUrl: '/demo/enterprise',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01')
  },
  {
    id: 'LEAD_012',
    formType: 'Demo Request',
    pageName: 'SMB Demo Request',
    companyName: 'Growing Business Inc',
    location: 'Portland, OR',
    firstName: 'Ryan',
    lastName: 'Brown',
    phoneNo: '(555) 112-2012',
    originatingSource: 'Email Campaign',
    landingPageSource: 'Email Campaign',
    email: 'ryan.brown@growingbusiness.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-03-05'),
    funnelStage: 'Bottom',
    leadScore: 82,
    referrer: 'email-campaign-march',
    pageUrl: '/demo/smb',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-03-05')
  },

  // Contact Us leads
  {
    id: 'LEAD_013',
    formType: 'Contact Us',
    pageName: 'General Inquiry',
    companyName: 'Consulting Partners LLC',
    location: 'Atlanta, GA',
    firstName: 'Lisa',
    lastName: 'Martinez',
    phoneNo: '(555) 113-2013',
    originatingSource: 'Referral',
    landingPageSource: 'Referral',
    email: 'lisa.martinez@consultingpartners.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-03-10'),
    funnelStage: 'Middle',
    leadScore: 65,
    referrer: 'business-partner.com',
    pageUrl: '/contact',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10')
  },
  {
    id: 'LEAD_014',
    formType: 'Contact Us',
    pageName: 'Partnership Inquiry',
    companyName: 'Tech Alliance Group',
    location: 'San Diego, CA',
    firstName: 'Kevin',
    lastName: 'Lee',
    phoneNo: '(555) 114-2014',
    originatingSource: 'Direct',
    landingPageSource: 'Direct',
    email: 'kevin.lee@techalliance.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-03-15'),
    funnelStage: 'Bottom',
    leadScore: 77,
    referrer: 'direct',
    pageUrl: '/contact/partnership',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-03-15')
  }
]

// Generate comprehensive interaction histories for leads
function generateInteractionHistory(userId: string, submissionDate: Date): Interaction[] {
  const interactions: Interaction[] = []
  let interactionId = 1
  
  // Start interactions 30-60 days before form submission
  const startDate = new Date(submissionDate)
  startDate.setDate(startDate.getDate() - Math.floor(Math.random() * 30 + 30))
  
  const sources: Array<'ORGANIC_SEARCH' | 'PAID_SEARCH' | 'SOCIAL_MEDIA' | 'EMAIL_CAMPAIGN' | 'WEBINAR' | 'CONTENT_DOWNLOAD' | 'REFERRAL' | 'DIRECT'> = 
    ['ORGANIC_SEARCH', 'PAID_SEARCH', 'SOCIAL_MEDIA', 'EMAIL_CAMPAIGN', 'WEBINAR', 'CONTENT_DOWNLOAD', 'REFERRAL', 'DIRECT']
  
  // Initial website visit
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: new Date(startDate),
    action_type: 'PAGE_VIEW',
    description: 'First website visit - Homepage',
    url: '/',
    lead: 'NO',
    source: sources[Math.floor(Math.random() * sources.length)],
    referrer_or_campaign_name: 'google-organic',
    created_at: new Date(startDate)
  })

  // Email campaign sent (if applicable)
  const emailDate = new Date(startDate)
  emailDate.setDate(emailDate.getDate() + 2)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: emailDate,
    action_type: 'CAMPAIGN_SENT',
    description: 'Welcome email campaign sent',
    url: undefined,
    lead: 'NO',
    source: 'EMAIL_CAMPAIGN',
    referrer_or_campaign_name: 'welcome-series-email-1',
    created_at: emailDate
  })

  // Email open
  const emailOpenDate = new Date(emailDate)
  emailOpenDate.setHours(emailOpenDate.getHours() + 4)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: emailOpenDate,
    action_type: 'EMAIL_OPEN',
    description: 'Opened welcome email',
    url: undefined,
    lead: 'NO',
    source: 'EMAIL_CAMPAIGN',
    referrer_or_campaign_name: 'welcome-series-email-1',
    created_at: emailOpenDate
  })

  // Email click
  const emailClickDate = new Date(emailOpenDate)
  emailClickDate.setMinutes(emailClickDate.getMinutes() + 15)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: emailClickDate,
    action_type: 'EMAIL_CLICK',
    description: 'Clicked CTA in welcome email',
    url: '/products',
    lead: 'NO',
    source: 'EMAIL_CAMPAIGN',
    referrer_or_campaign_name: 'welcome-series-email-1',
    created_at: emailClickDate
  })

  // Multiple website visits
  for (let i = 0; i < 5; i++) {
    const visitDate = new Date(startDate)
    visitDate.setDate(visitDate.getDate() + 5 + i * 3)
    
    const pages = ['/products', '/pricing', '/case-studies', '/blog', '/about']
    interactions.push({
      id: `${userId}_INT_${interactionId++}`,
      user_id: userId,
      action_date: visitDate,
      action_type: 'PAGE_VIEW',
      description: `Visited ${pages[i]} page`,
      url: pages[i],
      lead: 'NO',
      source: sources[i % sources.length],
      referrer_or_campaign_name: i % 2 === 0 ? 'google-organic' : 'direct',
      created_at: visitDate
    })
  }

  // Webinar registration (if applicable)
  const webinarRegDate = new Date(submissionDate)
  webinarRegDate.setDate(webinarRegDate.getDate() - 14)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: webinarRegDate,
    action_type: 'WEBINAR_REGISTRATION',
    description: 'Registered for product demo webinar',
    url: '/webinar/product-demo',
    lead: 'YES',
    source: 'WEBINAR',
    referrer_or_campaign_name: 'product-demo-webinar-march',
    created_at: webinarRegDate
  })

  // Webinar attendance
  const webinarAttendDate = new Date(webinarRegDate)
  webinarAttendDate.setDate(webinarAttendDate.getDate() + 7)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: webinarAttendDate,
    action_type: 'WEBINAR_ATTENDANCE',
    description: 'Attended product demo webinar (45 minutes)',
    url: '/webinar/product-demo',
    lead: 'YES',
    source: 'WEBINAR',
    referrer_or_campaign_name: 'product-demo-webinar-march',
    created_at: webinarAttendDate
  })

  // Content downloads
  const contentDownloadDate = new Date(submissionDate)
  contentDownloadDate.setDate(contentDownloadDate.getDate() - 7)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: contentDownloadDate,
    action_type: 'CONTENT_DOWNLOAD',
    description: 'Downloaded ROI calculator',
    url: '/resources/roi-calculator',
    lead: 'YES',
    source: 'CONTENT_DOWNLOAD',
    referrer_or_campaign_name: 'roi-calculator-download',
    created_at: contentDownloadDate
  })

  // Newsletter signup
  const newsletterDate = new Date(submissionDate)
  newsletterDate.setDate(newsletterDate.getDate() - 10)
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: newsletterDate,
    action_type: 'NEWSLETTER_SIGNUP',
    description: 'Subscribed to weekly newsletter',
    url: '/newsletter',
    lead: 'YES',
    source: 'EMAIL_CAMPAIGN',
    referrer_or_campaign_name: 'newsletter-signup',
    created_at: newsletterDate
  })

  // Form submission interaction
  interactions.push({
    id: `${userId}_INT_${interactionId++}`,
    user_id: userId,
    action_date: submissionDate,
    action_type: 'FORM_SUBMISSION',
    description: 'Submitted lead form',
    url: '/form-submission',
    lead: 'YES',
    source: 'DIRECT',
    referrer_or_campaign_name: 'lead-form',
    created_at: submissionDate
  })

  // Demo scheduled (for demo requests)
  if (Math.random() > 0.5) {
    const demoDate = new Date(submissionDate)
    demoDate.setDate(demoDate.getDate() + 3)
    interactions.push({
      id: `${userId}_INT_${interactionId++}`,
      user_id: userId,
      action_date: demoDate,
      action_type: 'DEMO_SCHEDULED',
      description: 'Demo scheduled with sales team',
      url: '/demo/scheduled',
      lead: 'YES',
      source: 'DIRECT',
      referrer_or_campaign_name: 'sales-demo',
      created_at: demoDate
    })
  }

  return interactions
}

// Utility to generate deterministic mock leads per year
function generateYearlyLeads(year: number, count: number): Lead[] {
  const formTypes = ['Demo Request', 'Webinar Form', 'Blog Subscription Form', 'Case Study Download', 'Whitepaper Download', 'Watch Video', 'Contact Us']
  const sources = ['Organic Search', 'Paid Search', 'Social Media', 'Email Campaign', 'Webinar', 'Content Download', 'Referral', 'Direct']
  const stages = ['Top', 'Middle', 'Bottom']

  const companies = ['Acme Corp', 'Beta Industries', 'Gamma Solutions', 'Delta Systems', 'Epsilon Labs', 'Zeta Retail', 'Eta Media', 'Theta Analytics', 'Iota Tech', 'Kappa Consulting']
  const firstNames = ['Ava', 'Liam', 'Emma', 'Noah', 'Olivia', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'Lucas']
  const lastNames = ['Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez']
  const cities = ['New York, NY', 'San Francisco, CA', 'Austin, TX', 'Chicago, IL', 'Seattle, WA', 'Boston, MA', 'Los Angeles, CA', 'Dallas, TX', 'Denver, CO', 'Miami, FL']

  const leads: Lead[] = []
  const opportunityTarget = Math.round(count * 0.4) // ~40% convert to opportunities

  for (let i = 1; i <= count; i++) {
    const id = `${year}-L${i}`
    const formType = formTypes[i % formTypes.length]
    const originatingSource = sources[i % sources.length]
    // Landing page source can be different from originating source to show attribution complexity
    const landingPageSource = (() => {
      // 70% of the time, landing page source matches originating source
      if (i % 10 < 7) {
        return originatingSource
      }
      // 30% of the time, show cross-channel attribution
      const crossChannelMap: Record<string, string> = {
        'Organic Search': 'Direct',
        'Paid Search': 'Organic Search', 
        'Social Media': 'Direct',
        'Email Campaign': 'Organic Search',
        'Webinar': 'Email Campaign',
        'Content Download': 'Social Media',
        'Referral': 'Direct',
        'Direct': 'Organic Search'
      }
      return crossChannelMap[originatingSource] || originatingSource
    })()
    const funnelStage = stages[i % stages.length]
    const companyName = companies[i % companies.length]
    const firstName = firstNames[i % firstNames.length]
    const lastName = lastNames[i % lastNames.length]
    const location = cities[i % cities.length]
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${companyName.toLowerCase().replace(/\s+/g, '')}.com`
    const phoneNo = `(555) ${String(1000 + i).slice(-4)}-${String(1000 + (i * 3)).slice(-4)}`
    const emailStatus = i % 11 === 0 ? 'Invalid' : 'Valid'
    
    const pageNameMap: Record<string, string> = {
      'Demo Request': 'Product Demo',
      'Webinar Form': 'Webinar Registration',
      'Blog Subscription Form': 'Blog',
      'Case Study Download': 'Case Studies',
      'Whitepaper Download': 'Whitepapers',
      'Watch Video': 'Video Library',
      'Contact Us': 'Contact Form'
    }
    
    const pageUrlMap: Record<string, string> = {
      'Demo Request': '/demo',
      'Webinar Form': '/webinar',
      'Blog Subscription Form': '/blog',
      'Case Study Download': '/case-studies',
      'Whitepaper Download': '/whitepapers',
      'Watch Video': '/videos',
      'Contact Us': '/contact'
    }

    const pageName = pageNameMap[formType]
    const pageUrl = pageUrlMap[formType]

    // Spread dates through the year deterministically
    const month = ((i % 12) + 1)
    const day = ((i % 27) + 1)
    const submissionDate = new Date(Date.UTC(year, month - 1, day))
    const createdAt = new Date(Date.UTC(year, month - 1, day))
    const updatedAt = new Date(Date.UTC(year, Math.min(11, month), Math.min(28, day)))

    const leadScore = Math.min(100, 30 + (i * 3) % 75) // 30–100
    const isOpportunity = i <= opportunityTarget
    const isCustomer = isOpportunity && i % 7 === 0 // some opportunities closed
    const isContract = isCustomer && i % 2 === 0

    leads.push({
      id,
      formType,
      pageName,
      companyName,
      location,
      firstName,
      lastName,
      phoneNo,
      originatingSource,
      landingPageSource,
      email,
      emailStatus,
      submissionDate,
      funnelStage,
      leadScore,
      referrer: originatingSource.toLowerCase().replace(/\s+/g, '.'),
      pageUrl,
      isOpportunity,
      isCustomer,
      isContract,
      createdAt,
      updatedAt,
    })
  }

  return leads
}

// Specific leads for funnel segmentation criteria
const funnelSpecificLeads: Lead[] = [
  // Loyal Audience - Webinar attendees with high email engagement (NOT opportunities/customers)
  {
    id: 'LOYAL_001',
    formType: 'Webinar Form',
    pageName: 'AI Innovation Webinar',
    companyName: 'Tech Innovators Inc',
    location: 'San Jose, CA',
    firstName: 'Rachel',
    lastName: 'Kim',
    phoneNo: '(555) 201-3001',
    originatingSource: 'Email Campaign',
    landingPageSource: 'Email Campaign',
    email: 'rachel.kim@techinnovators.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-10'),
    funnelStage: 'Top',
    leadScore: 65,
    referrer: 'webinar-email-campaign',
    pageUrl: '/webinar/ai-innovation',
    isOpportunity: false,
    isCustomer: false,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: 'LOYAL_002',
    formType: 'Webinar Form',
    pageName: 'Future of Work Webinar',
    companyName: 'Progressive Solutions',
    location: 'Austin, TX',
    firstName: 'Daniel',
    lastName: 'Park',
    phoneNo: '(555) 202-3002',
    originatingSource: 'Email Campaign',
    landingPageSource: 'Email Campaign',
    email: 'daniel.park@progressivesol.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2023-11-15'),
    funnelStage: 'Top',
    leadScore: 72,
    referrer: 'webinar-email-series',
    pageUrl: '/webinar/future-work',
    isOpportunity: false,
    isCustomer: false,
    createdAt: new Date('2023-11-15'),
    updatedAt: new Date('2023-11-15')
  },
  {
    id: 'LOYAL_003',
    formType: 'Webinar Form',
    pageName: 'Digital Strategy Webinar',
    companyName: 'Strategic Minds LLC',
    location: 'Chicago, IL',
    firstName: 'Sophia',
    lastName: 'Chang',
    phoneNo: '(555) 203-3003',
    originatingSource: 'Email Campaign',
    landingPageSource: 'Email Campaign',
    email: 'sophia.chang@strategicminds.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2022-09-20'),
    funnelStage: 'Top',
    leadScore: 68,
    referrer: 'webinar-newsletter',
    pageUrl: '/webinar/digital-strategy',
    isOpportunity: false,
    isCustomer: false,
    createdAt: new Date('2022-09-20'),
    updatedAt: new Date('2022-09-20')
  },

  // Engaged Opportunities - Multiple meetings, active communication
  {
    id: 'ENG_OPP_001',
    formType: 'Demo Request',
    pageName: 'Enterprise Demo',
    companyName: 'Global Manufacturing Corp',
    location: 'Detroit, MI',
    firstName: 'Thomas',
    lastName: 'Anderson',
    phoneNo: '(555) 301-4001',
    originatingSource: 'Paid Search',
    landingPageSource: 'Paid Search',
    email: 'thomas.anderson@globalmfg.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-02-01'),
    funnelStage: 'Bottom',
    leadScore: 92,
    referrer: 'google-ads-enterprise',
    pageUrl: '/demo/enterprise',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: 'ENG_OPP_002',
    formType: 'Contact Us',
    pageName: 'Enterprise Inquiry',
    companyName: 'Financial Services Group',
    location: 'New York, NY',
    firstName: 'Maria',
    lastName: 'Rodriguez',
    phoneNo: '(555) 302-4002',
    originatingSource: 'Referral',
    landingPageSource: 'Referral',
    email: 'maria.rodriguez@finservgroup.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2023-12-15'),
    funnelStage: 'Bottom',
    leadScore: 88,
    referrer: 'partner-referral',
    pageUrl: '/contact/enterprise',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2023-12-15'),
    updatedAt: new Date('2023-12-15')
  },
  {
    id: 'ENG_OPP_003',
    formType: 'Demo Request',
    pageName: 'Custom Solution Demo',
    companyName: 'Healthcare Innovation Labs',
    location: 'Boston, MA',
    firstName: 'James',
    lastName: 'Wilson',
    phoneNo: '(555) 303-4003',
    originatingSource: 'Content Download',
    landingPageSource: 'Content Download',
    email: 'james.wilson@healthinnovation.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2022-10-10'),
    funnelStage: 'Bottom',
    leadScore: 95,
    referrer: 'whitepaper-download',
    pageUrl: '/demo/custom-solution',
    isOpportunity: true,
    isCustomer: false,
    createdAt: new Date('2022-10-10'),
    updatedAt: new Date('2022-10-10')
  },

  // High Value Buyers - High opportunity amounts + high engagement
  {
    id: 'HVB_001',
    formType: 'Demo Request',
    pageName: 'Enterprise Platform Demo',
    companyName: 'Fortune 100 Enterprise',
    location: 'Seattle, WA',
    firstName: 'Elizabeth',
    lastName: 'Thompson',
    phoneNo: '(555) 401-5001',
    originatingSource: 'Direct',
    landingPageSource: 'Direct',
    email: 'elizabeth.thompson@fortune100ent.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-05'),
    funnelStage: 'Bottom',
    leadScore: 98,
    referrer: 'direct-ceo-referral',
    pageUrl: '/demo/enterprise-platform',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  },
  {
    id: 'HVB_002',
    formType: 'Contact Us',
    pageName: 'Strategic Partnership',
    companyName: 'Global Tech Consortium',
    location: 'San Francisco, CA',
    firstName: 'Robert',
    lastName: 'Chen',
    phoneNo: '(555) 402-5002',
    originatingSource: 'Referral',
    landingPageSource: 'Referral',
    email: 'robert.chen@globaltechcons.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2023-08-20'),
    funnelStage: 'Bottom',
    leadScore: 96,
    referrer: 'strategic-partner',
    pageUrl: '/contact/partnership',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2023-08-20'),
    updatedAt: new Date('2023-08-20')
  },
  {
    id: 'HVB_003',
    formType: 'Demo Request',
    pageName: 'Multi-Year Contract Demo',
    companyName: 'International Corp',
    location: 'Los Angeles, CA',
    firstName: 'Jennifer',
    lastName: 'Davis',
    phoneNo: '(555) 403-5003',
    originatingSource: 'Paid Search',
    landingPageSource: 'Paid Search',
    email: 'jennifer.davis@intlcorp.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2022-06-15'),
    funnelStage: 'Bottom',
    leadScore: 94,
    referrer: 'google-ads-premium',
    pageUrl: '/demo/multi-year',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2022-06-15'),
    updatedAt: new Date('2022-06-15')
  },

  // Base Engagement - Low opportunity amounts + low engagement
  {
    id: 'BASE_001',
    formType: 'Demo Request',
    pageName: 'Basic Package Demo',
    companyName: 'Small Business Solutions',
    location: 'Denver, CO',
    firstName: 'Michael',
    lastName: 'Johnson',
    phoneNo: '(555) 501-6001',
    originatingSource: 'Organic Search',
    landingPageSource: 'Organic Search',
    email: 'michael.johnson@smallbizsol.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2024-01-20'),
    funnelStage: 'Middle',
    leadScore: 45,
    referrer: 'google-organic',
    pageUrl: '/demo/basic-package',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: 'BASE_002',
    formType: 'Contact Us',
    pageName: 'Support Inquiry',
    companyName: 'Local Services LLC',
    location: 'Phoenix, AZ',
    firstName: 'Sarah',
    lastName: 'Williams',
    phoneNo: '(555) 502-6002',
    originatingSource: 'Direct',
    landingPageSource: 'Direct',
    email: 'sarah.williams@localservices.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2023-09-10'),
    funnelStage: 'Middle',
    leadScore: 38,
    referrer: 'direct-support',
    pageUrl: '/contact/support',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2023-09-10'),
    updatedAt: new Date('2023-09-10')
  },
  {
    id: 'BASE_003',
    formType: 'Demo Request',
    pageName: 'Starter Plan Demo',
    companyName: 'Freelancer Hub',
    location: 'Portland, OR',
    firstName: 'David',
    lastName: 'Brown',
    phoneNo: '(555) 503-6003',
    originatingSource: 'Social Media',
    landingPageSource: 'Social Media',
    email: 'david.brown@freelancerhub.com',
    emailStatus: 'Valid',
    submissionDate: new Date('2022-11-25'),
    funnelStage: 'Middle',
    leadScore: 42,
    referrer: 'linkedin-organic',
    pageUrl: '/demo/starter-plan',
    isOpportunity: true,
    isCustomer: true,
    isContract: true,
    createdAt: new Date('2022-11-25'),
    updatedAt: new Date('2022-11-25')
  }
]

const generated2024 = generateYearlyLeads(2024, 25)
const generated2023 = generateYearlyLeads(2023, 25)
const generated2022 = generateYearlyLeads(2022, 25)

export const mockLeads: Lead[] = [
  ...baseLeads,
  ...funnelSpecificLeads,
  ...generated2024,
  ...generated2023,
  ...generated2022,
]

// Convert legacy Lead data to User and Conversion entities
export function convertLeadToUserAndConversion(lead: Lead): { user: User; conversion: Conversion } {
  const user: User = {
    id: lead.id,
    email: lead.email,
    name: `${lead.firstName || ''} ${lead.lastName || ''}`.trim() || lead.email.split('@')[0],
    phone_number: lead.phoneNo,
    company_name: lead.companyName,
    cognito_id: undefined,
    created_at: lead.createdAt,
    first_name: lead.firstName,
    last_name: lead.lastName,
    location: lead.location,
    updated_at: lead.updatedAt
  }

  const conversion: Conversion = {
    id: `conv_${lead.id}`,
    user_id: lead.id,
    form_type: mapFormType(lead.formType) as any,
    page_name: lead.pageName || '',
    company_name: lead.companyName,
    location: lead.location,
    phone_no: lead.phoneNo,
    originating_source: lead.originatingSource.replace(' ', '_').toUpperCase() as any,
    landing_page_source: lead.landingPageSource.replace(' ', '_').toUpperCase() as any,
    email_status: lead.emailStatus.toUpperCase() as any,
    submission_date: lead.submissionDate,
    funnel_stage: mapFunnelStage(lead.funnelStage),
    lead_score: lead.leadScore,
    referrer: lead.referrer,
    page_url: lead.pageUrl,
    is_customer: lead.isCustomer ? 'YES' : 'NO',
    created_at: lead.createdAt,
    is_contract: lead.isContract ? 'YES' : 'NO',
    is_opportunity: lead.isOpportunity ? 'YES' : 'NO'
  }

  return { user, conversion }
}

function mapFunnelStage(stage: string): any {
  const stageMap: Record<string, string> = {
    'Top': 'AWARENESS',
    'Middle': 'CONSIDERATION', 
    'Bottom': 'INTENT',
    'New': 'AWARENESS',
    'Contacted': 'INTEREST',
    'Qualified': 'CONSIDERATION',
    'Proposal Sent': 'EVALUATION',
    'Negotiation': 'EVALUATION',
    'Closed Won': 'PURCHASE',
    'Closed Lost': 'AWARENESS'
  }
  return stageMap[stage] || 'AWARENESS'
}

function mapFormType(formType: string): string {
  const map: Record<string, string> = {
    'Demo Request': 'DEMO_REQUEST',
    'Webinar Form': 'WEBINAR',
    'Blog Subscription Form': 'BLOG_SUBSCRIPTION',
    'Case Study Download': 'CASE_STUDY_DOWNLOAD',
    'Whitepaper Download': 'CASE_STUDY_DOWNLOAD', // Map to existing enum
    'Watch Video': 'DEMO_REQUEST', // Map to existing enum
    'Contact Us': 'DEMO_REQUEST' // Map to existing enum
  }
  return map[formType] || 'DEMO_REQUEST'
}

// Generate specific interactions for funnel segmentation
function generateSpecificInteractions(): Interaction[] {
  const specificInteractions: Interaction[] = []

  // Engaged Audience - Non-lead users who receive and open emails
  const engagedAudienceUsers = [
    { id: 'ENG_AUD_001', email: 'prospect1@company.com', name: 'Alex Johnson' },
    { id: 'ENG_AUD_002', email: 'prospect2@business.com', name: 'Lisa Chen' },
    { id: 'ENG_AUD_003', email: 'prospect3@startup.com', name: 'Mark Wilson' },
    { id: 'ENG_AUD_004', email: 'prospect4@enterprise.com', name: 'Emma Davis' },
    { id: 'ENG_AUD_005', email: 'prospect5@company.org', name: 'Ryan Martinez' },
    { id: 'ENG_AUD_006', email: 'prospect6@business.net', name: 'Sophie Taylor' },
    { id: 'ENG_AUD_007', email: 'prospect7@startup.io', name: 'Jake Anderson' },
    { id: 'ENG_AUD_008', email: 'prospect8@corp.com', name: 'Maya Patel' }
  ]

  // Generate email interactions for engaged audience (2022-2024)
  engagedAudienceUsers.forEach(user => {
    const years = [2022, 2023, 2024]
    years.forEach(year => {
      // Generate 15-25 email interactions per year
      for (let i = 1; i <= 20; i++) {
        const month = Math.floor(Math.random() * 12)
        const day = Math.floor(Math.random() * 28) + 1
        const actionDate = new Date(year, month, day)
        
        // Campaign sent
        specificInteractions.push({
          id: `${user.id}_${year}_SENT_${i}`,
          user_id: user.id,
          action_date: actionDate,
          action_type: 'CAMPAIGN_SENT',
          description: `Newsletter campaign sent - ${year}`,
          url: undefined,
          lead: 'NO',
          source: 'EMAIL_CAMPAIGN',
          referrer_or_campaign_name: `newsletter-${year}-${month + 1}`,
          created_at: actionDate
        })

        // Email open (80% open rate)
        if (Math.random() > 0.2) {
          const openDate = new Date(actionDate)
          openDate.setHours(openDate.getHours() + Math.floor(Math.random() * 24))
          specificInteractions.push({
            id: `${user.id}_${year}_OPEN_${i}`,
            user_id: user.id,
            action_date: openDate,
            action_type: 'EMAIL_OPEN',
            description: `Opened newsletter - ${year}`,
            url: undefined,
            lead: 'NO',
            source: 'EMAIL_CAMPAIGN',
            referrer_or_campaign_name: `newsletter-${year}-${month + 1}`,
            created_at: openDate
          })

          // Email click (30% click rate)
          if (Math.random() > 0.7) {
            const clickDate = new Date(openDate)
            clickDate.setMinutes(clickDate.getMinutes() + Math.floor(Math.random() * 60))
            specificInteractions.push({
              id: `${user.id}_${year}_CLICK_${i}`,
              user_id: user.id,
              action_date: clickDate,
              action_type: 'EMAIL_CLICK',
              description: `Clicked newsletter link - ${year}`,
              url: '/blog/newsletter-article',
              lead: 'NO',
              source: 'EMAIL_CAMPAIGN',
              referrer_or_campaign_name: `newsletter-${year}-${month + 1}`,
              created_at: clickDate
            })
          }
        }
      }
    })
  })

  // Loyal Audience - Webinar email opens and attendance for specific leads
  const loyalAudienceLeads = ['LOYAL_001', 'LOYAL_002', 'LOYAL_003']
  loyalAudienceLeads.forEach(leadId => {
    const years = [2022, 2023, 2024]
    years.forEach(year => {
      // Generate 12-15 webinar email interactions per year
      for (let i = 1; i <= 13; i++) {
        const month = Math.floor(Math.random() * 12)
        const day = Math.floor(Math.random() * 28) + 1
        const actionDate = new Date(year, month, day)
        
        // Webinar email sent
        specificInteractions.push({
          id: `${leadId}_${year}_WEB_SENT_${i}`,
          user_id: leadId,
          action_date: actionDate,
          action_type: 'CAMPAIGN_SENT',
          description: `Webinar invitation sent - ${year}`,
          url: undefined,
          lead: 'YES',
          source: 'EMAIL_CAMPAIGN',
          referrer_or_campaign_name: `webinar-invite-${year}-${month + 1}`,
          created_at: actionDate
        })

        // Webinar email open (95% open rate for loyal audience)
        if (Math.random() > 0.05) {
          const openDate = new Date(actionDate)
          openDate.setHours(openDate.getHours() + Math.floor(Math.random() * 12))
          specificInteractions.push({
            id: `${leadId}_${year}_WEB_OPEN_${i}`,
            user_id: leadId,
            action_date: openDate,
            action_type: 'EMAIL_OPEN',
            description: `Opened webinar invitation - ${year}`,
            url: undefined,
            lead: 'YES',
            source: 'EMAIL_CAMPAIGN',
            referrer_or_campaign_name: `webinar-invite-${year}-${month + 1}`,
            created_at: openDate
          })

          // Webinar registration (60% registration rate)
          if (Math.random() > 0.4) {
            const regDate = new Date(openDate)
            regDate.setHours(regDate.getHours() + 1)
            specificInteractions.push({
              id: `${leadId}_${year}_WEB_REG_${i}`,
              user_id: leadId,
              action_date: regDate,
              action_type: 'WEBINAR_REGISTRATION',
              description: `Registered for webinar - ${year}`,
              url: `/webinar/registration-${year}-${month + 1}`,
              lead: 'YES',
              source: 'WEBINAR',
              referrer_or_campaign_name: `webinar-${year}-${month + 1}`,
              created_at: regDate
            })

            // Webinar attendance (80% attendance rate)
            if (Math.random() > 0.2) {
              const attendDate = new Date(regDate)
              attendDate.setDate(attendDate.getDate() + 7) // Webinar 7 days later
              specificInteractions.push({
                id: `${leadId}_${year}_WEB_ATT_${i}`,
                user_id: leadId,
                action_date: attendDate,
                action_type: 'WEBINAR_ATTENDANCE',
                description: `Attended webinar (full session) - ${year}`,
                url: `/webinar/session-${year}-${month + 1}`,
                lead: 'YES',
                source: 'WEBINAR',
                referrer_or_campaign_name: `webinar-${year}-${month + 1}`,
                created_at: attendDate
              })
            }
          }
        }
      }
    })
  })

  // Engaged Opportunities - Multiple meetings and active communication
  const engagedOpportunityLeads = ['ENG_OPP_001', 'ENG_OPP_002', 'ENG_OPP_003']
  engagedOpportunityLeads.forEach(leadId => {
    const submissionDate = new Date('2024-02-01') // Use a base date
    
    // Generate 5-8 demo/meeting interactions
    for (let i = 1; i <= 6; i++) {
      const meetingDate = new Date(submissionDate)
      meetingDate.setDate(meetingDate.getDate() + (i * 14)) // Meetings every 2 weeks
      
      specificInteractions.push({
        id: `${leadId}_DEMO_${i}`,
        user_id: leadId,
        action_date: meetingDate,
        action_type: 'DEMO_SCHEDULED',
        description: `Sales meeting #${i} scheduled`,
        url: '/demo/scheduled',
        lead: 'YES',
        source: 'DIRECT',
        referrer_or_campaign_name: `sales-meeting-${i}`,
        created_at: meetingDate
      })

      const attendDate = new Date(meetingDate)
      attendDate.setHours(attendDate.getHours() + 2)
      specificInteractions.push({
        id: `${leadId}_DEMO_ATT_${i}`,
        user_id: leadId,
        action_date: attendDate,
        action_type: 'DEMO_ATTENDED',
        description: `Attended sales meeting #${i} (60 minutes)`,
        url: '/demo/attended',
        lead: 'YES',
        source: 'DIRECT',
        referrer_or_campaign_name: `sales-meeting-${i}`,
        created_at: attendDate
      })
    }

    // Generate recent active communication (last 14 days)
    for (let i = 1; i <= 8; i++) {
      const recentDate = new Date()
      recentDate.setDate(recentDate.getDate() - Math.floor(Math.random() * 14))
      
      const activities = ['EMAIL_OPEN', 'EMAIL_CLICK', 'PAGE_VIEW']
      const activity = activities[Math.floor(Math.random() * activities.length)]
      
      specificInteractions.push({
        id: `${leadId}_RECENT_${i}`,
        user_id: leadId,
        action_date: recentDate,
        action_type: activity as any,
        description: `Recent engagement activity - ${activity}`,
        url: activity === 'PAGE_VIEW' ? '/pricing' : undefined,
        lead: 'YES',
        source: activity === 'PAGE_VIEW' ? 'DIRECT' : 'EMAIL_CAMPAIGN',
        referrer_or_campaign_name: `recent-engagement-${i}`,
        created_at: recentDate
      })
    }
  })

  // High Value Buyers - High engagement activities
  const highValueBuyers = ['HVB_001', 'HVB_002', 'HVB_003']
  highValueBuyers.forEach(leadId => {
    // Generate high-frequency recent interactions (last 30 days)
    for (let i = 1; i <= 15; i++) {
      const recentDate = new Date()
      recentDate.setDate(recentDate.getDate() - Math.floor(Math.random() * 30))
      
      const activities = ['EMAIL_OPEN', 'EMAIL_CLICK', 'PAGE_VIEW', 'CONTENT_DOWNLOAD']
      const activity = activities[Math.floor(Math.random() * activities.length)]
      
      specificInteractions.push({
        id: `${leadId}_HVB_${i}`,
        user_id: leadId,
        action_date: recentDate,
        action_type: activity as any,
        description: `High-value buyer activity - ${activity}`,
        url: activity === 'PAGE_VIEW' ? '/enterprise-solutions' : activity === 'CONTENT_DOWNLOAD' ? '/resources/enterprise-guide' : undefined,
        lead: 'YES',
        source: activity === 'PAGE_VIEW' ? 'DIRECT' : 'EMAIL_CAMPAIGN',
        referrer_or_campaign_name: `hvb-engagement-${i}`,
        created_at: recentDate
      })
    }
  })

  // Base Engagement - Low engagement activities
  const baseEngagementLeads = ['BASE_001', 'BASE_002', 'BASE_003']
  baseEngagementLeads.forEach(leadId => {
    // Generate minimal recent interactions (last 30 days)
    for (let i = 1; i <= 3; i++) {
      const recentDate = new Date()
      recentDate.setDate(recentDate.getDate() - Math.floor(Math.random() * 30))
      
      specificInteractions.push({
        id: `${leadId}_BASE_${i}`,
        user_id: leadId,
        action_date: recentDate,
        action_type: 'EMAIL_OPEN',
        description: `Minimal engagement - email open`,
        url: undefined,
        lead: 'YES',
        source: 'EMAIL_CAMPAIGN',
        referrer_or_campaign_name: `base-engagement-${i}`,
        created_at: recentDate
      })
    }
  })

  return specificInteractions
}

// Generate comprehensive mock interactions for all leads
export const mockInteractions: Interaction[] = [
  ...mockLeads.flatMap(lead => generateInteractionHistory(lead.id, lead.submissionDate)),
  ...generateSpecificInteractions()
]

// Generate non-lead users for engaged audience
const engagedAudienceUsers: User[] = [
  {
    id: 'ENG_AUD_001',
    email: 'prospect1@company.com',
    name: 'Alex Johnson',
    phone_number: '(555) 601-7001',
    company_name: 'Prospect Company A',
    cognito_id: undefined,
    created_at: new Date('2022-01-15'),
    first_name: 'Alex',
    last_name: 'Johnson',
    location: 'San Francisco, CA',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_002',
    email: 'prospect2@business.com',
    name: 'Lisa Chen',
    phone_number: '(555) 602-7002',
    company_name: 'Business Solutions B',
    cognito_id: undefined,
    created_at: new Date('2022-03-20'),
    first_name: 'Lisa',
    last_name: 'Chen',
    location: 'New York, NY',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_003',
    email: 'prospect3@startup.com',
    name: 'Mark Wilson',
    phone_number: '(555) 603-7003',
    company_name: 'Startup Innovations C',
    cognito_id: undefined,
    created_at: new Date('2022-06-10'),
    first_name: 'Mark',
    last_name: 'Wilson',
    location: 'Austin, TX',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_004',
    email: 'prospect4@enterprise.com',
    name: 'Emma Davis',
    phone_number: '(555) 604-7004',
    company_name: 'Enterprise Corp D',
    cognito_id: undefined,
    created_at: new Date('2022-08-25'),
    first_name: 'Emma',
    last_name: 'Davis',
    location: 'Chicago, IL',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_005',
    email: 'prospect5@company.org',
    name: 'Ryan Martinez',
    phone_number: '(555) 605-7005',
    company_name: 'Organization E',
    cognito_id: undefined,
    created_at: new Date('2022-11-05'),
    first_name: 'Ryan',
    last_name: 'Martinez',
    location: 'Seattle, WA',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_006',
    email: 'prospect6@business.net',
    name: 'Sophie Taylor',
    phone_number: '(555) 606-7006',
    company_name: 'Business Network F',
    cognito_id: undefined,
    created_at: new Date('2023-01-12'),
    first_name: 'Sophie',
    last_name: 'Taylor',
    location: 'Denver, CO',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_007',
    email: 'prospect7@startup.io',
    name: 'Jake Anderson',
    phone_number: '(555) 607-7007',
    company_name: 'Startup IO G',
    cognito_id: undefined,
    created_at: new Date('2023-04-18'),
    first_name: 'Jake',
    last_name: 'Anderson',
    location: 'Los Angeles, CA',
    updated_at: new Date('2024-03-01')
  },
  {
    id: 'ENG_AUD_008',
    email: 'prospect8@corp.com',
    name: 'Maya Patel',
    phone_number: '(555) 608-7008',
    company_name: 'Corporate H',
    cognito_id: undefined,
    created_at: new Date('2023-07-22'),
    first_name: 'Maya',
    last_name: 'Patel',
    location: 'Miami, FL',
    updated_at: new Date('2024-03-01')
  }
]

// Generate schema-aligned data
export const mockUsers: User[] = [
  ...mockLeads.map(lead => convertLeadToUserAndConversion(lead).user),
  ...engagedAudienceUsers
]
export const mockConversions: Conversion[] = mockLeads.map(lead => convertLeadToUserAndConversion(lead).conversion)