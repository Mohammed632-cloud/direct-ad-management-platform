import type { 
  ZIndexDebugInfo,
  ZIndexIssue
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'

/**
 * Layout issue detection utilities
 * Handles detection of common layout problems
 */
export class LayoutIssueDetector {
  /**
   * Detect layout issues in an element
   */
  detectLayoutIssues(element: HTMLElement): string[] {
    const issues: string[] = []
    const computed = window.getComputedStyle(element)
    
    // Detect flexbox issues
    issues.push(...this.detectFlexboxIssues(element, computed))
    
    // Detect grid issues
    issues.push(...this.detectGridIssues(element, computed))
    
    // Detect positioning issues
    issues.push(...this.detectPositioningIssues(element, computed))
    
    // Detect overflow issues
    issues.push(...this.detectOverflowIssues(element, computed))
    
    return issues
  }

  /**
   * Detect flexbox-specific issues
   */
  detectFlexboxIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    if (computed.display === 'flex' || computed.display === 'inline-flex') {
      // Check for common flexbox issues
      if (computed.flexWrap === 'nowrap' && computed.overflow === 'hidden') {
        issues.push('Flex items may overflow with nowrap and hidden overflow')
      }
      
      if (computed.justifyContent === 'stretch' && computed.alignItems === 'stretch') {
        issues.push('Both justify-content and align-items are stretch - may cause unexpected sizing')
      }
      
      if (computed.gap === '0px' && computed.rowGap === '0px' && computed.columnGap === '0px') {
        // Check if children have margins that could be replaced with gap
        const children = Array.from(element.children)
        const hasMargins = children.some(child => {
          const childComputed = window.getComputedStyle(child as HTMLElement)
          return parseFloat(childComputed.marginTop) > 0 || parseFloat(childComputed.marginLeft) > 0
        })
        
        if (hasMargins) {
          issues.push('Consider using gap instead of margins for spacing')
        }
      }
      
      // Check for flex items with fixed dimensions that might not flex properly
      const children = Array.from(element.children)
      children.forEach((child, index) => {
        const childComputed = window.getComputedStyle(child as HTMLElement)
        const flexGrow = parseFloat(childComputed.flexGrow) || 0
        const flexShrink = parseFloat(childComputed.flexShrink) || 1
        const flexBasis = childComputed.flexBasis
        
        if (flexGrow === 0 && flexShrink === 0 && flexBasis === 'auto') {
          issues.push(`Flex item ${index} has no flex properties - may not behave as expected`)
        }
      })
    }
    
    return issues
  }

  /**
   * Detect grid-specific issues
   */
  detectGridIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    if (computed.display === 'grid' || computed.display === 'inline-grid') {
      // Check for common grid issues
      if (computed.gridTemplateColumns === 'none' && computed.gridTemplateRows === 'none') {
        issues.push('Grid container has no defined columns or rows')
      }
      
      if (computed.gap === '0px' && computed.rowGap === '0px' && computed.columnGap === '0px') {
        // Check if children have margins that could be replaced with gap
        const children = Array.from(element.children)
        const hasMargins = children.some(child => {
          const childComputed = window.getComputedStyle(child as HTMLElement)
          return parseFloat(childComputed.marginTop) > 0 || parseFloat(childComputed.marginLeft) > 0
        })
        
        if (hasMargins) {
          issues.push('Consider using gap instead of margins for spacing')
        }
      }
      
      // Check for implicit grid items
      const children = Array.from(element.children)
      const hasImplicitItems = children.some(child => {
        const childComputed = window.getComputedStyle(child as HTMLElement)
        return childComputed.gridColumnStart === 'auto' && childComputed.gridRowStart === 'auto'
      })
      
      if (hasImplicitItems) {
        issues.push('Some grid items are using implicit placement - consider explicit positioning')
      }
      
      // Check for grid items that span beyond defined grid
      children.forEach((child, index) => {
        const childComputed = window.getComputedStyle(child as HTMLElement)
        const columnStart = childComputed.gridColumnStart
        const columnEnd = childComputed.gridColumnEnd
        const rowStart = childComputed.gridRowStart
        const rowEnd = childComputed.gridRowEnd
        
        if (columnStart !== 'auto' && columnEnd !== 'auto') {
          const start = parseInt(columnStart) || 1
          const end = parseInt(columnEnd) || 1
          if (end <= start) {
            issues.push(`Grid item ${index} has invalid column span: ${columnStart} to ${columnEnd}`)
          }
        }
        
        if (rowStart !== 'auto' && rowEnd !== 'auto') {
          const start = parseInt(rowStart) || 1
          const end = parseInt(rowEnd) || 1
          if (end <= start) {
            issues.push(`Grid item ${index} has invalid row span: ${rowStart} to ${rowEnd}`)
          }
        }
      })
    }
    
    return issues
  }

  /**
   * Detect positioning issues
   */
  detectPositioningIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    // Check for positioned elements without z-index
    if (computed.position !== 'static' && computed.zIndex === 'auto') {
      issues.push('Positioned element without z-index may cause stacking issues')
    }
    
    // Check for absolute positioning without relative parent
    if (computed.position === 'absolute') {
      let parent = element.parentElement
      let hasRelativeParent = false
      
      while (parent && parent !== document.body) {
        const parentComputed = window.getComputedStyle(parent)
        if (parentComputed.position === 'relative' || parentComputed.position === 'absolute' || parentComputed.position === 'fixed') {
          hasRelativeParent = true
          break
        }
        parent = parent.parentElement
      }
      
      if (!hasRelativeParent) {
        issues.push('Absolutely positioned element without relative parent - may position relative to viewport')
      }
    }
    
    // Check for fixed positioning issues
    if (computed.position === 'fixed') {
      const rect = element.getBoundingClientRect()
      if (rect.top < 0 || rect.left < 0) {
        issues.push('Fixed positioned element is partially outside viewport')
      }
    }
    
    // Check for sticky positioning without proper parent
    if (computed.position === 'sticky') {
      const parent = element.parentElement
      if (parent) {
        const parentComputed = window.getComputedStyle(parent)
        if (parentComputed.overflow === 'hidden') {
          issues.push('Sticky positioned element with hidden overflow parent may not work as expected')
        }
      }
    }
    
    return issues
  }

  /**
   * Detect overflow issues
   */
  detectOverflowIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    // Check for overflow issues
    if (computed.overflow === 'hidden') {
      const rect = element.getBoundingClientRect()
      const children = Array.from(element.children)
      
      const hasOverflowingChildren = children.some(child => {
        const childRect = (child as HTMLElement).getBoundingClientRect()
        return childRect.right > rect.right || 
               childRect.bottom > rect.bottom ||
               childRect.left < rect.left ||
               childRect.top < rect.top
      })
      
      if (hasOverflowingChildren) {
        issues.push('Element with hidden overflow has children that extend beyond bounds')
      }
    }
    
    // Check for scrollable elements without proper sizing
    if (computed.overflow === 'auto' || computed.overflow === 'scroll') {
      const rect = element.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) {
        issues.push('Scrollable element has zero dimensions')
      }
    }
    
    // Check for text overflow
    if (computed.textOverflow === 'ellipsis') {
      if (computed.whiteSpace !== 'nowrap' && computed.whiteSpace !== 'pre') {
        issues.push('Text overflow ellipsis requires white-space: nowrap')
      }
    }
    
    return issues
  }

  /**
   * Detect z-index conflicts
   */
  detectZIndexConflicts(elements: ZIndexDebugInfo['elements']): ZIndexIssue[] {
    const conflicts: ZIndexIssue[] = []
    
    for (let i = 0; i < elements.length; i++) {
      for (let j = i + 1; j < elements.length; j++) {
        const elementA = elements[i]
        const elementB = elements[j]
        if (!elementA || !elementB) continue
        
        // Check if elements overlap
        if (this.elementsOverlap(elementA, elementB)) {
          const zIndexA = elementA.zIndex === 'auto' ? 0 : parseInt(elementA.zIndex as string) || 0
          const zIndexB = elementB.zIndex === 'auto' ? 0 : parseInt(elementB.zIndex as string) || 0
          
          // Check if z-index values are the same or conflicting
          if (zIndexA === zIndexB) {
            conflicts.push({
              type: 'same-z-index',
              elements: [elementA.element, elementB.element],
              zIndex: zIndexA,
              description: `Elements have the same z-index value: ${zIndexA}`,
              severity: 'warning'
            })
          } else if (zIndexA > zIndexB && (elementA.rect?.top ?? 0) > (elementB.rect?.top ?? 0)) {
            // Element with higher z-index appears below element with lower z-index
            conflicts.push({
              type: 'z-index-order',
              elements: [elementA.element, elementB.element],
              zIndex: Math.max(zIndexA, zIndexB),
              description: `Element with z-index ${zIndexA} appears below element with z-index ${zIndexB}`,
              severity: 'error'
            })
          }
        }
      }
    }
    
    return conflicts
  }

  /**
   * Check if two elements overlap
   */
  private elementsOverlap(elementA: ZIndexDebugInfo['elements'][0], elementB: ZIndexDebugInfo['elements'][0]): boolean {
    const a = elementA.rect!
    const b = elementB.rect!
    
    return !(a.left + a.width < b.left || 
             b.left + b.width < a.left || 
             a.top + a.height < b.top || 
             b.top + b.height < a.top)
  }
}
