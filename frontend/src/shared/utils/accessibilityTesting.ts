/**
 * Accessibility Testing Utilities
 * 
 * Utilities for testing and validating accessibility compliance
 */

import { a11y } from './accessibility'

interface AccessibilityTestResult {
  passed: boolean
  errors: string[]
  warnings: string[]
  info: string[]
}

/**
 * Run comprehensive accessibility tests on a component
 */
export const testAccessibility = (container: HTMLElement): AccessibilityTestResult => {
  const errors: string[] = []
  const warnings: string[] = []
  const info: string[] = []

  // Test 1: Check for images without alt text
  const imageErrors = a11y.validation.validateImages(container)
  errors.push(...imageErrors)

  // Test 2: Check for form labels
  const forms = container.querySelectorAll('form')
  forms.forEach(form => {
    const formErrors = a11y.validation.validateFormLabels(form)
    errors.push(...formErrors)
  })

  // Test 3: Check for keyboard accessibility
  const keyboardErrors = a11y.validation.validateKeyboardAccess(container)
  errors.push(...keyboardErrors)

  // Test 4: Check for proper heading hierarchy
  const headingWarnings = validateHeadingHierarchy(container)
  warnings.push(...headingWarnings)

  // Test 5: Check for color contrast
  const contrastResults = a11y.colorContrast.verifyDesignTokens()
  Object.entries(contrastResults).forEach(([key, result]) => {
    if (!result.passes) {
      warnings.push(`Color combination "${key}" has insufficient contrast ratio: ${result.ratio.toFixed(2)}`)
    } else {
      info.push(`Color combination "${key}" passes WCAG AA: ${result.ratio.toFixed(2)}`)
    }
  })

  // Test 6: Check for ARIA attributes
  const ariaWarnings = validateAriaAttributes(container)
  warnings.push(...ariaWarnings)

  // Test 7: Check for landmark regions
  const landmarkInfo = validateLandmarkRegions(container)
  info.push(...landmarkInfo)

  // Test 8: Check for language attribute
  if (!document.documentElement.hasAttribute('lang')) {
    errors.push('Document is missing lang attribute on <html> element')
  }

  // Test 9: Check for page title
  if (!document.title || document.title.trim() === '') {
    errors.push('Document is missing a title')
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    info,
  }
}

/**
 * Validate heading hierarchy
 */
function validateHeadingHierarchy(container: HTMLElement): string[] {
  const warnings: string[] = []
  const headings = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'))
  
  if (headings.length === 0) {
    warnings.push('No headings found in container')
    return warnings
  }

  let previousLevel = 0
  headings.forEach((heading, index) => {
    const _level = parseInt(heading.tagName.substring(1))
    
    if (index === 0 && level !== 1) {
      warnings.push(`First heading should be h1, but found ${heading.tagName}`)
    }
    
    if (level > previousLevel + 1) {
      warnings.push(`Heading hierarchy skipped from h${previousLevel} to h${level}`)
    }
    
    previousLevel = level
  })

  return warnings
}

/**
 * Validate ARIA attributes
 */
function validateAriaAttributes(container: HTMLElement): string[] {
  const warnings: string[] = []
  
  // Check for elements with role but no aria-label
  const elementsWithRole = container.querySelectorAll('[role]')
  elementsWithRole.forEach(element => {
    const role = element.getAttribute('role')
    const hasLabel = element.hasAttribute('aria-label') || 
                     element.hasAttribute('aria-labelledby') ||
                     element.textContent?.trim()
    
    if (!hasLabel && role !== 'presentation' && role !== 'none') {
      warnings.push(`Element with role="${role}" should have an accessible label`)
    }
  })

  // Check for aria-hidden on focusable elements
  const hiddenFocusable = container.querySelectorAll('[aria-hidden="true"] button, [aria-hidden="true"] a, [aria-hidden="true"] input')
  if (hiddenFocusable.length > 0) {
    warnings.push(`Found ${hiddenFocusable.length} focusable elements with aria-hidden="true"`)
  }

  // Check for aria-describedby references
  const describedByElements = container.querySelectorAll('[aria-describedby]')
  describedByElements.forEach(element => {
    const describedBy = element.getAttribute('aria-describedby')
    if (describedBy) {
      const ids = describedBy.split(' ')
      ids.forEach(id => {
        if (!document.getElementById(id)) {
          warnings.push(`aria-describedby references non-existent id: ${id}`)
        }
      })
    }
  })

  return warnings
}

/**
 * Validate landmark regions
 */
function validateLandmarkRegions(container: HTMLElement): string[] {
  const info: string[] = []
  
  const landmarks = {
    main: container.querySelectorAll('main, [role="main"]').length,
    navigation: container.querySelectorAll('nav, [role="navigation"]').length,
    banner: container.querySelectorAll('header, [role="banner"]').length,
    contentinfo: container.querySelectorAll('footer, [role="contentinfo"]').length,
    complementary: container.querySelectorAll('aside, [role="complementary"]').length,
    search: container.querySelectorAll('[role="search"]').length,
  }

  Object.entries(landmarks).forEach(([landmark, count]) => {
    if (count > 0) {
      info.push(`Found ${count} ${landmark} landmark${count > 1 ? 's' : ''}`)
    }
  })

  if (landmarks.main === 0) {
    info.push('Consider adding a main landmark for primary content')
  }

  if (landmarks.main > 1) {
    info.push('Multiple main landmarks found - ensure only one is visible at a time')
  }

  return info
}

/**
 * Test keyboard navigation
 */
export const testKeyboardNavigation = (container: HTMLElement): AccessibilityTestResult => {
  const errors: string[] = []
  const warnings: string[] = []
  const info: string[] = []

  // Get all focusable elements
  const focusableElements = a11y.focusManagement.getFocusableElements(container)
  
  info.push(`Found ${focusableElements.length} focusable elements`)

  // Check tab order
  const tabIndexElements = container.querySelectorAll('[tabindex]')
  tabIndexElements.forEach(element => {
    const tabIndex = element.getAttribute('tabindex')
    if (tabIndex && parseInt(tabIndex) > 0) {
      warnings.push(`Element has positive tabindex (${tabIndex}), which can disrupt natural tab order`)
    }
  })

  // Check for keyboard traps
  focusableElements.forEach((element, index) => {
    if (!a11y.focusManagement.isFocusable(element)) {
      warnings.push(`Element at index ${index} is not focusable despite being in focusable elements list`)
    }
  })

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    info,
  }
}

/**
 * Test screen reader compatibility
 */
export const testScreenReaderCompatibility = (container: HTMLElement): AccessibilityTestResult => {
  const errors: string[] = []
  const warnings: string[] = []
  const info: string[] = []

  // Check for proper semantic HTML
  const semanticElements = {
    article: container.querySelectorAll('article').length,
    section: container.querySelectorAll('section').length,
    nav: container.querySelectorAll('nav').length,
    aside: container.querySelectorAll('aside').length,
    header: container.querySelectorAll('header').length,
    footer: container.querySelectorAll('footer').length,
    main: container.querySelectorAll('main').length,
  }

  let semanticCount = 0
  Object.values(semanticElements).forEach(count => {
    semanticCount += count
  })

  if (semanticCount === 0) {
    warnings.push('No semantic HTML5 elements found - consider using semantic elements for better screen reader support')
  } else {
    info.push(`Found ${semanticCount} semantic HTML5 elements`)
  }

  // Check for tables with proper structure
  const tables = container.querySelectorAll('table')
  tables.forEach((table, index) => {
    const hasCaption = table.querySelector('caption')
    const hasThead = table.querySelector('thead')
    const hasTh = table.querySelectorAll('th').length > 0

    if (!hasCaption) {
      warnings.push(`Table ${index + 1} is missing a caption`)
    }
    if (!hasThead) {
      warnings.push(`Table ${index + 1} is missing a thead element`)
    }
    if (!hasTh) {
      errors.push(`Table ${index + 1} is missing th elements for headers`)
    }
  })

  // Check for lists
  const lists = container.querySelectorAll('ul, ol')
  lists.forEach((list, index) => {
    const listItems = list.querySelectorAll(':scope > li')
    if (listItems.length === 0) {
      warnings.push(`List ${index + 1} has no list items`)
    }
  })

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    info,
  }
}

/**
 * Generate accessibility report
 */
export const generateAccessibilityReport = (container: HTMLElement): string => {
  const generalTests = testAccessibility(container)
  const keyboardTests = testKeyboardNavigation(container)
  const screenReaderTests = testScreenReaderCompatibility(container)

  let report = '# Accessibility Test Report\n\n'
  report += `Generated: ${new Date().toLocaleString()}\n\n`

  // Summary
  const totalErrors = generalTests.errors.length + keyboardTests.errors.length + screenReaderTests.errors.length
  const totalWarnings = generalTests.warnings.length + keyboardTests.warnings.length + screenReaderTests.warnings.length
  
  report += '## Summary\n\n'
  report += `- **Status**: ${totalErrors === 0 ? '✅ PASSED' : '❌ FAILED'}\n`
  report += `- **Errors**: ${totalErrors}\n`
  report += `- **Warnings**: ${totalWarnings}\n\n`

  // General Tests
  report += '## General Accessibility Tests\n\n'
  if (generalTests.errors.length > 0) {
    report += '### Errors\n\n'
    generalTests.errors.forEach(error => {
      report += `- ❌ ${error}\n`
    })
    report += '\n'
  }
  if (generalTests.warnings.length > 0) {
    report += '### Warnings\n\n'
    generalTests.warnings.forEach(warning => {
      report += `- ⚠️ ${warning}\n`
    })
    report += '\n'
  }
  if (generalTests.info.length > 0) {
    report += '### Info\n\n'
    generalTests.info.forEach(info => {
      report += `- ℹ️ ${info}\n`
    })
    report += '\n'
  }

  // Keyboard Navigation Tests
  report += '## Keyboard Navigation Tests\n\n'
  if (keyboardTests.errors.length > 0) {
    report += '### Errors\n\n'
    keyboardTests.errors.forEach(error => {
      report += `- ❌ ${error}\n`
    })
    report += '\n'
  }
  if (keyboardTests.warnings.length > 0) {
    report += '### Warnings\n\n'
    keyboardTests.warnings.forEach(warning => {
      report += `- ⚠️ ${warning}\n`
    })
    report += '\n'
  }
  if (keyboardTests.info.length > 0) {
    report += '### Info\n\n'
    keyboardTests.info.forEach(info => {
      report += `- ℹ️ ${info}\n`
    })
    report += '\n'
  }

  // Screen Reader Tests
  report += '## Screen Reader Compatibility Tests\n\n'
  if (screenReaderTests.errors.length > 0) {
    report += '### Errors\n\n'
    screenReaderTests.errors.forEach(error => {
      report += `- ❌ ${error}\n`
    })
    report += '\n'
  }
  if (screenReaderTests.warnings.length > 0) {
    report += '### Warnings\n\n'
    screenReaderTests.warnings.forEach(warning => {
      report += `- ⚠️ ${warning}\n`
    })
    report += '\n'
  }
  if (screenReaderTests.info.length > 0) {
    report += '### Info\n\n'
    screenReaderTests.info.forEach(info => {
      report += `- ℹ️ ${info}\n`
    })
    report += '\n'
  }

  // Recommendations
  report += '## Recommendations\n\n'
  if (totalErrors > 0) {
    report += '1. Fix all errors before deploying to production\n'
  }
  if (totalWarnings > 0) {
    report += '2. Review and address warnings to improve accessibility\n'
  }
  report += '3. Test with actual screen readers (NVDA, JAWS, VoiceOver)\n'
  report += '4. Test keyboard navigation manually\n'
  report += '5. Verify color contrast with automated tools\n'
  report += '6. Conduct user testing with people who use assistive technologies\n'

  return report
}

/**
 * Log accessibility report to console
 */
export const logAccessibilityReport = (container: HTMLElement): void => {
  const report = generateAccessibilityReport(container)
  console.log(report)
}

/**
 * Export accessibility report as downloadable file
 */
export const downloadAccessibilityReport = (container: HTMLElement, filename: string = 'accessibility-report.md'): void => {
  const report = generateAccessibilityReport(container)
  const blob = new Blob([report], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export default {
  testAccessibility,
  testKeyboardNavigation,
  testScreenReaderCompatibility,
  generateAccessibilityReport,
  logAccessibilityReport,
  downloadAccessibilityReport,
}
