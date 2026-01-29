/**
 * Field Value Service
 * Handles storage and retrieval of custom field values
 */

import type { CustomFieldValue } from '../../types/customFields';

export class FieldValueService {
  private fieldValues: Map<string, CustomFieldValue[]> = new Map();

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
    const existingIndex = values.findIndex((v) => v.fieldId === fieldId);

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
   * Set multiple field values at once
   */
  async setFieldValues(
    entityId: string,
    values: Record<string, any>,
    userId: string = 'current-user'
  ): Promise<void> {
    for (const [fieldId, value] of Object.entries(values)) {
      await this.setFieldValue(entityId, fieldId, value, userId);
    }
  }

  /**
   * Delete field value
   */
  async deleteFieldValue(entityId: string, fieldId: string): Promise<void> {
    const values = this.fieldValues.get(entityId) || [];
    const filteredValues = values.filter((v) => v.fieldId !== fieldId);
    this.fieldValues.set(entityId, filteredValues);
  }

  /**
   * Clear all values for an entity
   */
  async clearEntityValues(entityId: string): Promise<void> {
    this.fieldValues.delete(entityId);
  }
}

export const fieldValueService = new FieldValueService();













