/**
 * Utility Types for Better Type Safety
 * Replaces 'any' types throughout the codebase
 */

// Generic function types
export type GenericFunction<TArgs extends readonly unknown[] = any[], TReturn = any> = (...args: TArgs) => TReturn

// Debounce/Throttle function types
export type DebouncedFunction<T extends GenericFunction> = {
  (...args: Parameters<T>): void
  cancel(): void
  flush(): void
}

export type ThrottledFunction<T extends GenericFunction> = {
  (...args: Parameters<T>): ReturnType<T> | undefined
  cancel(): void
  flush(): ReturnType<T> | undefined
}

// Object with unknown structure
export type UnknownRecord = Record<string, unknown>

// Nested object access
export type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
          : `${K}`
        : never
    }[keyof T]
  : never

// Value extraction from nested paths
export type NestedValue<T, K extends string> = K extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? NestedValue<T[Key], Rest>
    : unknown
  : K extends keyof T
  ? T[K]
  : unknown

// Comparison values
export type ComparableValue = string | number | Date | boolean | null | undefined

// Event handler types
export type EventHandler<T = Event> = (event: T) => void
export type ChangeHandler<T = string> = (value: T) => void
export type SubmitHandler<T = UnknownRecord> = (data: T) => void | Promise<void>

// Form field types
export type FieldValue = string | number | boolean | Date | string[] | null | undefined
export type FieldError = string | null
export type FieldValidation = {
  isValid: boolean
  error: FieldError
}

export type ValidationResult = {
  isValid: boolean
  error: FieldError
}

// Filter and sort types
export type FilterValue = string | string[] | number | boolean | Date | null
export type SortDirection = 'asc' | 'desc'
export type SortableValue = string | number | Date | null | undefined

// Analytics and tracking
export type AnalyticsProperties = Record<string, string | number | boolean | null>
export type TrackingContext = Record<string, unknown>

// Storage types
export type StorageValue = string | number | boolean | object | null
export type SerializableValue = string | number | boolean | object | null | undefined

// Component props helpers
export type PropsWithClassName<T = {}> = T & { className?: string }
export type PropsWithChildren<T = {}> = T & { children?: React.ReactNode }
export type PropsWithOptionalChildren<T = {}> = T & { children?: React.ReactNode }

// API response types
export type ApiResponse<T = unknown> = {
  data: T
  success: boolean
  message?: string
  errors?: string[]
}

export type PaginatedResponse<T = unknown> = ApiResponse<{
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}>

// Error types
export type ErrorWithContext = Error & {
  context?: TrackingContext
  code?: string
  statusCode?: number
}

// Validation types
export type ValidationRule<T = FieldValue> = {
  required?: boolean
  min?: number
  max?: number
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: T) => FieldError
}



// Table and data types
export type TableRow = Record<string, unknown>
export type TableColumn<T = TableRow> = {
  id: string
  label: string
  accessor: keyof T | ((row: T) => unknown)
  sortable?: boolean
  filterable?: boolean
  width?: number | string
}

// Bulk operation types
export type BulkOperationType = 'add' | 'remove' | 'reorder' | 'clear' | 'select-all'
export type BulkOperationResult<T = unknown> = {
  success: boolean
  data: T[]
  errors: string[]
  warnings: string[]
}

// Feature and adapter types
export type FeatureConfig = Record<string, unknown>
export type AdapterConfig = Record<string, unknown>
export type PerformanceMetrics = Record<string, number>

// Utility type for making specific properties required
export type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>

// Utility type for making specific properties optional
export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

// Deep partial type
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

// Type-safe object keys
export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never
}[keyof T]

// Extract function parameters
export type ExtractParams<T> = T extends (...args: infer P) => any ? P : never

// Extract function return type
export type ExtractReturn<T> = T extends (...args: Record<string, unknown>[]) => infer R ? R : never