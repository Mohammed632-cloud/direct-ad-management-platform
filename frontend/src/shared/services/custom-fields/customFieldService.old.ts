/**
 * Custom Field Service - SHARED
 * Manage custom field definitions and values across all modules
 */

import type {
  CustomFieldDefinition,
  CustomFieldConfig,
  CustomFieldValue,
  CustomFieldType,
  CustomFieldOption,
} from '../../types/customFields';

class CustomFieldService {
  private configs: Map<string, CustomFieldConfig> = new Map();
  private fieldValues: Map<string, CustomFieldValue[]> = new Map(); // entityId -> values

  constructor() {
    this.initializeSampleConfigs();
  }

  /**
   * Initialize sample custom field configurations and templates
   */
  private initializeSampleConfigs(): void {
    // Global Template 1: Development Tasks
    const devTemplate: CustomFieldConfig = {
      id: 'template-dev-tasks',
      entityType: 'task',
      isTemplate: true,
      name: 'Development Tasks',
      description: 'Standard fields for software development tasks',
      fields: [
        {
          id: 'field-customer-impact',
          name: 'customerImpact',
          label: 'Customer Impact',
          type: 'select',
          required: false,
          description: 'How does this affect customers?',
          options: [
            { value: 'critical', label: 'Critical', color: 'var(--color-red-500)' },
            { value: 'high', label: 'High', color: 'var(--color-orange-500)' },
            { value: 'medium', label: 'Medium', color: 'var(--color-yellow-500)' },
            { value: 'low', label: 'Low', color: 'var(--color-green-500)' },
            { value: 'none', label: 'None', color: 'var(--color-gray-500)' },
          ],
          defaultValue: 'none',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'field-external-link',
          name: 'externalLink',
          label: 'External Reference',
          type: 'url',
          required: false,
          description: 'Link to external documentation or ticket',
          placeholder: 'https://example.com/ticket/123',
          helpText: 'Optional link to related external resource',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'field-reviewer',
          name: 'reviewer',
          label: 'Code Reviewer',
          type: 'user_picker',
          required: false,
          description: 'Developer assigned to review this task',
          helpText: 'Select team member to review code',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
      isActive: true,
    };

    // Global Template 2: Publishing Tasks
    const publishTemplate: CustomFieldConfig = {
      id: 'template-publishing-tasks',
      entityType: 'task',
      isTemplate: true,
      name: 'Publishing Tasks',
      description: 'Fields for content and publishing workflow tasks',
      fields: [
        {
          id: 'field-publication',
          name: 'publication',
          label: 'Publication',
          type: 'select',
          required: false,
          description: 'Target publication',
          options: [
            { value: 'magazine-a', label: 'Magazine A' },
            { value: 'magazine-b', label: 'Magazine B' },
            { value: 'digital', label: 'Digital' },
            { value: 'special', label: 'Special Edition' },
          ],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'field-word-count',
          name: 'wordCount',
          label: 'Word Count',
          type: 'number',
          required: false,
          description: 'Target or actual word count',
          validation: {
            min: 0,
            message: 'Word count must be positive',
          },
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'field-deadline-type',
          name: 'deadlineType',
          label: 'Deadline Type',
          type: 'select',
          required: false,
          description: 'Type of deadline',
          options: [
            { value: 'soft', label: 'Soft Deadline' },
            { value: 'hard', label: 'Hard Deadline' },
            { value: 'print', label: 'Print Deadline' },
          ],
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'system',
      isActive: true,
    };

    this.configs.set(devTemplate.id, devTemplate);
    this.configs.set(publishTemplate.id, publishTemplate);
  }

  /**
   * Get custom field configuration for entity type
   */
  async getFieldConfig(
    entityType: 'task' | 'project' | 'ticket' | 'production_job',
    taskType?: string
  ): Promise<CustomFieldConfig | null> {
    // Find config that matches entity type and optionally task type
    const configs = Array.from(this.configs.values()).filter(
      c => c.entityType === entityType && c.isActive && !c.isTemplate
    );

    if (taskType) {
      const specificConfig = configs.find(c => c.taskType === taskType);
      if (specificConfig) return specificConfig;
    }

    return configs.find(c => !c.taskType) || null;
  }

  /**
   * Get custom field configuration for a specific project
   */
  async getProjectConfig(projectId: string): Promise<CustomFieldConfig | null> {
    const configs = Array.from(this.configs.values()).filter(
      c => c.projectId === projectId && c.isActive && !c.isTemplate
    );
    
    return configs[0] || null;
  }

  /**
   * Get all global templates
   */
  async getGlobalTemplates(): Promise<CustomFieldConfig[]> {
    return Array.from(this.configs.values()).filter(
      c => c.isTemplate && c.isActive
    );
  }

  /**
   * Create a new project-specific configuration
   */
  async createProjectConfig(
    projectId: string,
    entityType: 'task' | 'project' | 'ticket' | 'production_job',
    templateId?: string,
    userId: string = 'current-user'
  ): Promise<CustomFieldConfig> {
    let fields: CustomFieldDefinition[] = [];

    // If template provided, copy fields from template
    if (templateId) {
      const template = this.configs.get(templateId);
      if (template && template.isTemplate) {
        fields = template.fields.map(f => ({
          ...f,
          id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }));
      }
    }

    const newConfig: CustomFieldConfig = {
      id: `config-${projectId}-${Date.now()}`,
      entityType,
      projectId,
      isTemplate: false,
      fields,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: userId,
      isActive: true,
    };

    this.configs.set(newConfig.id, newConfig);
    return newConfig;
  }

  /**
   * Create a new global template
   */
  async createTemplate(
    name: string,
    description: string,
    entityType: 'task' | 'project' | 'ticket' | 'production_job',
    fields: CustomFieldDefinition[],
    userId: string = 'current-user'
  ): Promise<CustomFieldConfig> {
    const template: CustomFieldConfig = {
      id: `template-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      entityType,
      isTemplate: true,
      name,
      description,
      fields,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: userId,
      isActive: true,
    };

    this.configs.set(template.id, template);
    return template;
  }

  /**
   * Apply a template to a project (creates new config or updates existing)
   */
  async applyTemplateToProject(
    projectId: string,
    templateId: string,
    userId: string = 'current-user'
  ): Promise<CustomFieldConfig> {
    const template = this.configs.get(templateId);
    if (!template || !template.isTemplate) {
      throw new Error(`Template ${templateId} not found`);
    }

    // Check if project already has a config
    const existingConfig = await this.getProjectConfig(projectId);

    if (existingConfig) {
      // Update existing config with template fields
      const newFields = template.fields.map(f => ({
        ...f,
        id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }));

      existingConfig.fields = [...existingConfig.fields, ...newFields];
      existingConfig.updatedAt = new Date().toISOString();
      this.configs.set(existingConfig.id, existingConfig);
      return existingConfig;
    } else {
      // Create new config from template
      return this.createProjectConfig(projectId, template.entityType, templateId, userId);
    }
  }

  /**
   * Update a custom field configuration
   */
  async updateConfig(
    configId: string,
    updates: Partial<Omit<CustomFieldConfig, 'id' | 'createdAt' | 'isTemplate'>>
  ): Promise<CustomFieldConfig> {
    const config = this.configs.get(configId);
    if (!config) {
      throw new Error(`Config ${configId} not found`);
    }

    const updated: CustomFieldConfig = {
      ...config,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.configs.set(configId, updated);
    return updated;
  }

  /**
   * Get custom field values for an entity
   */
  async getFieldValues(entityId: string): Promise<CustomFieldValue[]> {
    return this.fieldValues.get(entityId) || [];
  }

  /**
   * Set custom field value for an entity
   */
  async setFieldValue(
    entityId: string,
    fieldId: string,
    value: any,
    userId: string = 'current-user'
  ): Promise<void> {
    const values = this.fieldValues.get(entityId) || [];
    const existingIndex = values.findIndex(v => v.fieldId === fieldId);

    const newValue: CustomFieldValue = {
      fieldId,
      value,
      updatedAt: new Date().toISOString(),
      updatedBy: userId,
    };

    if (existingIndex >= 0) {
      values[existingIndex] = newValue;
    } else {
      values.push(newValue);
    }

    this.fieldValues.set(entityId, values);
  }

  /**
   * Validate field value against definition
   */
  validateFieldValue(
    field: CustomFieldDefinition,
    value: any
  ): { valid: boolean; error?: string } {
    // Required field check
    if (field.required && (value === null || value === undefined || value === '')) {
      return { valid: false, error: `${field.label} is required` };
    }

    // Skip validation if empty and not required
    if (!field.required && (value === null || value === undefined || value === '')) {
      return { valid: true };
    }

    // Type-specific validation
    switch (field.type) {
      case 'number':
      case 'currency':
      case 'percentage':
        if (isNaN(Number(value))) {
          return { valid: false, error: `${field.label} must be a number` };
        }
        const numValue = Number(value);
        if (field.validation?.min !== undefined && numValue < field.validation.min) {
          return { valid: false, error: field.validation.message || `Must be at least ${field.validation.min}` };
        }
        if (field.validation?.max !== undefined && numValue > field.validation.max) {
          return { valid: false, error: field.validation.message || `Must be at most ${field.validation.max}` };
        }
        break;

      case 'url':
        try {
          new URL(value);
        } catch {
          return { valid: false, error: `${field.label} must be a valid URL` };
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return { valid: false, error: `${field.label} must be a valid email` };
        }
        break;

      case 'phone':
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
          return { valid: false, error: `${field.label} must be a valid phone number` };
        }
        break;

      case 'select':
        if (field.options && !field.options.some(opt => opt.value === value)) {
          return { valid: false, error: `Invalid option selected for ${field.label}` };
        }
        break;

      case 'multiselect':
        if (!Array.isArray(value)) {
          return { valid: false, error: `${field.label} must be an array` };
        }
        if (field.options) {
          const validValues = field.options.map(opt => opt.value);
          const invalidValues = value.filter(v => !validValues.includes(v));
          if (invalidValues.length > 0) {
            return { valid: false, error: `Invalid options selected for ${field.label}` };
          }
        }
        break;

      case 'date':
      case 'datetime':
        if (isNaN(Date.parse(value))) {
          return { valid: false, error: `${field.label} must be a valid date` };
        }
        break;

      case 'textarea':
        // Same validation as text
        if (field.validation?.pattern) {
          const regex = new RegExp(field.validation.pattern);
          if (!regex.test(value)) {
            return { valid: false, error: field.validation.message || `${field.label} format is invalid` };
          }
        }
        break;

      case 'user_picker':
        // Validate that user ID is provided (actual user validation would be done by caller)
        if (typeof value !== 'string') {
          return { valid: false, error: `${field.label} must be a valid user` };
        }
        break;
    }

    return { valid: true };
  }

  /**
   * Create new field definition
   */
  async createField(
    configId: string,
    field: Omit<CustomFieldDefinition, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>
  ): Promise<CustomFieldDefinition> {
    const config = this.configs.get(configId);
    if (!config) {
      throw new Error(`Config ${configId} not found`);
    }

    const newField: CustomFieldDefinition = {
      ...field,
      id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    config.fields.push(newField);
    config.updatedAt = new Date().toISOString();
    this.configs.set(configId, config);

    return newField;
  }

  /**
   * Update field definition
   */
  async updateField(
    configId: string,
    fieldId: string,
    updates: Partial<Omit<CustomFieldDefinition, 'id' | 'createdAt'>>
  ): Promise<CustomFieldDefinition> {
    const config = this.configs.get(configId);
    if (!config) {
      throw new Error(`Config ${configId} not found`);
    }

    const fieldIndex = config.fields.findIndex(f => f.id === fieldId);
    if (fieldIndex === -1) {
      throw new Error(`Field ${fieldId} not found`);
    }

    config.fields[fieldIndex] = {
      ...config.fields[fieldIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    config.updatedAt = new Date().toISOString();
    this.configs.set(configId, config);

    return config.fields[fieldIndex];
  }

  /**
   * Delete field (soft delete)
   */
  async deleteField(configId: string, fieldId: string): Promise<void> {
    const config = this.configs.get(configId);
    if (!config) {
      throw new Error(`Config ${configId} not found`);
    }

    const fieldIndex = config.fields.findIndex(f => f.id === fieldId);
    if (fieldIndex === -1) {
      throw new Error(`Field ${fieldId} not found`);
    }

    config.fields[fieldIndex].isActive = false;
    config.fields[fieldIndex].updatedAt = new Date().toISOString();
    config.updatedAt = new Date().toISOString();
    this.configs.set(configId, config);
  }

  /**
   * Format field value for display
   */
  formatFieldValue(field: CustomFieldDefinition, value: any): string {
    if (value === null || value === undefined || value === '') {
      return '-';
    }

    switch (field.type) {
      case 'currency':
        return `$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      
      case 'percentage':
        return `${value}%`;
      
      case 'date':
        return new Date(value).toLocaleDateString();
      
      case 'datetime':
        return new Date(value).toLocaleString();
      
      case 'checkbox':
        return value ? 'Yes' : 'No';
      
      case 'textarea':
        // Truncate long text for display
        const maxLength = 100;
        if (value.length > maxLength) {
          return value.substring(0, maxLength) + '...';
        }
        return value;
      
      case 'user_picker':
        // Would typically look up user name, but for now just return ID
        // In real implementation, this would fetch user data
        return value;
      
      case 'select':
        const option = field.options?.find(opt => opt.value === value);
        return option?.label || value;
      
      case 'multiselect':
        if (!Array.isArray(value)) return '-';
        return value
          .map(v => field.options?.find(opt => opt.value === v)?.label || v)
          .join(', ');
      
      case 'url':
      case 'email':
        return value;
      
      case 'phone':
        // Basic phone formatting
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length === 10) {
          return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
        }
        return value;
      
      default:
        return String(value);
    }
  }
}

export const customFieldService = new CustomFieldService();

