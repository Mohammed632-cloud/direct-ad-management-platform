/**
 * Reusable Form Field Component
 */

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export const FormField = ({ label, required, error, children }: FormFieldProps) => {
  return (
    <div>
      <label style={{
        display: 'block',
        fontSize: 'var(--text-sm)',
        fontWeight: 'var(--font-medium)',
        color: 'var(--label-color)',
        marginBottom: 'var(--space-2)',
      }}>
        {label} {required && '*'}
      </label>
      {children}
      {error && (
        <span style={{ 
          display: 'block',
          fontSize: 'var(--text-xs)', 
          color: 'var(--color-red-600)', 
          marginTop: 'var(--space-1)',
        }}>
          {error}
        </span>
      )}
    </div>
  );
};
