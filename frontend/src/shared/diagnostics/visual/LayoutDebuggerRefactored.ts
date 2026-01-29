import type { 
  FlexboxDebugInfo, 
  GridDebugInfo, 
  ZIndexDebugInfo,
  DebugOverlay, 
  OverlayConfig,
  ZIndexIssue
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'
import { DiagnosticError } from '../types'

// Import focused utilities
import { FlexboxDebugger } from './FlexboxDebugger'
import { GridDebugger } from './GridDebugger'
import { ZIndexDebugger } from './ZIndexDebugger'
import { LayoutIssueDetector } from './LayoutIssueDetector'

/**
 * Refactored Layout-specific CSS Debugger
 * Orchestrates specialized debugging tools for flexbox, grid, and z-index layouts
 */
export class LayoutDebuggerRefactored {
  private static instance: LayoutDebuggerRefactored | null = null
  private overlayContainer: HTMLElement | null = null
  
  // Specialized debuggers
  private flexboxDebugger: FlexboxDebugger
  private gridDebugger: GridDebugger
  private zIndexDebugger: ZIndexDebugger
  private issueDetector: LayoutIssueDetector
  
  constructor() {
    this.flexboxDebugger = new FlexboxDebugger()
    this.gridDebugger = new GridDebugger()
    this.zIndexDebugger = new ZIndexDebugger()
    this.issueDetector = new LayoutIssueDetector()
  }
  
  /**
   * Get singleton instance
   */
  static getInstance(): LayoutDebuggerRefactored {
    if (!this.instance) {
      this.instance = new LayoutDebuggerRefactored()
    }
    return this.instance
  }
  
  /**
   * Initialize layout debugger
   */
  initialize(): void {
    this.createOverlayContainer()
    DiagnosticLogger.info('Refactored Layout Debugger initialized')
  }
  
  /**
   * Visualize flexbox container and item properties
   */
  visualizeFlexboxLayout(container: HTMLElement, config?: Partial<OverlayConfig>): FlexboxDebugInfo | null {
    return this.flexboxDebugger.visualizeFlexboxLayout(container, config)
  }
  
  /**
   * Display grid lines and area assignments
   */
  displayGridLayout(container: HTMLElement, config?: Partial<OverlayConfig>): GridDebugInfo | null {
    return this.gridDebugger.displayGridLayout(container, config)
  }
  
  /**
   * Visualize z-index stacking and detect conflicts
   */
  visualizeZIndexStacking(container: HTMLElement, config?: Partial<OverlayConfig>): ZIndexDebugInfo {
    return this.zIndexDebugger.visualizeZIndexStacking(container, config)
  }
  
  /**
   * Detect layout issues in an element
   */
  detectLayoutIssues(element: HTMLElement): string[] {
    return this.issueDetector.detectLayoutIssues(element)
  }
  
  /**
   * Create overlay container for debugging visualizations
   */
  private createOverlayContainer(): void {
    if (this.overlayContainer) {
      return
    }
    
    this.overlayContainer = document.createElement('div')
    this.overlayContainer.id = 'layout-debug-overlay'
    this.overlayContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9998;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `
    
    document.body.appendChild(this.overlayContainer)
    
    DiagnosticLogger.info('Layout debug overlay container created')
  }
  
  /**
   * Clear all debug overlays
   */
  clearOverlays(): void {
    if (this.overlayContainer) {
      this.overlayContainer.innerHTML = ''
      DiagnosticLogger.info('Layout debug overlays cleared')
    }
  }
  
  /**
   * Remove overlay container
   */
  destroy(): void {
    if (this.overlayContainer && this.overlayContainer.parentNode) {
      this.overlayContainer.parentNode.removeChild(this.overlayContainer)
      this.overlayContainer = null
    }
    
    // Reset singleton instance
    LayoutDebuggerRefactored.instance = null
    
    DiagnosticLogger.info('Layout debugger destroyed')
  }
  
  /**
   * Get debugger status
   */
  getStatus(): { initialized: boolean; overlayCount: number } {
    return {
      initialized: !!this.overlayContainer,
      overlayCount: this.overlayContainer?.children.length || 0
    }
  }
}
