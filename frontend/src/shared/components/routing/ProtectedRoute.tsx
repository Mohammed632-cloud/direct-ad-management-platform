/**
 * Protected Route Component
 * Generic route protection with authentication and permission checks
 * 
 * @architecture Shared component - no feature dependencies
 */

import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { Button } from '../ui/button'

export interface ProtectedRouteProps {
  children: React.ReactNode
  requiresAuth?: boolean
  requiredPermissions?: string[]
  requiredRoles?: string[]
  fallback?: React.ReactNode
  redirectTo?: string
  onAccessDenied?: () => void
}

/**
 * Protected Route Component
 * 
 * Wraps routes with authentication and permission checks.
 * Features:
 * - Authentication check
 * - Permission-based access control
 * - Role-based access control
 * - Custom fallback UI
 * - Automatic redirect
 * - Design token styling
 * 
 * @example
 * ```tsx
 * <ProtectedRoute
 *   requiresAuth={true}
 *   requiredPermissions={['ads.manage']}
 *   redirectTo="/login"
 * >
 *   <AdManagementPage />
 * </ProtectedRoute>
 * ```
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiresAuth = false,
  requiredPermissions = [],
  requiredRoles = [],
  fallback,
  redirectTo = '/unauthorized',
  onAccessDenied
}) => {
  const navigate = useNavigate()
  
  // TODO: Replace with actual auth hook when available
  // This is a placeholder that should be replaced with your auth system
  const isAuthenticated = true // Mock - replace with: useAuth().isAuthenticated
  const userPermissions: string[] = [] // Mock - replace with: useAuth().permissions
  const userRoles: string[] = [] // Mock - replace with: useAuth().roles

  // Check authentication
  const needsAuth = requiresAuth && !isAuthenticated
  
  // Check permissions
  const hasPermission = requiredPermissions.length === 0 ||
    requiredPermissions.some(p => userPermissions.includes(p))
  
  // Check roles
  const hasRole = requiredRoles.length === 0 ||
    requiredRoles.some(r => userRoles.includes(r))
  
  const hasAccess = !needsAuth && hasPermission && hasRole

  // Handle redirect on access denied
  useEffect(() => {
    if (!hasAccess && redirectTo) {
      onAccessDenied?.()
      navigate(redirectTo, { replace: true })
    }
  }, [hasAccess, redirectTo, navigate, onAccessDenied])

  // If no access and should redirect, return null while redirecting
  if (!hasAccess && redirectTo) {
    return null
  }

  // If no access and custom fallback provided, show it
  if (!hasAccess && fallback) {
    return <>{fallback}</>
  }

  // If no access and no redirect/fallback, show default access denied UI
  if (!hasAccess) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-gray-50)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-4)'
      }}>
        <div style={{
          maxWidth: '28rem',
          width: '100%',
          backgroundColor: 'var(--color-white)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--color-gray-200)',
          padding: 'var(--space-8)',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 'var(--space-4)'
          }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              backgroundColor: 'var(--color-error-100)',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertTriangle style={{
                width: '2rem',
                height: '2rem',
                color: 'var(--color-error-600)'
              }} />
            </div>
          </div>
          
          <h2 style={{
            fontSize: 'var(--text-2xl)',
            fontWeight: 'var(--font-bold)',
            color: 'var(--color-gray-900)',
            marginBottom: 'var(--space-2)'
          }}>
            Access Denied
          </h2>
          
          <p style={{
            fontSize: 'var(--text-base)',
            color: 'var(--color-gray-600)',
            marginBottom: 'var(--space-6)'
          }}>
            You don't have permission to access this page. Please contact your administrator if you believe this is an error.
          </p>
          
          <Button
            onClick={() => navigate(-1)}
            style={{
              backgroundColor: 'var(--color-ocean-600)',
              color: 'var(--color-white)'
            }}
          >
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

export default ProtectedRoute

