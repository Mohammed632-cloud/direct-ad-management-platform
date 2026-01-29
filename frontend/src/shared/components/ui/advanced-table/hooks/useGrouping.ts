import { useState, useCallback, useMemo } from 'react'
import { ColumnDefinition } from '../types/column.types'
import { getValueByAccessor, groupData } from '../utils/tableHelpers'

export interface GroupedDataItem<T> {
  type: 'group' | 'row'
  groupKey?: string
  groupValue?: any
  row?: T
  rowIndex?: number
  level?: number
}

interface UseGroupingProps<T> {
  data: T[]
  columns: ColumnDefinition<T>[]
  groupBy?: string | null
  defaultExpandedGroups?: string[]
}

interface UseGroupingReturn<T> {
  groupedData: GroupedDataItem<T>[]
  expandedGroups: Set<string>
  toggleGroup: (groupKey: string) => void
  expandGroup: (groupKey: string) => void
  collapseGroup: (groupKey: string) => void
  expandAll: () => void
  collapseAll: () => void
  isGroupExpanded: (groupKey: string) => boolean
  groupStats: Record<string, number> // Count of rows per group
}

/**
 * Hook for managing table grouping functionality
 */
export function useGrouping<T extends Record<string, any>>({
  data,
  columns,
  groupBy,
  defaultExpandedGroups = []
}: UseGroupingProps<T>): UseGroupingReturn<T> {
  // State for expanded groups
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(() => {
    return new Set(defaultExpandedGroups)
  })

  // Group the data if groupBy is specified
  const groups = useMemo(() => {
    if (!groupBy) return null
    return groupData(data, groupBy, columns)
  }, [data, groupBy, columns])

  // Calculate group statistics
  const groupStats = useMemo(() => {
    if (!groups) return {}
    const stats: Record<string, number> = {}
    Object.keys(groups).forEach(key => {
      stats[key] = groups[key].length
    })
    return stats
  }, [groups])

  // Flatten grouped data into a structure suitable for rendering
  const groupedData = useMemo<GroupedDataItem<T>[]>(() => {
    if (!groupBy || !groups) {
      // No grouping - return flat list of rows
      return data.map((row, index) => ({
        type: 'row' as const,
        row,
        rowIndex: index
      }))
    }

    const result: GroupedDataItem<T>[] = []
    const groupKeys = Object.keys(groups).sort()

    groupKeys.forEach(groupKey => {
      // Add group header
      result.push({
        type: 'group',
        groupKey,
        groupValue: groups[groupKey][0] ? getValueByAccessor(groups[groupKey][0], columns.find(c => c.id === groupBy)?.accessor || groupBy as any) : groupKey,
        level: 0
      })

      // Add rows if group is expanded
      if (expandedGroups.has(groupKey)) {
        groups[groupKey].forEach((row, index) => {
          result.push({
            type: 'row',
            row,
            rowIndex: index,
            groupKey,
            level: 1
          })
        })
      }
    })

    return result
  }, [data, groups, groupBy, columns, expandedGroups])

  // Toggle group expansion
  const toggleGroup = useCallback((groupKey: string) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev)
      const wasExpanded = newSet.has(groupKey)
      if (wasExpanded) {
        newSet.delete(groupKey)
      } else {
        newSet.add(groupKey)
      }
      return newSet
    })
  }, [])

  // Expand a specific group
  const expandGroup = useCallback((groupKey: string) => {
    setExpandedGroups(prev => new Set(prev).add(groupKey))
  }, [])

  // Collapse a specific group
  const collapseGroup = useCallback((groupKey: string) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev)
      newSet.delete(groupKey)
      return newSet
    })
  }, [])

  // Expand all groups
  const expandAll = useCallback(() => {
    if (!groups) return
    setExpandedGroups(new Set(Object.keys(groups)))
  }, [groups])

  // Collapse all groups
  const collapseAll = useCallback(() => {
    setExpandedGroups(new Set())
  }, [])

  // Check if a group is expanded
  const isGroupExpanded = useCallback((groupKey: string) => {
    return expandedGroups.has(groupKey)
  }, [expandedGroups])

  return {
    groupedData,
    expandedGroups,
    toggleGroup,
    expandGroup,
    collapseGroup,
    expandAll,
    collapseAll,
    isGroupExpanded,
    groupStats
  }
}

