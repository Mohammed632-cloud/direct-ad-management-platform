/**
 * Select Field Renderer - Handles single and multi-select fields
 * SHARED COMPONENT - Available for all modules
 */

interface SelectFieldRendererProps {
  fieldId: string;
  value: string | string[];
  options: Array<{ value: string; label: string }>;
  onChange: (value: string | string[]) => void;
  readonly?: boolean;
  error?: string;
  multiple?: boolean;
}

export const SelectFieldRenderer = ({
  fieldId,
  value,
  options,
  onChange,
  readonly = false,
  error,
  multiple = false,
}: SelectFieldRendererProps) => {
  if (multiple) {
    const selectedValues = Array.isArray(value) ? value : [];
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {options.map(option => (
          <label key={option.value} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input
              type="checkbox"
              checked={selectedValues.includes(option.value)}
              onChange={(e) => {
                const newValues = e.target.checked
                  ? [...selectedValues, option.value]
                  : selectedValues.filter(v => v !== option.value);
                onChange(newValues);
              }}
              disabled={readonly}
            />
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-900)' }}>
              {option.label}
            </span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <select
      id={fieldId}
      value={value as string || ''}
      onChange={(e) => onChange(e.target.value)}
      disabled={readonly}
      style={{
        width: '100%',
        padding: 'var(--space-2) var(--space-3)',
        fontSize: 'var(--text-sm)',
        border: `1px solid ${error ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
        borderRadius: 'var(--radius-md)',
        backgroundColor: readonly ? 'var(--color-gray-100)' : 'var(--color-white)',
      }}
    >
      <option value="">Select...</option>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
};

