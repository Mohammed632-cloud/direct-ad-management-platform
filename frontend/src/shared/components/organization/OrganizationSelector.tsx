/**
 * Organization Selector Component
 * 
 * Displays when no organization is selected, allowing users to choose
 * an organization to work with. Supports multi-tenant deployments.
 */

import React, { useState } from 'react'
import { Building2, ChevronRight } from 'lucide-react'
import { useOrganization } from '@/shared/hooks/useOrganization'
// import { Organization } from '@/features/subscription-management/types/entities'

interface OrganizationSelectorProps {
  organizations?: any[]
  onSelect?: (orgId: string) => void
}

export const OrganizationSelector: React.FC<OrganizationSelectorProps> = ({
  organizations = [],
  onSelect,
}) => {
  const { switchOrganization, isLoading } = useOrganization()
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null)

  // Mock organizations for now - will be replaced with actual API call
  const mockOrganizations: any[] = organizations.length > 0 ? organizations : [
    {
      id: 'org-1',
      name: 'Acme Corporation',
      displayName: 'Acme Corp',
      slug: 'acme-corp',
      isActive: true,
      settings: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'org-2',
      name: 'TechStart Inc',
      displayName: 'TechStart',
      slug: 'techstart',
      isActive: true,
      settings: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'org-3',
      name: 'Global Media Group',
      displayName: 'Global Media',
      slug: 'global-media',
      isActive: true,
      settings: {},
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]

  const handleSelectOrganization = async (orgId: string) => {
    setSelectedOrgId(orgId)
    
    try {
      await switchOrganization(orgId)
      onSelect?.(orgId)
    } catch (error) {
      console.error('Failed to switch organization:', error)
      setSelectedOrgId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-ocean-100 rounded-full mb-4">
            <Building2 className="h-8 w-8 text-ocean-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Select Organization
          </h1>
          <p className="text-gray-600">
            Choose an organization to continue to the subscription management platform
          </p>
        </div>

        {/* Organization List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {mockOrganizations.map((org, index) => (
            <button
              key={org.id}
              onClick={() => handleSelectOrganization(org.id)}
              disabled={isLoading && selectedOrgId === org.id}
              className={`
                w-full flex items-center justify-between p-6 text-left
                transition-colors duration-200
                ${index !== 0 ? 'border-t border-gray-200' : ''}
                ${isLoading && selectedOrgId === org.id
                  ? 'bg-ocean-50 cursor-wait'
                  : 'hover:bg-gray-50 cursor-pointer'
                }
                ${!org.isActive ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-ocean-100 rounded-lg flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-ocean-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {org.displayName || org.customerName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {org.slug}
                  </p>
                  {!org.isActive && (
                    <span className="inline-block mt-1 text-xs text-red-600 font-medium">
                      Inactive
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex-shrink-0">
                {isLoading && selectedOrgId === org.id ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-ocean-600" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Don't see your organization?{' '}
            <a href="#" className="text-ocean-600 hover:text-ocean-700 font-medium">
              Contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default OrganizationSelector
