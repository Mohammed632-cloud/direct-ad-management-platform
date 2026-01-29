import type { 
  FlexboxDebugInfo, 
  OverlayConfig
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'
import { DiagnosticError } from '../types'

/**
 * Flexbox-specific debugging utilities
 * Handles flexbox layout analysis and visualization
 */
export class FlexboxDebugger {
  /**
   * Visualize flexbox container and item properties
   */
  visualizeFlexboxLayout(container: HTMLElement, config?: Partial<OverlayConfig>): FlexboxDebugInfo | null {
    try {
      const computed = window.getComputedStyle(container)
      
      if (computed.display !== 'flex' && computed.display !== 'inline-flex') {
        DiagnosticLogger.warn('Element is not a flexbox container', { element: container })
        return null
      }
      
      const defaultConfig: OverlayConfig = {
        color: 'rgb(245, 158, 11)', // Warning orange
        opacity: 0.25,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      // Analyze flexbox properties
      const flexInfo = this.analyzeFlexboxProperties(container)
      
      // Create visual overlays
      this.createFlexboxOverlay(container, flexInfo, finalConfig)
      
      DiagnosticLogger.info('Flexbox layout visualized', { 
        container, 
        itemCount: flexInfo.items.length,
        direction: flexInfo.container.flexDirection
      })
      
      return flexInfo
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'visualizeFlexboxLayout',
        element: container,
        timestamp: new Date()
      }, error as Error)
      
      return null
    }
  }

  /**
   * Analyze flexbox properties of a container
   */
  private analyzeFlexboxProperties(container: HTMLElement): FlexboxDebugInfo {
    const computed = window.getComputedStyle(container)
    const rect = container.getBoundingClientRect()
    
    const containerInfo = {
      flexDirection: computed.flexDirection,
      flexWrap: computed.flexWrap,
      justifyContent: computed.justifyContent,
      alignItems: computed.alignItems,
      alignContent: computed.alignContent,
      gap: computed.gap,
      rowGap: computed.rowGap,
      columnGap: computed.columnGap,
      width: rect.width,
      height: rect.height
    }
    
    const items = Array.from(container.children).map((child, index) => {
      const childComputed = window.getComputedStyle(child as HTMLElement)
      const childRect = (child as HTMLElement).getBoundingClientRect()
      
      return {
        index,
        element: child as HTMLElement,
        flexGrow: parseFloat(childComputed.flexGrow) || 0,
        flexShrink: parseFloat(childComputed.flexShrink) || 1,
        flexBasis: childComputed.flexBasis,
        alignSelf: childComputed.alignSelf,
        order: parseInt(childComputed.order) || 0,
        width: childRect.width,
        height: childRect.height,
        margin: {
          top: parseFloat(childComputed.marginTop) || 0,
          right: parseFloat(childComputed.marginRight) || 0,
          bottom: parseFloat(childComputed.marginBottom) || 0,
          left: parseFloat(childComputed.marginLeft) || 0
        }
      }
    })
    
    return {
      container: containerInfo,
      items
    }
  }

  /**
   * Create flexbox overlay visualization
   */
  private createFlexboxOverlay(container: HTMLElement, flexInfo: FlexboxDebugInfo, config: OverlayConfig): void {
    const overlayId = `flexbox-overlay-${Date.now()}`
    const rect = container.getBoundingClientRect()
    
    // Create container outline
    const containerOutline = this.createContainerOutline(rect, 'Flexbox Container', config, overlayId)
    
    // Create flex direction indicator
    const directionIndicator = this.createFlexDirectionIndicator(rect, flexInfo.container.flexDirection, config, overlayId)
    
    // Create item overlays
    flexInfo.items.forEach((item, index) => {
      const itemOverlay = this.createFlexItemOverlay(item, index, config, overlayId)
      containerOutline.appendChild(itemOverlay)
    })
    
    // Create properties panel
    const propertiesPanel = this.createFlexPropertiesPanel(rect, flexInfo, config, overlayId)
    containerOutline.appendChild(propertiesPanel)
    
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
   * Create flex direction indicator
   */
  private createFlexDirectionIndicator(rect: DOMRect, direction: string, config: OverlayConfig, overlayId: string): HTMLElement {
    const indicator = document.createElement('div')
    indicator.id = `${overlayId}-direction`
    indicator.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 20px;
      height: 20px;
      background: ${config.color};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 12px;
      font-weight: bold;
    `
    
    // Set direction arrow
    const arrow = direction.includes('row') ? '→' : '↓'
    if (direction.includes('reverse')) {
      indicator.textContent = direction.includes('row') ? '←' : '↑'
    } else {
      indicator.textContent = arrow
    }
    
    return indicator
  }

  /**
   * Create flex item overlay
   */
  private createFlexItemOverlay(item: FlexboxDebugInfo['items'][0], index: number, config: OverlayConfig, overlayId: string): HTMLElement {
    const itemRect = item.element.getBoundingClientRect()
    const containerRect = item.element.parentElement?.getBoundingClientRect()
    
    if (!containerRect) return document.createElement('div')
    
    const overlay = document.createElement('div')
    overlay.id = `${overlayId}-item-${index}`
    overlay.style.cssText = `
      position: absolute;
      top: ${itemRect.top - containerRect.top}px;
      left: ${itemRect.left - containerRect.left}px;
      width: ${itemRect.width}px;
      height: ${itemRect.height}px;
      border: 1px solid ${config.color};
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
      overlay.textContent = `${index}`
    }
    
    return overlay
  }

  /**
   * Create flex properties panel
   */
  private createFlexPropertiesPanel(rect: DOMRect, flexInfo: FlexboxDebugInfo, config: OverlayConfig, overlayId: string): HTMLElement {
    const panel = document.createElement('div')
    panel.id = `${overlayId}-properties`
    panel.style.cssText = `
      position: absolute;
      top: ${rect.height + 5}px;
      left: 0;
      background: white;
      border: 1px solid ${config.color};
      border-radius: 4px;
      padding: 8px;
      font-size: 11px;
      max-width: 300px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    `
    
    const props = [
      `Direction: ${flexInfo.container.flexDirection}`,
      `Wrap: ${flexInfo.container.flexWrap}`,
      `Justify: ${flexInfo.container.justifyContent}`,
      `Align Items: ${flexInfo.container.alignItems}`,
      `Items: ${flexInfo.items.length}`
    ]
    
    panel.innerHTML = props.map(prop => `<div>${prop}</div>`).join('')
    
    return panel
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
    }
    
    return issues
  }
}
