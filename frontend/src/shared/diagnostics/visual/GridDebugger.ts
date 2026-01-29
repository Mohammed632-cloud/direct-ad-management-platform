import type { 
  GridDebugInfo, 
  OverlayConfig
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'
import { DiagnosticError } from '../types'

/**
 * Grid-specific debugging utilities
 * Handles CSS Grid layout analysis and visualization
 */
export class GridDebugger {
  /**
   * Display grid lines and area assignments
   */
  displayGridLayout(container: HTMLElement, config?: Partial<OverlayConfig>): GridDebugInfo | null {
    try {
      const computed = window.getComputedStyle(container)
      
      if (computed.display !== 'grid' && computed.display !== 'inline-grid') {
        DiagnosticLogger.warn('Element is not a grid container', { element: container })
        return null
      }
      
      const defaultConfig: OverlayConfig = {
        color: 'rgb(139, 92, 246)', // Purple
        opacity: 0.2,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      // Analyze grid properties
      const gridInfo = this.analyzeGridProperties(container)
      
      // Create visual overlays
      this.createGridOverlay(container, gridInfo, finalConfig)
      
      DiagnosticLogger.info('Grid layout visualized', { 
        container, 
        itemCount: gridInfo.items.length,
        columns: gridInfo.container.gridTemplateColumns,
        rows: gridInfo.container.gridTemplateRows
      })
      
      return gridInfo
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'displayGridLayout',
        element: container,
        timestamp: new Date()
      }, error as Error)
      
      return null
    }
  }

  /**
   * Analyze grid properties of a container
   */
  private analyzeGridProperties(container: HTMLElement): GridDebugInfo {
    const computed = window.getComputedStyle(container)
    const rect = container.getBoundingClientRect()
    
    const containerInfo = {
      gridTemplateColumns: computed.gridTemplateColumns,
      gridTemplateRows: computed.gridTemplateRows,
      gridTemplateAreas: computed.gridTemplateAreas,
      gap: computed.gap,
      rowGap: computed.rowGap,
      columnGap: computed.columnGap,
      justifyContent: computed.justifyContent,
      alignContent: computed.alignContent,
      width: rect.width,
      height: rect.height
    }
    
    const items = Array.from(container.children).map((child, index) => {
      const childComputed = window.getComputedStyle(child as HTMLElement)
      const childRect = (child as HTMLElement).getBoundingClientRect()
      
      return {
        index,
        element: child as HTMLElement,
        gridColumnStart: childComputed.gridColumnStart,
        gridColumnEnd: childComputed.gridColumnEnd,
        gridRowStart: childComputed.gridRowStart,
        gridRowEnd: childComputed.gridRowEnd,
        gridArea: childComputed.gridArea,
        justifySelf: childComputed.justifySelf,
        alignSelf: childComputed.alignSelf,
        width: childRect.width,
        height: childRect.height,
        position: {
          x: childRect.left - rect.left,
          y: childRect.top - rect.top
        }
      }
    })
    
    return {
      container: containerInfo,
      items
    }
  }

  /**
   * Create grid overlay visualization
   */
  private createGridOverlay(container: HTMLElement, gridInfo: GridDebugInfo, config: OverlayConfig): void {
    const overlayId = `grid-overlay-${Date.now()}`
    const rect = container.getBoundingClientRect()
    
    // Create container outline
    const containerOutline = this.createContainerOutline(rect, 'Grid Container', config, overlayId)
    
    // Create grid lines
    const gridLines = this.createGridLines(rect, gridInfo, config, overlayId)
    containerOutline.appendChild(gridLines)
    
    // Create item overlays
    gridInfo.items.forEach((item, index) => {
      const itemOverlay = this.createGridItemOverlay(item, index, config, overlayId)
      containerOutline.appendChild(itemOverlay)
    })
    
    // Create properties panel
    const propertiesPanel = this.createGridPropertiesPanel(rect, gridInfo, config, overlayId)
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
   * Create grid lines overlay
   */
  private createGridLines(rect: DOMRect, gridInfo: GridDebugInfo, config: OverlayConfig, overlayId: string): HTMLElement {
    const linesContainer = document.createElement('div')
    linesContainer.id = `${overlayId}-lines`
    linesContainer.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    `
    
    // Parse grid template columns and rows
    const columns = this.parseGridTemplate(gridInfo.container.gridTemplateColumns)
    const rows = this.parseGridTemplate(gridInfo.container.gridTemplateRows)
    
    // Create column lines
    let currentX = 0
    columns.forEach((size, index) => {
      if (index > 0) {
        const line = document.createElement('div')
        line.style.cssText = `
          position: absolute;
          top: 0;
          left: ${currentX}px;
          width: 1px;
          height: 100%;
          background: ${config.color};
          opacity: 0.6;
        `
        linesContainer.appendChild(line)
      }
      currentX += size
    })
    
    // Create row lines
    let currentY = 0
    rows.forEach((size, index) => {
      if (index > 0) {
        const line = document.createElement('div')
        line.style.cssText = `
          position: absolute;
          top: ${currentY}px;
          left: 0;
          width: 100%;
          height: 1px;
          background: ${config.color};
          opacity: 0.6;
        `
        linesContainer.appendChild(line)
      }
      currentY += size
    })
    
    return linesContainer
  }

  /**
   * Parse grid template string into array of sizes
   */
  private parseGridTemplate(template: string): number[] {
    if (!template || template === 'none') {
      return [100] // Default to single column/row
    }
    
    // Simple parsing - in real implementation, this would be more sophisticated
    const parts = template.split(' ')
    return parts.map(part => {
      if (part.includes('fr')) {
        return 100 // Fractional units - simplified
      } else if (part.includes('px')) {
        return parseFloat(part) || 100
      } else if (part.includes('%')) {
        return parseFloat(part) || 100
      } else {
        return 100 // Default size
      }
    })
  }

  /**
   * Create grid item overlay
   */
  private createGridItemOverlay(item: GridDebugInfo['items'][0], index: number, config: OverlayConfig, overlayId: string): HTMLElement {
    const overlay = document.createElement('div')
    overlay.id = `${overlayId}-item-${index}`
    overlay.style.cssText = `
      position: absolute;
      top: ${item.position?.y ?? 0}px;
      left: ${item.position?.x ?? 0}px;
      width: ${item.width ?? 0}px;
      height: ${item.height ?? 0}px;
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
   * Create grid properties panel
   */
  private createGridPropertiesPanel(rect: DOMRect, gridInfo: GridDebugInfo, config: OverlayConfig, overlayId: string): HTMLElement {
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
      `Columns: ${gridInfo.container.gridTemplateColumns}`,
      `Rows: ${gridInfo.container.gridTemplateRows}`,
      `Gap: ${gridInfo.container.gap}`,
      `Items: ${gridInfo.items.length}`
    ]
    
    panel.innerHTML = props.map(prop => `<div>${prop}</div>`).join('')
    
    return panel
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
    }
    
    return issues
  }
}
