/**
 * Keyboard Shortcuts Hook
 * Phase 7C: Global keyboard shortcut system
 */

import { useEffect, useCallback, useRef } from 'react';

export interface KeyboardShortcut {
  id: string;
  key: string; // e.g., 'k', 'n', 'ArrowDown'
  modifiers?: {
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
    meta?: boolean; // Command key on Mac
  };
  description: string;
  category: string;
  handler: () => void;
  enabled?: boolean;
  preventDefault?: boolean;
}

interface UseKeyboardShortcutsOptions {
  shortcuts: KeyboardShortcut[];
  enabled?: boolean;
}

export const useKeyboardShortcuts = ({
  shortcuts,
  enabled = true
}: UseKeyboardShortcutsOptions) => {
  const shortcutsRef = useRef(shortcuts);

  // Update shortcuts ref when they change
  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled) return;

    // Don't trigger shortcuts when typing in input fields
    const target = event.target as HTMLElement;
    const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
    const isContentEditable = target.isContentEditable;

    if (isInput || isContentEditable) return;

    // Find matching shortcut
    const matchingShortcut = shortcutsRef.current.find(shortcut => {
      if (!shortcut.enabled ?? true) return false;

      // Check key match
      const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase();
      if (!keyMatch) return false;

      // Check modifiers
      const mods = shortcut.modifiers || {};
      const ctrlMatch = Boolean(mods.ctrl) === event.ctrlKey;
      const shiftMatch = Boolean(mods.shift) === event.shiftKey;
      const altMatch = Boolean(mods.alt) === event.altKey;
      const metaMatch = Boolean(mods.meta) === event.metaKey;

      return ctrlMatch && shiftMatch && altMatch && metaMatch;
    });

    if (matchingShortcut) {
      if (matchingShortcut.preventDefault ?? true) {
        event.preventDefault();
      }
      matchingShortcut.handler();
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, enabled]);

  return {
    shortcuts: shortcutsRef.current
  };
};

export default useKeyboardShortcuts;
