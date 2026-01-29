/**
 * Field Formatter Service
 * Handles formatting field values for display
 */

import type { CustomFieldDefinition } from '../../types/customFields';

export class FieldFormatterService {
  /**
   * Format field value for display
   */
  formatFieldValue(field: CustomFieldDefinition, value: any): string {
    if (value === null || value === undefined || value === '') {
      return '-';
    }

    switch (field.type) {
      case 'currency':
        return this.formatCurrency(value);

      case 'percentage':
        return this.formatPercentage(value);

      case 'date':
        return this.formatDate(value);

      case 'datetime':
        return this.formatDateTime(value);

      case 'checkbox':
        return value ? 'Yes' : 'No';

      case 'textarea':
        return this.formatTextArea(value);

      case 'user_picker':
        return this.formatUserPicker(value);

      case 'select':
        return this.formatSelect(field, value);

      case 'multiselect':
        return this.formatMultiSelect(field, value);

      case 'url':
      case 'email':
        return value;

      case 'phone':
        return this.formatPhone(value);

      default:
        return String(value);
    }
  }

  private formatCurrency(value: any): string {
    return `$${Number(value).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  private formatPercentage(value: any): string {
    return `${value}%`;
  }

  private formatDate(value: any): string {
    return new Date(value).toLocaleDateString();
  }

  private formatDateTime(value: any): string {
    return new Date(value).toLocaleString();
  }

  private formatTextArea(value: any): string {
    const maxLength = 100;
    if (value.length > maxLength) {
      return value.substring(0, maxLength) + '...';
    }
    return value;
  }

  private formatUserPicker(value: any): string {
    // In real implementation, this would fetch user data
    // For now, just return the ID
    return value;
  }

  private formatSelect(field: CustomFieldDefinition, value: any): string {
    const option = field.options?.find((opt) => opt.value === value);
    return option?.label || value;
  }

  private formatMultiSelect(field: CustomFieldDefinition, value: any): string {
    if (!Array.isArray(value)) return '-';
    return value
      .map((v) => field.options?.find((opt) => opt.value === v)?.label || v)
      .join(', ');
  }

  private formatPhone(value: any): string {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return value;
  }
}

export const fieldFormatterService = new FieldFormatterService();













