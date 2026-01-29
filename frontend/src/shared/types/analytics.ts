// Analytics type definitions

export interface BehavioralSegment {
  name: string
  subscribers: number
  avgLTV: number
  engagement: number
  churnRate: number
  percentage: number
  description?: string
  characteristics?: string[]
  actions?: string[]
}

export interface AgeGroup {
  range: string
  count: number
  percentage: number
  averageLTV: number
  churnRate: number
}

export interface GenderDistribution {
  gender: string
  count: number
  percentage: number
  averageLTV: number
}

export interface GeographicSegment {
  region: string
  count: number
  percentage: number
  averageLTV: number
  growthRate: number
}

export interface DemographicsData {
  ageGroups: AgeGroup[]
  genderDistribution: GenderDistribution[]
  geographicSegments: GeographicSegment[]
  behavioralSegments: BehavioralSegment[]
}

export interface AnalyticsFilters {
  dateRange: {
    startDate?: string
    endDate?: string
  }
  status?: string
  businessUnit?: string
  product?: string
}

export interface AnalyticsOverview {
  totalRevenue: number
  totalSubscribers: number
  averageLTV: number
  churnRate: number
  growthRate: number
  conversionRate: number
  monthlyRecurringRevenue: number
  annualRecurringRevenue: number
  overallEngagementScore: number
  churnRisk: {
    low: number
    medium: number
    high: number
    critical: number
  }
  topPerformingSegments: string[]
  keyInsights: string[]
}

export interface CostAnalytics {
  totalCosts: number
  costPerAcquisition: number
  costPerSubscriber: number
  operationalCosts: number
  marketingCosts: number
  technologyCosts: number
  totalMonthlyCosts: number
  costBreakdown: {
    category: string
    amount: number
    percentage: number
    trend: string
    change: string
  }[]
  acquisitionCosts: {
    channel: string
    cost: number
    conversions: number
    cac: number
    roi: number
  }[]
  profitabilityMetrics: {
    revenuePerSubscriber: number
    costPerSubscriber: number
    profitMargin: number
    breakEvenPoint: number
  }
}

export interface PredictiveAnalytics {
  revenueProjection: {
    month: string
    projected: number
    confidence: number
  }[]
  churnPrediction: {
    segment: string
    riskLevel: 'low' | 'medium' | 'high'
    probability: number
    impact: number
  }[]
  churnPredictions: {
    riskLevel: string
    count: number
    percentage: number
    timeToChurn: number
  }[]
  lifetimeValueSegments: {
    segment: string
    count: number
    averageLTV: number
    projectedValue: number
  }[]
  growthForecast: {
    metric: string
    currentValue: number
    projectedValue: number
    timeframe: string
  }[]
  engagementTrends: {
    metric: string
    current: number
    trend: string
    change: string
  }[]
}