import type { 
  DebugOverlay, 
  OverlayConfig, 
  TableDebugInfo, 
  TableIssue,
  StyleInspection,
  FlexboxDebugInfo,
  GridDebugInfo,
  ZIndexDebugInfo
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'
import { DiagnosticError } from '../types'

/**
 * Visual CSS Debugger
 * Provides visual overlays and inspection tools for CSS debugging
 */
export class VisualDebugger {
  private static instance: VisualDebugger | null = null
  private activeOverlays: Map<string, DebugOverlay> = new Map()
  private overlayContainer: HTMLElement | null = null
  
  /**
   * Get singleton instance
   */
  static getInstance(): VisualDebugger {
    if (!this.instance) {
      this.instance = new VisualDebugger()
    }
    return this.instance
  }
  
  /**
   * Initialize visual debugger
   */
  initialize(): void {
    this.createOverlayContainer()
    this.setupEventListeners()
    DiagnosticLogger.info('Visual Debugger initialized')
  }
  
  /**
   * Show element boundaries with spacing visualization
   */
  showElementBoundaries(element: HTMLElement, config?: Partial<OverlayConfig>): string {
    const overlayId = `boundaries_${Date.now()}`
    
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(14, 165, 233)', // Ocean blue
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      // Create boundary overlay
      const overlay = this.createBoundaryOverlay(element, finalConfig)
      
      // Create spacing indicators
      const spacingOverlay = this.createSpacingOverlay(element, finalConfig)
      
      // Create measurement display
      const measurementOverlay = this.createMeasurementOverlay(element, finalConfig)
      
      const debugOverlay: DebugOverlay = {
        id: overlayId,
        type: 'boundaries',
        element,
        visible: true,
        config: finalConfig
      }
      
      this.activeOverlays.set(overlayId, debugOverlay)
      
      // Add overlays to container
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(overlay)
        this.overlayContainer.appendChild(spacingOverlay)
        this.overlayContainer.appendChild(measurementOverlay)
      }
      
      DiagnosticLogger.info('Element boundaries displayed', { element, overlayId })
      
      return overlayId
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'showElementBoundaries',
        element,
        timestamp: new Date()
      }, error as Error)
      
      return ''
    }
  }
  
  /**
   * Highlight spacing (margin/padding) with visual indicators
   */
  highlightSpacing(element: HTMLElement, config?: Partial<OverlayConfig>): string {
    const overlayId = `spacing_${Date.now()}`
    
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(34, 197, 94)', // Success green
        opacity: 0.2,
        showLabels: true,
        showMeasurements: true,
        interactive: false
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      const computed = window.getComputedStyle(element)
      
      // Create spacing overlays
      const spacingOverlay = this.createSpacingOverlay(element, finalConfig)
      
      const debugOverlay: DebugOverlay = {
        id: overlayId,
        type: 'spacing',
        element,
        visible: true,
        config: finalConfig
      }
      
      this.activeOverlays.set(overlayId, debugOverlay)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(spacingOverlay)
      }
      
      DiagnosticLogger.info('Spacing highlighted', { element, overlayId })
      
      return overlayId
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'highlightSpacing',
        element,
        timestamp: new Date()
      }, error as Error)
      
      return ''
    }
  }
  
  /**
   * Display flexbox container and item properties
   */
  displayFlexboxInfo(container: HTMLElement, config?: Partial<OverlayConfig>): string {
    const overlayId = `flexbox_${Date.now()}`
    
    try {
      const computed = window.getComputedStyle(container)
      
      if (computed.display !== 'flex' && computed.display !== 'inline-flex') {
        DiagnosticLogger.warn('Element is not a flexbox container', { element: container })
        return ''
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
      
      // Create flexbox overlay
      const flexOverlay = this.createFlexboxOverlay(container, flexInfo, finalConfig)
      
      const debugOverlay: DebugOverlay = {
        id: overlayId,
        type: 'flexbox',
        element: container,
        visible: true,
        config: finalConfig
      }
      
      this.activeOverlays.set(overlayId, debugOverlay)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(flexOverlay)
      }
      
      DiagnosticLogger.info('Flexbox info displayed', { element: container, overlayId })
      
      return overlayId
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'displayFlexboxInfo',
        element: container,
        timestamp: new Date()
      }, error as Error)
      
      return ''
    }
  }
  
  /**
   * Show grid layout with lines and areas
   */
  showGridLayout(container: HTMLElement, config?: Partial<OverlayConfig>): string {
    const overlayId = `grid_${Date.now()}`
    
    try {
      const computed = window.getComputedStyle(container)
      
      if (computed.display !== 'grid' && computed.display !== 'inline-grid') {
        DiagnosticLogger.warn('Element is not a grid container', { element: container })
        return ''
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
      
      // Create grid overlay
      const gridOverlay = this.createGridOverlay(container, gridInfo, finalConfig)
      
      const debugOverlay: DebugOverlay = {
        id: overlayId,
        type: 'grid',
        element: container,
        visible: true,
        config: finalConfig
      }
      
      this.activeOverlays.set(overlayId, debugOverlay)
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(gridOverlay)
      }
      
      DiagnosticLogger.info('Grid layout displayed', { element: container, overlayId })
      
      return overlayId
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'showGridLayout',
        element: container,
        timestamp: new Date()
      }, error as Error)
      
      return ''
    }
  }
  
  /**
   * Remove overlay by ID
   */
  removeOverlay(overlayId: string): void {
    const overlay = this.activeOverlays.get(overlayId)
    if (overlay && this.overlayContainer) {
      // Remove overlay elements
      const overlayElements = this.overlayContainer.querySelectorAll(`[data-overlay-id="${overlayId}"]`)
      overlayElements.forEach(el => el.remove())
      
      this.activeOverlays.delete(overlayId)
      DiagnosticLogger.info('Overlay removed', { overlayId })
    }
  }
  
  /**
   * Remove all overlays
   */
  clearAllOverlays(): void {
    if (this.overlayContainer) {
      this.overlayContainer.innerHTML = ''
    }
    this.activeOverlays.clear()
    DiagnosticLogger.info('All overlays cleared')
  }
  
  /**
   * Toggle overlay visibility
   */
  toggleOverlay(overlayId: string): void {
    const overlay = this.activeOverlays.get(overlayId)
    if (overlay && this.overlayContainer) {
      overlay.visible = !overlay.visible
      
      const overlayElements = this.overlayContainer.querySelectorAll(`[data-overlay-id="${overlayId}"]`)
      overlayElements.forEach(el => {
        (el as HTMLElement).style.display = overlay.visible ? 'block' : 'none'
      })
      
      DiagnosticLogger.info('Overlay toggled', { overlayId, visible: overlay.visible })
    }
  }
  
  // Private helper methods
  
  private createOverlayContainer(): void {
    if (this.overlayContainer) return
    
    this.overlayContainer = document.createElement('div')
    this.overlayContainer.id = 'css-debug-overlay-container'
    this.overlayContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 999999;
      font-family: 'Inter', sans-serif;
      font-size: 12px;
    `
    
    document.body.appendChild(this.overlayContainer)
  }
  
  private setupEventListeners(): void {
    // Handle window resize
    window.addEventListener('resize', () => {
      this.updateAllOverlays()
    })
    
    // Handle scroll
    window.addEventListener('scroll', () => {
      this.updateAllOverlays()
    })
  }
  
  private updateAllOverlays(): void {
    // Update positions of all active overlays
    this.activeOverlays.forEach((overlay, id) => {
      if (overlay.visible) {
        this.updateOverlayPosition(id, overlay)
      }
    })
  }
  
  private updateOverlayPosition(overlayId: string, overlay: DebugOverlay): void {
    if (!this.overlayContainer) return
    
    const overlayElements = this.overlayContainer.querySelectorAll(`[data-overlay-id="${overlayId}"]`)
    const rect = overlay.element.getBoundingClientRect()
    
    overlayElements.forEach(el => {
      const element = el as HTMLElement
      element.style.left = `${rect.left}px`
      element.style.top = `${rect.top}px`
      element.style.width = `${rect.width}px`
      element.style.height = `${rect.height}px`
    })
  }
  
  private createBoundaryOverlay(element: HTMLElement, config: OverlayConfig): HTMLElement {
    const rect = element.getBoundingClientRect()
    const overlay = document.createElement('div')
    
    overlay.setAttribute('data-overlay-id', `boundaries_${Date.now()}`)
    overlay.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px solid ${config.color};
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity})`)}; 
      pointer-events: ${config.interactive ? 'auto' : 'none'};
      box-sizing: border-box;
    `
    
    if (config.showLabels) {
      const label = document.createElement('div')
      label.textContent = `${element.tagName.toLowerCase()}${element.className ? '.' + element.className.split(' ').join('.') : ''}`
      label.style.cssText = `
        position: absolute;
        top: -20px;
        left: 0;
        background: ${config.color};
        color: white;
        padding: 2px 6px;
        font-size: 11px;
        border-radius: 3px;
        white-space: nowrap;
      `
      overlay.appendChild(label)
    }
    
    return overlay
  }
  
  private createSpacingOverlay(element: HTMLElement, config: OverlayConfig): HTMLElement {
    const container = document.createElement('div')
    container.setAttribute('data-overlay-id', `spacing_${Date.now()}`)
    
    const computed = window.getComputedStyle(element)
    const rect = element.getBoundingClientRect()
    
    // Create margin indicators
    const margins = {
      top: parseFloat(computed.marginTop),
      right: parseFloat(computed.marginRight),
      bottom: parseFloat(computed.marginBottom),
      left: parseFloat(computed.marginLeft)
    }
    
    // Create padding indicators
    const paddings = {
      top: parseFloat(computed.paddingTop),
      right: parseFloat(computed.paddingRight),
      bottom: parseFloat(computed.paddingBottom),
      left: parseFloat(computed.paddingLeft)
    }
    
    // Add margin overlays
    if (margins.top > 0) {
      const marginTop = this.createSpacingIndicator('margin-top', margins.top, rect.left, rect.top - margins.top, rect.width, margins.top, config)
      container.appendChild(marginTop)
    }
    
    if (margins.bottom > 0) {
      const marginBottom = this.createSpacingIndicator('margin-bottom', margins.bottom, rect.left, rect.bottom, rect.width, margins.bottom, config)
      container.appendChild(marginBottom)
    }
    
    if (margins.left > 0) {
      const marginLeft = this.createSpacingIndicator('margin-left', margins.left, rect.left - margins.left, rect.top, margins.left, rect.height, config)
      container.appendChild(marginLeft)
    }
    
    if (margins.right > 0) {
      const marginRight = this.createSpacingIndicator('margin-right', margins.right, rect.right, rect.top, margins.right, rect.height, config)
      container.appendChild(marginRight)
    }
    
    // Add padding overlays with different color
    const paddingColor = 'rgb(34, 197, 94)' // Green for padding
    const paddingConfig = { ...config, color: paddingColor }
    
    if (paddings.top > 0) {
      const paddingTop = this.createSpacingIndicator('padding-top', paddings.top, rect.left, rect.top, rect.width, paddings.top, paddingConfig)
      container.appendChild(paddingTop)
    }
    
    if (paddings.bottom > 0) {
      const paddingBottom = this.createSpacingIndicator('padding-bottom', paddings.bottom, rect.left, rect.bottom - paddings.bottom, rect.width, paddings.bottom, paddingConfig)
      container.appendChild(paddingBottom)
    }
    
    if (paddings.left > 0) {
      const paddingLeft = this.createSpacingIndicator('padding-left', paddings.left, rect.left, rect.top, paddings.left, rect.height, paddingConfig)
      container.appendChild(paddingLeft)
    }
    
    if (paddings.right > 0) {
      const paddingRight = this.createSpacingIndicator('padding-right', paddings.right, rect.right - paddings.right, rect.top, paddings.right, rect.height, paddingConfig)
      container.appendChild(paddingRight)
    }
    
    return container
  }
  

  
  private createSpacingIndicator(
    _type: string, 
    value: number, 
    x: number, 
    y: number, 
    width: number, 
    height: number, 
    config: OverlayConfig
  ): HTMLElement {
    const indicator = document.createElement('div')
    
    indicator.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${width}px;
      height: ${height}px;
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity})`)}; 
      border: 1px dashed ${config.color};
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
    `
    
    if (config.showMeasurements && value > 10) {
      const label = document.createElement('span')
      label.textContent = `${Math.round(value)}px`
      label.style.cssText = `
        background: ${config.color};
        color: white;
        padding: 1px 4px;
        font-size: 10px;
        border-radius: 2px;
      `
      indicator.appendChild(label)
    }
    
    return indicator
  }
  
  private createMeasurementOverlay(element: HTMLElement, config: OverlayConfig): HTMLElement {
    const container = document.createElement('div')
    container.setAttribute('data-overlay-id', `measurements_${Date.now()}`)
    
    if (!config.showMeasurements) return container
    
    const rect = element.getBoundingClientRect()
    
    // Create measurement labels
    const measurements = document.createElement('div')
    measurements.style.cssText = `
      position: fixed;
      left: ${rect.right + 10}px;
      top: ${rect.top}px;
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 8px;
      border-radius: 4px;
      font-size: 11px;
      line-height: 1.4;
      pointer-events: none;
      z-index: 1000000;
    `
    
    const computed = window.getComputedStyle(element)
    measurements.innerHTML = `
      <div><strong>Dimensions:</strong></div>
      <div>Width: ${Math.round(rect.width)}px</div>
      <div>Height: ${Math.round(rect.height)}px</div>
      <div><strong>Position:</strong></div>
      <div>Top: ${Math.round(rect.top)}px</div>
      <div>Left: ${Math.round(rect.left)}px</div>
      <div><strong>Computed:</strong></div>
      <div>Display: ${computed.display}</div>
      <div>Position: ${computed.position}</div>
    `
    
    container.appendChild(measurements)
    return container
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
  
  private createFlexboxOverlay(container: HTMLElement, flexInfo: FlexboxDebugInfo, config: OverlayConfig): HTMLElement {
    const overlay = document.createElement('div')
    overlay.setAttribute('data-overlay-id', `flexbox_${Date.now()}`)
    
    const rect = container.getBoundingClientRect()
    
    overlay.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px solid ${config.color};
      pointer-events: none;
    `
    
    // Add flexbox direction indicator
    const directionIndicator = this.createFlexDirectionIndicator(flexInfo.container.flexDirection, config)
    overlay.appendChild(directionIndicator)
    
    // Add flex item indicators
    flexInfo.items.forEach(item => {
      const itemRect = item.element.getBoundingClientRect()
      const itemIndicator = this.createFlexItemIndicator(item, itemRect, rect, config)
      overlay.appendChild(itemIndicator)
    })
    
    return overlay
  }
  
  private createGridOverlay(container: HTMLElement, gridInfo: GridDebugInfo, config: OverlayConfig): HTMLElement {
    const overlay = document.createElement('div')
    overlay.setAttribute('data-overlay-id', `grid_${Date.now()}`)
    
    const rect = container.getBoundingClientRect()
    
    overlay.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      border: 2px solid ${config.color};
      pointer-events: none;
    `
    
    // Add grid lines (simplified visualization)
    const gridLines = this.createGridLines(gridInfo, rect, config)
    overlay.appendChild(gridLines)
    
    return overlay
  }
  
  private createFlexDirectionIndicator(direction: string, config: OverlayConfig): HTMLElement {
    const indicator = document.createElement('div')
    
    const isRow = direction.includes('row')
    
    indicator.style.cssText = `
      position: absolute;
      ${isRow ? 'top: 50%; left: 10px; transform: translateY(-50%);' : 'left: 50%; top: 10px; transform: translateX(-50%);'}
      background: ${config.color};
      color: white;
      padding: 2px 6px;
      font-size: 10px;
      border-radius: 3px;
      white-space: nowrap;
    `
    
    indicator.textContent = `flex-direction: ${direction}`
    
    return indicator
  }
  
  private createFlexItemIndicator(item: FlexboxDebugInfo['items'][0], itemRect: DOMRect, containerRect: DOMRect, config: OverlayConfig): HTMLElement {
    const indicator = document.createElement('div')
    
    const relativeLeft = itemRect.left - containerRect.left
    const relativeTop = itemRect.top - containerRect.top
    
    indicator.style.cssText = `
      position: absolute;
      left: ${relativeLeft}px;
      top: ${relativeTop}px;
      width: ${itemRect.width}px;
      height: ${itemRect.height}px;
      border: 1px dashed ${config.color};
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, 0.1)`)}; 
    `
    
    if (config.showLabels) {
      const label = document.createElement('div')
      label.textContent = `flex: ${item.flexGrow} ${item.flexShrink} ${item.flexBasis}`
      label.style.cssText = `
        position: absolute;
        top: 2px;
        left: 2px;
        background: ${config.color};
        color: white;
        padding: 1px 4px;
        font-size: 9px;
        border-radius: 2px;
      `
      indicator.appendChild(label)
    }
    
    return indicator
  }
  
  private createGridLines(gridInfo: GridDebugInfo, rect: DOMRect, config: OverlayConfig): HTMLElement {
    const container = document.createElement('div')
    
    // Simplified grid line visualization
    // In a real implementation, you'd parse grid-template-columns/rows more thoroughly
    
    const columns = gridInfo.container.gridTemplateColumns.split(' ').length
    const rows = gridInfo.container.gridTemplateRows.split(' ').length
    
    // Draw vertical lines
    for (let i = 1; i < columns; i++) {
      const line = document.createElement('div')
      line.style.cssText = `
        position: absolute;
        left: ${(rect.width / columns) * i}px;
        top: 0;
        width: 1px;
        height: 100%;
        background: ${config.color};
        opacity: 0.5;
      `
      container.appendChild(line)
    }
    
    // Draw horizontal lines
    for (let i = 1; i < rows; i++) {
      const line = document.createElement('div')
      line.style.cssText = `
        position: absolute;
        left: 0;
        top: ${(rect.height / rows) * i}px;
        width: 100%;
        height: 1px;
        background: ${config.color};
        opacity: 0.5;
      `
      container.appendChild(line)
    }
    
    return container
  }
}