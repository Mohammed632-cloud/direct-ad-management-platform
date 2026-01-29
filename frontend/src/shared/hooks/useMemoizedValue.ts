/**
 * Memoized Value Hook
 * Phase 7C: Advanced memoization with cache invalidation
 */

import { useRef, useEffect } from 'react';

interface CacheOptions<T> {
  ttl?: number; // Time to live in milliseconds
  maxSize?: number; // Maximum cache size
  keyGenerator?: (...args: any[]) => string;
}

interface CacheEntry<T> {
  value: T;
  timestamp: number;
}

/**
 * Create a memoized function with caching
 */
export function useMemoizedValue<T, Args extends any[]>(
  fn: (...args: Args) => T,
  options: CacheOptions<T> = {}
): (...args: Args) => T {
  const {
    ttl = 5 * 60 * 1000, // 5 minutes default
    maxSize = 100,
    keyGenerator = (...args) => JSON.stringify(args)
  } = options;

  const cache = useRef<Map<string, CacheEntry<T>>>(new Map());

  // Clean up expired entries
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const entries = Array.from(cache.current.entries());
      
      entries.forEach(([key, entry]) => {
        if (now - entry.timestamp > ttl) {
          cache.current.delete(key);
        }
      });
    }, ttl);

    return () => clearInterval(interval);
  }, [ttl]);

  return (...args: Args): T => {
    const key = keyGenerator(...args);
    const now = Date.now();

    // Check cache
    const cached = cache.current.get(key);
    if (cached && now - cached.timestamp < ttl) {
      return cached.value;
    }

    // Compute new value
    const value = fn(...args);

    // Enforce max cache size (LRU eviction)
    if (cache.current.size >= maxSize) {
      const firstKey = cache.current.keys().next().value;
      if (firstKey) {
        cache.current.delete(firstKey);
      }
    }

    // Store in cache
    cache.current.set(key, { value, timestamp: now });

    return value;
  };
}

/**
 * Hook for memoizing expensive computations with dependencies
 */
export function useComputedValue<T>(
  compute: () => T,
  dependencies: any[],
  options: { debounce?: number } = {}
): T {
  const { debounce = 0 } = options;
  const valueRef = useRef<T>();
  const timeoutRef = useRef<NodeJS.Timeout>();
  const depsRef = useRef<any[]>(dependencies);

  // Check if dependencies changed
  const depsChanged = dependencies.some((dep, i) => dep !== depsRef.current[i]);

  if (depsChanged || valueRef.current === undefined) {
    if (debounce > 0) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        valueRef.current = compute();
        depsRef.current = dependencies;
      }, debounce);
      
      // Return previous value while debouncing
      if (valueRef.current === undefined) {
        valueRef.current = compute();
      }
    } else {
      valueRef.current = compute();
      depsRef.current = dependencies;
    }
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return valueRef.current as T;
}

export default useMemoizedValue;






