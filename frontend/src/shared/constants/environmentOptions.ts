// Environment-based options (optional approach)
// Useful if you want different options for dev/staging/production

const DEFAULT_PROJECTS = [
  { value: 'website-redesign', label: 'Website Redesign' },
  { value: 'mobile-app', label: 'Mobile App Development' },
  { value: 'database-migration', label: 'Database Migration' }
]

const DEFAULT_PROJECT_TYPES = [
  { value: 'client-work', label: 'Client Work' },
  { value: 'internal', label: 'Internal Project' },
  { value: 'maintenance', label: 'Maintenance' }
]

// You could extend this to read from environment variables:
// const CUSTOM_PROJECTS = process.env.REACT_APP_CUSTOM_PROJECTS 
//   ? JSON.parse(process.env.REACT_APP_CUSTOM_PROJECTS) 
//   : []

export const getProjectOptions = () => {
  // Could merge default + custom options here
  return DEFAULT_PROJECTS
}

export const getProjectTypeOptions = () => {
  return DEFAULT_PROJECT_TYPES
}