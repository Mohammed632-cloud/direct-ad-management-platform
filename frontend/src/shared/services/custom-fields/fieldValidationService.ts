/**
 * Field Validation Service
 * Handles validation logic for custom field values
 */

import type { CustomFieldDefinition } from '../../types/customFields';

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export class FieldValidationService {
  /**
   * Validate field value against definition
   */
  validateFieldValue(
    field: CustomFieldDefinition,
    value: any
  ): ValidationResult {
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
        return this.validateNumericField(field, value);

      case 'url':
        return this.validateUrlField(field, value);

      case 'email':
        return this.validateEmailField(field, value);

      case 'phone':
        return this.validatePhoneField(field, value);

      case 'select':
        return this.validateSelectField(field, value);

      case 'multiselect':
        return this.validateMultiSelectField(field, value);

      case 'date':
      case 'datetime':
        return this.validateDateField(field, value);

      case 'textarea':
      case 'text':
        return this.validateTextField(field, value);

      case 'user_picker':
        return this.validateUserPickerField(field, value);

      default:
        return { valid: true };
    }
  }

  private validateNumericField(field: CustomFieldDefinition, value: any): ValidationResult {
    if (isNaN(Number(value))) {
      return { valid: false, error: `${field.label} must be a number` };
    }

    const numValue = Number(value);

    if (field.validation?.min !== undefined && numValue < field.validation.min) {
      return {
        valid: false,
        error: field.validation.message || `Must be at least ${field.validation.min}`,
      };
    }

    if (field.validation?.max !== undefined && numValue > field.validation.max) {
      return {
        valid: false,
        error: field.validation.message || `Must be at most ${field.validation.max}`,
      };
    }

    return { valid: true };
  }

  private validateUrlField(field: CustomFieldDefinition, value: any): ValidationResult {
    try {
      new URL(value);
      return { valid: true };
    } catch {
      return { valid: false, error: `${field.label} must be a valid URL` };
    }
  }

  private validateEmailField(field: CustomFieldDefinition, value: any): ValidationResult {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return { valid: false, error: `${field.label} must be a valid email` };
    }
    return { valid: true };
  }

  private validatePhoneField(field: CustomFieldDefinition, value: any): ValidationResult {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(value)) {
      return { valid: false, error: `${field.label} must be a valid phone number` };
    }
    return { valid: true };
  }

  private validateSelectField(field: CustomFieldDefinition, value: any): ValidationResult {
    if (field.options && !field.options.some((opt) => opt.value === value)) {
      return { valid: false, error: `Invalid option selected for ${field.label}` };
    }
    return { valid: true };
  }

  private validateMultiSelectField(field: CustomFieldDefinition, value: any): ValidationResult {
    if (!Array.isArray(value)) {
      return { valid: false, error: `${field.label} must be an array` };
    }

    if (field.options) {
      const validValues = field.options.map((opt) => opt.value);
      const invalidValues = value.filter((v) => !validValues.includes(v));
      if (invalidValues.length > 0) {
        return { valid: false, error: `Invalid options selected for ${field.label}` };
      }
    }

    return { valid: true };
  }

  private validateDateField(field: CustomFieldDefinition, value: any): ValidationResult {
    if (isNaN(Date.parse(value))) {
      return { valid: false, error: `${field.label} must be a valid date` };
    }
    return { valid: true };
  }

  private validateTextField(field: CustomFieldDefinition, value: any): ValidationResult {
    if (field.validation?.pattern) {
      const regex = new RegExp(field.validation.pattern);
      if (!regex.test(value)) {
        return {
          valid: false,
          error: field.validation.message || `${field.label} format is invalid`,
        };
      }
    }
    return { valid: true };
  }

  private validateUserPickerField(field: CustomFieldDefinition, value: any): ValidationResult {
    if (typeof value !== 'string') {
      return { valid: false, error: `${field.label} must be a valid user` };
    }
    return { valid: true };
  }
}

export const fieldValidationService = new FieldValidationService();













