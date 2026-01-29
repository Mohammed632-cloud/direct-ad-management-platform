import { useMemo, useRef } from 'react'

interface CacheEntry<Option> {
  signature: string
  options: Option[]
}

interface UseCachedOptionsParams<Item, Option> {
  /**
   * Source collection used to derive dropdown options.
   * Accepts readonly arrays to avoid accidental mutation.
   */
  items?: readonly Item[]
  /**
   * Returns a stable signature for each item so we can detect
   * when the underlying data has actually changed.
   */
  getItemSignature: (item: Item, index: number) => string | number
  /**
   * Maps a single item to its dropdown option representation.
   */
  mapItem: (item: Item, index: number) => Option
}

/**
 * useCachedOptions
 *
 * Memoizes expensive dropdown option derivations by caching the
 * derived array behind a simple signature check. The mapping logic
 * only executes when the incoming data actually changes, which prevents
 * large allocations on every render for unchanged datasets.
 */
export function useCachedOptions<Item, Option>({
  items = [],
  getItemSignature,
  mapItem
}: UseCachedOptionsParams<Item, Option>): Option[] {
  const cacheRef = useRef<CacheEntry<Option>>()

  const signature = useMemo(() => {
    if (!items || items.length === 0) {
      return 'empty'
    }

    // Build a lightweight signature using the caller-provided identifier.
    return items
      .map((item, index) => getItemSignature(item, index))
      .join('|')
  }, [items, getItemSignature])

  return useMemo(() => {
    if (cacheRef.current && cacheRef.current.signature === signature) {
      return cacheRef.current.options
    }

    const nextOptions = items.map((item, index) => mapItem(item, index))
    cacheRef.current = {
      signature,
      options: nextOptions
    }

    return nextOptions
  }, [items, mapItem, signature])
}


