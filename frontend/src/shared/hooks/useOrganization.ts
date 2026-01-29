/**
 * Organization Hook
 * 
 * Custom hook for accessing organization context with helper functions
 * for organization checks and utilities.
 */

import { useOrganization as useOrgContext, useOptionalOrganization } from '@/shared/providers/OrganizationProvider'

/**
 * Main hook to access organization context
 * Throws error if used outside OrganizationProvider
 */
export const useOrganization = () => {
  const context = useOrgContext()
  
  return {
    ...context,
    
    /**
     * Check if a specific organization is currently selected
     */
    isOrganization: (orgId: string): boolean => {
      return context.organizationId === orgId
    },
    
    /**
     * Check if organization is loaded and ready
     */
    isReady: (): boolean => {
      return !context.isLoading && !!context.organization && !context.error
    },
    
    /**
     * Get organization ID or throw error if not set
     */
    requireOrganizationId: (): string => {
      if (!context.organizationId) {
        throw new Error('Organization ID is required but not set')
      }
      return context.organizationId
    },
    
    /**
     * Get organization or throw error if not loaded
     */
    requireOrganization: () => {
      if (!context.organization) {
        throw new Error('Organization is required but not loaded')
      }
      return context.organization
    },
    
    /**
     * Check if user has access to organization
     * TODO: Implement actual permission checking when auth is integrated
     */
    hasAccess: (orgId: string): boolean => {
      // For now, return true. Will be implemented with proper auth
      return true
    },
    
    /**
     * Get organization setting by key
     */
    getSetting: <T = any>(key: string, defaultValue?: T): T | undefined => {
      if (!context.organization?.settings) {
        return defaultValue
      }
      return (context.organization.settings[key] as T) ?? defaultValue
    },
    
    /**
     * Check if organization is active
     */
    isActive: (): boolean => {
      return context.organization?.isActive ?? false
    },
  }
}

/**
 * Hook for optional organization context
 * Returns null if used outside provider
 */
export const useOptionalOrganizationContext = () => {
  const context = useOptionalOrganization()
  
  if (!context) {
    return null
  }
  
  return {
    ...context,
    
    isOrganization: (orgId: string): boolean => {
      return context.organizationId === orgId
    },
    
    isReady: (): boolean => {
      return !context.isLoading && !!context.organization && !context.error
    },
    
    getSetting: <T = any>(key: string, defaultValue?: T): T | undefined => {
      if (!context.organization?.settings) {
        return defaultValue
      }
      return (context.organization.settings[key] as T) ?? defaultValue
    },
    
    isActive: (): boolean => {
      return context.organization?.isActive ?? false
    },
  }
}

/**
 * Hook to get just the organization ID
 * Useful for components that only need the ID
 */
export const useOrganizationId = (): string | null => {
  const { organizationId } = useOrgContext()
  return organizationId
}

/**
 * Hook to get just the organization ID (required)
 * Throws error if organization ID is not set
 */
export const useRequiredOrganizationId = (): string => {
  const { organizationId } = useOrgContext()
  
  if (!organizationId) {
    throw new Error('Organization ID is required but not set')
  }
  
  return organizationId
}

export default useOrganization
