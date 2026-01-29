/**
 * Accessibility Utilities
 * 
 * Comprehensive utilities for ensuring WCAG 2.1 Level AA compliance
 * across the Events and Sponsorships modules.
 */

/**
 * Color Contrast Utilities
 */
export const colorContrast = {
  /**
   * Calculate relative luminance of a color
   * @param r Red value (0-255)
   * @param g Green value (0-255)
   * @param b Blue value (0-255)
   */
  getLuminance(r: number, g: number, b: number): number {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * (rs ?? 0) + 0.7152 * (gs ?? 0) + 0.0722 * (bs ?? 0)
  },

  /**
   * Calculate contrast ratio between two colors
   * @param rgb1 First color [r, g, b]
   * @param rgb2 Second color [r, g, b]
   */
  getContrastRatio(rgb1: [number, number, number], rgb2: [number, number, number]): number {
    const lum1 = this.getLuminance(...rgb1)
    const lum2 = this.getLuminance(...rgb2)
    const lighter = Math.max(lum1, lum2)
    const darker = Math.min(lum1, lum2)
    return (lighter + 0.05) / (darker + 0.05)
  },

  /**
   * Check if contrast ratio meets WCAG AA standards
   * @param ratio Contrast ratio
   * @param level 'AA' or 'AAA'
   * @param isLargeText Whether text is large (18pt+ or 14pt+ bold)
   */
  meetsWCAG(ratio: number, level: 'AA' | 'AAA' = 'AA', isLargeText: boolean = false): boolean {
    if (level === 'AAA') {
      return isLargeText ? ratio >= 4.5 : ratio >= 7
    }
    return isLargeText ? ratio >= 3 : ratio >= 4.5
  },

  /**
   * Verify color combinations used in the application
   */
  verifyDesignTokens(): Record<string, { ratio: number; passes: boolean }> {
    const results: Record<string, { ratio: number; passes: boolean }> = {}
    
    // Ocean theme colors against white background
    const white: [number, number, number] = [255, 255, 255]
    const ocean800: [number, number, number] = [7, 89, 133]
    const ocean600: [number, number, number] = [2, 132, 199]
    const gray600: [number, number, number] = [75, 85, 99]
    const gray700: [number, number, number] = [55, 65, 81]
    
    results['ocean-800-on-white'] = {
      ratio: this.getContrastRatio(ocean800, white),
      passes: this.meetsWCAG(this.getContrastRatio(ocean800, white))
    }
    
    results['ocean-600-on-white'] = {
      ratio: this.getContrastRatio(ocean600, white),
      passes: this.meetsWCAG(this.getContrastRatio(ocean600, white))
    }
    
    results['gray-600-on-white'] = {
      ratio: this.getContrastRatio(gray600, white),
      passes: this.meetsWCAG(this.getContrastRatio(gray600, white))
    }
    
    results['gray-700-on-white'] = {
      ratio: this.getContrastRatio(gray700, white),
      passes: this.meetsWCAG(this.getContrastRatio(gray700, white))
    }
    
    return results
  }
}

/**
 * ARIA Label Generators
 */
export const ariaLabels = {
  /**
   * Generate accessible label for table row
   */
  tableRow(itemName: string, itemType: string): string {
    return `${itemType}: ${itemName}`
  },

  /**
   * Generate accessible label for action button
   */
  actionButton(action: string, itemName: string): string {
    return `${action} ${itemName}`
  },

  /**
   * Generate accessible label for status indicator
   */
  statusIndicator(status: string, itemName: string): string {
    return `Status: ${status} for ${itemName}`
  },

  /**
   * Generate accessible label for metric card
   */
  metricCard(metricName: string, value: string | number, description?: string): string {
    const base = `${metricName}: ${value}`
    return description ? `${base}. ${description}` : base
  },

  /**
   * Generate accessible label for filter
   */
  filter(filterName: string, selectedCount: number): string {
    if (selectedCount === 0) {
      return `${filterName} filter: No filters applied`
    }
    return `${filterName} filter: ${selectedCount} ${selectedCount === 1 ? 'option' : 'options'} selected`
  },

  /**
   * Generate accessible label for pagination
   */
  pagination(currentPage: number, totalPages: number, totalItems: number): string {
    return `Page ${currentPage} of ${totalPages}, showing ${totalItems} total items`
  },

  /**
   * Generate accessible label for form field with validation
   */
  formField(fieldName: string, isRequired: boolean, hasError: boolean, errorMessage?: string): string {
    let label = fieldName
    if (isRequired) label += ', required'
    if (hasError && errorMessage) label += `, error: ${errorMessage}`
    return label
  },

  /**
   * Generate accessible label for modal
   */
  modal(title: string, description?: string): string {
    return description ? `${title}. ${description}` : title
  },

  /**
   * Generate accessible label for tab
   */
  tab(tabName: string, isActive: boolean, hasErrors: boolean = false): string {
    let label = tabName
    if (isActive) label += ', currently selected'
    if (hasErrors) label += ', contains errors'
    return label
  }
}

/**
 * Keyboard Navigation Utilities
 */
export const keyboardNav = {
  /**
   * Check if key is an action key (Enter or Space)
   */
  isActionKey(event: React.KeyboardEvent): boolean {
    return event.key === 'Enter' || event.key === ' '
  },

  /**
   * Check if key is an arrow key
   */
  isArrowKey(event: React.KeyboardEvent): boolean {
    return ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)
  },

  /**
   * Handle keyboard navigation in a list
   */
  handleListNavigation(
    event: React.KeyboardEvent,
    currentIndex: number,
    totalItems: number,
    onSelect: (index: number) => void
  ): void {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const nextIndex = (currentIndex + 1) % totalItems
      onSelect(nextIndex)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      const prevIndex = (currentIndex - 1 + totalItems) % totalItems
      onSelect(prevIndex)
    } else if (event.key === 'Home') {
      event.preventDefault()
      onSelect(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      onSelect(totalItems - 1)
    }
  },

  /**
   * Handle keyboard navigation in a grid
   */
  handleGridNavigation(
    event: React.KeyboardEvent,
    currentRow: number,
    currentCol: number,
    totalRows: number,
    totalCols: number,
    onSelect: (row: number, col: number) => void
  ): void {
    let newRow = currentRow
    let newCol = currentCol

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        newRow = Math.min(currentRow + 1, totalRows - 1)
        break
      case 'ArrowUp':
        event.preventDefault()
        newRow = Math.max(currentRow - 1, 0)
        break
      case 'ArrowRight':
        event.preventDefault()
        newCol = Math.min(currentCol + 1, totalCols - 1)
        break
      case 'ArrowLeft':
        event.preventDefault()
        newCol = Math.max(currentCol - 1, 0)
        break
      case 'Home':
        event.preventDefault()
        newCol = 0
        break
      case 'End':
        event.preventDefault()
        newCol = totalCols - 1
        break
    }

    if (newRow !== currentRow || newCol !== currentCol) {
      onSelect(newRow, newCol)
    }
  },

  /**
   * Trap focus within a container (for modals)
   */
  trapFocus(container: HTMLElement, event: KeyboardEvent): void {
    if (event.key !== 'Tab') return

    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey) {
      if (document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      }
    } else {
      if (document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }
  }
}

/**
 * Screen Reader Utilities
 */
export const screenReader = {
  /**
   * Announce message to screen readers
   */
  announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    const announcement = document.createElement('div')
    announcement.setAttribute('role', 'status')
    announcement.setAttribute('aria-live', priority)
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    
    document.body.appendChild(announcement)
    
    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  },

  /**
   * Format number for screen readers
   */
  formatNumber(value: number, unit?: string): string {
    const formatted = new Intl.NumberFormat('en-US').format(value)
    return unit ? `${formatted} ${unit}` : formatted
  },

  /**
   * Format date for screen readers
   */
  formatDate(date: Date, includeTime: boolean = false): string {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
    
    if (includeTime) {
      options.hour = 'numeric'
      options.minute = 'numeric'
    }
    
    return new Intl.DateTimeFormat('en-US', options).format(date)
  },

  /**
   * Format currency for screen readers
   */
  formatCurrency(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount)
  },

  /**
   * Format percentage for screen readers
   */
  formatPercentage(value: number, decimals: number = 0): string {
    return `${value.toFixed(decimals)} percent`
  },

  /**
   * Describe loading state
   */
  loadingMessage(itemType: string): string {
    return `Loading ${itemType}, please wait`
  },

  /**
   * Describe error state
   */
  errorMessage(itemType: string, error: string): string {
    return `Error loading ${itemType}: ${error}`
  },

  /**
   * Describe empty state
   */
  emptyMessage(itemType: string, hasFilters: boolean): string {
    if (hasFilters) {
      return `No ${itemType} found matching your filters. Try adjusting your filters to see more results.`
    }
    return `No ${itemType} available. Get started by creating your first ${itemType}.`
  }
}

/**
 * Focus Management Utilities
 */
export const focusManagement = {
  /**
   * Set focus to element by ID
   */
  focusElement(elementId: string, delay: number = 0): void {
    setTimeout(() => {
      const element = document.getElementById(elementId)
      if (element) {
        element.focus()
      }
    }, delay)
  },

  /**
   * Set focus to first error in form
   */
  focusFirstError(formElement: HTMLFormElement): void {
    const firstError = formElement.querySelector<HTMLElement>('[aria-invalid="true"]')
    if (firstError) {
      firstError.focus()
    }
  },

  /**
   * Save and restore focus (useful for modals)
   */
  createFocusManager() {
    let previousFocus: HTMLElement | null = null

    return {
      save(): void {
        previousFocus = document.activeElement as HTMLElement
      },
      restore(): void {
        if (previousFocus) {
          previousFocus.focus()
          previousFocus = null
        }
      }
    }
  },

  /**
   * Get all focusable elements within a container
   */
  getFocusableElements(container: HTMLElement): HTMLElement[] {
    const selector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    return Array.from(container.querySelectorAll<HTMLElement>(selector))
  },

  /**
   * Check if element is visible and focusable
   */
  isFocusable(element: HTMLElement): boolean {
    if (element.hasAttribute('disabled') || element.getAttribute('aria-hidden') === 'true') {
      return false
    }
    
    const style = window.getComputedStyle(element)
    return style.display !== 'none' && style.visibility !== 'hidden'
  }
}

/**
 * Validation and Error Handling
 */
export const accessibilityValidation = {
  /**
   * Validate that all images have alt text
   */
  validateImages(container: HTMLElement): string[] {
    const errors: string[] = []
    const images = container.querySelectorAll('img')
    
    images.forEach((img, index) => {
      if (!img.hasAttribute('alt')) {
        errors.push(`Image ${index + 1} is missing alt text`)
      }
    })
    
    return errors
  },

  /**
   * Validate that all form inputs have labels
   */
  validateFormLabels(form: HTMLFormElement): string[] {
    const errors: string[] = []
    const inputs = form.querySelectorAll('input, select, textarea')
    
    inputs.forEach((input) => {
      const id = input.getAttribute('id')
      const ariaLabel = input.getAttribute('aria-label')
      const ariaLabelledBy = input.getAttribute('aria-labelledby')
      
      if (!id && !ariaLabel && !ariaLabelledBy) {
        errors.push(`Input "${input.getAttribute('name') || 'unnamed'}" has no accessible label`)
      }
      
      if (id) {
        const label = form.querySelector(`label[for="${id}"]`)
        if (!label && !ariaLabel && !ariaLabelledBy) {
          errors.push(`Input with id "${id}" has no associated label`)
        }
      }
    })
    
    return errors
  },

  /**
   * Validate that interactive elements are keyboard accessible
   */
  validateKeyboardAccess(container: HTMLElement): string[] {
    const errors: string[] = []
    const interactiveElements = container.querySelectorAll('[onclick], [onkeydown]')
    
    interactiveElements.forEach((element) => {
      const tagName = element.tagName.toLowerCase()
      const role = element.getAttribute('role')
      const tabindex = element.getAttribute('tabindex')
      
      // Check if element is naturally focusable or has tabindex
      const isNaturallyFocusable = ['a', 'button', 'input', 'select', 'textarea'].includes(tagName)
      const isFocusable = isNaturallyFocusable || tabindex !== null
      
      if (!isFocusable) {
        errors.push(`Interactive element <${tagName}> is not keyboard accessible`)
      }
      
      // Check for appropriate role
      if (!isNaturallyFocusable && !role) {
        errors.push(`Interactive element <${tagName}> should have an appropriate ARIA role`)
      }
    })
    
    return errors
  },

  /**
   * Run all accessibility validations
   */
  validateAll(container: HTMLElement): {
    images: string[]
    forms: string[]
    keyboard: string[]
    hasErrors: boolean
  } {
    const images = this.validateImages(container)
    const forms: string[] = []
    const formElements = container.querySelectorAll('form')
    formElements.forEach(form => {
      forms.push(...this.validateFormLabels(form))
    })
    const keyboard = this.validateKeyboardAccess(container)
    
    return {
      images,
      forms,
      keyboard,
      hasErrors: images.length > 0 || forms.length > 0 || keyboard.length > 0
    }
  }
}

/**
 * Utility to generate unique IDs for accessibility
 */
export const generateId = (() => {
  let counter = 0
  return (prefix: string = 'a11y'): string => {
    counter++
    return `${prefix}-${counter}-${Date.now()}`
  }
})()

/**
 * Export all utilities
 */
export const a11y = {
  colorContrast,
  ariaLabels,
  keyboardNav,
  screenReader,
  focusManagement,
  validation: accessibilityValidation,
  generateId,
}

export default a11y
