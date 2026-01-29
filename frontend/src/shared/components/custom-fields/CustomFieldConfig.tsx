/**
 * Custom Field Configuration - UI for managing custom field definitions
 */

import { useState } from 'react';
import type { CustomFieldDefinition } from '@/shared/types/customFields';
import { CustomFieldCard } from './CustomFieldCard';

interface CustomFieldConfigProps {
  configId: string;
  fields: CustomFieldDefinition[];
  onFieldsChange?: (fields: CustomFieldDefinition[]) => void;
  readonly?: boolean;
}

export const CustomFieldConfig = ({
  configId,
  fields,
  onFieldsChange,
  readonly = false,
}: CustomFieldConfigProps) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddField = () => {
    setIsAdding(true);
  };

  const handleToggleActive = (fieldId: string) => {
    if (readonly) return;
    const updated = fields.map(f =>
      f.id === fieldId ? { ...f, isActive: !f.isActive } : f
    );
    onFieldsChange?.(updated);
  };

  const handleReorder = (fieldId: string, direction: 'up' | 'down') => {
    if (readonly) return;
    const index = fields.findIndex(f => f.id === fieldId);
    if (index === -1) return;

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= fields.length) return;

    const reordered = [...fields];
    [reordered[index], reordered[newIndex]] = [reordered[newIndex], reordered[index]];
    onFieldsChange?.(reordered);
  };

  const handleDelete = (fieldId: string) => {
    if (readonly) return;
    if (confirm('Are you sure you want to delete this field?')) {
      const updated = fields.filter(f => f.id !== fieldId);
      onFieldsChange?.(updated);
    }
  };

  const activeFields = fields.filter(f => f.isActive);
  const inactiveFields = fields.filter(f => !f.isActive);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-gray-900)',
          }}>
            Custom Field Configuration
          </h3>
          <div style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-gray-600)',
          }}>
            {activeFields.length} active, {inactiveFields.length} inactive
          </div>
        </div>

        {!readonly && (
          <button
            onClick={handleAddField}
            style={{
              padding: 'var(--space-2) var(--space-3)',
              backgroundColor: 'var(--color-ocean-600)',
              color: 'var(--color-white)',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-medium)',
              cursor: 'pointer',
            }}
          >
            + Add Field
          </button>
        )}
      </div>

      {activeFields.length > 0 && (
        <div>
          <h4 style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--font-medium)',
            color: 'var(--label-color)',
            marginBottom: 'var(--space-3)',
          }}>
            Active Fields
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {activeFields.map((field, index) => (
              <CustomFieldCard
                key={field.id}
                field={field}
                isExpanded={expandedId === field.id}
                onToggleExpand={() => setExpandedId(expandedId === field.id ? null : field.id)}
                onToggleActive={() => handleToggleActive(field.id)}
                onReorder={(dir) => handleReorder(field.id, dir)}
                onDelete={() => handleDelete(field.id)}
                readonly={readonly}
                canMoveUp={index > 0}
                canMoveDown={index < activeFields.length - 1}
              />
            ))}
          </div>
        </div>
      )}

      {inactiveFields.length > 0 && (
        <div>
          <h4 style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--font-medium)',
            color: 'var(--label-color)',
            marginBottom: 'var(--space-3)',
          }}>
            Inactive Fields
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {inactiveFields.map((field, index) => (
              <CustomFieldCard
                key={field.id}
                field={field}
                isExpanded={expandedId === field.id}
                onToggleExpand={() => setExpandedId(expandedId === field.id ? null : field.id)}
                onToggleActive={() => handleToggleActive(field.id)}
                onReorder={(dir) => handleReorder(field.id, dir)}
                onDelete={() => handleDelete(field.id)}
                readonly={readonly}
                canMoveUp={index > 0}
                canMoveDown={index < inactiveFields.length - 1}
              />
            ))}
          </div>
        </div>
      )}

      {fields.length === 0 && !isAdding && (
        <div style={{
          padding: 'var(--space-8)',
          textAlign: 'center',
          backgroundColor: 'var(--color-gray-50)',
          borderRadius: 'var(--radius-lg)',
        }}>
          <div style={{
            fontSize: 'var(--text-base)',
            color: 'var(--color-gray-600)',
            marginBottom: 'var(--space-3)',
          }}>
            No custom fields defined
          </div>
          {!readonly && (
            <button
              onClick={handleAddField}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                backgroundColor: 'var(--color-ocean-600)',
                color: 'var(--color-white)',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-medium)',
                cursor: 'pointer',
              }}
            >
              Create First Field
            </button>
          )}
        </div>
      )}

      {isAdding && (
        <div style={{
          padding: 'var(--space-4)',
          backgroundColor: 'var(--color-blue-50)',
          border: '1px solid var(--color-blue-200)',
          borderRadius: 'var(--radius-md)',
        }}>
          <div style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-blue-800)',
            marginBottom: 'var(--space-2)',
          }}>
            Add New Field
          </div>
          <div style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-blue-600)',
          }}>
            Field creation form would appear here...
          </div>
          <button
            onClick={() => setIsAdding(false)}
            style={{
              marginTop: 'var(--space-3)',
              padding: 'var(--space-2) var(--space-3)',
              backgroundColor: 'var(--color-white)',
              color: 'var(--color-gray-700)',
              border: '1px solid var(--color-gray-300)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-sm)',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};






