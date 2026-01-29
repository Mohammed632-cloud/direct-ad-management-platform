/**
 * Unified styling system for filter components
 * Ensures consistent visual feedback across all filter types
 */

import { useMemo } from 'react'

export const filterStyles = {
  // Base filter container styles
  container: {
    base: "inline-flex border border-gray-300 rounded-md bg-white overflow-hidden",
    connected: "inline-flex border border-gray-300 rounded-md bg-white", // For connected filters
    standalone: "relative border border-gray-300 rounded-md bg-white" // For standalone filters
  },

  // Individual filter field styles
  field: {
    base: "h-9 min-w-[140px] px-3 text-sm font-normal bg-white border-0 transition-all duration-200 ease-in-out hover:shadow-sm",
    inactive: "text-gray-500 hover:bg-gray-50",
    active: "text-gray-900 bg-blue-50 hover:bg-blue-100 shadow-sm",
    connected: "rounded-none", // For connected filters (no individual rounding)
    standalone: "rounded-md", // For standalone filters
    separator: "border-l border-gray-300" // For separators between connected filters
  },

  // Badge styles for active indicators
  badge: {
    base: "h-4 px-1.5 text-xs transition-colors duration-150",
    active: "bg-blue-600 text-white hover:bg-blue-700",
    count: "bg-blue-600 text-white", // For count badges
    status: "bg-green-600 text-white" // For status badges
  },

  // Icon styles
  icon: {
    base: "w-4 h-4 transition-all duration-150",
    inactive: "opacity-50",
    active: "opacity-70",
    chevron: "transition-transform duration-150" // For dropdown chevrons
  },

  // Dropdown styles
  dropdown: {
    base: "absolute top-full left-0 right-0 z-50 bg-white border border-gray-200 rounded-md shadow-lg max-h-64 overflow-y-auto",
    animation: "animate-in fade-in-0 zoom-in-95 duration-200",
    item: "flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm",
    header: "flex items-center justify-between p-2 border-b border-gray-100",
    separator: "mx-3 my-2 border-t border-gray-200"
  },

  // Search input styles
  search: {
    base: "w-48 h-9 px-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150",
    active: "border-blue-300 bg-blue-50",
    placeholder: "placeholder-gray-400"
  },

  // Reset button styles
  reset: {
    base: "h-9 px-3 text-sm transition-all duration-200 ease-in-out",
    enabled: "text-red-600 hover:text-red-700 hover:bg-red-50 hover:scale-105",
    disabled: "text-gray-400 cursor-not-allowed"
  }
}

/**
 * Generate CSS classes for filter components
 */
export const getFilterClasses = {
  /**
   * Get classes for filter container
   */
  container: (type: 'connected' | 'standalone' = 'standalone') => {
    return type === 'connected' ? filterStyles.container.connected : filterStyles.container.standalone
  },

  /**
   * Get classes for filter field
   */
  field: (options: {
    isActive: boolean
    isConnected?: boolean
    hasLeftSeparator?: boolean
  }) => {
    const { isActive, isConnected = false, hasLeftSeparator = false } = options
    
    const classes = [
      isActive ? filterStyles.field.active : filterStyles.field.inactive,
      isConnected ? filterStyles.field.connected : filterStyles.field.standalone
    ]

    if (hasLeftSeparator) {
      classes.push(filterStyles.field.separator)
    }

    return classes.join(' ')
  },

  /**
   * Get classes for active badge
   */
  badge: (type: 'count' | 'status' = 'count') => {
    return [
      filterStyles.badge.base,
      type === 'count' ? filterStyles.badge.count : filterStyles.badge.status
    ].join(' ')
  },

  /**
   * Get classes for icons
   */
  icon: (isActive: boolean, type: 'chevron' | 'default' = 'default') => {
    const classes = [
      filterStyles.icon.base,
      isActive ? filterStyles.icon.active : filterStyles.icon.inactive
    ]

    if (type === 'chevron') {
      classes.push(filterStyles.icon.chevron)
    }

    return classes.join(' ')
  },

  /**
   * Get classes for dropdown
   */
  dropdown: () => {
    return [filterStyles.dropdown.base, filterStyles.dropdown.animation].join(' ')
  },

  /**
   * Get classes for search input
   */
  search: (isActive: boolean) => {
    return [
      filterStyles.search.base,
      filterStyles.search.placeholder,
      isActive ? filterStyles.search.active : ''
    ].join(' ')
  },

  /**
   * Get classes for reset button
   */
  reset: (isEnabled: boolean) => {
    return [
      filterStyles.reset.base,
      isEnabled ? filterStyles.reset.enabled : filterStyles.reset.disabled
    ].join(' ')
  }
}

/**
 * Animation variants for filter components
 */
export const filterAnimations = {
  // Dropdown open/close animations
  dropdown: {
    open: "animate-in fade-in-0 zoom-in-95 duration-200",
    close: "animate-out fade-out-0 zoom-out-95 duration-150"
  },

  // Badge animations
  badge: {
    appear: "animate-in fade-in-0 scale-in-95 duration-150",
    disappear: "animate-out fade-out-0 scale-out-95 duration-150"
  },

  // Hover effects
  hover: {
    scale: "hover:scale-105 transition-transform duration-150",
    shadow: "hover:shadow-sm transition-shadow duration-150",
    background: "hover:bg-gray-50 transition-colors duration-150"
  }
}

/**
 * Consistent color palette for filters
 */
export const filterColors = {
  // Primary colors (blue theme)
  primary: {
    50: 'rgb(239, 246, 255)',   // Light background for active states
    100: 'rgb(219, 234, 254)',  // Badge backgrounds
    600: 'rgb(37, 99, 235)',    // Primary badge color
    700: 'rgb(29, 78, 216)'     // Hover states
  },

  // Gray colors for inactive states
  gray: {
    50: 'rgb(249, 250, 251)',   // Hover backgrounds
    300: 'rgb(209, 213, 219)',  // Borders
    400: 'rgb(156, 163, 175)',  // Placeholder text
    500: 'rgb(107, 114, 128)',  // Inactive text
    600: 'rgb(75, 85, 99)',     // Active text
    900: 'rgb(17, 24, 39)'      // Dark text
  },

  // Status colors
  status: {
    success: 'rgb(34, 197, 94)',   // Green for success states
    warning: 'rgb(245, 158, 11)',  // Yellow for warning states
    error: 'rgb(239, 68, 68)'      // Red for error states
  }
}

/**
 * Accessibility helpers for filter components
 */
export const filterA11y = {
  // ARIA labels for different filter states
  labels: {
    activeFilter: (filterName: string, count: number) => 
      `${filterName} filter active with ${count} selection${count !== 1 ? 's' : ''}`,
    inactiveFilter: (filterName: string) => 
      `${filterName} filter inactive`,
    clearFilter: (filterName: string) => 
      `Clear ${filterName} filter`,
    openDropdown: (filterName: string) => 
      `Open ${filterName} filter dropdown`,
    closeDropdown: (filterName: string) => 
      `Close ${filterName} filter dropdown`
  },

  // Keyboard navigation helpers
  keyboard: {
    // Common key handlers for filter components
    handleKeyDown: (event: React.KeyboardEvent, callbacks: {
      onEnter?: () => void
      onSpace?: () => void
      onEscape?: () => void
      onArrowDown?: () => void
      onArrowUp?: () => void
    }) => {
      switch (event.key) {
        case 'Enter':
          event.preventDefault()
          callbacks.onEnter?.()
          break
        case ' ':
          event.preventDefault()
          callbacks.onSpace?.()
          break
        case 'Escape':
          event.preventDefault()
          callbacks.onEscape?.()
          break
        case 'ArrowDown':
          event.preventDefault()
          callbacks.onArrowDown?.()
          break
        case 'ArrowUp':
          event.preventDefault()
          callbacks.onArrowUp?.()
          break
      }
    }
  }
}

/**
 * Performance optimizations for filter components
 */
export const _filterPerformance = {
  // Debounce utility for search inputs
  debounce: <T extends (...args: Record<string, unknown>[]) => any>(
    func: T,
    wait: number
  ): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout
    return (...args: Parameters<T>) => {
      clearTimeout(timeout)
      timeout = setTimeout(() => func(...args), wait)
    }
  },

  // Memoization helpers
  memo: {
    // Memoize filter options to prevent unnecessary re-renders
    filterOptions: (options: Record<string, unknown>[]) => {
      return useMemo(() => options, [JSON.stringify(options)])
    },

    // Memoize filter state calculations
    filterState: (filters: Record<string, unknown>[]) => {
      return useMemo(() => {
        return {
          activeCount: filters.filter(f => f.isActive).length,
          totalCount: filters.length,
          hasActive: filters.some(f => f.isActive)
        }
      }, [filters])
    }
  }
}