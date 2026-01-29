/**
 * Custom Field Renderer - Dynamic field rendering based on field type
 * SHARED COMPONENT - Available for all modules
 */

import { useState, useEffect } from 'react';
import type { CustomFieldDefinition } from '@/shared/types/customFields';
import { customFieldService } from '@/shared/services/custom-fields/customFieldService';
import { 
  TextFieldRenderer, 
  SelectFieldRenderer, 
  BooleanFieldRenderer,
  TextAreaFieldRenderer,
  UserPickerFieldRenderer,
} from './fieldRenderers';
import { FormField } from '@/shared/components/ui/FormField';

interface CustomFieldRendererProps {
  fields: CustomFieldDefinition[];
  entityId: string;
  onValueChange?: (fieldId: string, value: any) => void;
  readonly?: boolean;
}

export const CustomFieldRenderer = ({
  fields,
  entityId,
  onValueChange,
  readonly = false,
}: CustomFieldRendererProps) => {
  const [values, setValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadValues();
  }, [entityId]);

  const loadValues = async () => {
    try {
      const fieldValues = await customFieldService.getFieldValues(entityId);
      const valueMap: Record<string, any> = {};
      
      fieldValues.forEach(fv => {
        valueMap[fv.fieldId] = fv.value;
      });

      fields.forEach(field => {
        if (valueMap[field.id] === undefined && field.defaultValue !== undefined) {
          valueMap[field.id] = field.defaultValue;
        }
      });

      setValues(valueMap);
    } catch (error) {
      console.error('Failed to load field values:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = async (field: CustomFieldDefinition, newValue: any) => {
    setValues(prev => ({ ...prev, [field.id]: newValue }));

    const validation = customFieldService.validateFieldValue(field, newValue);
    if (!validation.valid) {
      setErrors(prev => ({ ...prev, [field.id]: validation.error || '' }));
    } else {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field.id];
        return next;
      });
    }

    if (validation.valid) {
      await customFieldService.setFieldValue(entityId, field.id, newValue);
      onValueChange?.(field.id, newValue);
    }
  };

  const renderFieldInput = (field: CustomFieldDefinition) => {
    const value = values[field.id];
    const error = errors[field.id];
    const fieldId = `custom-field-${field.id}`;

    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'url':
        return (
          <TextFieldRenderer
            fieldId={fieldId}
            type={field.type}
            value={value}
            onChange={(v) => handleChange(field, v)}
            readonly={readonly}
            error={error}
          />
        );

      case 'number':
      case 'currency':
        return (
          <input
            id={fieldId}
            type="number"
            value={value || ''}
            onChange={(e) => handleChange(field, e.target.value ? Number(e.target.value) : null)}
            disabled={readonly}
            style={{
              width: '100%',
              padding: 'var(--space-2) var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: `1px solid ${error ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
              borderRadius: 'var(--radius-md)',
              backgroundColor: readonly ? 'var(--color-gray-100)' : 'var(--color-white)',
            }}
          />
        );

      case 'date':
      case 'datetime':
        return (
          <input
            id={fieldId}
            type={field.type === 'datetime' ? 'datetime-local' : 'date'}
            value={value || ''}
            onChange={(e) => handleChange(field, v)}
            disabled={readonly}
            style={{
              width: '100%',
              padding: 'var(--space-2) var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: `1px solid ${error ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
              borderRadius: 'var(--radius-md)',
              backgroundColor: readonly ? 'var(--color-gray-100)' : 'var(--color-white)',
            }}
          />
        );

      case 'textarea':
        return (
          <TextAreaFieldRenderer
            fieldId={fieldId}
            value={value}
            onChange={(v) => handleChange(field, v)}
            readonly={readonly}
            error={error}
            placeholder={field.placeholder}
          />
        );

      case 'select':
        return (
          <SelectFieldRenderer
            fieldId={fieldId}
            value={value}
            options={field.options || []}
            onChange={(v) => handleChange(field, v)}
            readonly={readonly}
            error={error}
            multiple={false}
          />
        );

      case 'multiselect':
        return (
          <SelectFieldRenderer
            fieldId={fieldId}
            value={value}
            options={field.options || []}
            onChange={(v) => handleChange(field, v)}
            readonly={readonly}
            error={error}
            multiple={true}
          />
        );

      case 'checkbox':
        return (
          <BooleanFieldRenderer
            fieldId={fieldId}
            value={value}
            label={field.label}
            onChange={(v) => handleChange(field, v)}
            readonly={readonly}
          />
        );

      case 'user_picker':
        return (
          <UserPickerFieldRenderer
            fieldId={fieldId}
            value={value}
            onChange={(v) => handleChange(field, v)}
            readonly={readonly}
            error={error}
          />
        );

      default:
        return <div style={{ color: 'var(--color-red-600)', fontSize: 'var(--text-sm)' }}>Unsupported field type: {field.type}</div>;
    }
  };

  if (loading) {
    return <div style={{ padding: 'var(--space-4)', color: 'var(--color-gray-600)' }}>Loading fields...</div>;
  }

  if (fields.length === 0) {
    return <div style={{ padding: 'var(--space-4)', color: 'var(--color-gray-600)', textAlign: 'center' }}>No custom fields defined</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {fields.map(field => (
        <FormField
          key={field.id}
          label={field.label}
          required={field.required}
          error={errors[field.id]}
        >
          {renderFieldInput(field)}
          {field.helpText && (
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', marginTop: 'var(--space-1)' }}>
              {field.helpText}
            </div>
          )}
        </FormField>
      ))}
    </div>
  );
};

