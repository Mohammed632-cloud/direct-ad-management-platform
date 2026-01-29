import type { 
  ZIndexDebugInfo,
  ZIndexIssue,
  OverlayConfig
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'
import { DiagnosticError } from '../types'

/**
 * Z-index and stacking context debugging utilities
 * Handles z-index analysis and stacking context visualization
 */
export class ZIndexDebugger {
  /**
   * Visualize z-index stacking and detect conflicts
   */
  visualizeZIndexStacking(container: HTMLElement, config?: Partial<OverlayConfig>): ZIndexDebugInfo {
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(239, 68, 68)', // Red
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      // Analyze z-index stacking
      const zIndexInfo = this.analyzeZIndexStacking(container)
      
      // Create visual overlays
      this.createZIndexOverlay(container, zIndexInfo, finalConfig)
      
      DiagnosticLogger.info('Z-index stacking visualized', { 
        container, 
        elementCount: zIndexInfo.elements.length,
        conflicts: zIndexInfo.conflicts.length
      })
      
      return zIndexInfo
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'visualizeZIndexStacking',
        element: container,
        timestamp: new Date()
      }, error as Error)
      
      return {
        elements: [],
        conflicts: [],
        stackingContexts: []
      }
    }
  }

  /**
   * Analyze z-index stacking of elements
   */
  private analyzeZIndexStacking(container: HTMLElement): ZIndexDebugInfo {
    const elements = this.collectZIndexElements(container)
    const conflicts = this.detectZIndexConflicts(elements)
    const stackingContexts = this.identifyStackingContexts(container)
    
    return {
      elements,
      conflicts,
      stackingContexts
    }
  }

  /**
   * Collect all elements with z-index values
   */
  private collectZIndexElements(container: HTMLElement): ZIndexDebugInfo['elements'] {
    const elements: ZIndexDebugInfo['elements'] = []
    
    const walker = document.createTreeWalker(
      container,
      NodeFilter.SHOW_ELEMENT,
      {
        acceptNode: (node) => {
          const element = node as HTMLElement
          const computed = window.getComputedStyle(element)
          const zIndex = computed.zIndex
          
          // Include elements with explicit z-index or that create stacking contexts
          if (zIndex !== 'auto' || this.createsStackingContext(element, computed)) {
            return NodeFilter.FILTER_ACCEPT
          }
          return NodeFilter.FILTER_SKIP
        }
      }
    )
    
    let node
    while (node = walker.nextNode()) {
      const element = node as HTMLElement
      const computed = window.getComputedStyle(element)
      const rect = element.getBoundingClientRect()
      
      elements.push({
        element,
        zIndex: computed.zIndex,
        position: computed.position,
        opacity: computed.opacity,
        transform: computed.transform,
        filter: computed.filter,
        willChange: computed.willChange,
        parent: element.parentElement,
        rect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height
        },
        createsStackingContext: this.createsStackingContext(element, computed)
      })
    }
    
    // Sort by z-index value
    elements.sort((a, b) => {
      const aZ = a.zIndex === 'auto' ? 0 : parseInt(a.zIndex as string) || 0
      const bZ = b.zIndex === 'auto' ? 0 : parseInt(b.zIndex as string) || 0
      return aZ - bZ
    })
    
    return elements
  }

  /**
   * Detect z-index conflicts
   */
  private detectZIndexConflicts(elements: ZIndexDebugInfo['elements']): ZIndexIssue[] {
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
   * Identify stacking contexts
   */
  private identifyStackingContexts(container: HTMLElement): string[] {
    const contexts: string[] = []
    
    const walker = document.createTreeWalker(
      container,
      NodeFilter.SHOW_ELEMENT,
      {
        acceptNode: (node) => {
          const element = node as HTMLElement
          const computed = window.getComputedStyle(element)
          
          if (this.createsStackingContext(element, computed)) {
            return NodeFilter.FILTER_ACCEPT
          }
          return NodeFilter.FILTER_SKIP
        }
      }
    )
    
    let node
    while (node = walker.nextNode()) {
      const element = node as HTMLElement
      const tagName = element.tagName.toLowerCase()
      const id = element.id ? `#${element.id}` : ''
      const _className = element.className ? `.${element.className.split(' ').join('.')}` : ''
      
      contexts.push(`${tagName}${id}${className}`)
    }
    
    return contexts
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

  /**
   * Check if element creates a stacking context
   */
  createsStackingContext(element: HTMLElement, computed: CSSStyleDeclaration): boolean {
    // Elements that create stacking contexts
    const stackingContextProperties = [
      'position: absolute',
      'position: relative',
      'position: fixed',
      'position: sticky',
      'z-index: auto',
      'opacity: 1',
      'transform: none',
      'filter: none',
      'will-change: auto'
    ]
    
    // Check for stacking context creating properties
    if (computed.position !== 'static') return true
    if (computed.zIndex !== 'auto') return true
    if (parseFloat(computed.opacity) < 1) return true
    if (computed.transform !== 'none') return true
    if (computed.filter !== 'none') return true
    if (computed.willChange !== 'auto') return true
    
    // Check for other stacking context creators
    if (computed.isolation === 'isolate') return true
    if (computed.mixBlendMode !== 'normal') return true
    
    return false
  }

  /**
   * Create z-index overlay visualization
   */
  private createZIndexOverlay(container: HTMLElement, zIndexInfo: ZIndexDebugInfo, config: OverlayConfig): void {
    const overlayId = `zindex-overlay-${Date.now()}`
    const rect = container.getBoundingClientRect()
    
    // Create container outline
    const containerOutline = this.createContainerOutline(rect, 'Z-Index Stacking', config, overlayId)
    
    // Create element overlays
    zIndexInfo.elements.forEach((elementInfo, index) => {
      const elementOverlay = this.createZIndexElementOverlay(elementInfo, index, config, overlayId)
      containerOutline.appendChild(elementOverlay)
    })
    
    // Create conflict overlays
    zIndexInfo.conflicts.forEach((conflict, index) => {
      const conflictOverlay = this.createZIndexConflictOverlay(conflict, config, overlayId)
      containerOutline.appendChild(conflictOverlay)
    })
    
    // Create legend
    const legend = this.createZIndexLegend(zIndexInfo.elements, config, overlayId)
    containerOutline.appendChild(legend)
    
    // Add to overlay container
    const overlayContainer = document.getElementById('layout-debug-overlay')
    if (overlayContainer) {
      overlayContainer.appendChild(containerOutline)
    }
  }

  /**
   * Create container outline overlay
   */
  private createContainerOutline(rect: DOMRect, label: string, config: OverlayConfig, overlayId: string): HTMLElement {
    const outline = document.createElement('div')
    outline.id = `${overlayId}-outline`
    outline.style.cssText = `
      position: fixed;
      top: ${rect.top + window.scrollY}px;
      left: ${rect.left + window.scrollX}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px solid ${config.color};
      background-color: ${config.color}${Math.round(config.opacity * 255).toString(16).padStart(2, '0')};
      pointer-events: none;
      z-index: 9999;
      box-sizing: border-box;
    `
    
    if (config.showLabels) {
      const labelEl = document.createElement('div')
      labelEl.textContent = label
      labelEl.style.cssText = `
        position: absolute;
        top: -20px;
        left: 0;
        background: ${config.color};
        color: white;
        padding: 2px 6px;
        font-size: 12px;
        font-weight: bold;
        border-radius: 3px;
        white-space: nowrap;
      `
      outline.appendChild(labelEl)
    }
    
    return outline
  }

  /**
   * Create z-index element overlay
   */
  private createZIndexElementOverlay(elementInfo: ZIndexDebugInfo['elements'][0], index: number, config: OverlayConfig, overlayId: string): HTMLElement {
    const overlay = document.createElement('div')
    overlay.id = `${overlayId}-element-${index}`
    overlay.style.cssText = `
      position: absolute;
      top: ${elementInfo.rect?.top ?? 0}px;
      left: ${elementInfo.rect?.left ?? 0}px;
      width: ${elementInfo.rect?.width ?? 0}px;
      height: ${elementInfo.rect?.height ?? 0}px;
      border: 2px solid ${config.color};
      background-color: ${config.color}20;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      color: ${config.color};
      font-weight: bold;
    `
    
    if (config.showLabels) {
      overlay.textContent = `z: ${elementInfo.zIndex}`
    }
    
    return overlay
  }

  /**
   * Create z-index conflict overlay
   */
  private createZIndexConflictOverlay(conflict: ZIndexIssue, config: OverlayConfig, overlayId: string): HTMLElement {
    const overlay = document.createElement('div')
    overlay.id = `${overlayId}-conflict-${Date.now()}`
    overlay.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      background: ${conflict.severity === 'error' ? '#ef4444' : '#f59e0b'};
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      max-width: 300px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      z-index: 10000;
    `
    
    overlay.textContent = conflict.description || ''
    
    return overlay
  }

  /**
   * Create z-index legend
   */
  private createZIndexLegend(elements: ZIndexDebugInfo['elements'], config: OverlayConfig, overlayId: string): HTMLElement {
    const legend = document.createElement('div')
    legend.id = `${overlayId}-legend`
    legend.style.cssText = `
      position: absolute;
      top: 10px;
      left: 10px;
      background: white;
      border: 1px solid ${config.color};
      border-radius: 4px;
      padding: 8px;
      font-size: 11px;
      max-width: 200px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    `
    
    const _title = document.createElement('div')
    title.textContent = 'Z-Index Stacking Order'
    title.style.cssText = 'font-weight: bold; margin-bottom: 4px;'
    legend.appendChild(title)
    
    elements.slice(0, 10).forEach((element, index) => {
      const item = document.createElement('div')
      item.textContent = `${index + 1}. z-index: ${element.zIndex}`
      item.style.cssText = 'margin: 2px 0;'
      legend.appendChild(item)
    })
    
    if (elements.length > 10) {
      const more = document.createElement('div')
      more.textContent = `... and ${elements.length - 10} more`
      more.style.cssText = 'font-style: italic; color: #666;'
      legend.appendChild(more)
    }
    
    return legend
  }
}
