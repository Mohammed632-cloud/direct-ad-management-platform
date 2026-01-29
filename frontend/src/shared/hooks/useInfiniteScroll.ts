/**
 * Infinite Scroll Hook
 * Phase 7C: Load more items as user scrolls
 */

import { useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number; // Pixels from bottom to trigger load
  enabled?: boolean;
}

export function useInfiniteScroll(
  onLoadMore: () => void,
  options: UseInfiniteScrollOptions = {}
): React.RefObject<HTMLDivElement> {
  const { threshold = 200, enabled = true } = options;
  const containerRef = useRef<HTMLDivElement>(null);
  const isLoadingRef = useRef(false);

  const handleScroll = useCallback(() => {
    if (!enabled || isLoadingRef.current) return;

    const container = containerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;

    if (distanceFromBottom < threshold) {
      isLoadingRef.current = true;
      onLoadMore();
      
      // Reset after a delay to prevent multiple rapid calls
      setTimeout(() => {
        isLoadingRef.current = false;
      }, 1000);
    }
  }, [enabled, threshold, onLoadMore]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return containerRef;
}

export default useInfiniteScroll;






