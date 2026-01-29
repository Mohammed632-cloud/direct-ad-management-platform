import { useState, useEffect } from 'react';

interface UseContextHeaderOptions {
  key: string;
  defaultVisible?: boolean;
  persistDismissal?: boolean;
}

export const useContextHeader = ({
  key,
  defaultVisible = true,
  persistDismissal = true
}: UseContextHeaderOptions) => {
  const storageKey = `kiro-context-header-${key}`;
  
  // Initialize with defaultVisible to prevent hydration mismatch
  const [isVisible, setIsVisible] = useState(defaultVisible);
  const [isClient, setIsClient] = useState(false);

  // Load from localStorage only on client side
  useEffect(() => {
    setIsClient(true);
    if (!persistDismissal) return;
    
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored !== null) {
        setIsVisible(JSON.parse(stored));
      }
    } catch {
      // Ignore localStorage errors
    }
  }, [storageKey, persistDismissal]);

  const dismiss = () => {
    setIsVisible(false);
    if (persistDismissal) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(false));
      } catch {
        // Ignore localStorage errors
      }
    }
  };

  const show = () => {
    setIsVisible(true);
    if (persistDismissal) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(true));
      } catch {
        // Ignore localStorage errors
      }
    }
  };

  const reset = () => {
    setIsVisible(defaultVisible);
    if (persistDismissal) {
      try {
        localStorage.removeItem(storageKey);
      } catch {
        // Ignore localStorage errors
      }
    }
  };

  return {
    isVisible,
    dismiss,
    show,
    reset
  };
};

export default useContextHeader;