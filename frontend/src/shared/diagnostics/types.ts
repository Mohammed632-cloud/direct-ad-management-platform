// Core diagnostic types
export type IssueType = 
  | 'table_not_rendering'
  | 'form_layout_broken'
  | 'tooltip_positioning'
  | 'css_conflicts'
  | 'performance_issues'
  | 'design_system_violations'

export type ConflictType = 'specificity' | 'cascade' | 'inheritance' | 'important'
export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical'
export type RiskLevel = 'low' | 'medium' | 'high'

// Specificity calculation
export interface SpecificityScore {
  inline: number
  ids: number
  classes: number
  elements: number
  total: number
  important: boolean
}

// CSS Conflicts
export interface CSSConflict {
  type: ConflictType
  severity: SeverityLevel
  element: HTMLElement
  conflictingRules: CSSRule[]
  resolution: ConflictResolution[]
  impact: string
}

export interface ConflictResolution {
  id: string
  type: 'css_change' | 'component_replacement' | 'prop_update' | 'structure_change'
  description: string
  changes: FixChange[]
  confidence: number
  riskLevel: RiskLevel
  autoApplicable: boolean
  rollbackable: boolean
}

export interface FixChange {
  type: 'add' | 'remove' | 'modify'
  target: 'css_property' | 'css_class' | 'component' | 'attribute'
  path: string
  oldValue?: any
  newValue: any
  reason: string
}

// Cascade Analysis
export interface CascadeIssue {
  type: 'specificity_war' | 'important_overuse' | 'cascade_order' | 'inheritance_break' | 'source_order'
  element: HTMLElement
  conflictingRules: CSSRule[]
  recommendation: string
}

export interface CascadeEntry {
  rule: CSSRule
  specificity: SpecificityScore
  source: string
  wins: boolean
}

// Style Differences
export interface StyleDiff {
  property: string
  computed: string
  expected: string
  matches: boolean
  source: string
}

// Layout Issues
export interface LayoutIssue {
  type: 'height_mismatch' | 'width_overflow' | 'padding_inconsistent' | 'border_conflict'
  severity: 'warning' | 'error'
  element: HTMLElement
  expected: any
  actual: any
  fix: string
}

// Z-Index Issues
export interface ZIndexIssue {
  type: 'stacking_context' | 'z_index_conflict' | 'negative_z_index' | 'same-z-index' | 'z-index-order'
  elements: HTMLElement[]
  recommendation?: string
  description?: string
  severity?: 'warning' | 'error'
  zIndex?: number
}

// Performance Analysis
export interface PerformanceImpact {
  renderTime: number
  layoutTime: number
  paintTime: number
  bottlenecks: string[]
}

export interface ThrashingReport {
  detected: boolean
  triggers: string[]
  affectedElements: HTMLElement[]
  recommendations: string[]
}

export interface CriticalPathAnalysis {
  blockingRules: CSSRule[]
  optimizations: string[]
  impact: number
}

// Diagnostic Findings
export interface DiagnosticFinding {
  id: string
  type: IssueType
  severity: SeverityLevel
  element: HTMLElement
  description: string
  cause: string
  impact: string
  fixes: ConflictResolution[]
  timestamp: Date
}

// Visual Debugging Types
export interface DebugOverlay {
  id: string
  type: 'boundaries' | 'spacing' | 'grid' | 'flexbox' | 'table'
  element: HTMLElement
  visible: boolean
  config: OverlayConfig
}

export interface OverlayConfig {
  color: string
  opacity: number
  showLabels: boolean
  showMeasurements: boolean
  interactive: boolean
}

export interface StyleInspection {
  element: HTMLElement
  computedStyles: CSSStyleDeclaration
  appliedRules: CSSRule[]
  cascade: CascadeEntry[]
  conflicts: CSSConflict[]
  performance: StylePerformance
}

export interface StylePerformance {
  selectorComplexity: number
  renderingCost: number
  layoutTriggers: string[]
}

// Table-specific debugging
export interface TableDebugInfo {
  rowHeights: number[]
  columnWidths: number[]
  cellPadding: PaddingInfo[]
  borderCollapse: boolean
  tableLayout: 'auto' | 'fixed'
  issues: TableIssue[]
}

export interface TableIssue {
  type: 'height_mismatch' | 'width_overflow' | 'padding_inconsistent' | 'border_conflict'
  severity: 'warning' | 'error'
  element: HTMLElement
  expected: any
  actual: any
  fix: string
}

export interface PaddingInfo {
  element: HTMLElement
  top: number
  right: number
  bottom: number
  left: number
}

// Flexbox debugging
export interface FlexboxDebugInfo {
  container: {
    flexDirection: string
    flexWrap: string
    justifyContent: string
    alignItems: string
    alignContent: string
    gap: string
    rowGap?: string
    columnGap?: string
    width?: number
    height?: number
  }
  items: Array<{
    element: HTMLElement
    flexGrow: string | number
    flexShrink: string | number
    flexBasis: string
    alignSelf: string
    order: string | number
    width?: number
    height?: number
    margin?: { top: number; right: number; bottom: number; left: number }
  }>
}

// Grid debugging
export interface GridDebugInfo {
  container: {
    gridTemplateColumns: string
    gridTemplateRows: string
    gridTemplateAreas: string
    gap: string
    justifyContent: string
    alignContent: string
    justifyItems?: string
    alignItems?: string
    rowGap?: string
    columnGap?: string
    width?: number
    height?: number
  }
  items: Array<{
    element: HTMLElement
    gridColumn?: string
    gridRow?: string
    gridArea: string
    justifySelf: string
    alignSelf: string
    gridColumnStart?: string
    gridColumnEnd?: string
    gridRowStart?: string
    gridRowEnd?: string
    width?: number
    height?: number
    position?: { x: number; y: number }
  }>
}

// Z-Index debugging
export interface ZIndexDebugInfo {
  elements: Array<{
    element: HTMLElement
    zIndex: number | string
    stackingContext?: boolean
    createsStackingContext?: boolean
    parent: HTMLElement | null
    position?: string
    opacity?: string
    transform?: string
    filter?: string
    willChange?: string
    rect?: { top: number; left: number; width: number; height: number }
  }>
  conflicts: ZIndexIssue[]
  stackingContexts?: string[]
}

// Error handling
export enum DiagnosticError {
  ELEMENT_NOT_FOUND = 'ELEMENT_NOT_FOUND',
  INVALID_SELECTOR = 'INVALID_SELECTOR',
  COMPUTATION_FAILED = 'COMPUTATION_FAILED',
  BROWSER_NOT_SUPPORTED = 'BROWSER_NOT_SUPPORTED',
  PERMISSION_DENIED = 'PERMISSION_DENIED'
}

export interface ErrorContext {
  operation: string
  element?: HTMLElement
  selector?: string
  timestamp: Date
}

export interface BrowserSupport {
  supported: boolean
  missingFeatures: string[]
}

export interface ErrorDetails {
  message: string
  stack?: string
  context?: any
}

export interface RecoveryAction {
  type: 'retry' | 'fallback' | 'ignore'
  description: string
  action: () => void
}

// Measurement types
export interface ElementMeasurements {
  width: number
  height: number
  top: number
  left: number
  margin: {
    top: number
    right: number
    bottom: number
    left: number
  }
  padding: {
    top: number
    right: number
    bottom: number
    left: number
  }
  border: {
    top: number
    right: number
    bottom: number
    left: number
  }
}

// Interactive debugging
export interface InteractiveDebugSession {
  id: string
  element: HTMLElement
  activeOverlays: string[]
  measurements: ElementMeasurements
  computedStyles: Record<string, string>
  conflicts: CSSConflict[]
}