/**
 * Custom Field Editor - Modal for adding/editing field definitions
 */

import { useState, useEffect } from 'react';
import type { CustomFieldDefinition, CustomFieldType, CustomFieldOption } from '@/shared/types/customFields';
import { FormField } from '@/shared/components/ui/FormField';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/shared/components/ui/dialog';

interface CustomFieldEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (field: Omit<CustomFieldDefinition, 'id' | 'createdAt' | 'updatedAt' | 'isActive'>) => void;
  existingField?: CustomFieldDefinition;
}

export const CustomFieldEditor = ({
  isOpen,
  onClose,
  onSave,
  existingField,
}: CustomFieldEditorProps) => {
  const [formData, setFormData] = useState({
    name: '',
    label: '',
    type: 'text' as CustomFieldType,
    required: false,
    description: '',
    placeholder: '',
    helpText: '',
    defaultValue: '',
    options: [] as CustomFieldOption[],
    validation: {
      min: undefined as number | undefined,
      max: undefined as number | undefined,
      pattern: '',
      message: '',
    },
  });

  const [newOption, setNewOption] = useState({ value: '', label: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (existingField) {
      setFormData({
        name: existingField.customerName,
        label: existingField.label,
        type: existingField.type,
        required: existingField.required,
        description: existingField.description || '',
        placeholder: existingField.placeholder || '',
        helpText: existingField.helpText || '',
        defaultValue: existingField.defaultValue || '',
        options: existingField.options || [],
        validation: existingField.validation || {
          min: undefined,
          max: undefined,
          pattern: '',
          message: '',
        },
      });
    } else {
      // Reset for new field
      setFormData({
        name: '',
        label: '',
        type: 'text',
        required: false,
        description: '',
        placeholder: '',
        helpText: '',
        defaultValue: '',
        options: [],
        validation: {
          min: undefined,
          max: undefined,
          pattern: '',
          message: '',
        },
      });
    }
    setErrors({});
  }, [existingField, isOpen]);

  const _validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Field name is required';
    } else if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(formData.customerName)) {
      newErrors.customerName = 'Field name must be alphanumeric with underscores only';
    }

    if (!formData.label.trim()) {
      newErrors.label = 'Field label is required';
    }

    if (['select', 'multiselect'].includes(formData.type) && formData.options.length === 0) {
      newErrors.options = 'At least one option is required for select fields';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // Clean up validation object
    const validation = {
      ...(formData.validation.min !== undefined && { min: formData.validation.min }),
      ...(formData.validation.max !== undefined && { max: formData.validation.max }),
      ...(formData.validation.pattern && { pattern: formData.validation.pattern }),
      ...(formData.validation.message && { message: formData.validation.message }),
    };

    const fieldData = {
      name: formData.customerName,
      label: formData.label,
      type: formData.type,
      required: formData.required,
      ...(formData.description && { description: formData.description }),
      ...(formData.placeholder && { placeholder: formData.placeholder }),
      ...(formData.helpText && { helpText: formData.helpText }),
      ...(formData.defaultValue && { defaultValue: formData.defaultValue }),
      ...(formData.options.length > 0 && { options: formData.options }),
      ...(Object.keys(validation).length > 0 && { validation }),
    };

    onSave(fieldData);
    onClose();
  };

  const handleAddOption = () => {
    if (!newOption.value || !newOption.label) return;

    setFormData(prev => ({
      ...prev,
      options: [
        ...prev.options,
        { value: newOption.value, label: newOption.label },
      ],
    }));
    setNewOption({ value: '', label: '' });
  };

  const handleRemoveOption = (index: number) => {
    setFormData(prev => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
    }));
  };

  const needsOptions = ['select', 'multiselect'].includes(formData.type);
  const needsValidation = ['number', 'currency', 'percentage', 'text', 'textarea'].includes(formData.type);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent style={{ maxWidth: '700px', maxHeight: '90vh', overflow: 'auto' }}>
        <DialogHeader>
          <DialogTitle>{existingField ? 'Edit Custom Field' : 'Add Custom Field'}</DialogTitle>
        </DialogHeader>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', padding: 'var(--space-6)' }}>
        {/* Field Name */}
        <FormField label="Field Name" required error={errors.customerName}>
          <input
            type="text"
            value={formData.customerName}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="e.g., customerImpact"
            style={{
              width: '100%',
              height: 'var(--form-field-height-regular)',
              padding: '0 var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: `1px solid ${errors.customerName ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
              borderRadius: 'var(--radius-md)',
            }}
          />
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', marginTop: 'var(--space-1)' }}>
            Internal field name (alphanumeric, underscores only)
          </div>
        </FormField>

        {/* Field Label */}
        <FormField label="Field Label" required error={errors.label}>
          <input
            type="text"
            value={formData.label}
            onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
            placeholder="e.g., Customer Impact"
            style={{
              width: '100%',
              height: 'var(--form-field-height-regular)',
              padding: '0 var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: `1px solid ${errors.label ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
              borderRadius: 'var(--radius-md)',
            }}
          />
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-gray-500)', marginTop: 'var(--space-1)' }}>
            Display name shown to users
          </div>
        </FormField>

        {/* Field Type */}
        <FormField label="Field Type" required>
          <select
            value={formData.type}
            onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as CustomFieldType }))}
            style={{
              width: '100%',
              height: 'var(--form-field-height-regular)',
              padding: '0 var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: '1px solid var(--form-field-border)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <option value="text">Text (Single Line)</option>
            <option value="textarea">Text Area (Multi-line)</option>
            <option value="number">Number</option>
            <option value="currency">Currency</option>
            <option value="percentage">Percentage</option>
            <option value="date">Date</option>
            <option value="datetime">Date & Time</option>
            <option value="select">Dropdown (Single Select)</option>
            <option value="multiselect">Dropdown (Multi-select)</option>
            <option value="checkbox">Checkbox</option>
            <option value="url">URL</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="user_picker">User Picker</option>
          </select>
        </FormField>

        {/* Required */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <input
            type="checkbox"
            id="required"
            checked={formData.required}
            onChange={(e) => setFormData(prev => ({ ...prev, required: e.target.checked }))}
            style={{ width: '16px', height: '16px', cursor: 'pointer' }}
          />
          <label htmlFor="required" style={{ fontSize: 'var(--text-sm)', color: 'var(--label-color)', cursor: 'pointer' }}>
            Required field
          </label>
        </div>

        {/* Description */}
        <FormField label="Description">
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Short description of this field"
            style={{
              width: '100%',
              height: 'var(--form-field-height-regular)',
              padding: '0 var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: '1px solid var(--form-field-border)',
              borderRadius: 'var(--radius-md)',
            }}
          />
        </FormField>

        {/* Placeholder */}
        <FormField label="Placeholder">
          <input
            type="text"
            value={formData.placeholder}
            onChange={(e) => setFormData(prev => ({ ...prev, placeholder: e.target.value }))}
            placeholder="Placeholder text shown in empty field"
            style={{
              width: '100%',
              height: 'var(--form-field-height-regular)',
              padding: '0 var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: '1px solid var(--form-field-border)',
              borderRadius: 'var(--radius-md)',
            }}
          />
        </FormField>

        {/* Help Text */}
        <FormField label="Help Text">
          <input
            type="text"
            value={formData.helpText}
            onChange={(e) => setFormData(prev => ({ ...prev, helpText: e.target.value }))}
            placeholder="Additional help text shown below field"
            style={{
              width: '100%',
              height: 'var(--form-field-height-regular)',
              padding: '0 var(--space-3)',
              fontSize: 'var(--text-sm)',
              border: '1px solid var(--form-field-border)',
              borderRadius: 'var(--radius-md)',
            }}
          />
        </FormField>

        {/* Options for select/multiselect */}
        {needsOptions && (
          <div>
            <label style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)', color: 'var(--label-color)', marginBottom: 'var(--space-2)', display: 'block' }}>
              Options {errors.options && <span style={{ color: 'var(--color-red-500)' }}>({errors.options})</span>}
            </label>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              {formData.options.map((option, index) => (
                <div key={`option-${index}-${option.value}`} style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', padding: 'var(--space-2)', backgroundColor: 'var(--color-gray-50)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ flex: 1, fontSize: 'var(--text-sm)' }}>
                    <strong>{option.label}</strong> = {option.value}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(index)}
                    style={{
                      padding: 'var(--space-1) var(--space-2)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-red-600)',
                      backgroundColor: 'var(--color-white)',
                      border: '1px solid var(--color-red-300)',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <input
                type="text"
                value={newOption.value}
                onChange={(e) => setNewOption(prev => ({ ...prev, value: e.target.value }))}
                placeholder="Value"
                style={{
                  flex: 1,
                  height: 'var(--form-field-height-regular)',
                  padding: '0 var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  border: '1px solid var(--form-field-border)',
                  borderRadius: 'var(--radius-md)',
                }}
              />
              <input
                type="text"
                value={newOption.label}
                onChange={(e) => setNewOption(prev => ({ ...prev, label: e.target.value }))}
                placeholder="Label"
                style={{
                  flex: 1,
                  height: 'var(--form-field-height-regular)',
                  padding: '0 var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  border: '1px solid var(--form-field-border)',
                  borderRadius: 'var(--radius-md)',
                }}
              />
              <button
                type="button"
                onClick={handleAddOption}
                disabled={!newOption.value || !newOption.label}
                style={{
                  padding: '0 var(--space-4)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--font-medium)',
                  color: 'var(--color-white)',
                  backgroundColor: 'var(--color-ocean-600)',
                  border: 'none',
                  borderRadius: 'var(--radius-md)',
                  cursor: newOption.value && newOption.label ? 'pointer' : 'not-allowed',
                  opacity: newOption.value && newOption.label ? 1 : 0.5,
                }}
              >
                Add
              </button>
            </div>
          </div>
        )}

        {/* Validation Rules */}
        {needsValidation && (
          <div>
            <label style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-medium)', color: 'var(--label-color)', marginBottom: 'var(--space-2)', display: 'block' }}>
              Validation Rules
            </label>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
              {['number', 'currency', 'percentage'].includes(formData.type) && (
                <>
                  <FormField label="Min Value">
                    <input
                      type="number"
                      value={formData.validation.min ?? ''}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        validation: { ...prev.validation, min: e.target.value ? Number(e.target.value) : undefined },
                      }))}
                      style={{
                        width: '100%',
                        height: 'var(--form-field-height-regular)',
                        padding: '0 var(--space-3)',
                        fontSize: 'var(--text-sm)',
                        border: '1px solid var(--form-field-border)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    />
                  </FormField>

                  <FormField label="Max Value">
                    <input
                      type="number"
                      value={formData.validation.max ?? ''}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        validation: { ...prev.validation, max: e.target.value ? Number(e.target.value) : undefined },
                      }))}
                      style={{
                        width: '100%',
                        height: 'var(--form-field-height-regular)',
                        padding: '0 var(--space-3)',
                        fontSize: 'var(--text-sm)',
                        border: '1px solid var(--form-field-border)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    />
                  </FormField>
                </>
              )}

              {['text', 'textarea'].includes(formData.type) && (
                <FormField label="Pattern (regex)">
                  <input
                    type="text"
                    value={formData.validation.pattern || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      validation: { ...prev.validation, pattern: e.target.value },
                    }))}
                    placeholder="^[A-Z0-9]+$"
                    style={{
                      width: '100%',
                      height: 'var(--form-field-height-regular)',
                      padding: '0 var(--space-3)',
                      fontSize: 'var(--text-sm)',
                      border: '1px solid var(--form-field-border)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  />
                </FormField>
              )}
            </div>

            <FormField label="Validation Message" style={{ marginTop: 'var(--space-3)' }}>
              <input
                type="text"
                value={formData.validation.message || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  validation: { ...prev.validation, message: e.target.value },
                }))}
                placeholder="Custom error message"
                style={{
                  width: '100%',
                  height: 'var(--form-field-height-regular)',
                  padding: '0 var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  border: '1px solid var(--form-field-border)',
                  borderRadius: 'var(--radius-md)',
                }}
              />
            </FormField>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end', marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-gray-200)' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: 'var(--space-2) var(--space-4)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-gray-700)',
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-gray-300)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            style={{
              padding: 'var(--space-2) var(--space-4)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-white)',
              backgroundColor: 'var(--color-ocean-600)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
            }}
          >
            {existingField ? 'Update Field' : 'Create Field'}
          </button>
        </div>
      </div>
      </DialogContent>
    </Dialog>
  );
};

