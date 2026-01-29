/**
 * Custom Fields Types - SHARED
 * Available for all modules: Project Management, ChargeBrite, Classified Ads, Events, etc.
 */

export type CustomFieldType = 
  | 'text'
  | 'textarea'
  | 'number'
  | 'date'
  | 'datetime'
  | 'select'
  | 'multiselect'
  | 'checkbox'
  | 'url'
  | 'email'
  | 'phone'
  | 'currency'
  | 'percentage'
  | 'user_picker';

export interface CustomFieldOption {
  value: string;
  label: string;
  color?: string;
}

export interface CustomFieldDefinition {
  id: string;
  name: string;
  label: string;
  type: CustomFieldType;
  required: boolean;
  description?: string;
  options?: CustomFieldOption[]; // For select/multiselect
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
  defaultValue?: any;
  placeholder?: string;
  helpText?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CustomFieldValue {
  fieldId: string;
  value: any;
  updatedAt: string;
  updatedBy: string;
}

export interface CustomFieldConfig {
  id: string;
  entityType: 'task' | 'project' | 'ticket' | 'production_job';
  projectId?: string; // Per-project configuration
  taskType?: string; // Optional: limit to specific task types
  isTemplate: boolean; // True if this is a global template
  name?: string; // Template name (for templates only)
  description?: string; // Template description
  fields: CustomFieldDefinition[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  isActive: boolean;
}

export interface CustomFieldTemplate extends CustomFieldConfig {
  isTemplate: true;
  name: string;
  description?: string;
}

