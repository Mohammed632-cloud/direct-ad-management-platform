/**
 * useEditableField Hook
 * 
 * Encapsulates the logic for inline editable fields with save on blur functionality
 */

import { useState, useEffect, useRef, useCallback } from 'react';

export interface UseEditableFieldOptions {
  /** Initial value */
  value: string;
  /** Callback when value is saved */
  onSave: (value: string) => Promise<void> | void;
  /** Validation function that returns error message or null */
  validate?: (value: string) => string | null;
  /** Whether the field is disabled */
  disabled?: boolean;
}

export interface UseEditableFieldReturn {
  // State
  isEditing: boolean;
  editValue: string;
  isLoading: boolean;
  error: string | null;
  
  // Refs
  inputRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement>;
  containerRef: React.RefObject<HTMLDivElement>;
  
  // Setters
  setEditValue: (value: string) => void;
  setIsEditing: (editing: boolean) => void;
  
  // Handlers
  handleStartEdit: () => void;
  handleSave: () => Promise<void>;
  handleCancel: () => void;
  handleKeyDown: (e: React.KeyboardEvent, multiline?: boolean) => void;
  handleBlur: () => Promise<void>;
}

export const useEditableField = ({
  value,
  onSave,
  validate,
  disabled = false
}: UseEditableFieldOptions): UseEditableFieldReturn => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const initialValueRef = useRef(value);
  const isSavingRef = useRef(false);

  // Update edit value when prop value changes
  useEffect(() => {
    setEditValue(value);
    initialValueRef.current = value;
  }, [value]);

  // Focus input when editing starts
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // Handle click outside to close (blur will handle the save)
  useEffect(() => {
    if (!isEditing) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        // Just close - blur event will have already triggered the save
        setIsEditing(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isEditing]);

  // Start editing
  const handleStartEdit = useCallback(() => {
    if (!disabled) {
      setIsEditing(true);
      setError(null);
    }
  }, [disabled]);

  // Save changes
  const handleSave = useCallback(async () => {
    // Prevent double saves
    if (isSavingRef.current) return;
    
    const trimmedValue = editValue.trim();
    
    // No change, just close
    if (trimmedValue === value.trim()) {
      setIsEditing(false);
      return;
    }

    // Validate if validator provided
    if (validate) {
      const validationError = validate(trimmedValue);
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    isSavingRef.current = true;
    setIsLoading(true);
    setError(null);
    
    try {
      await onSave(trimmedValue);
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setIsLoading(false);
      isSavingRef.current = false;
    }
  }, [editValue, value, validate, onSave]);

  // Cancel editing
  const handleCancel = useCallback(() => {
    setIsEditing(false);
    setEditValue(value);
    setError(null);
  }, [value]);

  // Handle keyboard shortcuts
  const handleKeyDown = useCallback((e: React.KeyboardEvent, multiline = false) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  }, [handleCancel, handleSave]);

  // Handle blur event - save when user leaves the field
  const handleBlur = useCallback(async () => {
    await handleSave();
  }, [handleSave]);

  return {
    isEditing,
    editValue,
    isLoading,
    error,
    inputRef,
    containerRef,
    setEditValue,
    setIsEditing,
    handleStartEdit,
    handleSave,
    handleCancel,
    handleKeyDown,
    handleBlur
  };
};

