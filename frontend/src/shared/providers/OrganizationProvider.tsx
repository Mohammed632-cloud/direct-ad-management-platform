/**
 * Organization Context Provider
 * Context provider for managing organization context across the application
 * Supports multi-tenant deployments with organization switching
 */

import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react'
import { Organization } from '@/features/subscription-management/types/entities'

interface OrganizationContextValue {
  // Current organization state
  organizationId: string | null
  organization: Organization | null
  isLoading: boolean
  error: string | null
  
  // Actions
  switchOrganization: (orgId: string) => Promise<void>
  refreshOrganization: () => Promise<void>
  clearOrganization: () => void
  
  // Utilities
  isOrganizationLoaded: boolean
}

const OrganizationContext = createContext<OrganizationContextValue | undefined>(undefined)

interface OrganizationProviderProps {
  children: ReactNode
  initialOrganizationId?: string
  autoLoad?: boolean
}

const STORAGE_KEY = 'currentOrganizationId'

const OrganizationProviderComponent: React.FC<OrganizationProviderProps> = ({
  children,
  initialOrganizationId,
  autoLoad = true,
}) => {
  const [organizationId, setOrganizationId] = useState<string | null>(null)
  const [organization, setOrganization] = useState<Organization | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load organization from storage on mount
  useEffect(() => {
    if (autoLoad) {
      const savedOrgId = localStorage.getItem(STORAGE_KEY)
      const orgIdToLoad = initialOrganizationId || savedOrgId
      
      if (orgIdToLoad) {
        setOrganizationId(orgIdToLoad)
        loadOrganization(orgIdToLoad)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoLoad, initialOrganizationId])

  // Load organization data
  const loadOrganization = useCallback(async (orgId: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // TODO: Replace with actual API call when backend is ready
      // For now, create a mock organization
      const mockOrganization: Organization = {
        id: orgId,
        name: `Organization ${orgId}`,
        displayName: `Organization ${orgId}`,
        slug: `org-${orgId}`,
        isActive: true,
        settings: {},
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 100))
      
      setOrganization(mockOrganization)
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load organization'
      setError(errorMessage)
      console.error('Failed to load organization:', err)
      
      // Clear invalid organization
      setOrganization(null)
      setOrganizationId(null)
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Switch to a different organization
  const switchOrganization = useCallback(async (orgId: string) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, orgId)
      
      // Update state
      setOrganizationId(orgId)
      
      // Load organization data
      await loadOrganization(orgId)
      
      // Clear any cached data (e.g., React Query cache)
      // This will be implemented when we integrate with the backend
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to switch organization'
      setError(errorMessage)
      console.error('Failed to switch organization:', err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [loadOrganization])

  // Refresh current organization data
  const refreshOrganization = useCallback(async () => {
    if (organizationId) {
      await loadOrganization(organizationId)
    }
  }, [organizationId, loadOrganization])

  // Clear organization context
  const clearOrganization = useCallback(() => {
    setOrganization(null)
    setOrganizationId(null)
    setError(null)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const contextValue: OrganizationContextValue = React.useMemo(() => ({
    organizationId,
    organization,
    isLoading,
    error,
    switchOrganization,
    refreshOrganization,
    clearOrganization,
    isOrganizationLoaded: !!organization,
  }), [
    organizationId,
    organization,
    isLoading,
    error,
    switchOrganization,
    refreshOrganization,
    clearOrganization,
  ])

  return (
    <OrganizationContext.Provider value={contextValue}>
      {children}
    </OrganizationContext.Provider>
  )
}

OrganizationProviderComponent.displayName = 'OrganizationProvider'

export const OrganizationProvider = React.memo(OrganizationProviderComponent)

/**
 * Hook to use the organization context
 * Throws an error if used outside of OrganizationProvider
 */
export const useOrganization = (): OrganizationContextValue => {
  const context = useContext(OrganizationContext)
  
  if (context === undefined) {
    throw new Error('useOrganization must be used within an OrganizationProvider')
  }
  
  return context
}

/**
 * Hook for components that need organization but can work without it
 * Returns null if used outside of OrganizationProvider
 */
export const useOptionalOrganization = (): OrganizationContextValue | null => {
  const context = useContext(OrganizationContext)
  return context || null
}

/**
 * Higher-order component for pages that require organization context
 */
export const withOrganization = <P extends object>(
  Component: React.ComponentType<P>,
  options: { 
    requireOrganization?: boolean
    fallbackComponent?: React.ComponentType<P>
  } = {}
) => {
  const { requireOrganization = true, fallbackComponent: FallbackComponent } = options
  
  return (props: P) => {
    const { organization, isLoading, error } = useOptionalOrganization() || {}
    
    if (isLoading) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ocean-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading organization...</p>
          </div>
        </div>
      )
    }
    
    if (requireOrganization && !organization) {
      if (FallbackComponent) {
        return <FallbackComponent {...props} />
      }
      
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="h-12 w-12 text-red-600 mx-auto mb-4">⚠️</div>
            <p className="text-gray-900 font-semibold">No Organization Selected</p>
            <p className="text-gray-600">Please select an organization to continue.</p>
          </div>
        </div>
      )
    }
    
    if (error) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="h-12 w-12 text-red-600 mx-auto mb-4">❌</div>
            <p className="text-gray-900 font-semibold">Organization Error</p>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      )
    }
    
    return <Component {...props} />
  }
}

export default OrganizationProvider
