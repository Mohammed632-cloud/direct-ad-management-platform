import type { 
  TableDebugInfo, 
  TableIssue, 
  DebugOverlay, 
  OverlayConfig,
  PaddingInfo
} from '../types'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'
import { DiagnosticError } from '../types'

/**
 * Table-specific CSS Debugger
 * Specialized debugging tools for table rendering issues
 */
export class TableDebugger {
  private static instance: TableDebugger | null = null
  private overlayContainer: HTMLElement | null = null
  
  /**
   * Get singleton instance
   */
  static getInstance(): TableDebugger {
    if (!this.instance) {
      this.instance = new TableDebugger()
    }
    return this.instance
  }
  
  /**
   * Initialize table debugger
   */
  initialize(): void {
    this.createOverlayContainer()
    DiagnosticLogger.info('Table Debugger initialized')
  }
  
  /**
   * Highlight table structure showing rows, columns, and cells
   */
  highlightTableStructure(table: HTMLTableElement, config?: Partial<OverlayConfig>): TableDebugInfo {
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(14, 165, 233)', // Ocean blue
        opacity: 0.2,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      // Analyze table structure
      const debugInfo = this.analyzeTableStructure(table)
      
      // Create visual overlays
      this.createTableStructureOverlay(table, debugInfo, finalConfig)
      
      // Check for EnhancedDataTable compliance
      this.checkEnhancedDataTableCompliance(table, debugInfo)
      
      DiagnosticLogger.info('Table structure highlighted', { 
        table, 
        rowCount: debugInfo.rowHeights.length,
        columnCount: debugInfo.columnWidths.length,
        issues: debugInfo.issues.length
      })
      
      return debugInfo
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'highlightTableStructure',
        element: table,
        timestamp: new Date()
      }, error as Error)
      
      return this.getEmptyTableDebugInfo()
    }
  }
  
  /**
   * Display row heights and column widths with measurements
   */
  showRowHeights(table: HTMLTableElement, config?: Partial<OverlayConfig>): void {
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(34, 197, 94)', // Success green
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: false
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      const rows = table.querySelectorAll('tr')
      const overlayId = `table-rows_${Date.now()}`
      
      rows.forEach((row, index) => {
        const rect = row.getBoundingClientRect()
        const height = rect.height
        
        // Create row height indicator
        const indicator = this.createRowHeightIndicator(row as HTMLTableRowElement, height, index, finalConfig)
        
        if (this.overlayContainer) {
          indicator.setAttribute('data-overlay-id', overlayId)
          this.overlayContainer.appendChild(indicator)
        }
        
        // Check for standard row height compliance (48px)
        if (Math.abs(height - 48) > 2) {
          DiagnosticLogger.warn('Non-standard row height detected', {
            row: index,
            height,
            expected: 48,
            element: row
          })
        }
      })
      
      DiagnosticLogger.info('Row heights displayed', { table, rowCount: rows.length })
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'showRowHeights',
        element: table,
        timestamp: new Date()
      }, error as Error)
    }
  }
  
  /**
   * Display column widths with measurements
   */
  displayColumnWidths(table: HTMLTableElement, config?: Partial<OverlayConfig>): void {
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(245, 158, 11)', // Warning orange
        opacity: 0.25,
        showLabels: true,
        showMeasurements: true,
        interactive: false
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      // Get first row to determine column structure
      const firstRow = table.querySelector('tr')
      if (!firstRow) return
      
      const cells = firstRow.querySelectorAll('th, td')
      const overlayId = `table-columns_${Date.now()}`
      
      cells.forEach((cell, index) => {
        const rect = cell.getBoundingClientRect()
        const width = rect.width
        
        // Create column width indicator
        const indicator = this.createColumnWidthIndicator(cell as HTMLTableCellElement, width, index, finalConfig)
        
        if (this.overlayContainer) {
          indicator.setAttribute('data-overlay-id', overlayId)
          this.overlayContainer.appendChild(indicator)
        }
      })
      
      DiagnosticLogger.info('Column widths displayed', { table, columnCount: cells.length })
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'displayColumnWidths',
        element: table,
        timestamp: new Date()
      }, error as Error)
    }
  }
  
  /**
   * Visualize cell padding and borders
   */
  visualizeCellPadding(table: HTMLTableElement, config?: Partial<OverlayConfig>): void {
    try {
      const defaultConfig: OverlayConfig = {
        color: 'rgb(139, 92, 246)', // Purple
        opacity: 0.2,
        showLabels: true,
        showMeasurements: true,
        interactive: false
      }
      
      const finalConfig = { ...defaultConfig, ...config }
      
      const cells = table.querySelectorAll('td, th')
      const overlayId = `table-padding_${Date.now()}`
      
      cells.forEach((cell) => {
        const computed = window.getComputedStyle(cell as HTMLElement)
        const rect = cell.getBoundingClientRect()
        
        const padding = {
          top: parseFloat(computed.paddingTop),
          right: parseFloat(computed.paddingRight),
          bottom: parseFloat(computed.paddingBottom),
          left: parseFloat(computed.paddingLeft)
        }
        
        // Create padding visualization
        const paddingOverlay = this.createCellPaddingOverlay(
          cell as HTMLTableCellElement, 
          rect, 
          padding, 
          finalConfig
        )
        
        if (this.overlayContainer) {
          paddingOverlay.setAttribute('data-overlay-id', overlayId)
          this.overlayContainer.appendChild(paddingOverlay)
        }
      })
      
      DiagnosticLogger.info('Cell padding visualized', { table, cellCount: cells.length })
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'visualizeCellPadding',
        element: table,
        timestamp: new Date()
      }, error as Error)
    }
  }
  
  /**
   * Check table compliance with design system standards
   */
  checkTableCompliance(table: HTMLTableElement): TableIssue[] {
    const issues: TableIssue[] = []
    
    try {
      // Check if using EnhancedDataTable
      const isEnhancedDataTable = this.isEnhancedDataTable(table)
      if (!isEnhancedDataTable) {
        issues.push({
          type: 'border_conflict',
          severity: 'error',
          element: table,
          expected: 'EnhancedDataTable component',
          actual: 'Custom table implementation',
          fix: 'Replace with EnhancedDataTable component from design system'
        })
      }
      
      // Check row heights (should be 48px)
      const rows = table.querySelectorAll('tr')
      rows.forEach((row, index) => {
        const height = row.getBoundingClientRect().height
        if (Math.abs(height - 48) > 2) {
          issues.push({
            type: 'height_mismatch',
            severity: 'warning',
            element: row as HTMLElement,
            expected: 48,
            actual: height,
            fix: 'Ensure row height is 48px using rowDensity prop or CSS'
          })
        }
      })
      
      // Check action button sizes (should be h-9 w-9 = 36px)
      const actionButtons = table.querySelectorAll('button')
      actionButtons.forEach(button => {
        const rect = button.getBoundingClientRect()
        if (Math.abs(rect.width - 36) > 2 || Math.abs(rect.height - 36) > 2) {
          issues.push({
            type: 'width_overflow',
            severity: 'error',
            element: button,
            expected: '36px x 36px (h-9 w-9)',
            actual: `${Math.round(rect.width)}px x ${Math.round(rect.height)}px`,
            fix: 'Use h-9 w-9 p-0 classes for action buttons'
          })
        }
      })
      
      // Check typography compliance
      const textElements = table.querySelectorAll('td, th')
      textElements.forEach(element => {
        const computed = window.getComputedStyle(element as HTMLElement)
        
        // Check primary text (should be font-semibold text-sm text-ocean-800)
        if (element.classList.contains('primary-text') || element.querySelector('.primary-text')) {
          const fontSize = parseFloat(computed.fontSize)
          const fontWeight = computed.fontWeight
          
          if (Math.abs(fontSize - 14) > 1) {
            issues.push({
              type: 'padding_inconsistent',
              severity: 'warning',
              element: element as HTMLElement,
              expected: '14px (text-sm)',
              actual: `${fontSize}px`,
              fix: 'Use text-sm class for primary text'
            })
          }
          
          if (fontWeight !== '600' && fontWeight !== 'semibold') {
            issues.push({
              type: 'padding_inconsistent',
              severity: 'warning',
              element: element as HTMLElement,
              expected: '600 (font-semibold)',
              actual: fontWeight,
              fix: 'Use font-semibold class for primary text'
            })
          }
        }
      })
      
      DiagnosticLogger.info('Table compliance checked', { 
        table, 
        issueCount: issues.length,
        issues: issues.map(i => i.type)
      })
      
    } catch (error) {
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, {
        operation: 'checkTableCompliance',
        element: table,
        timestamp: new Date()
      }, error as Error)
    }
    
    return issues
  }
  
  // Private helper methods
  
  private createOverlayContainer(): void {
    if (this.overlayContainer) return
    
    this.overlayContainer = document.createElement('div')
    this.overlayContainer.id = 'table-debug-overlay-container'
    this.overlayContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 999998;
      font-family: 'Inter', sans-serif;
      font-size: 11px;
    `
    
    document.body.appendChild(this.overlayContainer)
  }
  
  private analyzeTableStructure(table: HTMLTableElement): TableDebugInfo {
    const rows = table.querySelectorAll('tr')
    const rowHeights: number[] = []
    const columnWidths: number[] = []
    const cellPadding: PaddingInfo[] = []
    
    // Analyze row heights
    rows.forEach(row => {
      rowHeights.push(row.getBoundingClientRect().height)
    })
    
    // Analyze column widths (use first row)
    const firstRow = rows[0]
    if (firstRow) {
      const cells = firstRow.querySelectorAll('th, td')
      cells.forEach(cell => {
        columnWidths.push(cell.getBoundingClientRect().width)
      })
    }
    
    // Analyze cell padding
    const allCells = table.querySelectorAll('td, th')
    allCells.forEach(cell => {
      const computed = window.getComputedStyle(cell as HTMLElement)
      cellPadding.push({
        element: cell as HTMLElement,
        top: parseFloat(computed.paddingTop),
        right: parseFloat(computed.paddingRight),
        bottom: parseFloat(computed.paddingBottom),
        left: parseFloat(computed.paddingLeft)
      })
    })
    
    const computed = window.getComputedStyle(table)
    
    return {
      rowHeights,
      columnWidths,
      cellPadding,
      borderCollapse: computed.borderCollapse === 'collapse',
      tableLayout: computed.tableLayout as 'auto' | 'fixed',
      issues: this.checkTableCompliance(table)
    }
  }
  
  private createTableStructureOverlay(
    table: HTMLTableElement, 
    debugInfo: TableDebugInfo, 
    config: OverlayConfig
  ): void {
    const tableRect = table.getBoundingClientRect()
    const overlayId = `table-structure_${Date.now()}`
    
    // Create main table outline
    const tableOutline = document.createElement('div')
    tableOutline.setAttribute('data-overlay-id', overlayId)
    tableOutline.style.cssText = `
      position: fixed;
      left: ${tableRect.left}px;
      top: ${tableRect.top}px;
      width: ${tableRect.width}px;
      height: ${tableRect.height}px;
      border: 3px solid ${config.color};
      pointer-events: none;
      box-sizing: border-box;
    `
    
    // Add table info label
    if (config.showLabels) {
      const label = document.createElement('div')
      label.textContent = `Table: ${debugInfo.rowHeights.length} rows × ${debugInfo.columnWidths.length} cols`
      label.style.cssText = `
        position: absolute;
        top: -25px;
        left: 0;
        background: ${config.color};
        color: white;
        padding: 4px 8px;
        font-size: 11px;
        border-radius: 4px;
        white-space: nowrap;
        font-weight: 600;
      `
      tableOutline.appendChild(label)
    }
    
    if (this.overlayContainer) {
      this.overlayContainer.appendChild(tableOutline)
    }
    
    // Highlight rows and columns
    this.highlightTableGrid(table, config, overlayId)
  }
  
  private highlightTableGrid(table: HTMLTableElement, config: OverlayConfig, overlayId: string): void {
    const rows = table.querySelectorAll('tr')
    
    rows.forEach((row, rowIndex) => {
      const rowRect = row.getBoundingClientRect()
      
      // Create row highlight
      const rowHighlight = document.createElement('div')
      rowHighlight.setAttribute('data-overlay-id', overlayId)
      rowHighlight.style.cssText = `
        position: fixed;
        left: ${rowRect.left}px;
        top: ${rowRect.top}px;
        width: ${rowRect.width}px;
        height: ${rowRect.height}px;
        border: 1px solid ${config.color};
        background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity / 2})`)}; 
        pointer-events: none;
        box-sizing: border-box;
      `
      
      if (this.overlayContainer) {
        this.overlayContainer.appendChild(rowHighlight)
      }
      
      // Highlight cells in this row
      const cells = row.querySelectorAll('td, th')
      cells.forEach((cell, cellIndex) => {
        const cellRect = cell.getBoundingClientRect()
        
        const cellHighlight = document.createElement('div')
        cellHighlight.setAttribute('data-overlay-id', overlayId)
        cellHighlight.style.cssText = `
          position: fixed;
          left: ${cellRect.left}px;
          top: ${cellRect.top}px;
          width: ${cellRect.width}px;
          height: ${cellRect.height}px;
          border: 1px dashed ${config.color};
          pointer-events: none;
          box-sizing: border-box;
        `
        
        if (config.showLabels && config.showMeasurements) {
          const cellLabel = document.createElement('div')
          cellLabel.textContent = `${rowIndex},${cellIndex}`
          cellLabel.style.cssText = `
            position: absolute;
            top: 2px;
            left: 2px;
            background: ${config.color};
            color: white;
            padding: 1px 4px;
            font-size: 9px;
            border-radius: 2px;
            line-height: 1;
          `
          cellHighlight.appendChild(cellLabel)
        }
        
        if (this.overlayContainer) {
          this.overlayContainer.appendChild(cellHighlight)
        }
      })
    })
  }
  
  private createRowHeightIndicator(
    row: HTMLTableRowElement, 
    height: number, 
    index: number, 
    config: OverlayConfig
  ): HTMLElement {
    const rect = row.getBoundingClientRect()
    const indicator = document.createElement('div')
    
    indicator.style.cssText = `
      position: fixed;
      left: ${rect.right + 5}px;
      top: ${rect.top}px;
      width: 60px;
      height: ${height}px;
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity})`)}; 
      border: 1px solid ${config.color};
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
    `
    
    if (config.showMeasurements) {
      const label = document.createElement('div')
      label.innerHTML = `
        <div style="font-weight: 600;">Row ${index + 1}</div>
        <div>${Math.round(height)}px</div>
        ${height !== 48 ? '<div style="color: rgb(239, 68, 68); font-size: 9px;">⚠ Non-standard</div>' : ''}
      `
      label.style.cssText = `
        background: ${config.color};
        color: white;
        padding: 4px;
        font-size: 10px;
        border-radius: 3px;
        text-align: center;
        line-height: 1.2;
      `
      indicator.appendChild(label)
    }
    
    return indicator
  }
  
  private createColumnWidthIndicator(
    cell: HTMLTableCellElement, 
    width: number, 
    index: number, 
    config: OverlayConfig
  ): HTMLElement {
    const rect = cell.getBoundingClientRect()
    const indicator = document.createElement('div')
    
    indicator.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.bottom + 5}px;
      width: ${width}px;
      height: 40px;
      background: ${config.color.replace('rgb', 'rgba').replace(')', `, ${config.opacity})`)}; 
      border: 1px solid ${config.color};
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
    `
    
    if (config.showMeasurements) {
      const label = document.createElement('div')
      label.innerHTML = `
        <div style="font-weight: 600;">Col ${index + 1}</div>
        <div>${Math.round(width)}px</div>
      `
      label.style.cssText = `
        background: ${config.color};
        color: white;
        padding: 4px;
        font-size: 10px;
        border-radius: 3px;
        text-align: center;
        line-height: 1.2;
      `
      indicator.appendChild(label)
    }
    
    return indicator
  }
  
  private createCellPaddingOverlay(
    cell: HTMLTableCellElement, 
    rect: DOMRect, 
    padding: { top: number; right: number; bottom: number; left: number }, 
    config: OverlayConfig
  ): HTMLElement {
    const container = document.createElement('div')
    
    // Create padding indicators for each side
    if (padding.top > 0) {
      const topPadding = this.createPaddingIndicator(
        'top', 
        padding.top, 
        rect.left, 
        rect.top, 
        rect.width, 
        padding.top, 
        config
      )
      container.appendChild(topPadding)
    }
    
    if (padding.bottom > 0) {
      const bottomPadding = this.createPaddingIndicator(
        'bottom', 
        padding.bottom, 
        rect.left, 
        rect.bottom - padding.bottom, 
        rect.width, 
        padding.bottom, 
        config
      )
      container.appendChild(bottomPadding)
    }
    
    if (padding.left > 0) {
      const leftPadding = this.createPaddingIndicator(
        'left', 
        padding.left, 
        rect.left, 
        rect.top, 
        padding.left, 
        rect.height, 
        config
      )
      container.appendChild(leftPadding)
    }
    
    if (padding.right > 0) {
      const rightPadding = this.createPaddingIndicator(
        'right', 
        padding.right, 
        rect.right - padding.right, 
        rect.top, 
        padding.right, 
        rect.height, 
        config
      )
      container.appendChild(rightPadding)
    }
    
    return container
  }
  
  private createPaddingIndicator(
    side: string, 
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
      border: 1px dotted ${config.color};
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
    `
    
    if (config.showMeasurements && value > 5) {
      const label = document.createElement('span')
      label.textContent = `${Math.round(value)}px`
      label.style.cssText = `
        background: ${config.color};
        color: white;
        padding: 1px 3px;
        font-size: 9px;
        border-radius: 2px;
      `
      indicator.appendChild(label)
    }
    
    return indicator
  }
  
  private isEnhancedDataTable(table: HTMLTableElement): boolean {
    // Check if table is using EnhancedDataTable component
    // This could be determined by specific classes, data attributes, or parent components
    return table.closest('[data-component="EnhancedDataTable"]') !== null ||
           table.classList.contains('enhanced-data-table') ||
           table.closest('.enhanced-data-table') !== null
  }
  
  private checkEnhancedDataTableCompliance(table: HTMLTableElement, debugInfo: TableDebugInfo): void {
    if (!this.isEnhancedDataTable(table)) {
      DiagnosticLogger.warn('Table not using EnhancedDataTable component', {
        table,
        recommendation: 'Replace with EnhancedDataTable from design system'
      })
      
      debugInfo.issues.push({
        type: 'border_conflict',
        severity: 'error',
        element: table,
        expected: 'EnhancedDataTable component',
        actual: 'Custom table implementation',
        fix: 'Use EnhancedDataTable component from src/shared/components/ui/advanced-table/'
      })
    }
  }
  
  private getEmptyTableDebugInfo(): TableDebugInfo {
    return {
      rowHeights: [],
      columnWidths: [],
      cellPadding: [],
      borderCollapse: false,
      tableLayout: 'auto',
      issues: []
    }
  }
}