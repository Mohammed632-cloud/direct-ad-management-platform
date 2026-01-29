// Core diagnostic types
export type IssueType = 
  | 'table_not_rendering'
  | 'form_layout_broken'
  | 'tooltip_positioning'
  | 'css_conflicts'
  | 'performance_issues'
  | 'design_system_violations'

export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical'

export interface SpecificityScore {
  inline: number
  ids: number
  classes: number
  elements: number
  total: number
  important: boolean
}

export interface CSSConflict {
  type: 'specificity' | 'cascade' | 'inheritance' | 'important'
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
  riskLevel: 'low' | 'medium' | 'high'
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

export interface CascadeIssue {
  type: 'source_order' | 'specificity_war' | 'important_overuse'
  element: HTMLElement
  conflictingRules: CSSRule[]
  recommendation: string
}

export interface StyleDiff {
  property: string
  computed: string
  expected: string
  matches: boolean
  source: string
}

export interface LayoutIssue {
  type: 'height_mismatch' | 'width_overflow' | 'padding_inconsistent' | 'border_conflict'
  severity: 'warning' | 'error'
  element: HTMLElement
  expected: any
  actual: any
  fix: string
}

export interface ZIndexIssue {
  type: 'stacking_context' | 'z_index_conflict' | 'layer_order'
  elements: HTMLElement[]
  recommendation: string
}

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

// Error handling types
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

export interface ErrorDetails {
  message: string
  stack?: string
  context: ErrorContext
}

export interface RecoveryAction {
  type: 'retry' | 'fallback' | 'skip' | 'abort'
  description: string
  action?: () => void
}

// Visual debugging types
export interface OverlayConfig {
  color: string
  opacity: number
  showLabels: boolean
  showMeasurements: boolean
  interactive: boolean
}

export interface DebugOverlay {
  id: string
  type: 'boundaries' | 'spacing' | 'flexbox' | 'grid' | 'table'
  element: HTMLElement
  visible: boolean
  config: OverlayConfig
}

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

export interface StyleInspection {
  element: HTMLElement
  computedStyles: CSSStyleDeclaration
  appliedRules: CSSRule[]
  cascade: CascadeEntry[]
  conflicts: CSSConflict[]
  performance: StylePerformance
}

export interface CascadeEntry {
  rule: CSSRule
  specificity: SpecificityScore
  source: string
  order: number
}

export interface StylePerformance {
  selectorComplexity: number
  matchingTime: number
  renderImpact: number
}

export interface FlexboxDebugInfo {
  container: {
    flexDirection: string
    flexWrap: string
    justifyContent: string
    alignItems: string
    alignContent: string
    gap: string
  }
  items: Array<{
    element: HTMLElement
    flexGrow: string
    flexShrink: string
    flexBasis: string
    alignSelf: string
    order: string
  }>
}

export interface GridDebugInfo {
  container: {
    gridTemplateColumns: string
    gridTemplateRows: string
    gridTemplateAreas: string
    gap: string
    justifyContent: string
    alignContent: string
    justifyItems: string
    alignItems: string
  }
  items: Array<{
    element: HTMLElement
    gridColumn: string
    gridRow: string
    gridArea: string
    justifySelf: string
    alignSelf: string
  }>
}

export interface ZIndexDebugInfo {
  elements: Array<{
    element: HTMLElement
    zIndex: number
    stackingContext: boolean
    parent: HTMLElement | null
  }>
  conflicts: ZIndexIssue[]
}