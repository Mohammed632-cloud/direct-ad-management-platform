import { useState, useCallback, useEffect } from 'react'

interface LinkedSchedule {
  id: string
  name: string
  type: 'asset' | 'product'
  lastModified: string
  status: 'active' | 'draft' | 'synced' | 'out-of-sync'
  productId?: string
}

interface ScheduleLink {
  productScheduleId: string
  assetScheduleId: string
  createdAt: string
  lastSyncAt?: string
}

interface CascadeChange {
  scheduleId: string
  scheduleName: string
  scheduleType: 'asset' | 'product'
  changes: {
    field: string
    oldValue: string
    newValue: string
    affectedRows: number
  }[]
}

interface UseAssetScheduleLinksProps {
  productScheduleId: string
  productId: string
}

export const useAssetScheduleLinks = ({ productScheduleId, productId }: UseAssetScheduleLinksProps) => {
  const [linkedSchedules, setLinkedSchedules] = useState<LinkedSchedule[]>([])
  const [availableAssetSchedules, setAvailableAssetSchedules] = useState<LinkedSchedule[]>([])
  const [scheduleLinks, setScheduleLinks] = useState<ScheduleLink[]>([])
  const [loading, setLoading] = useState(true)

  // Load schedule links from localStorage
  useEffect(() => {
    const loadScheduleLinks = () => {
      try {
        const savedLinks = JSON.parse(localStorage.getItem('scheduleLinks') || '[]')
        const savedSchedules = JSON.parse(localStorage.getItem('assetSchedules') || '[]')
        
        setScheduleLinks(savedLinks)
        
        // Find linked schedules for this product schedule
        const currentLinks = savedLinks.filter((link: ScheduleLink) => 
          link.productScheduleId === productScheduleId
        )
        
        const linked = currentLinks.map((link: ScheduleLink) => {
          const schedule = savedSchedules.find((s: Record<string, unknown>) => s.id === link.assetScheduleId)
          if (!schedule) return null
          
          // Determine sync status (mock logic)
          const isOutOfSync = Math.random() > 0.7 // 30% chance of being out of sync for demo
          
          return {
            id: schedule.id,
            name: schedule.customerName,
            type: 'asset' as const,
            lastModified: schedule.lastModified,
            status: isOutOfSync ? 'out-of-sync' as const : 'synced' as const
          }
        }).filter(Boolean) as LinkedSchedule[]
        
        setLinkedSchedules(linked)
        
        // Load available asset schedules (not yet linked)
        const linkedIds = linked.map(s => s.id)
        const available = savedSchedules
          .filter((s: Record<string, unknown>) => s.id !== productId && !linkedIds.includes(s.id as string))
          .map((s: Record<string, unknown>) => ({
            id: s.id,
            name: s.customerName,
            type: 'asset' as const,
            lastModified: s.lastModified,
            status: 'active' as const
          }))
        
        setAvailableAssetSchedules(available)
        setLoading(false)
      } catch (error) {
        console.error('Error loading schedule links:', error)
        setLoading(false)
      }
    }

    loadScheduleLinks()
  }, [productScheduleId, productId])

  // Link a new asset schedule
  const linkSchedule = useCallback(async (assetScheduleId: string) => {
    try {
      const newLink: ScheduleLink = {
        productScheduleId,
        assetScheduleId,
        createdAt: new Date().toISOString()
      }
      
      const updatedLinks = [...scheduleLinks, newLink]
      setScheduleLinks(updatedLinks)
      localStorage.setItem('scheduleLinks', JSON.stringify(updatedLinks))
      
      // Move schedule from available to linked
      const schedule = availableAssetSchedules.find(s => s.id === assetScheduleId)
      if (schedule) {
        setLinkedSchedules(prev => [...prev, { ...schedule, status: 'synced' }])
        setAvailableAssetSchedules(prev => prev.filter(s => s.id !== assetScheduleId))
      }
      
      return true
    } catch (error) {
      console.error('Error linking schedule:', error)
      throw error
    }
  }, [productScheduleId, scheduleLinks, availableAssetSchedules])

  // Unlink an asset schedule
  const unlinkSchedule = useCallback(async (assetScheduleId: string) => {
    try {
      const updatedLinks = scheduleLinks.filter(link => 
        !(link.productScheduleId === productScheduleId && link.assetScheduleId === assetScheduleId)
      )
      setScheduleLinks(updatedLinks)
      localStorage.setItem('scheduleLinks', JSON.stringify(updatedLinks))
      
      // Move schedule from linked to available
      const schedule = linkedSchedules.find(s => s.id === assetScheduleId)
      if (schedule) {
        setAvailableAssetSchedules(prev => [...prev, { ...schedule, status: 'active' }])
        setLinkedSchedules(prev => prev.filter(s => s.id !== assetScheduleId))
      }
      
      return true
    } catch (error) {
      console.error('Error unlinking schedule:', error)
      throw error
    }
  }, [productScheduleId, scheduleLinks, linkedSchedules])

  // Sync schedules (update asset schedules with product schedule changes)
  const syncSchedules = useCallback(async (scheduleIds: string[]) => {
    try {
      // In a real implementation, this would make API calls to sync the schedules
      // For now, we'll just update the sync status
      
      setLinkedSchedules(prev => prev.map(schedule => 
        scheduleIds.includes(schedule.id)
          ? { ...schedule, status: 'synced' as const }
          : schedule
      ))
      
      // Update last sync time for the links
      const updatedLinks = scheduleLinks.map(link => 
        scheduleIds.includes(link.assetScheduleId)
          ? { ...link, lastSyncAt: new Date().toISOString() }
          : link
      )
      setScheduleLinks(updatedLinks)
      localStorage.setItem('scheduleLinks', JSON.stringify(updatedLinks))
      
      return true
    } catch (error) {
      console.error('Error syncing schedules:', error)
      throw error
    }
  }, [scheduleLinks])

  // Generate cascade changes for a field update
  const generateCascadeChanges = useCallback((
    field: string, 
    newValue: string, 
    affectedRowCount: number = 1
  ): CascadeChange[] => {
    return linkedSchedules
      .filter(schedule => schedule.status === 'out-of-sync' || schedule.status === 'synced')
      .map(schedule => ({
        scheduleId: schedule.id,
        scheduleName: schedule.customerName,
        scheduleType: schedule.type,
        changes: [{
          field,
          oldValue: 'Current Value', // In real implementation, fetch actual current value
          newValue,
          affectedRows: affectedRowCount
        }]
      }))
  }, [linkedSchedules])

  // Check if a schedule change should trigger cascade dialog
  const shouldShowCascadeDialog = useCallback((field: string): boolean => {
    // Show cascade dialog if there are linked schedules that could be affected
    return linkedSchedules.length > 0 && 
           ['productDate', 'billingDate', 'reservationDate', 'materialDue', 'accountingDate', 'liveDate'].includes(field)
  }, [linkedSchedules])

  return {
    linkedSchedules,
    availableAssetSchedules,
    loading,
    linkSchedule,
    unlinkSchedule,
    syncSchedules,
    generateCascadeChanges,
    shouldShowCascadeDialog,
    hasLinkedSchedules: linkedSchedules.length > 0,
    outOfSyncCount: linkedSchedules.filter(s => s.status === 'out-of-sync').length
  }
}