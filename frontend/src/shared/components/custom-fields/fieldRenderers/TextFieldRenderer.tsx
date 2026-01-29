/**
 * Text Field Renderer - Handles text, email, phone, url fields
 * SHARED COMPONENT - Available for all modules
 */

interface TextFieldRendererProps {
  fieldId: string;
  type: 'text' | 'email' | 'phone' | 'url';
  value: string;
  onChange: (value: string) => void;
  readonly?: boolean;
  error?: string;
}

export const TextFieldRenderer = ({
  fieldId,
  type,
  value,
  onChange,
  readonly = false,
  error,
}: TextFieldRendererProps) => {
  return (
    <input
      id={fieldId}
      type={type === 'email' ? 'email' : type === 'phone' ? 'tel' : type === 'url' ? 'url' : 'text'}
      value={value || ''}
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
    />
  );
};

