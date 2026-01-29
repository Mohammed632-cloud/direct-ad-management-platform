/**
 * Validation Types
 * 
 * Defines types for feature validation and compliance checking
 */

/**
 * Validation rule definition
 */
export interface ValidationRule {
  /** Unique rule identifier */
  id: string;
  
  /** Human-readable rule name */
  name: string;
  
  /** Rule description */
  description: string;
  
  /** Rule category */
  category: ValidationCategory;
  
  /** Rule severity */
  severity: ValidationSeverity;
  
  /** Rule implementation */
  validate: (context: ValidationContext) => ValidationRuleResult;
  
  /** Whether this rule is enabled */
  enabled: boolean;
  
  /** Rule configuration */
  config?: Record<string, unknown>;
}

export type ValidationCategory = 
  | 'architecture'
  | 'security'
  | 'performance'
  | 'accessibility'
  | 'maintainability'
  | 'compliance';

export type ValidationSeverity = 'error' | 'warning' | 'info';

/**
 * Validation context provided to rules
 */
export interface ValidationContext {
  /** Feature being validated */
  featureName: string;
  
  /** Feature manifest */
  manifest: any;
  
  /** File system access */
  fs: {
    exists: (path: string) => boolean;
    read: (path: string) => string;
    list: (path: string) => string[];
  };
  
  /** AST analysis utilities */
  ast: {
    parse: (code: string, language: string) => any;
    findImports: (ast: any) => ImportInfo[];
    findExports: (ast: any) => ExportInfo[];
  };
  
  /** Bundle analysis */
  bundle: {
    getSize: () => number;
    getDependencies: () => string[];
    getChunks: () => ChunkInfo[];
  };
}

export interface ImportInfo {
  source: string;
  specifiers: string[];
  type: 'default' | 'named' | 'namespace';
  file: string;
  line: number;
}

export interface ExportInfo {
  name: string;
  type: 'default' | 'named';
  file: string;
  line: number;
}

export interface ChunkInfo {
  name: string;
  size: number;
  modules: string[];
}

/**
 * Result of a single validation rule
 */
export interface ValidationRuleResult {
  /** Whether the rule passed */
  passed: boolean;
  
  /** Error message if rule failed */
  message?: string;
  
  /** Additional details */
  details?: ValidationDetail[];
  
  /** Suggested fixes */
  suggestions?: string[];
  
  /** Rule-specific metrics */
  metrics?: Record<string, number>;
}

export interface ValidationDetail {
  file: string;
  line?: number;
  column?: number;
  message: string;
  code?: string;
}

/**
 * Comprehensive validation report
 */
export interface ValidationReport {
  /** Feature name */
  featureName: string;
  
  /** Validation timestamp */
  timestamp: Date;
  
  /** Overall validation result */
  passed: boolean;
  
  /** Overall score (0-100) */
  score: number;
  
  /** Category scores */
  categoryScores: Record<ValidationCategory, number>;
  
  /** Rule results */
  results: ValidationRuleResult[];
  
  /** Summary statistics */
  summary: {
    totalRules: number;
    passedRules: number;
    failedRules: number;
    warnings: number;
    errors: number;
  };
  
  /** Performance metrics */
  metrics: {
    bundleSize: number;
    renderTime?: number;
    memoryUsage?: number;
    testCoverage?: number;
  };
  
  /** Recommendations */
  recommendations: Recommendation[];
}

export interface Recommendation {
  category: ValidationCategory;
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  action: string;
  impact: string;
}

/**
 * Validation configuration
 */
export interface ValidationConfig {
  /** Rules to run */
  rules: ValidationRule[];
  
  /** Thresholds for scoring */
  thresholds: {
    portability: number;
    security: number;
    performance: number;
    compliance: number;
  };
  
  /** Performance budgets */
  budgets: {
    bundleSize: number;
    renderTime: number;
    memoryUsage: number;
  };
  
  /** Excluded files/patterns */
  exclude: string[];
  
  /** Feature-specific overrides */
  overrides: Record<string, Partial<ValidationConfig>>;
}

/**
 * Built-in validation rules
 */
export const VALIDATION_RULES = {
  // Architecture rules
  NO_FORBIDDEN_IMPORTS: 'no-forbidden-imports',
  FEATURE_MANIFEST_COMPLETE: 'feature-manifest-complete',
  ADAPTER_PATTERN_USAGE: 'adapter-pattern-usage',
  ERROR_BOUNDARY_PRESENT: 'error-boundary-present',
  
  // Security rules
  INPUT_SANITIZATION: 'input-sanitization',
  CSRF_PROTECTION: 'csrf-protection',
  PERMISSION_VALIDATION: 'permission-validation',
  SECURE_DEPENDENCIES: 'secure-dependencies',
  
  // Performance rules
  BUNDLE_SIZE_LIMIT: 'bundle-size-limit',
  RENDER_TIME_LIMIT: 'render-time-limit',
  MEMORY_USAGE_LIMIT: 'memory-usage-limit',
  LAZY_LOADING_ENABLED: 'lazy-loading-enabled',
  
  // Compliance rules
  TEST_COVERAGE_MINIMUM: 'test-coverage-minimum',
  DOCUMENTATION_COMPLETE: 'documentation-complete',
  ACCESSIBILITY_COMPLIANT: 'accessibility-compliant',
  DESIGN_SYSTEM_USAGE: 'design-system-usage',
} as const;

export type ValidationRuleId = typeof VALIDATION_RULES[keyof typeof VALIDATION_RULES];