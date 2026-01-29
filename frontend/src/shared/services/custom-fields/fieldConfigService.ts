/**
 * Field Config Service
 * Handles CRUD operations for custom field definitions
 */

import type { CustomFieldConfig, CustomFieldDefinition } from '../../types/customFields';

export class FieldConfigService {
  private configs: Map<string, CustomFieldConfig> = new Map();

  /**
   * Get custom field configuration for entity type
   */
  async getFieldConfig(
    entityType: 'task' | 'project' | 'ticket' | 'production_job',
    taskType?: string
  ): Promise<CustomFieldConfig | null> {
    const configs = Array.from(this.configs.values()).filter(
      (c) => c.entityType === entityType && c.isActive && !c.isTemplate
    );

    if (taskType) {
      const specificConfig = configs.find((c) => c.taskType === taskType);
      if (specificConfig) return specificConfig;
    }

    return configs.find((c) => !c.taskType) || null;
  }

  /**
   * Get custom field configuration for a specific project
   */
  async getProjectConfig(projectId: string): Promise<CustomFieldConfig | null> {
    const configs = Array.from(this.configs.values()).filter(
      (c) => c.projectId === projectId && c.isActive && !c.isTemplate
    );

    return configs[0] || null;
  }

  /**
   * Create a new project-specific configuration
   */
  async createProjectConfig(
    projectId: string,
    entityType: 'task' | 'project' | 'ticket' | 'production_job',
    fields: CustomFieldDefinition[] = [],
    userId: string = 'current-user'
  ): Promise<CustomFieldConfig> {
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
   * Delete config (soft delete)
   */
  async deleteConfig(configId: string): Promise<void> {
    await this.updateConfig(configId, { isActive: false });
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

    const fieldIndex = config.fields.findIndex((f) => f.id === fieldId);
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

    const fieldIndex = config.fields.findIndex((f) => f.id === fieldId);
    if (fieldIndex === -1) {
      throw new Error(`Field ${fieldId} not found`);
    }

    config.fields[fieldIndex].isActive = false;
    config.fields[fieldIndex].updatedAt = new Date().toISOString();
    config.updatedAt = new Date().toISOString();
    this.configs.set(configId, config);
  }

  /**
   * Set internal configs (for initialization)
   */
  setConfig(config: CustomFieldConfig): void {
    this.configs.set(config.id, config);
  }

  /**
   * Get all configs
   */
  getAllConfigs(): CustomFieldConfig[] {
    return Array.from(this.configs.values());
  }
}

export const fieldConfigService = new FieldConfigService();













