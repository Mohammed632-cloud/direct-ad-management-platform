/**
 * Visual CSS Debugging System
 * Main entry point for all visual debugging tools
 */

export { VisualDebugger } from './VisualDebugger'
export { TableDebugger } from './TableDebugger'
export { LayoutDebugger } from './LayoutDebugger'

// Re-export types
export type {
  DebugOverlay,
  OverlayConfig,
  TableDebugInfo,
  TableIssue,
  FlexboxDebugInfo,
  GridDebugInfo,
  ZIndexDebugInfo,
  StyleInspection,
  ElementMeasurements,
  InteractiveDebugSession
} from '../types'

/**
 * Main Visual Debugging Interface
 * Provides a unified API for all visual debugging tools
 */
export class CSSVisualDebugger {
  private static instance: CSSVisualDebugger | null = null
  
  private visualDebugger: VisualDebugger
  private tableDebugger: TableDebugger
  private layoutDebugger: LayoutDebugger
  
  private constructor() {
    this.visualDebugger = VisualDebugger.getInstance()
    this.tableDebugger = TableDebugger.getInstance()
    this.layoutDebugger = LayoutDebugger.getInstance()
  }
  
  /**
   * Get singleton instance
   */
  static getInstance(): CSSVisualDebugger {
    if (!this.instance) {
      this.instance = new CSSVisualDebugger()
    }
    return this.instance
  }
  
  /**
   * Initialize all visual debugging tools
   */
  initialize(): void {
    this.visualDebugger.initialize()
    this.tableDebugger.initialize()
    this.layoutDebugger.initialize()
  }
  
  /**
   * Show element boundaries and spacing
   */
  showElementBoundaries(element: HTMLElement, config?: Partial<OverlayConfig>): string {
    return this.visualDebugger.showElementBoundaries(element, config)
  }
  
  /**
   * Highlight element spacing (margin/padding)
   */
  highlightSpacing(element: HTMLElement, config?: Partial<OverlayConfig>): string {
    return this.visualDebugger.highlightSpacing(element, config)
  }
  
  /**
   * Display flexbox layout information
   */
  displayFlexboxInfo(container: HTMLElement, config?: Partial<OverlayConfig>): string {
    return this.visualDebugger.displayFlexboxInfo(container, config)
  }
  
  /**
   * Show grid layout with lines and areas
   */
  showGridLayout(container: HTMLElement, config?: Partial<OverlayConfig>): string {
    return this.visualDebugger.showGridLayout(container, config)
  }
  
  /**
   * Highlight table structure (table-specific)
   */
  highlightTableStructure(table: HTMLTableElement, config?: Partial<OverlayConfig>): TableDebugInfo {
    return this.tableDebugger.highlightTableStructure(table, config)
  }
  
  /**
   * Show row heights and column widths (table-specific)
   */
  showTableMeasurements(table: HTMLTableElement, config?: Partial<OverlayConfig>): void {
    this.tableDebugger.showRowHeights(table, config)
    this.tableDebugger.displayColumnWidths(table, config)
  }
  
  /**
   * Visualize cell padding and borders (table-specific)
   */
  visualizeCellPadding(table: HTMLTableElement, config?: Partial<OverlayConfig>): void {
    this.tableDebugger.visualizeCellPadding(table, config)
  }
  
  /**
   * Check table compliance with design system
   */
  checkTableCompliance(table: HTMLTableElement): TableIssue[] {
    return this.tableDebugger.checkTableCompliance(table)
  }
  
  /**
   * Visualize flexbox layout (layout-specific)
   */
  visualizeFlexboxLayout(container: HTMLElement, config?: Partial<OverlayConfig>): FlexboxDebugInfo | null {
    return this.layoutDebugger.visualizeFlexboxLayout(container, config)
  }
  
  /**
   * Display grid layout (layout-specific)
   */
  displayGridLayout(container: HTMLElement, config?: Partial<OverlayConfig>): GridDebugInfo | null {
    return this.layoutDebugger.displayGridLayout(container, config)
  }
  
  /**
   * Visualize z-index stacking context
   */
  visualizeZIndexStacking(container: HTMLElement, config?: Partial<OverlayConfig>): ZIndexDebugInfo {
    return this.layoutDebugger.visualizeZIndexStacking(container, config)
  }
  
  /**
   * Detect layout issues
   */
  detectLayoutIssues(element: HTMLElement): string[] {
    return this.layoutDebugger.detectLayoutIssues(element)
  }
  
  /**
   * Remove specific overlay
   */
  removeOverlay(overlayId: string): void {
    this.visualDebugger.removeOverlay(overlayId)
  }
  
  /**
   * Clear all overlays
   */
  clearAllOverlays(): void {
    this.visualDebugger.clearAllOverlays()
  }
  
  /**
   * Toggle overlay visibility
   */
  toggleOverlay(overlayId: string): void {
    this.visualDebugger.toggleOverlay(overlayId)
  }
  
  /**
   * Debug element comprehensively (all applicable tools)
   */
  debugElement(element: HTMLElement, config?: Partial<OverlayConfig>): {
    boundaries: string
    spacing: string
    layout?: string
    table?: TableDebugInfo
    issues: string[]
  } {
    const result: any = {
      boundaries: this.showElementBoundaries(element, config),
      spacing: this.highlightSpacing(element, config),
      issues: []
    }
    
    // Check if element is a table
    if (element.tagName === 'TABLE') {
      result.table = this.highlightTableStructure(element as HTMLTableElement, config)
      result.issues.push(...result.table.issues.map((issue: TableIssue) => issue.fix))
    }
    
    // Check if element is a flex container
    const computed = window.getComputedStyle(element)
    if (computed.display === 'flex' || computed.display === 'inline-flex') {
      result.layout = this.displayFlexboxInfo(element, config)
    }
    
    // Check if element is a grid container
    if (computed.display === 'grid' || computed.display === 'inline-grid') {
      result.layout = this.showGridLayout(element, config)
    }
    
    // Detect general layout issues
    result.issues.push(...this.detectLayoutIssues(element))
    
    return result
  }
  
  /**
   * Create interactive debugging session
   */
  createInteractiveSession(element: HTMLElement): InteractiveDebugSession {
    const rect = element.getBoundingClientRect()
    const computed = window.getComputedStyle(element)
    
    // Start with basic overlays
    const boundaries = this.showElementBoundaries(element)
    const spacing = this.highlightSpacing(element)
    
    const session: InteractiveDebugSession = {
      id: `session_${Date.now()}`,
      element,
      activeOverlays: [boundaries, spacing],
      measurements: {
        width: rect.width,
        height: rect.height,
        top: rect.top,
        left: rect.left,
        margin: {
          top: parseFloat(computed.marginTop),
          right: parseFloat(computed.marginRight),
          bottom: parseFloat(computed.marginBottom),
          left: parseFloat(computed.marginLeft)
        },
        padding: {
          top: parseFloat(computed.paddingTop),
          right: parseFloat(computed.paddingRight),
          bottom: parseFloat(computed.paddingBottom),
          left: parseFloat(computed.paddingLeft)
        },
        border: {
          top: parseFloat(computed.borderTopWidth),
          right: parseFloat(computed.borderRightWidth),
          bottom: parseFloat(computed.borderBottomWidth),
          left: parseFloat(computed.borderLeftWidth)
        }
      },
      computedStyles: this.getRelevantComputedStyles(computed),
      conflicts: [] // Would be populated by conflict detection
    }
    
    return session
  }
  
  /**
   * End interactive debugging session
   */
  endInteractiveSession(session: InteractiveDebugSession): void {
    // Remove all overlays from the session
    session.activeOverlays.forEach(overlayId => {
      this.removeOverlay(overlayId)
    })
  }
  
  // Private helper methods
  
  private getRelevantComputedStyles(computed: CSSStyleDeclaration): Record<string, string> {
    const relevantProperties = [
      'display', 'position', 'top', 'right', 'bottom', 'left',
      'width', 'height', 'margin', 'padding', 'border',
      'flexDirection', 'flexWrap', 'justifyContent', 'alignItems',
      'gridTemplateColumns', 'gridTemplateRows', 'gap',
      'zIndex', 'opacity', 'transform'
    ]
    
    const styles: Record<string, string> = {}
    
    relevantProperties.forEach(prop => {
      const value = computed.getPropertyValue(prop)
      if (value && value !== 'auto' && value !== 'none' && value !== 'normal') {
        styles[prop] = value
      }
    })
    
    return styles
  }
}

// Export the main interface
export const cssVisualDebugger = CSSVisualDebugger.getInstance()

// Import required types
import { VisualDebugger } from './VisualDebugger'
import { TableDebugger } from './TableDebugger'
import { LayoutDebugger } from './LayoutDebugger'
import type { 
  OverlayConfig, 
  TableDebugInfo, 
  TableIssue, 
  FlexboxDebugInfo, 
  GridDebugInfo, 
  ZIndexDebugInfo,
  InteractiveDebugSession
} from '../types'