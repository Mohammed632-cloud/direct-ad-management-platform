import { useState, useEffect } from 'react'
import { SERVICE_RATE_CONSTANTS } from '../constants/ui'

export interface ServiceRate {
  value: string
  label: string
  rate: number
}

const DEFAULT_SERVICE_RATES: ServiceRate[] = [
  { value: 'development', label: 'Development', rate: SERVICE_RATE_CONSTANTS.DEVELOPMENT_RATE },
  { value: 'design', label: 'Design', rate: SERVICE_RATE_CONSTANTS.DESIGN_RATE },
  { value: 'consulting', label: 'Consulting', rate: SERVICE_RATE_CONSTANTS.CONSULTING_RATE },
  { value: 'training', label: 'Training', rate: SERVICE_RATE_CONSTANTS.TRAINING_RATE }
]

/**
 * Hook for managing service rates used in time tracking and billing calculations
 * @returns Object with service rates data and utility functions
 * @example
 * ```typescript
 * const { serviceRates, getServiceRate, calculateBillingAmount } = useServiceRates()
 * 
 * const rate = getServiceRate('development') // Returns 100
 * const amount = calculateBillingAmount(8, 'development') // Returns 800
 * ```
 */
export const useServiceRates = (): {
  serviceRates: ServiceRate[]
  loading: boolean
  getServiceRate: (serviceType: string) => number
  getServiceOptions: () => Array<{ value: string; label: string }>
  calculateBillingAmount: (hours: number, serviceType: string) => number
} => {
  const [serviceRates, setServiceRates] = useState<ServiceRate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadServiceRates = () => {
      try {
        const stored = localStorage.getItem('time-tracking-service-rates')
        if (stored) {
          const parsed = JSON.parse(stored)
          setServiceRates(parsed)
        } else {
          setServiceRates([...DEFAULT_SERVICE_RATES])
        }
      } catch (error) {
        console.error('Failed to load service rates:', error)
        setServiceRates([...DEFAULT_SERVICE_RATES])
      } finally {
        setLoading(false)
      }
    }

    loadServiceRates()
  }, [])

  const getServiceRate = (serviceType: string): number => {
    const service = serviceRates.find(rate => rate.value === serviceType)
    return service?.rate || 0
  }

  const getServiceOptions = () => {
    return serviceRates.map(rate => ({
      value: rate.value,
      label: rate.label
    }))
  }

  const calculateBillingAmount = (hours: number, serviceType: string): number => {
    const rate = getServiceRate(serviceType)
    return hours * rate
  }

  return {
    serviceRates,
    loading,
    getServiceRate,
    getServiceOptions,
    calculateBillingAmount
  }
}

export default useServiceRates