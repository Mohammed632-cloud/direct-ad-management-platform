/**
 * Reusable Form Actions Component
 */

interface FormActionsProps {
  onCancel: () => void;
  onSubmit?: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
}

export const FormActions = ({ 
  onCancel, 
  isSubmitting = false,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
}: FormActionsProps) => {
  return (
    <div style={{ 
      display: 'flex', 
      gap: 'var(--space-3)', 
      justifyContent: 'flex-end',
      paddingTop: 'var(--space-4)',
      borderTop: '1px solid var(--color-gray-200)',
    }}>
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        style={{
          height: 'var(--space-9)',
          padding: '0 var(--space-4)',
          backgroundColor: 'var(--color-white)',
          color: 'var(--color-gray-700)',
          border: '1px solid var(--color-gray-300)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--font-medium)',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
          opacity: isSubmitting ? 0.5 : 1,
        }}
      >
        {cancelLabel}
      </button>
      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          height: 'var(--space-9)',
          padding: '0 var(--space-6)',
          backgroundColor: 'var(--color-ocean-600)',
          color: 'var(--color-white)',
          border: 'none',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--font-medium)',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
          opacity: isSubmitting ? 0.5 : 1,
        }}
      >
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </div>
  );
};






