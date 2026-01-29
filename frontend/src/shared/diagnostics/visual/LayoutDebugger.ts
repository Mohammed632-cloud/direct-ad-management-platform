// Re-export the refactored debugger
export { LayoutDebuggerRefactored as LayoutDebugger } from './LayoutDebuggerRefactored'

// Legacy debugger for backward compatibility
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

/**
 * Legacy Layout-specific CSS Debugger
 * Specialized debugging tools for flexbox, grid, and z-index layouts
 */
class LayoutDebuggerLegacyInternal {
  private static instance: any | null = null
  private overlayContainer: HTMLElement | null = null
  
  /**
   * Get singleton instance
   */
  static getInstance(): LayoutDebuggerLegacyInternal {
    if (!this.instance) {
      this.instance = new LayoutDebuggerLegacyInternal()
      this.instance = new LayoutDebuggerLegacyInternal()
    }
    return this.instance
  }
  
  /**
   * Initialize layout debugger
   */
  initialize(): void {
    this.createOverlayContainer()
    DiagnosticLogger.info('Layout Debugger initialized')
  }
  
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
      
      DiagnosticLogger.info('Grid layout displayed', { 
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
   * Visualize z-index stacking context
   */
  visualizeZIndexStacking(container: HTMLElement, config?: Partial<OverlayConfig>): ZIndexDebugInfo {
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(239, 68, 68)', // Error red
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
        conflictCount: zIndexInfo.conflicts.length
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
        conflicts: []
      }
    }
  }
  
  /**
   * Check for common layout issues
   */
  detectLayoutIssues(element: HTMLElement): string[] {
    const issues: string[] = []
    
    try {
      const computed = window.getComputedStyle(element)
      
      // Check for flexbox issues
      if (computed.display === 'flex' || computed.display === 'inline-flex') {
        issues.push(...this.detectFlexboxIssues(element, computed))
      }
      
      // Check for grid issues
      if (computed.display === 'grid' || computed.display === 'inline-grid') {
        issues.push(...this.detectGridIssues(element, computed))
      }
      
      // Check for positioning issues
      issues.push(...this.detectPositioningIssues(element, computed))
      
      // Check for overflow issues
      issues.push(...this.detectOverflowIssues(element, computed))
      
      DiagnosticLogger.info('Layout issues detected', { element, issueCount: issues.length })
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'detectLayoutIssues',
        element,
        timestamp: new Date()
      }, error as Error)
    }
    
    return issues
  }
  
  // Private helper methods
  
  private createOverlayContainer(): void {
    if (this.overlayContainer) return
    
    this.overlayContainer = document.createElement('div')
    this.overlayContainer.id = 'layout-debug-overlay-container'
    this.overlayContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 999997;
      font-family: 'Inter', sans-serif;
      font-size: 11px;
    `
    
    document.body.appendChild(this.overlayContainer)
  }
  
  private analyzeFlexboxProperties(container: HTMLElement): FlexboxDebugInfo {
    const computed = window.getComputedStyle(container)
    const children = Array.from(container.children) as HTMLElement[]
    
    return {
      container: {
        flexDirection: computed.flexDirection,
        flexWrap: computed.flexWrap,
        justifyContent: computed.justifyContent,
        alignItems: computed.alignItems,
        alignContent: computed.alignContent,
        gap: computed.gap
      },
      items: children.map(child => {
        const childComputed = window.getComputedStyle(child)
        return {
          element: child,
          flexGrow: childComputed.flexGrow,
          flexShrink: childComputed.flexShrink,
          flexBasis: childComputed.flexBasis,
          alignSelf: childComputed.alignSelf,
          order: childComputed.order
        }
      })
    }
  }
  
  private analyzeGridProperties(container: HTMLElement): GridDebugInfo {
    const computed = window.getComputedStyle(container)
    
    return {
      container: {
        gridTemplateColumns: computed.gridTemplateColumns,
        gridTemplateRows: computed.gridTemplateRows,
        gridTemplateAreas: computed.gridTemplateAreas,
        gap: computed.gap,
        justifyContent: computed.justifyContent,
        alignContent: computed.alignContent,
        justifyItems: computed.justifyItems,
        alignItems: computed.alignItems
      },
      items: Array.from(container.children).map(child => {
        const childComputed = window.getComputedStyle(child as HTMLElement)
        return {
          element: child as HTMLElement,
          gridColumn: childComputed.gridColumn,
          gridRow: childComputed.gridRow,
          gridArea: childComputed.gridArea,
          justifySelf: childComputed.justifySelf,
          alignSelf: childComputed.alignSelf
        }
      })
    }
  }
  
  private analyzeZIndexStacking(container: HTMLElement): ZIndexDebugInfo {
    const elements: ZIndexDebugInfo['elements'] = []
    const conflicts: ZIndexIssue[] = []
    
    // Find all elements with z-index
    const allElements = container.querySelectorAll('*')
    
    allElements.forEach(el => {
      const element = el as HTMLElement
      const computed = window.getComputedStyle(element)
      const zIndex = parseInt(computed.zIndex)
      
      if (!isNaN(zIndex) && zIndex !== 0) {
        elements.push({
          element,
          zIndex,
          stackingContext: this.createsStackingContext(element, computed),
          parent: this.findStackingContextParent(element)
        })
      }
    })
    
    // Detect conflicts
    conflicts.push(...this.detectZIndexConflicts(elements))
    
    return { elements, conflicts }
  }
  
  private createFlexboxOverlay(container: HTMLElement, flexInfo: FlexboxDebugInfo, config: OverlayConfig): void {
    const rect = container.getBoundingClientRect()
    const overlayId = `flexbox_${Date.now()}`
    
    // Create container outline
    const containerOutline = this.createContainerOutline(rect, 'Flexbox Container', config, overlayId)
    
    if (this.overlayContainer) {
      this.overlayContainer.appendChild(containerOutline)
    }
    
    // Create flex direction indicator
    const directionIndicator = this.createFlexDirectionIndicator(rect, flexInfo.container.flexDirection, config, overlayId)
    
    if (this.overlayContainer) {
      this.overlayContainer.appendChild(directionIndicator)
    }
    
    // Create flex item overlays
    flexInfo.items.forEach((item, index) => {
      const itemOverlay = this.createFlexItemOverlay(item, index, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(itemOverlay)
      }
    })
    
    // Create flex properties panel
    if (config.showLabels) {
      const propertiesPanel = this.createFlexPropertiesPanel(rect, flexInfo, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(propertiesPanel)
      }
    }
  }
  
  private createGridOverlay(container: HTMLElement, gridInfo: GridDebugInfo, config: OverlayConfig): void {
    const rect = container.getBoundingClientRect()
    const overlayId = `grid_${Date.now()}`
    
    // Create container outline
    const containerOutline = this.createContainerOutline(rect, 'Grid Container', config, overlayId)
    
    if (this.overlayContainer) {
      this.overlayContainer.appendChild(containerOutline)
    }
    
    // Create grid lines
    const gridLines = this.createGridLines(rect, gridInfo, config, overlayId)
    
    if (this.overlayContainer) {
      this.overlayContainer.appendChild(gridLines)
    }
    
    // Create grid item overlays
    gridInfo.items.forEach((item, index) => {
      const itemOverlay = this.createGridItemOverlay(item, index, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(itemOverlay)
      }
    })
    
    // Create grid properties panel
    if (config.showLabels) {
      const propertiesPanel = this.createGridPropertiesPanel(rect, gridInfo, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(propertiesPanel)
      }
    }
  }
  
  private createZIndexOverlay(container: HTMLElement, zIndexInfo: ZIndexDebugInfo, config: OverlayConfig): void {
    const overlayId = `zindex_${Date.now()}`
    
    // Sort elements by z-index
    const sortedElements = [...zIndexInfo.elements].sort((a, b) => {
      const az = typeof a.zIndex === 'string' ? (a.zIndex === 'auto' ? 0 : parseInt(a.zIndex) || 0) : a.zIndex
      const bz = typeof b.zIndex === 'string' ? (b.zIndex === 'auto' ? 0 : parseInt(b.zIndex) || 0) : b.zIndex
      return bz - az
    })
    
    // Create z-index visualization for each element
    sortedElements.forEach((elementInfo, index) => {
      const elementOverlay = this.createZIndexElementOverlay(elementInfo, index, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(elementOverlay)
      }
    })
    
    // Create z-index legend
    if (config.showLabels) {
      const legend = this.createZIndexLegend(sortedElements, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(legend)
      }
    }
    
    // Highlight conflicts
    zIndexInfo.conflicts.forEach(conflict => {
      const conflictOverlay = this.createZIndexConflictOverlay(conflict, config, overlayId)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(conflictOverlay)
      }
    })
  }
  
  private createContainerOutline(rect: DOMRect, label: string, config: OverlayConfig, overlayId: string): HTMLElement {
    const outline = document.createElement('div')
    outline.setAttribute('data-overlay-id', overlayId)
    
    outline.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 3px solid ${config.color};
      pointer-events: none;
      box-sizing: border-box;
    `
    
    if (config.showLabels) {
      const labelElement = document.createElement('div')
      labelElement.textContent = label
      labelElement.style.cssText = `
        position: absolute;
        top: -25px;
        left: 0;
        background: ${config.color};
        color: white;
        padding: 4px 8px;
        font-size: 12px;
        border-radius: 4px;
        white-space: nowrap;
        font-weight: 600;
      `
      outline.appendChild(labelElement)
    }
    
    return outline
  }
  
  private createFlexDirectionIndicator(rect: DOMRect, direction: string, config: OverlayConfig, overlayId: string): HTMLElement {
    const indicator = document.createElement('div')
    indicator.setAttribute('data-overlay-id', overlayId)
    
    const isRow = direction.includes('row')
    const isReverse = direction.includes('reverse')
    
    // Create arrow showing flex direction
    const arrow = isRow ? (isReverse ? '←' : '→') : (isReverse ? '↑' : '↓')
    
    indicator.style.cssText = `
      position: fixed;
      left: ${rect.left + (isRow ? 20 : rect.width / 2 - 15)}px;
      top: ${rect.top + (isRow ? rect.height / 2 - 15 : 20)}px;
      width: 30px;
      height: 30px;
      background: ${config.color};
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: bold;
      pointer-events: none;
    `
    
    indicator.textContent = arrow
    
    // Add direction label
    const label = document.createElement('div')
    label.textContent = direction
    label.style.cssText = `
      position: absolute;
      top: 35px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 2px 6px;
      font-size: 10px;
      border-radius: 3px;
      white-space: nowrap;
    `
    indicator.appendChild(label)
    
    return indicator
  }
  
  private createFlexItemOverlay(item: FlexboxDebugInfo['items'][0], index: number, config: OverlayConfig, overlayId: string): HTMLElement {
    const rect = item.element.getBoundingClientRect()
    const overlay = document.createElement('div')
    overlay.setAttribute('data-overlay-id', overlayId)
    
    overlay.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px dashed ${config.color};
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity / 2})`)}; 
      pointer-events: none;
      box-sizing: border-box;
    `
    
    if (config.showLabels) {
      const label = document.createElement('div')
      label.innerHTML = `
        <div><strong>Item ${index + 1}</strong></div>
        <div>grow: ${item.flexGrow}</div>
        <div>shrink: ${item.flexShrink}</div>
        <div>basis: ${item.flexBasis}</div>
        ${item.order !== '0' ? `<div>order: ${item.order}</div>` : ''}
      `
      label.style.cssText = `
        position: absolute;
        top: 4px;
        left: 4px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 4px;
        font-size: 9px;
        border-radius: 3px;
        line-height: 1.2;
      `
      overlay.appendChild(label)
    }
    
    return overlay
  }
  
  private createGridLines(rect: DOMRect, gridInfo: GridDebugInfo, config: OverlayConfig, overlayId: string): HTMLElement {
    const container = document.createElement('div')
    container.setAttribute('data-overlay-id', overlayId)
    
    // Parse grid template columns and rows
    const columns = this.parseGridTemplate(gridInfo.container.gridTemplateColumns)
    const rows = this.parseGridTemplate(gridInfo.container.gridTemplateRows)
    
    // Draw vertical grid lines
    let currentX = 0
    columns.forEach((width, index) => {
      if (index > 0) {
        const line = document.createElement('div')
        line.style.cssText = `
          position: fixed;
          left: ${rect.left + currentX}px;
          top: ${rect.top}px;
          width: 2px;
          height: ${rect.height}px;
          background: ${config.color};
          pointer-events: none;
        `
        container.appendChild(line)
        
        // Add column number
        if (config.showLabels) {
          const label = document.createElement('div')
          label.textContent = `${index}`
          label.style.cssText = `
            position: fixed;
            left: ${rect.left + currentX - 8}px;
            top: ${rect.top - 20}px;
            background: ${config.color};
            color: white;
            padding: 2px 4px;
            font-size: 9px;
            border-radius: 2px;
          `
          container.appendChild(label)
        }
      }
      currentX += width
    })
    
    // Draw horizontal grid lines
    let currentY = 0
    rows.forEach((height, index) => {
      if (index > 0) {
        const line = document.createElement('div')
        line.style.cssText = `
          position: fixed;
          left: ${rect.left}px;
          top: ${rect.top + currentY}px;
          width: ${rect.width}px;
          height: 2px;
          background: ${config.color};
          pointer-events: none;
        `
        container.appendChild(line)
        
        // Add row number
        if (config.showLabels) {
          const label = document.createElement('div')
          label.textContent = `${index}`
          label.style.cssText = `
            position: fixed;
            left: ${rect.left - 20}px;
            top: ${rect.top + currentY - 8}px;
            background: ${config.color};
            color: white;
            padding: 2px 4px;
            font-size: 9px;
            border-radius: 2px;
          `
          container.appendChild(label)
        }
      }
      currentY += height
    })
    
    return container
  }
  
  private createGridItemOverlay(item: GridDebugInfo['items'][0], index: number, config: OverlayConfig, overlayId: string): HTMLElement {
    const rect = item.element.getBoundingClientRect()
    const overlay = document.createElement('div')
    overlay.setAttribute('data-overlay-id', overlayId)
    
    overlay.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px dashed ${config.color};
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity / 2})`)}; 
      pointer-events: none;
      box-sizing: border-box;
    `
    
    if (config.showLabels) {
      const label = document.createElement('div')
      label.innerHTML = `
        <div><strong>Item ${index + 1}</strong></div>
        ${item.gridColumn !== 'auto' ? `<div>col: ${item.gridColumn}</div>` : ''}
        ${item.gridRow !== 'auto' ? `<div>row: ${item.gridRow}</div>` : ''}
        ${item.gridArea !== 'auto' ? `<div>area: ${item.gridArea}</div>` : ''}
      `
      label.style.cssText = `
        position: absolute;
        top: 4px;
        left: 4px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 4px;
        font-size: 9px;
        border-radius: 3px;
        line-height: 1.2;
      `
      overlay.appendChild(label)
    }
    
    return overlay
  }
  
  private createZIndexElementOverlay(elementInfo: ZIndexDebugInfo['elements'][0], index: number, config: OverlayConfig, overlayId: string): HTMLElement {
    const rect = elementInfo.element.getBoundingClientRect()
    const overlay = document.createElement('div')
    overlay.setAttribute('data-overlay-id', overlayId)
    
    // Use different opacity based on z-index level
    const opacity = Math.min(0.1 + (index * 0.1), 0.5)
    
    overlay.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px solid ${config.color};
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${opacity})`)}; 
      pointer-events: none;
      box-sizing: border-box;
    `
    
    if (config.showLabels) {
      const label = document.createElement('div')
      label.innerHTML = `
        <div><strong>z-index: ${elementInfo.zIndex}</strong></div>
        <div>Level: ${index + 1}</div>
        ${elementInfo.stackingContext ? '<div>Stacking Context</div>' : ''}
      `
      label.style.cssText = `
        position: absolute;
        top: 4px;
        right: 4px;
        background: ${config.color};
        color: white;
        padding: 4px;
        font-size: 9px;
        border-radius: 3px;
        line-height: 1.2;
      `
      overlay.appendChild(label)
    }
    
    return overlay
  }
  
  private createFlexPropertiesPanel(rect: DOMRect, flexInfo: FlexboxDebugInfo, config: OverlayConfig, overlayId: string): HTMLElement {
    const panel = document.createElement('div')
    panel.setAttribute('data-overlay-id', overlayId)
    
    panel.style.cssText = `
      position: fixed;
      left: ${rect.right + 10}px;
      top: ${rect.top}px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 12px;
      border-radius: 6px;
      font-size: 11px;
      line-height: 1.4;
      pointer-events: none;
      min-width: 200px;
    `
    
    panel.innerHTML = `
      <div style="font-weight: 600; margin-bottom: 8px; color: ${config.color};">Flexbox Properties</div>
      <div><strong>Direction:</strong> ${flexInfo.container.flexDirection}</div>
      <div><strong>Wrap:</strong> ${flexInfo.container.flexWrap}</div>
      <div><strong>Justify:</strong> ${flexInfo.container.justifyContent}</div>
      <div><strong>Align Items:</strong> ${flexInfo.container.alignItems}</div>
      <div><strong>Gap:</strong> ${flexInfo.container.gap || 'none'}</div>
      <div style="margin-top: 8px; font-weight: 600;">Items: ${flexInfo.items.length}</div>
    `
    
    return panel
  }
  
  private createGridPropertiesPanel(rect: DOMRect, gridInfo: GridDebugInfo, config: OverlayConfig, overlayId: string): HTMLElement {
    const panel = document.createElement('div')
    panel.setAttribute('data-overlay-id', overlayId)
    
    panel.style.cssText = `
      position: fixed;
      left: ${rect.right + 10}px;
      top: ${rect.top}px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 12px;
      border-radius: 6px;
      font-size: 11px;
      line-height: 1.4;
      pointer-events: none;
      min-width: 200px;
    `
    
    panel.innerHTML = `
      <div style="font-weight: 600; margin-bottom: 8px; color: ${config.color};">Grid Properties</div>
      <div><strong>Columns:</strong> ${this.truncateGridTemplate(gridInfo.container.gridTemplateColumns)}</div>
      <div><strong>Rows:</strong> ${this.truncateGridTemplate(gridInfo.container.gridTemplateRows)}</div>
      <div><strong>Gap:</strong> ${gridInfo.container.gap || 'none'}</div>
      <div><strong>Justify Content:</strong> ${gridInfo.container.justifyContent}</div>
      <div><strong>Align Content:</strong> ${gridInfo.container.alignContent}</div>
      <div style="margin-top: 8px; font-weight: 600;">Items: ${gridInfo.items.length}</div>
    `
    
    return panel
  }
  
  private createZIndexLegend(elements: ZIndexDebugInfo['elements'], config: OverlayConfig, overlayId: string): HTMLElement {
    const legend = document.createElement('div')
    legend.setAttribute('data-overlay-id', overlayId)
    
    legend.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 12px;
      border-radius: 6px;
      font-size: 11px;
      line-height: 1.4;
      pointer-events: none;
      max-width: 250px;
    `
    
    const legendContent = elements.map((el, index) => 
      `<div style="margin: 2px 0;">
        <span style="color: ${config.color};">Level ${index + 1}:</span> 
        z-index ${el.zIndex}
        ${el.stackingContext ? ' (Stacking Context)' : ''}
      </div>`
    ).join('')
    
    legend.innerHTML = `
      <div style="font-weight: 600; margin-bottom: 8px; color: ${config.color};">Z-Index Stack</div>
      ${legendContent}
    `
    
    return legend
  }
  
  private createZIndexConflictOverlay(conflict: ZIndexIssue, config: OverlayConfig, overlayId: string): HTMLElement {
    const container = document.createElement('div')
    container.setAttribute('data-overlay-id', overlayId)
    
    // Highlight conflicting elements
    conflict.elements.forEach(element => {
      const rect = element.getBoundingClientRect()
      const highlight = document.createElement('div')
      
      highlight.style.cssText = `
        position: fixed;
        left: ${rect.left - 2}px;
        top: ${rect.top - 2}px;
        width: ${rect.width + 4}px;
        height: ${rect.height + 4}px;
        border: 3px solid rgb(239, 68, 68);
        background: rgba(239, 68, 68, 0.1);
        pointer-events: none;
        box-sizing: border-box;
        animation: pulse 2s infinite;
      `
      
      container.appendChild(highlight)
    })
    
    return container
  }
  
  // Helper methods for issue detection
  
  private detectFlexboxIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    // Check for common flexbox issues
    if (computed.flexDirection === 'column' && computed.height === 'auto') {
      issues.push('Flex column container may need explicit height')
    }
    
    if (computed.flexWrap === 'nowrap' && computed.justifyContent === 'space-between') {
      const children = element.children.length
      if (children > 5) {
        issues.push('Many flex items with space-between may cause overflow')
      }
    }
    
    return issues
  }
  
  private detectGridIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    // Check for common grid issues
    if (computed.gridTemplateColumns === 'none' && computed.gridTemplateRows === 'none') {
      issues.push('Grid container has no template defined')
    }
    
    return issues
  }
  
  private detectPositioningIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    if (computed.position === 'absolute' && computed.zIndex === 'auto') {
      issues.push('Absolutely positioned element may need z-index')
    }
    
    if (computed.position === 'fixed' && computed.top === 'auto' && computed.bottom === 'auto') {
      issues.push('Fixed positioned element may need top or bottom value')
    }
    
    return issues
  }
  
  private detectOverflowIssues(element: HTMLElement, computed: CSSStyleDeclaration): string[] {
    const issues: string[] = []
    
    const rect = element.getBoundingClientRect()
    const parent = element.parentElement
    
    if (parent) {
      const parentRect = parent.getBoundingClientRect()
      
      if (rect.width > parentRect.width && computed.overflow === 'visible') {
        issues.push('Element overflows parent width')
      }
      
      if (rect.height > parentRect.height && computed.overflow === 'visible') {
        issues.push('Element overflows parent height')
      }
    }
    
    return issues
  }
  
  private detectZIndexConflicts(elements: ZIndexDebugInfo['elements']): ZIndexIssue[] {
    const conflicts: ZIndexIssue[] = []
    
    // Group elements by z-index value
    const zIndexGroups = new Map<number, ZIndexDebugInfo['elements']>()
    
    elements.forEach(el => {
      const key = typeof el.zIndex === 'string' ? (el.zIndex === 'auto' ? 0 : parseInt(el.zIndex) || 0) : el.zIndex
      if (!zIndexGroups.has(key)) {
        zIndexGroups.set(key, [])
      }
      zIndexGroups.get(key)!.push(el)
    })
    
    // Check for conflicts within same z-index
    zIndexGroups.forEach((group, zIndex) => {
      if (group.length > 1) {
        conflicts.push({
          type: 'z_index_conflict',
          elements: group.map(g => g.element),
          recommendation: `Multiple elements have z-index ${zIndex}. Consider using different values.`
        })
      }
    })
    
    return conflicts
  }
  
  private createsStackingContext(element: HTMLElement, computed: CSSStyleDeclaration): boolean {
    // Check if element creates a stacking context
    return computed.position !== 'static' ||
           computed.opacity !== '1' ||
           computed.transform !== 'none' ||
           computed.filter !== 'none' ||
           computed.isolation === 'isolate'
  }
  
  private findStackingContextParent(element: HTMLElement): HTMLElement | null {
    let parent = element.parentElement
    
    while (parent) {
      const computed = window.getComputedStyle(parent)
      if (this.createsStackingContext(parent, computed)) {
        return parent
      }
      parent = parent.parentElement
    }
    
    return null
  }
  
  private parseGridTemplate(template: string): number[] {
    // Simplified grid template parsing
    // In a real implementation, this would be more sophisticated
    if (template === 'none') return [100] // Default
    
    const parts = template.split(' ')
    return parts.map(part => {
      if (part.includes('fr')) return 100 // Simplified
      if (part.includes('px')) return parseFloat(part)
      return 100 // Default
    })
  }
  
  private truncateGridTemplate(template: string): string {
    if (template.length > 30) {
      return template.substring(0, 30) + '...'
    }
    return template
  }
}

// Export legacy version for fallback
export { LayoutDebuggerLegacyInternal as LayoutDebuggerLegacy }