/**
 * Boolean Field Renderer - Checkbox field
 * SHARED COMPONENT - Available for all modules
 */

interface BooleanFieldRendererProps {
  fieldId: string;
  value: boolean;
  label: string;
  onChange: (value: boolean) => void;
  readonly?: boolean;
}

export const BooleanFieldRenderer = ({
  fieldId,
  value,
  label,
  onChange,
  readonly = false,
}: BooleanFieldRendererProps) => {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: readonly ? 'default' : 'pointer' }}>
      <input
        id={fieldId}
        type="checkbox"
        checked={value || false}
        onChange={(e) => onChange(e.target.checked)}
        disabled={readonly}
        style={{ cursor: readonly ? 'default' : 'pointer' }}
      />
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-gray-900)' }}>
        {label}
      </span>
    </label>
  );
};

