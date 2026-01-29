import React from 'react'
import { X } from 'lucide-react'
import { cn } from '../../utils/cn'

export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Size variant of the close button */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  /** Theme variant */
  variant?: 'default' | 'dark' | 'colored' | 'danger'
  /** Additional CSS classes */
  className?: string
  /** Accessible label for screen readers */
  'aria-label'?: string
}

/**
 * CloseButton component with consistent styling and enhanced visibility
 * 
 * This component provides standardized close buttons across the application
 * with improved size, hover states, and accessibility features.
 */
export const CloseButton = React.forwardRef<HTMLButtonElement, CloseButtonProps>(
  ({ 
    size = 'md', 
    variant = 'default', 
    className, 
    'aria-label': ariaLabel = 'Close',
    ...props 
  }, ref) => {
    // Base styles with proper positioning and visibility
    const baseStyles = cn(
      'rounded-md transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      // Default variant: white icon with subtle hover
      variant === 'default' && 'text-white hover:bg-white/10 focus:ring-white/50',
      // Dark variant: dark icon with light hover
      variant === 'dark' && 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
      // Colored variant: ocean theme
      variant === 'colored' && 'text-ocean-600 hover:bg-ocean-50 focus:ring-ocean-500',
      // Danger variant: red theme
      variant === 'danger' && 'text-red-600 hover:bg-red-50 focus:ring-red-500'
    )
    
    // Size-specific padding and dimensions
    const sizeStyles = cn(
      size === 'xs' && 'p-1',
      size === 'sm' && 'p-1.5',
      size === 'md' && 'p-2',
      size === 'lg' && 'p-2.5',
      size === 'xl' && 'p-3',
      size === '2xl' && 'p-4'
    )
    
    return (
      <button
        ref={ref}
        type="button"
        className={cn(baseStyles, sizeStyles, className)}
        aria-label={ariaLabel}
        {...props}
      >
        <X className={cn(
          // Icon sizes match button sizes for maximum visibility
          size === 'xs' && 'w-4 h-4',
          size === 'sm' && 'w-5 h-5',
          size === 'md' && 'w-6 h-6',
          size === 'lg' && 'w-6 h-6',
          size === 'xl' && 'w-8 h-8',
          size === '2xl' && 'w-10 h-10'
        )} />
      </button>
    )
  }
)

CloseButton.displayName = 'CloseButton'

// Convenience components for common use cases
export const ModalCloseButton = React.forwardRef<HTMLButtonElement, Omit<CloseButtonProps, 'size'>>(
  ({ className, ...props }, ref) => (
    <CloseButton
      ref={ref}
      size="lg"
      className={className}
      {...props}
    />
  )
)

export const CardCloseButton = React.forwardRef<HTMLButtonElement, Omit<CloseButtonProps, 'size' | 'className'>>(
  (props, ref) => (
    <CloseButton
      ref={ref}
      size="sm"
      className="close-button-card"
      {...props}
    />
  )
)

export const InlineCloseButton = React.forwardRef<HTMLButtonElement, Omit<CloseButtonProps, 'className'>>(
  ({ size = 'sm', ...props }, ref) => (
    <CloseButton
      ref={ref}
      size={size}
      className="close-button-inline"
      {...props}
    />
  )
)

export const BadgeCloseButton = React.forwardRef<HTMLButtonElement, Omit<CloseButtonProps, 'size' | 'className'>>(
  (props, ref) => (
    <CloseButton
      ref={ref}
      size="xs"
      className="close-button-badge"
      {...props}
    />
  )
)

ModalCloseButton.displayName = 'ModalCloseButton'
CardCloseButton.displayName = 'CardCloseButton'
InlineCloseButton.displayName = 'InlineCloseButton'
BadgeCloseButton.displayName = 'BadgeCloseButton'