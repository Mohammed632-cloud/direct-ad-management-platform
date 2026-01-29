/**
 * Custom Field Service - REFACTORED
 * Main facade that orchestrates all custom field operations
 * 
 * This service delegates to specialized services:
 * - fieldConfigService: Field configuration CRUD
 * - templateService: Template management
 * - fieldValueService: Value storage/retrieval
 * - fieldValidationService: Validation logic
 * - fieldFormatterService: Display formatting
 */

import type {
  CustomFieldDefinition,
  CustomFieldConfig,
  CustomFieldValue,
} from '../../types/customFields';

import { fieldConfigService } from './fieldConfigService';
import { templateService } from './templateService';
import { fieldValueService } from './fieldValueService';
import { fieldValidationService, type ValidationResult } from './fieldValidationService';
import { fieldFormatterService } from './fieldFormatterService';
import { getSampleTemplates } from './mockData/sampleTemplates';

class CustomFieldService {
  constructor() {
    this.initializeSampleData();
  }

  /**
   * Initialize sample custom field configurations and templates
   */
  private initializeSampleData(): void {
    const sampleTemplates = getSampleTemplates();
    sampleTemplates.forEach((template) => {
      fieldConfigService.setConfig(template);
    });
  }

  // ==========================================
  // Field Configuration Methods
  // ==========================================

  /**
   * Get custom field configuration for entity type
   */
  async getFieldConfig(
    entityType: 'task' | 'project' | 'ticket' | 'production_job',
    taskType?: string
  ): Promise<CustomFieldConfig | null> {
    return fieldConfigService.getFieldConfig(entityType, taskType);
  }

  /**
   * Get custom field configuration for a specific project
   */
  async getProjectConfig(projectId: string): Promise<CustomFieldConfig | null> {
    return fieldConfigService.getProjectConfig(projectId);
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

    // If template provided, apply it
    if (templateId) {
      const config = await templateService.applyTemplateToProject(projectId, templateId, userId);
      return config;
    }

    return fieldConfigService.createProjectConfig(projectId, entityType, fields, userId);
  }

  /**
   * Update a custom field configuration
   */
  async updateConfig(
    configId: string,
    updates: Partial<Omit<CustomFieldConfig, 'id' | 'createdAt' | 'isTemplate'>>
  ): Promise<CustomFieldConfig> {
    return fieldConfigService.updateConfig(configId, updates);
  }

  // ==========================================
  // Template Methods
  // ==========================================

  /**
   * Get all global templates
   */
  async getGlobalTemplates(): Promise<CustomFieldConfig[]> {
    return templateService.getGlobalTemplates();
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
    return templateService.createTemplate(name, description, entityType, fields, userId);
  }

  /**
   * Apply a template to a project
   */
  async applyTemplateToProject(
    projectId: string,
    templateId: string,
    userId: string = 'current-user'
  ): Promise<CustomFieldConfig> {
    return templateService.applyTemplateToProject(projectId, templateId, userId);
  }

  // ==========================================
  // Field Definition Methods
  // ==========================================

  /**
   * Create new field definition
   */
  async createField(
    configId: string,
    field: Omit<CustomFieldDefinition, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>
  ): Promise<CustomFieldDefinition> {
    return fieldConfigService.createField(configId, field);
  }

  /**
   * Update field definition
   */
  async updateField(
    configId: string,
    fieldId: string,
    updates: Partial<Omit<CustomFieldDefinition, 'id' | 'createdAt'>>
  ): Promise<CustomFieldDefinition> {
    return fieldConfigService.updateField(configId, fieldId, updates);
  }

  /**
   * Delete field (soft delete)
   */
  async deleteField(configId: string, fieldId: string): Promise<void> {
    return fieldConfigService.deleteField(configId, fieldId);
  }

  // ==========================================
  // Field Value Methods
  // ==========================================

  /**
   * Get custom field values for an entity
   */
  async getFieldValues(entityId: string): Promise<CustomFieldValue[]> {
    return fieldValueService.getFieldValues(entityId);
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
    return fieldValueService.setFieldValue(entityId, fieldId, value, userId);
  }

  // ==========================================
  // Validation Methods
  // ==========================================

  /**
   * Validate field value against definition
   */
  validateFieldValue(field: CustomFieldDefinition, value: any): ValidationResult {
    return fieldValidationService.validateFieldValue(field, value);
  }

  // ==========================================
  // Formatting Methods
  // ==========================================

  /**
   * Format field value for display
   */
  formatFieldValue(field: CustomFieldDefinition, value: any): string {
    return fieldFormatterService.formatFieldValue(field, value);
  }
}

export const customFieldService = new CustomFieldService();













