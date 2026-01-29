import React from 'react'
import { X, ChevronRight } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { useNavigate } from 'react-router-dom'
import { BackButton } from '@/shared/components/ui/BackButton'

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  subtitle?: string
  onClose?: () => void
  className?: string
  children?: React.ReactNode
  breadcrumbs?: Breadcrumb[]
  actions?: React.ReactNode
  onBack?: () => void
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  onClose,
  className,
  children,
  breadcrumbs,
  actions,
  onBack
}) => {
  const navigate = useNavigate()

  const handleBack = () => {
    console.log('PageHeader handleBack called', { onBack: !!onBack, breadcrumbs })
    if (onBack) {
      console.log('Calling onBack prop')
      onBack()
    } else if (breadcrumbs && breadcrumbs.length > 1) {
      const parentBreadcrumb = breadcrumbs[breadcrumbs.length - 2]
      console.log('Navigating to parent breadcrumb', parentBreadcrumb)
      if (parentBreadcrumb?.href) {
        navigate(parentBreadcrumb.href)
      } else {
        navigate(-1)
      }
    } else {
      console.log('Navigating back -1')
      navigate(-1)
    }
  }

  const showBackButton = onBack || (breadcrumbs && breadcrumbs.length > 1)
  console.log('PageHeader render', { showBackButton, onBack: !!onBack, breadcrumbsLength: breadcrumbs?.length })

  return (
    <div className={cn('relative mb-6', className)}>
      {/* Close button - always in top right corner, larger size */}
      {onClose && (
        <button
          onClick={onClose}
          className="close-button-page"
          aria-label="Close page"
        >
          <X className="w-6 h-6" />
        </button>
      )}
      
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="flex items-center gap-2 mb-3">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <ChevronRight className="h-4 w-4 text-gray-400" />
              )}
              {crumb.href && index < breadcrumbs.length - 1 ? (
                <button
                  onClick={() => navigate(crumb.href!)}
                  className="text-sm text-ocean-600 hover:text-ocean-700 hover:underline transition-colors"
                >
                  {crumb.label}
                </button>
              ) : (
                <span 
                  className={cn(
                    'text-sm',
                    index === breadcrumbs.length - 1 
                      ? 'text-gray-600 font-medium' 
                      : 'text-gray-500'
                  )}
                >
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Header content with optional back button and actions */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Back button */}
          {showBackButton && (
            <BackButton onClick={handleBack} className="mt-1" />
          )}
          
          {/* Title and subtitle */}
          <div className="flex-1 min-w-0">
            <h1 
              className="text-2xl font-bold mb-2"
              style={{ color: 'var(--color-ocean-800)' }}
            >
              {title}
            </h1>
            
            {/* Subtitle with accent bar */}
            {subtitle && (
              <h2 className="page-subheader">
                {subtitle}
              </h2>
            )}
            
            {/* Additional content */}
            {children}
          </div>
        </div>

        {/* Actions area */}
        {actions && (
          <div className="flex items-center gap-2 flex-shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

interface PageSubheaderProps {
  children: React.ReactNode
  className?: string
  accordion?: boolean  // Only show accent bar for accordion-style pages
}

export const PageSubheader: React.FC<PageSubheaderProps> = ({
  children,
  className,
  accordion = false
}) => {
  return (
    <h2 className={cn(
      'page-subheader',
      accordion && 'page-subheader--accordion',
      className
    )}>
      {children}
    </h2>
  )
}

// Convenience component for accordion-style subheaders
export const AccordionSubheader: React.FC<Omit<PageSubheaderProps, 'accordion'>> = (props) => (
  <PageSubheader {...props} accordion={true} />
)

export default PageHeader