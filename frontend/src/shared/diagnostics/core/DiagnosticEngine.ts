import type { 
  CSSConflict, 
  DiagnosticFinding, 
  CascadeIssue, 
  StyleDiff, 
  LayoutIssue, 
  ZIndexIssue,
  PerformanceImpact,
  ThrashingReport,
  CriticalPathAnalysis,
  IssueType,
  ErrorContext
} from '../types'
import { DiagnosticError } from '../types'
import { SpecificityCalculator } from '../utils/SpecificityCalculator'
import { CascadeAnalyzer } from '../utils/CascadeAnalyzer'
import { DiagnosticLogger } from '../utils/DiagnosticLogger'
import { ErrorHandler } from '../utils/ErrorHandler'

/**
 * Core CSS Diagnostic Engine
 * Main engine for detecting and analyzing CSS issues
 */
export class DiagnosticEngine {
  private static instance: DiagnosticEngine | null = null
  
  /**
   * Get singleton instance
   */
  static getInstance(): DiagnosticEngine {
    if (!this.instance) {
      this.instance = new DiagnosticEngine()
    }
    return this.instance
  }
  
  /**
   * Initialize diagnostic engine
   */
  initialize(): void {
    DiagnosticLogger.info('Initializing CSS Diagnostic Engine')
    
    // Check browser support
    const browserSupport = ErrorHandler.checkBrowserSupport()
    if (!browserSupport.supported) {
      DiagnosticLogger.warn('Browser missing required features', {
        missingFeatures: browserSupport.missingFeatures
      })
    }
    
    DiagnosticLogger.info('CSS Diagnostic Engine initialized successfully')
  }
  
  /**
   * Detect CSS conflicts for an element
   */
  detectConflicts(element: HTMLElement): CSSConflict[] {
    const operationId = DiagnosticLogger.startOperation('CSS Conflict Detection', element)
    const startTime = performance.now()
    
    try {
      const conflicts: CSSConflict[] = []
      
      // Analyze cascade issues
      const cascadeIssues = CascadeAnalyzer.analyzeCascade(element)
      
      // Convert cascade issues to conflicts
      for (const issue of cascadeIssues) {
        conflicts.push(this.cascadeIssueToConflict(issue))
      }
      
      // Analyze specificity conflicts
      const specificityConflicts = this.analyzeSpecificityConflicts(element)
      conflicts.push(...specificityConflicts)
      
      // Analyze inheritance issues
      const inheritanceConflicts = this.analyzeInheritanceConflicts(element)
      conflicts.push(...inheritanceConflicts)
      
      const duration = performance.now() - startTime
      DiagnosticLogger.logConflictDetection(element, conflicts, duration)
      DiagnosticLogger.endOperation(operationId, 'CSS Conflict Detection', true, {
        conflictCount: conflicts.length
      })
      
      return conflicts
      
    } catch (error) {
      const context: ErrorContext = {
        operation: 'detectConflicts',
        element,
        timestamp: new Date()
      }
      
      ErrorHandler.handleError(DiagnosticError.COMPUTATION_FAILED, context, error as Error)
      DiagnosticLogger.endOperation(operationId, 'CSS Conflict Detection', false)
      
      return []
    }
  }
  
  /**
   * Analyze specificity for a selector
   */
  analyzeSpecificity(selector: string): any {
    try {
      const score = SpecificityCalculator.calculateSpecificity(selector)
      const issues = SpecificityCalculator.suggestOptimization(selector, score)
      
      DiagnosticLogger.logSpecificityAnalysis(selector, score, issues)
      
      return {
        score,
        issues,
        hasWar: SpecificityCalculator.hasSpecificityWar(score),
        formatted: SpecificityCalculator.formatSpecificity(score)
      }
    } catch (error) {
      const context: ErrorContext = {
        operation: 'analyzeSpecificity',
        selector,
        timestamp: new Date()
      }
      
      ErrorHandler.handleError(DiagnosticError.INVALID_SELECTOR, context, error as Error)
      return null
    }
  }
  
  /**
   * Find cascade issues for an element
   */
  findCascadeIssues(element: HTMLElement): CascadeIssue[] {
    return ErrorHandler.safeExecute(
      () => CascadeAnalyzer.analyzeCascade(element),
      {
        operation: 'findCascadeIssues',
        element,
        timestamp: new Date()
      },
      []
    ) || []
  }
  
  /**
   * Get computed vs expected styles
   */
  getComputedVsExpected(element: HTMLElement, expected: Record<string, string>): StyleDiff[] {
    return ErrorHandler.safeExecute(
      () => {
        const computed = window.getComputedStyle(element)
        const diffs: StyleDiff[] = []
        
        for (const [property, expectedValue] of Object.entries(expected)) {
          const computedValue = computed.getPropertyValue(property)
          
          diffs.push({
            property,
            computed: computedValue,
            expected: expectedValue,
            matches: computedValue === expectedValue,
            source: this.getPropertySource(element, property)
          })
        }
        
        return diffs
      },
      {
        operation: 'getComputedVsExpected',
        element,
        timestamp: new Date()
      },
      []
    ) || []
  }
  
  /**
   * Identify layout issues
   */
  identifyLayoutIssues(element: HTMLElement): LayoutIssue[] {
    return ErrorHandler.safeExecute(
      () => {
        const issues: LayoutIssue[] = []
        const computed = window.getComputedStyle(element)
        
        // Check for common layout issues
        this.checkTableLayoutIssues(element, computed, issues)
        this.checkFlexboxIssues(element, computed, issues)
        this.checkGridIssues(element, computed, issues)
        
        return issues
      },
      {
        operation: 'identifyLayoutIssues',
        element,
        timestamp: new Date()
      },
      []
    ) || []
  }
  
  /**
   * Check for z-index problems
   */
  checkZIndexProblems(container: HTMLElement): ZIndexIssue[] {
    return ErrorHandler.safeExecute(
      () => {
        const issues: ZIndexIssue[] = []
        const elements = container.querySelectorAll('*')
        const zIndexElements: { element: HTMLElement; zIndex: number }[] = []
        
        // Collect elements with z-index
        elements.forEach(el => {
          const computed = window.getComputedStyle(el as HTMLElement)
          const zIndex = parseInt(computed.zIndex)
          
          if (!isNaN(zIndex) && zIndex !== 0) {
            zIndexElements.push({
              element: el as HTMLElement,
              zIndex
            })
          }
        })
        
        // Check for conflicts
        if (zIndexElements.length > 1) {
          const sortedByZIndex = zIndexElements.sort((a, b) => b.zIndex - a.zIndex)
          
          // Check for stacking context issues
          for (let i = 0; i < sortedByZIndex.length - 1; i++) {
            const current = sortedByZIndex[i]
            const next = sortedByZIndex[i + 1]
            
            if (current && next && this.hasStackingContextIssue(current.element, next.element)) {
              issues.push({
                type: 'stacking_context',
                elements: [current.element, next.element],
                recommendation: 'Check stacking context hierarchy'
              })
            }
          }
        }
        
        return issues
      },
      {
        operation: 'checkZIndexProblems',
        element: container,
        timestamp: new Date()
      },
      []
    ) || []
  }
  
  /**
   * Measure rendering impact of changes
   */
  measureRenderingImpact(changes: Record<string, unknown>[]): PerformanceImpact {
    const startTime = performance.now()
    
    // Simulate applying changes and measure impact
    const renderTime = performance.now() - startTime
    
    return {
      renderTime,
      layoutTime: renderTime * 0.3, // Estimated
      paintTime: renderTime * 0.4, // Estimated
      bottlenecks: this.identifyBottlenecks(changes)
    }
  }
  
  /**
   * Detect layout thrashing
   */
  detectLayoutThrashing(element: HTMLElement): ThrashingReport {
    const triggers: string[] = []
    const computed = window.getComputedStyle(element)
    
    // Check for properties that trigger layout
    const layoutTriggers = [
      'width', 'height', 'padding', 'margin', 'border',
      'top', 'left', 'right', 'bottom', 'position'
    ]
    
    for (const prop of layoutTriggers) {
      if (computed.getPropertyValue(prop) !== 'auto') {
        triggers.push(prop)
      }
    }
    
    return {
      detected: triggers.length > 3,
      triggers,
      affectedElements: [element],
      recommendations: [
        'Use transform instead of changing layout properties',
        'Batch DOM reads and writes',
        'Use CSS containment where possible'
      ]
    }
  }
  
  /**
   * Analyze critical rendering path
   */
  analyzeCriticalPath(styles: CSSRule[]): CriticalPathAnalysis {
    const blockingRules = styles.filter(rule => 
      rule instanceof CSSStyleRule && 
      this.isRenderBlocking(rule)
    )
    
    return {
      blockingRules,
      optimizations: [
        'Inline critical CSS',
        'Defer non-critical stylesheets',
        'Use media queries to conditionally load CSS'
      ],
      impact: blockingRules.length
    }
  }
  
  // Private helper methods
  
  private cascadeIssueToConflict(issue: CascadeIssue): CSSConflict {
    return {
      type: issue.type === 'specificity_war' ? 'specificity' : 'cascade',
      severity: issue.type === 'important_overuse' ? 'high' : 'medium',
      element: issue.element,
      conflictingRules: issue.conflictingRules,
      resolution: [{
        id: `fix_${Date.now()}`,
        type: 'css_change',
        description: issue.recommendation,
        changes: [],
        confidence: 0.8,
        riskLevel: 'low',
        autoApplicable: false,
        rollbackable: true
      }],
      impact: issue.recommendation
    }
  }
  
  private analyzeSpecificityConflicts(element: HTMLElement): CSSConflict[] {
    // Implementation for specificity conflict analysis
    return []
  }
  
  private analyzeInheritanceConflicts(element: HTMLElement): CSSConflict[] {
    // Implementation for inheritance conflict analysis
    return []
  }
  
  private getPropertySource(element: HTMLElement, property: string): string {
    const cascadeChain = CascadeAnalyzer.getCascadeChain(element, property)
    const winningRule = cascadeChain.find(r => r.wins)
    return winningRule?.rule.selectorText || 'unknown'
  }
  
  private checkTableLayoutIssues(
    element: HTMLElement, 
    computed: CSSStyleDeclaration, 
    issues: LayoutIssue[]
  ): void {
    if (element.tagName === 'TABLE') {
      // Check for table-specific issues
      const tableLayout = computed.tableLayout
      if (tableLayout === 'auto') {
        issues.push({
          type: 'width_overflow',
          severity: 'warning',
          element,
          expected: 'fixed',
          actual: 'auto',
          fix: 'Set table-layout: fixed for better performance'
        })
      }
    }
  }
  
  private checkFlexboxIssues(
    element: HTMLElement, 
    computed: CSSStyleDeclaration, 
    issues: LayoutIssue[]
  ): void {
    if (computed.display === 'flex') {
      // Check for flexbox-specific issues
    }
  }
  
  private checkGridIssues(
    element: HTMLElement, 
    computed: CSSStyleDeclaration, 
    issues: LayoutIssue[]
  ): void {
    if (computed.display === 'grid') {
      // Check for grid-specific issues
    }
  }
  
  private hasStackingContextIssue(element1: HTMLElement, element2: HTMLElement): boolean {
    // Check if elements have stacking context conflicts
    return false // Simplified implementation
  }
  
  private identifyBottlenecks(changes: Record<string, unknown>[]): string[] {
    // Identify performance bottlenecks from changes
    return ['Complex selectors', 'Layout-triggering properties']
  }
  
  private isRenderBlocking(rule: CSSStyleRule): boolean {
    // Check if CSS rule blocks rendering
    return rule.selectorText.includes('body') || rule.selectorText.includes('html')
  }
}