// Time Tracking Dropdown Options
// Easy to modify - just add/remove items from these arrays

export const PROJECT_OPTIONS = [
  { value: 'website-redesign', label: 'Website Redesign' },
  { value: 'mobile-app', label: 'Mobile App Development' },
  { value: 'database-migration', label: 'Database Migration' },
  { value: 'marketing-campaign', label: 'Marketing Campaign' },
  { value: 'client-onboarding', label: 'Client Onboarding' },
  { value: 'internal-tools', label: 'Internal Tools' },
  { value: 'training', label: 'Training & Development' },
  { value: 'maintenance', label: 'System Maintenance' },
  { value: 'research', label: 'Research & Analysis' },
  { value: 'documentation', label: 'Documentation' }
]

export const PROJECT_TYPE_OPTIONS = [
  { value: 'client-work', label: 'Client Work' },
  { value: 'internal', label: 'Internal Project' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'research', label: 'Research & Development' },
  { value: 'training', label: 'Training' },
  { value: 'admin', label: 'Administrative' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'sales', label: 'Sales Support' }
]

export const SERVICE_RATE_OPTIONS = [
  { value: 'consulting', label: 'Consulting', rate: 150 },
  { value: 'development', label: 'Development', rate: 125 },
  { value: 'design', label: 'Design', rate: 100 },
  { value: 'project-management', label: 'Project Management', rate: 110 },
  { value: 'training', label: 'Training', rate: 95 },
  { value: 'support', label: 'Technical Support', rate: 85 },
  { value: 'analysis', label: 'Business Analysis', rate: 120 },
  { value: 'testing', label: 'Quality Assurance', rate: 90 },
  { value: 'documentation', label: 'Documentation', rate: 75 },
  { value: 'maintenance', label: 'System Maintenance', rate: 80 }
]

// Service rate interface for type safety
export interface ServiceRate {
  value: string
  label: string
  rate: number
}

// Quick way to add new options:
// 1. Add to the array above
// 2. Save the file
// 3. Options appear immediately in dropdowns