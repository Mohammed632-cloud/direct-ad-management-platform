/**
 * Sort Utils Tests
 * 
 * Note: This project does not have a testing framework configured (Jest, Vitest, etc.).
 * To run these tests, you would need to install and configure a testing framework.
 * 
 * These tests cover:
 * - Data sorting functionality
 * - Preset conversion utilities
 * - Custom sort detection
 * - State management helpers
 * - Edge cases and error handling
 */

import {
  applySortToData,
  convertPresetToSortConfig,
  isCustomSort,
  shouldClearPreset,
  createSortState
} from '../sortUtils'
import { SortConfig } from '../../types/sortPresets'

// Mock the sortPresets import
jest.mock('../../types/sortPresets', () => ({
  SORT_PRESETS: [
    { id: 'default', label: 'Default', sortConfig: [] },
    { id: 'newest', label: 'Newest First', sortConfig: [{ field: 'createdAt', direction: 'desc' }] },
    { id: 'alphabetical', label: 'A-Z', sortConfig: [{ field: 'name', direction: 'asc' }] },
    { id: 'price-high', label: 'Price: High to Low', sortConfig: [{ field: 'price', direction: 'desc' }] }
  ]
}))

describe('sortUtils', () => {
  const sampleData = [
    { id: 1, name: 'Zebra', price: 100, createdAt: '2024-01-01' },
    { id: 2, name: 'Apple', price: 200, createdAt: '2024-02-01' },
    { id: 3, name: 'Banana', price: 50, createdAt: '2024-01-15' }
  ]

  describe('applySortToData', () => {
    it('returns original data when no sort configs provided', () => {
      const result = applySortToData(sampleData, [])
      expect(result).toEqual(sampleData)
    })

    it('sorts by single field ascending', () => {
      const sortConfig: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      const result = applySortToData(sampleData, sortConfig)
      
      expect(result[0].customerName).toBe('Apple')
      expect(result[1].customerName).toBe('Banana')
      expect(result[2].customerName).toBe('Zebra')
    })

    it('sorts by single field descending', () => {
      const sortConfig: SortConfig[] = [{ field: 'price', direction: 'desc' }]
      const result = applySortToData(sampleData, sortConfig)
      
      expect(result[0].price).toBe(200)
      expect(result[1].price).toBe(100)
      expect(result[2].price).toBe(50)
    })

    it('sorts by multiple fields', () => {
      const dataWithDuplicates = [
        { name: 'Apple', category: 'Fruit', price: 100 },
        { name: 'Apple', category: 'Tech', price: 200 },
        { name: 'Banana', category: 'Fruit', price: 50 }
      ]
      
      const sortConfig: SortConfig[] = [
        { field: 'name', direction: 'asc' },
        { field: 'price', direction: 'desc' }
      ]
      
      const result = applySortToData(dataWithDuplicates, sortConfig)
      
      // First two should be Apple items, with higher price first
      expect(result[0].customerName).toBe('Apple')
      expect(result[0].price).toBe(200)
      expect(result[1].customerName).toBe('Apple')
      expect(result[1].price).toBe(100)
      expect(result[2].customerName).toBe('Banana')
    })

    it('handles nested field paths', () => {
      const nestedData = [
        { user: { profile: { name: 'Zebra' } } },
        { user: { profile: { name: 'Apple' } } },
        { user: { profile: { name: 'Banana' } } }
      ]
      
      const sortConfig: SortConfig[] = [{ field: 'user.profile.customerName', direction: 'asc' }]
      const result = applySortToData(nestedData, sortConfig)
      
      expect(result[0].user.profile.customerName).toBe('Apple')
      expect(result[1].user.profile.customerName).toBe('Banana')
      expect(result[2].user.profile.customerName).toBe('Zebra')
    })

    it('handles null and undefined values', () => {
      const dataWithNulls = [
        { name: 'Apple', price: null },
        { name: 'Banana', price: 100 },
        { name: 'Cherry', price: undefined }
      ]
      
      const sortConfig: SortConfig[] = [{ field: 'price', direction: 'asc' }]
      const result = applySortToData(dataWithNulls, sortConfig)
      
      // Null/undefined should come first in ascending order
      expect(result[0].price).toBeNull()
      expect(result[1].price).toBeUndefined()
      expect(result[2].price).toBe(100)
    })

    it('handles date sorting', () => {
      const sortConfig: SortConfig[] = [{ field: 'createdAt', direction: 'desc' }]
      const result = applySortToData(sampleData, sortConfig)
      
      expect(result[0].createdAt).toBe('2024-02-01')
      expect(result[1].createdAt).toBe('2024-01-15')
      expect(result[2].createdAt).toBe('2024-01-01')
    })

    it('does not mutate original data', () => {
      const originalData = [...sampleData]
      const sortConfig: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      
      applySortToData(sampleData, sortConfig)
      
      expect(sampleData).toEqual(originalData)
    })
  })

  describe('convertPresetToSortConfig', () => {
    it('returns empty array for null preset', () => {
      const result = convertPresetToSortConfig(null)
      expect(result).toEqual([])
    })

    it('returns empty array for default preset', () => {
      const result = convertPresetToSortConfig('default')
      expect(result).toEqual([])
    })

    it('returns correct sort config for valid preset', () => {
      const result = convertPresetToSortConfig('newest')
      expect(result).toEqual([{ field: 'createdAt', direction: 'desc' }])
    })

    it('returns empty array for invalid preset', () => {
      const result = convertPresetToSortConfig('invalid-preset')
      expect(result).toEqual([])
    })
  })

  describe('isCustomSort', () => {
    it('returns false when no current sort and no active preset', () => {
      const result = isCustomSort([], null)
      expect(result).toBe(false)
    })

    it('returns true when current sort exists but no active preset', () => {
      const currentSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      const result = isCustomSort(currentSort, null)
      expect(result).toBe(true)
    })

    it('returns false when current sort matches active preset', () => {
      const currentSort: SortConfig[] = [{ field: 'createdAt', direction: 'desc' }]
      const result = isCustomSort(currentSort, 'newest')
      expect(result).toBe(false)
    })

    it('returns true when current sort differs from active preset', () => {
      const currentSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      const result = isCustomSort(currentSort, 'newest')
      expect(result).toBe(true)
    })

    it('returns true when current sort has different length than preset', () => {
      const currentSort: SortConfig[] = [
        { field: 'createdAt', direction: 'desc' },
        { field: 'name', direction: 'asc' }
      ]
      const result = isCustomSort(currentSort, 'newest')
      expect(result).toBe(true)
    })
  })

  describe('shouldClearPreset', () => {
    it('returns false when no active preset', () => {
      const columnSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      const result = shouldClearPreset(columnSort, null)
      expect(result).toBe(false)
    })

    it('returns false when active preset is default', () => {
      const columnSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      const result = shouldClearPreset(columnSort, 'default')
      expect(result).toBe(false)
    })

    it('returns true when column sort conflicts with active preset', () => {
      const columnSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      const result = shouldClearPreset(columnSort, 'newest')
      expect(result).toBe(true)
    })

    it('returns false when column sort matches active preset', () => {
      const columnSort: SortConfig[] = [{ field: 'createdAt', direction: 'desc' }]
      const result = shouldClearPreset(columnSort, 'newest')
      expect(result).toBe(false)
    })
  })

  describe('createSortState', () => {
    let sortState: ReturnType<typeof createSortState>

    beforeEach(() => {
      sortState = createSortState()
    })

    it('initializes with null preset and empty custom sort', () => {
      expect(sortState.activePresetId).toBeNull()
      expect(sortState.customSort).toEqual([])
    })

    it('sets preset and clears custom sort', () => {
      sortState.customSort = [{ field: 'name', direction: 'asc' }]
      sortState.setPreset('newest')
      
      expect(sortState.activePresetId).toBe('newest')
      expect(sortState.customSort).toEqual([])
    })

    it('sets custom sort and clears conflicting preset', () => {
      sortState.activePresetId = 'newest'
      const customSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      
      sortState.setCustomSort(customSort)
      
      expect(sortState.customSort).toEqual(customSort)
      expect(sortState.activePresetId).toBeNull()
    })

    it('keeps preset when custom sort matches', () => {
      sortState.activePresetId = 'newest'
      const matchingSort: SortConfig[] = [{ field: 'createdAt', direction: 'desc' }]
      
      sortState.setCustomSort(matchingSort)
      
      expect(sortState.customSort).toEqual(matchingSort)
      expect(sortState.activePresetId).toBe('newest')
    })

    it('returns current sort from custom sort when available', () => {
      const customSort: SortConfig[] = [{ field: 'name', direction: 'asc' }]
      sortState.customSort = customSort
      sortState.activePresetId = 'newest'
      
      const result = sortState.getCurrentSort()
      expect(result).toEqual(customSort)
    })

    it('returns current sort from preset when no custom sort', () => {
      sortState.activePresetId = 'newest'
      
      const result = sortState.getCurrentSort()
      expect(result).toEqual([{ field: 'createdAt', direction: 'desc' }])
    })

    it('resets all state', () => {
      sortState.activePresetId = 'newest'
      sortState.customSort = [{ field: 'name', direction: 'asc' }]
      
      sortState.reset()
      
      expect(sortState.activePresetId).toBeNull()
      expect(sortState.customSort).toEqual([])
    })
  })
})