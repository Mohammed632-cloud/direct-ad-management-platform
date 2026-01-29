/**
 * Text Area Field Renderer - Multi-line text input
 * SHARED COMPONENT - Available for all modules
 */

interface TextAreaFieldRendererProps {
  fieldId: string;
  value: string;
  onChange: (value: string) => void;
  readonly?: boolean;
  error?: string;
  placeholder?: string;
  rows?: number;
}

export const TextAreaFieldRenderer = ({
  fieldId,
  value,
  onChange,
  readonly = false,
  error,
  placeholder,
  rows = 4,
}: TextAreaFieldRendererProps) => {
  return (
    <textarea
      id={fieldId}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      disabled={readonly}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: '100%',
        padding: 'var(--space-2) var(--space-3)',
        fontSize: 'var(--text-sm)',
        color: readonly ? 'var(--color-gray-600)' : 'var(--form-field-text)',
        backgroundColor: readonly ? 'var(--color-gray-100)' : 'var(--form-field-bg)',
        border: `1px solid ${error ? 'var(--color-red-500)' : 'var(--form-field-border)'}`,
        borderRadius: 'var(--radius-md)',
        outline: 'none',
        resize: 'vertical',
        fontFamily: 'inherit',
        lineHeight: '1.5',
      }}
    />
  );
};

