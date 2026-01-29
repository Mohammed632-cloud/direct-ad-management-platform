export interface ScheduleBulkUpdateDialogProps {
  isOpen: boolean
  onClose: () => void
  selectedItems: Record<string, unknown>[]
  onBulkUpdate?: (updates: any) => Promise<void>
  onSuccess?: (result?: any) => void
  title?: string
  description?: string
  fields?: FieldDefinition[] // Custom field definitions
}

export interface CascadeRule {
  targetField: string
  offset: number
  unit: 'days' | 'weeks' | 'months' | 'years'
  condition: 'always' | 'empty' | 'before' | 'after'
}

export interface ConditionalRule {
  condition: 'empty' | 'weekend' | 'weekday' | 'before' | 'after' | 'equals' | 'contains' | 'greater_than' | 'less_than'
  value?: string | number
  operator?: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than' | 'between'
}

export interface FieldUpdate {
  field: string
  operation: 'set' | 'add' | 'subtract' | 'remove' | 'replace' | 'clear' | 'uppercase' | 'lowercase' | 'title-case' | 'trim' | 'round' | 'find-replace' | 'cascade' | 'conditional' | 'copy-from' | 'shift' | 'percentage' | 'multiply' | 'divide' | 'prepend' | 'append' | 'format'
  value: string | number | boolean | Date | null
  enabled: boolean
  unit?: string
  amount?: string
  findText?: string
  replaceText?: string
  relatedField?: string
  offset?: number
  percentage?: number
  condition?: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than' | 'between'
  cascadeRules?: CascadeRule[]
  conditionalRules?: ConditionalRule[]
}

export interface FieldDefinition {
  key: string
  label: string
  type: 'text' | 'boolean' | 'select' | 'advanced-text' | 'advanced-date' | 'advanced-number'
  operations?: Array<{ value: string; label: string }>
  options?: Array<{ value: string; label: string }> | string[]
  units?: string[]
  relatedFields?: string[]
  defaultRelation?: { offset: number }
  cascadeTargets?: string[]
  conditionalOptions?: string[]
}

export interface AdvancedBulkUpdateState {
  activeTab: 'fields' | 'preview' | 'templates' | 'advanced'
  fieldUpdates: FieldUpdate[]
  preview: Record<string, unknown>[]
  isLoading?: boolean
  error?: string | null
  showPreview?: boolean
  templateName?: string
  templateDescription?: string
  showLargeDatasetWarning?: boolean
}