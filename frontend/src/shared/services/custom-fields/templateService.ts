/**
 * Template Service
 * Handles CRUD operations for custom field templates
 */

import type { CustomFieldConfig, CustomFieldDefinition } from '../../types/customFields';
import { fieldConfigService } from './fieldConfigService';

export class TemplateService {
  /**
   * Get all global templates
   */
  async getGlobalTemplates(): Promise<CustomFieldConfig[]> {
    return fieldConfigService
      .getAllConfigs()
      .filter((c) => c.isTemplate && c.isActive);
  }

  /**
   * Get templates for specific entity type
   */
  async getTemplatesByEntityType(
    entityType: 'task' | 'project' | 'ticket' | 'production_job'
  ): Promise<CustomFieldConfig[]> {
    const allTemplates = await this.getGlobalTemplates();
    return allTemplates.filter((t) => t.entityType === entityType);
  }

  /**
   * Get template by ID
   */
  async getTemplateById(templateId: string): Promise<CustomFieldConfig | null> {
    const allConfigs = fieldConfigService.getAllConfigs();
    const template = allConfigs.find((c) => c.id === templateId && c.isTemplate);
    return template || null;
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

    fieldConfigService.setConfig(template);
    return template;
  }

  /**
   * Update template
   */
  async updateTemplate(
    templateId: string,
    updates: Partial<Omit<CustomFieldConfig, 'id' | 'createdAt' | 'isTemplate'>>
  ): Promise<CustomFieldConfig> {
    return fieldConfigService.updateConfig(templateId, updates);
  }

  /**
   * Delete template (soft delete)
   */
  async deleteTemplate(templateId: string): Promise<void> {
    await fieldConfigService.deleteConfig(templateId);
  }

  /**
   * Apply a template to a project (creates new config or updates existing)
   */
  async applyTemplateToProject(
    projectId: string,
    templateId: string,
    userId: string = 'current-user'
  ): Promise<CustomFieldConfig> {
    const template = await this.getTemplateById(templateId);
    if (!template) {
      throw new Error(`Template ${templateId} not found`);
    }

    // Check if project already has a config
    const existingConfig = await fieldConfigService.getProjectConfig(projectId);

    if (existingConfig) {
      // Update existing config with template fields
      const newFields = this.cloneTemplateFields(template.fields);
      existingConfig.fields = [...existingConfig.fields, ...newFields];
      existingConfig.updatedAt = new Date().toISOString();
      fieldConfigService.setConfig(existingConfig);
      return existingConfig;
    } else {
      // Create new config from template
      const clonedFields = this.cloneTemplateFields(template.fields);
      return fieldConfigService.createProjectConfig(
        projectId,
        template.entityType,
        clonedFields,
        userId
      );
    }
  }

  /**
   * Clone template fields with new IDs and timestamps
   */
  private cloneTemplateFields(fields: CustomFieldDefinition[]): CustomFieldDefinition[] {
    return fields.map((f) => ({
      ...f,
      id: `field-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
  }
}

export const templateService = new TemplateService();













