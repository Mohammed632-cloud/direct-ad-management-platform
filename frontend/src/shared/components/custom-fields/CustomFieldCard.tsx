/**
 * Custom Field Card - Displays a single custom field configuration
 */

import type { CustomFieldDefinition } from '@/shared/types/customFields';

interface CustomFieldCardProps {
  field: CustomFieldDefinition;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleActive: () => void;
  onReorder: (direction: 'up' | 'down') => void;
  onDelete: () => void;
  readonly?: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
}

export const CustomFieldCard = ({
  field,
  isExpanded,
  onToggleExpand,
  onToggleActive,
  onReorder,
  onDelete,
  readonly = false,
  canMoveUp,
  canMoveDown,
}: CustomFieldCardProps) => {
  return (
    <div style={{
      backgroundColor: field.isActive ? 'var(--color-white)' : 'var(--color-gray-50)',
      border: `1px solid ${field.isActive ? 'var(--color-gray-300)' : 'var(--color-gray-200)'}`,
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-4)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
            <span style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--font-semibold)',
              color: field.isActive ? 'var(--color-gray-900)' : 'var(--color-gray-600)',
            }}>
              {field.label}
            </span>
            {field.required && (
              <span style={{
                padding: 'var(--space-1) var(--space-2)',
                backgroundColor: 'var(--color-red-100)',
                color: 'var(--color-red-700)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--font-medium)',
              }}>
                Required
              </span>
            )}
            <span style={{
              padding: 'var(--space-1) var(--space-2)',
              backgroundColor: 'var(--color-gray-200)',
              color: 'var(--color-gray-700)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--font-medium)',
              textTransform: 'capitalize',
            }}>
              {field.type}
            </span>
          </div>

          {field.helpText && (
            <div style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-gray-500)',
            }}>
              {field.helpText}
            </div>
          )}
        </div>

        {!readonly && (
          <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
            <button
              onClick={onToggleExpand}
              style={{
                width: 'var(--space-8)',
                height: 'var(--space-8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                border: '1px solid var(--color-gray-300)',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-gray-600)',
              }}
              title={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? '▼' : '▶'}
            </button>

            <button
              onClick={() => onReorder('up')}
              disabled={!canMoveUp}
              style={{
                width: 'var(--space-8)',
                height: 'var(--space-8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                border: '1px solid var(--color-gray-300)',
                borderRadius: 'var(--radius-sm)',
                cursor: canMoveUp ? 'pointer' : 'not-allowed',
                fontSize: 'var(--text-sm)',
                color: canMoveUp ? 'var(--color-gray-600)' : 'var(--color-gray-400)',
                opacity: canMoveUp ? 1 : 0.5,
              }}
              title="Move Up"
            >
              ▲
            </button>

            <button
              onClick={() => onReorder('down')}
              disabled={!canMoveDown}
              style={{
                width: 'var(--space-8)',
                height: 'var(--space-8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                border: '1px solid var(--color-gray-300)',
                borderRadius: 'var(--radius-sm)',
                cursor: canMoveDown ? 'pointer' : 'not-allowed',
                fontSize: 'var(--text-sm)',
                color: canMoveDown ? 'var(--color-gray-600)' : 'var(--color-gray-400)',
                opacity: canMoveDown ? 1 : 0.5,
              }}
              title="Move Down"
            >
              ▼
            </button>

            <button
              onClick={onToggleActive}
              style={{
                padding: 'var(--space-1) var(--space-2)',
                backgroundColor: field.isActive ? 'var(--color-yellow-100)' : 'var(--color-green-100)',
                color: field.isActive ? 'var(--color-yellow-700)' : 'var(--color-green-700)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--font-medium)',
                cursor: 'pointer',
              }}
              title={field.isActive ? "Deactivate" : "Activate"}
            >
              {field.isActive ? 'Disable' : 'Enable'}
            </button>

            <button
              onClick={onDelete}
              style={{
                width: 'var(--space-8)',
                height: 'var(--space-8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                border: '1px solid var(--color-red-300)',
                borderRadius: 'var(--radius-sm)',
                cursor: 'pointer',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-red-600)',
              }}
              title="Delete Field"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {isExpanded && (
        <div style={{
          marginTop: 'var(--space-4)',
          paddingTop: 'var(--space-4)',
          borderTop: '1px solid var(--color-gray-200)',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-3)',
            fontSize: 'var(--text-sm)',
          }}>
            <div>
              <span style={{ color: 'var(--color-gray-600)' }}>Field Key:</span>{' '}
              <span style={{ color: 'var(--color-gray-900)', fontFamily: 'monospace' }}>{field.key}</span>
            </div>
            <div>
              <span style={{ color: 'var(--color-gray-600)' }}>Type:</span>{' '}
              <span style={{ color: 'var(--color-gray-900)' }}>{field.type}</span>
            </div>
            <div>
              <span style={{ color: 'var(--color-gray-600)' }}>Required:</span>{' '}
              <span style={{ color: 'var(--color-gray-900)' }}>{field.required ? 'Yes' : 'No'}</span>
            </div>
            {field.defaultValue !== undefined && (
              <div>
                <span style={{ color: 'var(--color-gray-600)' }}>Default Value:</span>{' '}
                <span style={{ color: 'var(--color-gray-900)' }}>{String(field.defaultValue)}</span>
              </div>
            )}
          </div>

          {field.options && field.options.length > 0 && (
            <div style={{ marginTop: 'var(--space-3)' }}>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-600)', marginBottom: 'var(--space-2)' }}>
                Options:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                {field.options.map(opt => (
                  <span
                    key={opt.value}
                    style={{
                      padding: 'var(--space-1) var(--space-2)',
                      backgroundColor: 'var(--color-gray-100)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-gray-700)',
                    }}
                  >
                    {opt.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};






