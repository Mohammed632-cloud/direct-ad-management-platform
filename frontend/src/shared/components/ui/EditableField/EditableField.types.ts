/**
 * EditableField Types
 * 
 * TypeScript interfaces for the EditableField component
 */

export type EditableFieldVariant = 'text' | 'textarea' | 'date' | 'number' | 'email' | 'phone';

export type EditableFieldTheme = 'light' | 'overlay';

export interface EditableFieldProps {
  /** Current value */
  value: string;
  /** Callback when value is saved */
  onSave: (value: string) => Promise<void> | void;
  /** Field variant */
  variant?: EditableFieldVariant;
  /** Visual theme */
  theme?: EditableFieldTheme;
  /** Placeholder text */
  placeholder?: string;
  /** Additional CSS classes for container */
  className?: string;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Validation function */
  validate?: (value: string) => string | null;
  /** Custom class for display mode */
  displayClassName?: string;
  /** Custom class for input element */
  inputClassName?: string;
  /** Number of rows for textarea */
  rows?: number;
}

