/**
 * EditableField Component
 * 
 * Unified inline editable field with multiple variants and themes
 * Full design token compliance
 */

import React from 'react';
import { Edit2, Loader2 } from 'lucide-react';
import { useEditableField } from '@/shared/hooks/useEditableField';
import type { EditableFieldProps } from './EditableField.types';

export const EditableField: React.FC<EditableFieldProps> = ({
  value,
  onSave,
  variant = 'text',
  theme = 'light',
  placeholder = 'Click to edit',
  className = '',
  disabled = false,
  validate,
  displayClassName = '',
  inputClassName = '',
  rows = 3
}) => {
  const {
    isEditing,
    editValue,
    isLoading,
    error,
    inputRef,
    containerRef,
    setEditValue,
    handleStartEdit,
    handleKeyDown,
    handleBlur
  } = useEditableField({
    value,
    onSave,
    validate,
    disabled
  });

  const isMultiline = variant === 'textarea';
  const InputComponent = isMultiline ? 'textarea' : 'input';
  
  // Get input type based on variant
  const getInputType = () => {
    switch (variant) {
      case 'date': return 'date';
      case 'number': return 'number';
      case 'email': return 'email';
      case 'phone': return 'tel';
      default: return 'text';
    }
  };

  // Theme-based styles
  const getThemeStyles = () => {
    if (theme === 'overlay') {
      return {
        display: {
          hover: 'var(--color-white-alpha-10)',
          text: 'var(--color-white)',
          placeholder: 'var(--color-white-alpha-50)',
          icon: 'var(--color-white-alpha-50)'
        },
        input: {
          bg: 'var(--color-white-alpha-20)',
          border: 'var(--color-white-alpha-30)',
          text: 'var(--color-white)',
          placeholder: 'var(--color-white-alpha-50)',
          focusRing: 'var(--color-white-alpha-50)'
        },
        button: {
          text: 'var(--color-white)',
          hover: 'var(--color-white-alpha-20)'
        }
      };
    }
    
    // Light theme
    return {
      display: {
        hover: 'var(--color-gray-50)',
        text: 'var(--text-primary)',
        placeholder: 'var(--text-muted)',
        icon: 'var(--color-ocean-600)'
      },
      input: {
        bg: 'var(--color-white)',
        border: 'var(--color-ocean-300)',
        text: 'var(--text-primary)',
        placeholder: 'var(--text-muted)',
        focusRing: 'var(--color-ocean-500)'
      },
      button: {
        text: 'var(--color-ocean-600)',
        hover: 'var(--color-ocean-50)'
      }
    };
  };

  const themeStyles = getThemeStyles();

  // Editing mode
  if (isEditing) {
    return (
      <div 
        ref={containerRef} 
        className={className}
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', width: '100%' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', width: '100%' }}>
          <InputComponent
            ref={inputRef as any}
            type={isMultiline ? undefined : getInputType()}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, isMultiline)}
            placeholder={placeholder}
            disabled={isLoading}
            rows={isMultiline ? rows : undefined}
            className={inputClassName}
            style={{
              flex: 1,
              minWidth: 0,
              backgroundColor: themeStyles.input.bg,
              border: `1px solid ${themeStyles.input.border}`,
              borderRadius: 'var(--space-1)',
              padding: 'var(--space-2)',
              fontSize: 'var(--text-sm)',
              color: themeStyles.input.text,
              outline: 'none',
              resize: isMultiline ? 'vertical' : undefined
            }}
            onFocus={(e) => {
              e.currentTarget.style.boxShadow = `0 0 0 2px ${themeStyles.input.focusRing}`;
            }}
            onBlur={async (e) => {
              e.currentTarget.style.boxShadow = 'none';
              await handleBlur();
            }}
          />
          {isLoading && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--space-1)', 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-muted)',
              flexShrink: 0
            }}>
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Saving...</span>
            </div>
          )}
        </div>
        {error && (
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-error-600)', marginTop: 'var(--space-1)' }}>
            {error}
          </p>
        )}
        {!isLoading && (
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-1)' }}>
            Saves when you leave the field • Press Enter to save or Esc to cancel
          </p>
        )}
      </div>
    );
  }

  // Display mode
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        handleStartEdit();
      }}
      className={className}
      style={{
        cursor: disabled ? 'default' : 'pointer',
        borderRadius: 'var(--space-1)',
        padding: 'var(--space-2) var(--space-2)',
        margin: '-var(--space-2)',
        transition: 'background-color var(--duration-fast) var(--ease-out)',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = themeStyles.display.hover;
          const icon = e.currentTarget.querySelector('.edit-icon') as HTMLElement;
          if (icon) icon.style.opacity = '0.5';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
        const icon = e.currentTarget.querySelector('.edit-icon') as HTMLElement;
        if (icon) icon.style.opacity = '0';
      }}
    >
      <span 
        style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: 'var(--space-2)'
        }}
      >
        <span
          className={displayClassName}
          style={{
            color: value ? themeStyles.display.text : themeStyles.display.placeholder
          }}
        >
          {value || placeholder}
        </span>
        {!disabled && (
          <Edit2 
            className="edit-icon h-3 w-3" 
            style={{ 
              color: themeStyles.display.icon,
              opacity: 0,
              transition: 'opacity var(--duration-fast) var(--ease-out)'
            }} 
          />
        )}
      </span>
    </div>
  );
};

export default EditableField;

