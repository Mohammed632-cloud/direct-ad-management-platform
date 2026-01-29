/**
 * Mobile Responsive Container
 * Provides responsive layout container with mobile optimizations
 */

import React from 'react'
import { useMobileDetection } from '@/shared/hooks/useMobileDetection'

interface MobileResponsiveContainerProps {
  children: React.ReactNode
  className?: string
  mobileClassName?: string
  tabletClassName?: string
  desktopClassName?: string
  enableTouchOptimization?: boolean
}

export const MobileResponsiveContainer: React.FC<MobileResponsiveContainerProps> = ({
  children,
  className = '',
  mobileClassName = '',
  tabletClassName = '',
  desktopClassName = '',
  enableTouchOptimization = true,
}) => {
  const { isMobile, isTablet, isDesktop, isTouchDevice } = useMobileDetection()

  const responsiveClass = isMobile
    ? mobileClassName
    : isTablet
    ? tabletClassName
    : desktopClassName

  const touchClass = enableTouchOptimization && isTouchDevice ? 'touch-optimized' : ''

  return (
    <div className={`${className} ${responsiveClass} ${touchClass}`.trim()}>
      {children}
    </div>
  )
}

/**
 * Mobile-optimized grid container
 */
interface ResponsiveGridProps {
  children: React.ReactNode
  cols?: {
    mobile?: number
    tablet?: number
    desktop?: number
  }
  gap?: {
    mobile?: number
    tablet?: number
    desktop?: number
  }
  className?: string
}

export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  cols = { mobile: 1, tablet: 2, desktop: 4 },
  gap = { mobile: 4, tablet: 4, desktop: 4 },
  className = '',
}) => {
  const { isMobile, isTablet } = useMobileDetection()

  const gridCols = isMobile
    ? `grid-cols-${cols.mobile || 1}`
    : isTablet
    ? `grid-cols-${cols.tablet || 2}`
    : `grid-cols-${cols.desktop || 4}`

  const gridGap = isMobile
    ? `gap-${gap.mobile || 4}`
    : isTablet
    ? `gap-${gap.tablet || 4}`
    : `gap-${gap.desktop || 4}`

  return <div className={`grid ${gridCols} ${gridGap} ${className}`.trim()}>{children}</div>
}

/**
 * Mobile-optimized stack container
 */
interface ResponsiveStackProps {
  children: React.ReactNode
  direction?: {
    mobile?: 'vertical' | 'horizontal'
    tablet?: 'vertical' | 'horizontal'
    desktop?: 'vertical' | 'horizontal'
  }
  spacing?: {
    mobile?: number
    tablet?: number
    desktop?: number
  }
  className?: string
}

export const ResponsiveStack: React.FC<ResponsiveStackProps> = ({
  children,
  direction = { mobile: 'vertical', tablet: 'horizontal', desktop: 'horizontal' },
  spacing = { mobile: 4, tablet: 4, desktop: 6 },
  className = '',
}) => {
  const { isMobile, isTablet } = useMobileDetection()

  const flexDirection = isMobile
    ? direction.mobile === 'vertical'
      ? 'flex-col'
      : 'flex-row'
    : isTablet
    ? direction.tablet === 'vertical'
      ? 'flex-col'
      : 'flex-row'
    : direction.desktop === 'vertical'
    ? 'flex-col'
    : 'flex-row'

  const gap = isMobile
    ? `gap-${spacing.mobile || 4}`
    : isTablet
    ? `gap-${spacing.tablet || 4}`
    : `gap-${spacing.desktop || 6}`

  return <div className={`flex ${flexDirection} ${gap} ${className}`.trim()}>{children}</div>
}

/**
 * Mobile-optimized button group
 */
interface ResponsiveButtonGroupProps {
  children: React.ReactNode
  stackOnMobile?: boolean
  className?: string
}

export const ResponsiveButtonGroup: React.FC<ResponsiveButtonGroupProps> = ({
  children,
  stackOnMobile = true,
  className = '',
}) => {
  const { isMobile } = useMobileDetection()

  const flexClass = stackOnMobile && isMobile ? 'flex-col' : 'flex-row'
  const gapClass = stackOnMobile && isMobile ? 'gap-2' : 'gap-2'

  return <div className={`flex ${flexClass} ${gapClass} ${className}`.trim()}>{children}</div>
}
