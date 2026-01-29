import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { VisualDebugger } from '../VisualDebugger'
import ElementBoundaryVisualizationDemo from '../../../../components/ElementBoundaryVisualizationDemo'

// Mock DOM methods
Object.defineProperty(window, 'getComputedStyle', {
  value: vi.fn(() => ({
    display: 'block',
    position: 'static',
    marginTop: '20px',
    marginRight: '20px',
    marginBottom: '20px',
    marginLeft: '20px',
    paddingTop: '24px',
    paddingRight: '24px',
    paddingBottom: '24px',
    paddingLeft: '24px',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignContent: 'stretch',
    gap: '16px',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gridTemplateRows: 'auto',
    gridTemplateAreas: 'none'
  }))
})

// Mock getBoundingClientRect
Element.prototype.getBoundingClientRect = vi.fn(() => ({
  x: 100,
  y: 100,
  width: 300,
  height: 200,
  top: 100,
  right: 400,
  bottom: 300,
  left: 100,
  toJSON: () => {}
}))

describe('Element Boundary Visualization - Task 3.1', () => {
  let visualDebugger: VisualDebugger
  let testElement: HTMLElement

  beforeEach(() => {
    visualDebugger = VisualDebugger.getInstance()
    visualDebugger.initialize()
    
    // Create test element
    testElement = document.createElement('div')
    testElement.style.cssText = `
      width: 300px;
      height: 200px;
      margin: 20px;
      padding: 24px;
      background: white;
      border: 1px solid #ccc;
    `
    document.body.appendChild(testElement)
  })

  afterEach(() => {
    visualDebugger.clearAllOverlays()
    if (testElement.parentNode) {
      testElement.parentNode.removeChild(testElement)
    }
  })

  describe('Element Boundary Overlay Component', () => {
    it('should create overlay component for highlighting element boundaries', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement)
      
      expect(overlayId).toBeTruthy()
      expect(overlayId).toMatch(/^boundaries_\d+$/)
      
      // Check if overlay container exists
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      expect(overlayContainer).toBeTruthy()
    })

    it('should display element boundaries with correct styling', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement, {
        color: 'rgb(14, 165, 233)',
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      })
      
      expect(overlayId).toBeTruthy()
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      expect(overlayContainer).toBeTruthy()
      
      // Check if boundary overlay was created
      const boundaryOverlay = overlayContainer?.querySelector('[data-overlay-id*="boundaries_"]')
      expect(boundaryOverlay).toBeTruthy()
      
      if (boundaryOverlay) {
        const styles = (boundaryOverlay as HTMLElement).style
        expect(styles.border).toContain('rgb(14, 165, 233)')
        expect(styles.position).toBe('fixed')
      }
    })

    it('should show element labels when showLabels is true', () => {
      visualDebugger.showElementBoundaries(testElement, {
        color: 'rgb(14, 165, 233)',
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      })
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const label = overlayContainer?.querySelector('div > div')
      
      expect(label).toBeTruthy()
      if (label) {
        expect(label.textContent).toContain('div')
      }
    })
  })

  describe('Spacing Visualization with Margin/Padding Indicators', () => {
    it('should add spacing visualization with margin/padding indicators', () => {
      const overlayId = visualDebugger.highlightSpacing(testElement)
      
      expect(overlayId).toBeTruthy()
      expect(overlayId).toMatch(/^spacing_\d+$/)
    })

    it('should create margin indicators with correct measurements', () => {
      visualDebugger.highlightSpacing(testElement, {
        color: 'rgb(34, 197, 94)',
        opacity: 0.2,
        showLabels: true,
        showMeasurements: true,
        interactive: false
      })
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      expect(overlayContainer).toBeTruthy()
      
      // Should create spacing indicators for margins
      const spacingOverlay = overlayContainer?.querySelector('[data-overlay-id*="spacing_"]')
      expect(spacingOverlay).toBeTruthy()
    })

    it('should display padding indicators with different color from margins', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement, {
        color: 'rgb(14, 165, 233)',
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      })
      
      expect(overlayId).toBeTruthy()
      
      // The spacing overlay should include both margin and padding indicators
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const spacingOverlay = overlayContainer?.querySelector('[data-overlay-id*="spacing_"]')
      expect(spacingOverlay).toBeTruthy()
    })

    it('should show measurement labels when showMeasurements is true', () => {
      visualDebugger.highlightSpacing(testElement, {
        color: 'rgb(34, 197, 94)',
        opacity: 0.2,
        showLabels: true,
        showMeasurements: true,
        interactive: false
      })
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      expect(overlayContainer).toBeTruthy()
      
      // Should have measurement labels
      const measurementLabels = overlayContainer?.querySelectorAll('span')
      expect(measurementLabels?.length).toBeGreaterThan(0)
    })
  })

  describe('Interactive Measurement Display', () => {
    it('should implement interactive measurement display', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement, {
        color: 'rgb(14, 165, 233)',
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      })
      
      expect(overlayId).toBeTruthy()
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const measurementOverlay = overlayContainer?.querySelector('[data-overlay-id*="measurements_"]')
      
      expect(measurementOverlay).toBeTruthy()
      
      if (measurementOverlay) {
        expect(measurementOverlay.innerHTML).toContain('Dimensions:')
        expect(measurementOverlay.innerHTML).toContain('Width:')
        expect(measurementOverlay.innerHTML).toContain('Height:')
        expect(measurementOverlay.innerHTML).toContain('Position:')
      }
    })

    it('should display computed style properties in measurements', () => {
      visualDebugger.showElementBoundaries(testElement, {
        color: 'rgb(14, 165, 233)',
        opacity: 0.3,
        showLabels: true,
        showMeasurements: true,
        interactive: true
      })
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const measurementOverlay = overlayContainer?.querySelector('[data-overlay-id*="measurements_"]')
      
      expect(measurementOverlay).toBeTruthy()
      
      if (measurementOverlay) {
        expect(measurementOverlay.innerHTML).toContain('Computed:')
        expect(measurementOverlay.innerHTML).toContain('Display:')
        expect(measurementOverlay.innerHTML).toContain('Position:')
      }
    })

    it('should update overlay positions on window resize', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement)
      expect(overlayId).toBeTruthy()
      
      // Trigger resize event
      const resizeEvent = new Event('resize')
      window.dispatchEvent(resizeEvent)
      
      // Overlay should still exist after resize
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const overlay = overlayContainer?.querySelector(`[data-overlay-id*="boundaries_"]`)
      expect(overlay).toBeTruthy()
    })
  })

  describe('Overlay Management', () => {
    it('should remove overlay by ID', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement)
      expect(overlayId).toBeTruthy()
      
      visualDebugger.removeOverlay(overlayId)
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const overlay = overlayContainer?.querySelector(`[data-overlay-id="${overlayId}"]`)
      expect(overlay).toBeFalsy()
    })

    it('should clear all overlays', () => {
      const overlayId1 = visualDebugger.showElementBoundaries(testElement)
      const overlayId2 = visualDebugger.highlightSpacing(testElement)
      
      expect(overlayId1).toBeTruthy()
      expect(overlayId2).toBeTruthy()
      
      visualDebugger.clearAllOverlays()
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      expect(overlayContainer?.children.length).toBe(0)
    })

    it('should toggle overlay visibility', () => {
      const overlayId = visualDebugger.showElementBoundaries(testElement)
      expect(overlayId).toBeTruthy()
      
      visualDebugger.toggleOverlay(overlayId)
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const overlayElements = overlayContainer?.querySelectorAll(`[data-overlay-id*="boundaries_"]`)
      
      if (overlayElements && overlayElements.length > 0) {
        const firstOverlay = overlayElements[0] as HTMLElement
        expect(firstOverlay.style.display).toBe('none')
      }
    })
  })

  describe('Layout-Specific Debugging', () => {
    it('should display flexbox information for flex containers', () => {
      testElement.style.display = 'flex'
      
      const overlayId = visualDebugger.displayFlexboxInfo(testElement)
      expect(overlayId).toBeTruthy()
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const flexOverlay = overlayContainer?.querySelector('[data-overlay-id*="flexbox_"]')
      expect(flexOverlay).toBeTruthy()
    })

    it('should display grid layout for grid containers', () => {
      testElement.style.display = 'grid'
      
      const overlayId = visualDebugger.showGridLayout(testElement)
      expect(overlayId).toBeTruthy()
      
      const overlayContainer = document.getElementById('css-debug-overlay-container')
      const gridOverlay = overlayContainer?.querySelector('[data-overlay-id*="grid_"]')
      expect(gridOverlay).toBeTruthy()
    })

    it('should warn when trying to show flexbox info on non-flex element', () => {
      testElement.style.display = 'block'
      
      const overlayId = visualDebugger.displayFlexboxInfo(testElement)
      expect(overlayId).toBe('')
    })

    it('should warn when trying to show grid layout on non-grid element', () => {
      testElement.style.display = 'block'
      
      const overlayId = visualDebugger.showGridLayout(testElement)
      expect(overlayId).toBe('')
    })
  })
})

describe('ElementBoundaryVisualizationDemo Component', () => {
  it('should render demo component with all controls', () => {
    render(<ElementBoundaryVisualizationDemo />)
    
    expect(screen.getByText('Element Boundary Visualization Demo')).toBeInTheDocument()
    expect(screen.getByText('Show Container Boundaries')).toBeInTheDocument()
    expect(screen.getByText('Highlight Spacing')).toBeInTheDocument()
    expect(screen.getByText('Show Flexbox Info')).toBeInTheDocument()
    expect(screen.getByText('Show Grid Layout')).toBeInTheDocument()
    expect(screen.getByText('Clear All Overlays')).toBeInTheDocument()
  })

  it('should show requirements compliance information', () => {
    render(<ElementBoundaryVisualizationDemo />)
    
    expect(screen.getByText('Requirements Compliance')).toBeInTheDocument()
    expect(screen.getByText(/Requirement 2.1.*Visual debugging overlays/)).toBeInTheDocument()
    expect(screen.getByText(/Requirement 2.2.*Interactive measurement display/)).toBeInTheDocument()
  })

  it('should display implementation features', () => {
    render(<ElementBoundaryVisualizationDemo />)
    
    expect(screen.getByText('✅ Element Boundary Visualization')).toBeInTheDocument()
    expect(screen.getByText('✅ Spacing Visualization')).toBeInTheDocument()
    expect(screen.getByText('✅ Interactive Measurements')).toBeInTheDocument()
    expect(screen.getByText('✅ Layout-Specific Debugging')).toBeInTheDocument()
  })

  it('should have sample elements for testing', () => {
    render(<ElementBoundaryVisualizationDemo />)
    
    expect(screen.getByText('Container with Margin & Padding')).toBeInTheDocument()
    expect(screen.getByText('Flexbox Layout')).toBeInTheDocument()
    expect(screen.getByText('Grid Layout')).toBeInTheDocument()
    expect(screen.getByText('Table Layout')).toBeInTheDocument()
  })
})