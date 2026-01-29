// Component Audit System Types
export enum ComponentCategory {
  MANDATORY = 'mandatory',
  FORMS = 'forms',
  DATA = 'data',
  NAVIGATION = 'navigation',
  FEEDBACK = 'feedback',
  UTILITY = 'utility'
}

export enum ComponentPriority {
  CRITICAL = 1,    // Mandatory components
  HIGH = 2,        // Recommended components
  MEDIUM = 3,      // Specialized components
  LOW = 4          // Utility components
}

export enum VisualExampleStatus {
  COMPLETE = 'complete',
  PARTIAL = 'partial',
  MISSING = 'missing',
  OUTDATED = 'outdated'
}

export enum ExampleType {
  COMPONENT_LIBRARY = 'component-library',
  DESIGN_SYSTEM_DEMO = 'design-system-demo',
  INDIVIDUAL_DEMO = 'individual-demo',
  INLINE_DOCUMENTATION = 'inline-documentation'
}

export enum ExampleQuality {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor'
}

export enum ComponentComplexity {
  SIMPLE = 'simple',
  MODERATE = 'moderate',
  COMPLEX = 'complex',
  ADVANCED = 'advanced'
}

export interface ComponentProp {
  name: string
  type: string
  required: boolean
  defaultValue?: any
  description?: string
}

export interface ComponentVariant {
  name: string
  props: Record<string, unknown>
  description: string
}

export interface ExistingExample {
  location: string
  type: ExampleType
  completeness: number // 0-100%
  lastUpdated: Date
  quality: ExampleQuality
}

export interface ComponentAuditEntry {
  id: string
  name: string
  filePath: string
  category: ComponentCategory
  priority: ComponentPriority
  visualExampleStatus: VisualExampleStatus
  existingExamples: ExistingExample[]
  missingExamples: string[]
  usageFrequency: number
  complexity: ComponentComplexity
  lastModified: Date
  dependencies: string[]
  props: ComponentProp[]
  variants: ComponentVariant[]
}

export interface ComponentInventory {
  totalComponents: number
  categorizedComponents: Record<ComponentCategory, ComponentAuditEntry[]>
  prioritizedComponents: Record<ComponentPriority, ComponentAuditEntry[]>
  coverageMetrics: CoverageMetrics
  lastAuditDate: Date
}

export interface CoverageMetrics {
  overallCoverage: number // percentage
  categoryBreakdown: Record<ComponentCategory, number>
  priorityBreakdown: Record<ComponentPriority, number>
  exampleTypeBreakdown: Record<ExampleType, number>
  qualityDistribution: Record<ExampleQuality, number>
}

export interface ExampleDefinition {
  title: string
  description: string
  code: string
  preview: React.ComponentType
  props: Record<string, unknown>
  notes?: string[]
  warnings?: string[]
}

export interface VariantExample {
  name: string
  description: string
  props: Record<string, unknown>
  code: string
}

export interface PropControl {
  propName: string
  controlType: 'select' | 'input' | 'checkbox' | 'slider' | 'color'
  options?: Record<string, unknown>[]
  defaultValue: any
  validation?: ValidationRule[]
}

export interface ValidationRule {
  type: 'required' | 'min' | 'max' | 'pattern'
  value: any
  message: string
}

export interface InteractiveDemoConfig {
  propControls: PropControl[]
  stateManagement: StateConfig[]
  scenarios: DemoScenario[]
  codeGeneration: boolean
}

export interface StateConfig {
  stateName: string
  initialValue: any
  type: string
}

export interface DemoScenario {
  name: string
  description: string
  props: Record<string, unknown>
  context: string
  useCase: string
}

export interface VisualExampleStandard {
  basicUsage: ExampleDefinition
  variants: VariantExample[]
  interactiveDemo: InteractiveDemoConfig
  codeSnippets: CodeSnippet[]
  documentation: DocumentationLink[]
  accessibility: AccessibilityExample[]
  responsiveDemo: ResponsiveExample[]
}

export interface CodeSnippet {
  title: string
  language: string
  code: string
  description?: string
}

export interface DocumentationLink {
  title: string
  url: string
  type: 'source' | 'design-system' | 'guidelines' | 'examples'
}

export interface AccessibilityExample {
  feature: string
  implementation: string
  testing: string
}

export interface ResponsiveExample {
  breakpoint: string
  behavior: string
  code: string
}

export interface ComponentChange {
  componentName: string
  changeType: 'modified' | 'added' | 'removed' | 'renamed'
  timestamp: Date
  affectedExamples: string[]
  severity: 'low' | 'medium' | 'high'
}

export interface ValidationResult {
  componentName: string
  exampleLocation: string
  isValid: boolean
  errors: ValidationError[]
  warnings: ValidationWarning[]
}

export interface ValidationError {
  type: string
  message: string
  line?: number
  column?: number
}

export interface ValidationWarning {
  type: string
  message: string
  suggestion?: string
}

export interface OutdatedExample {
  componentName: string
  exampleLocation: string
  lastUpdated: Date
  componentLastModified: Date
  recommendedActions: string[]
}

export interface ImplementationMilestone {
  id: string
  name: string
  priority: ComponentPriority
  components: ComponentAuditEntry[]
  estimatedEffort: number
  dependencies: string[]
  deliverables: Deliverable[]
  targetDate: Date
}

export interface Deliverable {
  type: 'visual-example' | 'interactive-demo' | 'documentation' | 'migration-guide'
  description: string
  acceptanceCriteria: string[]
}

export interface ImplementationPlan {
  milestones: ImplementationMilestone[]
  totalEstimatedEffort: number // hours
  estimatedCompletion: Date
  resourceRequirements: ResourceRequirement[]
}

export interface ResourceRequirement {
  type: 'developer' | 'designer' | 'qa' | 'documentation'
  hours: number
  skills: string[]
}

export interface MaintenanceReport {
  componentHealth: Record<string, 'healthy' | 'warning' | 'critical'>
  outdatedExamples: OutdatedExample[]
  coverageGaps: ComponentAuditEntry[]
  qualityIssues: ValidationResult[]
  recommendations: string[]
  generatedAt: Date
}

export interface UpdateNotification {
  componentName: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  message: string
  suggestedActions: string[]
  dueDate?: Date
}