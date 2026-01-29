/**
 * Analytics Service Interface and Mock Implementation
 * Handles analytics tracking and reporting for events and sponsorships
 */

export interface AnalyticsEvent {
  eventName: string;
  category: string;
  properties?: Record<string, unknown>;
  timestamp?: Date;
  userId?: string;
  sessionId?: string;
}

export interface MetricData {
  name: string;
  value: number;
  unit?: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

export interface TimeSeriesData {
  timestamp: Date;
  value: number;
}

export interface AnalyticsQuery {
  metricName: string;
  startDate: Date;
  endDate: Date;
  groupBy?: 'hour' | 'day' | 'week' | 'month';
  filters?: Record<string, unknown>;
}

export interface AnalyticsReport {
  metricName: string;
  period: { start: Date; end: Date };
  data: TimeSeriesData[];
  summary: {
    total: number;
    average: number;
    min: number;
    max: number;
  };
}

export interface ConversionFunnel {
  name: string;
  steps: {
    name: string;
    count: number;
    conversionRate: number;
  }[];
}

export interface AnalyticsServiceInterface {
  /**
   * Track an analytics event
   */
  trackEvent(event: AnalyticsEvent): Promise<void>;

  /**
   * Track a metric value
   */
  trackMetric(metric: MetricData): Promise<void>;

  /**
   * Query analytics data
   */
  query(query: AnalyticsQuery): Promise<AnalyticsReport>;

  /**
   * Get conversion funnel data
   */
  getConversionFunnel(
    funnelName: string,
    startDate: Date,
    endDate: Date
  ): Promise<ConversionFunnel>;

  /**
   * Get real-time metrics
   */
  getRealTimeMetrics(metricNames: string[]): Promise<Record<string, number>>;

  /**
   * Track page view
   */
  trackPageView(page: string, properties?: Record<string, unknown>): Promise<void>;

  /**
   * Track user action
   */
  trackAction(
    action: string,
    category: string,
    properties?: Record<string, unknown>
  ): Promise<void>;
}

/**
 * Mock Analytics Service Implementation
 * Simulates analytics tracking and reporting for development and testing
 */
export class MockAnalyticsService implements AnalyticsServiceInterface {
  private events: AnalyticsEvent[] = [];
  private metrics: MetricData[] = [];
  private realTimeMetrics: Map<string, number> = new Map();

  async trackEvent(event: AnalyticsEvent): Promise<void> {
    const trackedEvent: AnalyticsEvent = {
      ...event,
      timestamp: event.timestamp || new Date(),
    };

    this.events.push(trackedEvent);

    // Log for development
    console.log('📊 Analytics Event:', {
      name: trackedEvent.eventName,
      category: trackedEvent.category,
      properties: trackedEvent.properties,
    });
  }

  async trackMetric(metric: MetricData): Promise<void> {
    this.metrics.push(metric);

    // Update real-time metrics
    this.realTimeMetrics.set(metric.customerName, metric.value);

    // Log for development
    console.log('📈 Metric Tracked:', {
      name: metric.customerName,
      value: metric.value,
      unit: metric.unit,
    });
  }

  async query(query: AnalyticsQuery): Promise<AnalyticsReport> {
    // Filter metrics by name and date range
    const filteredMetrics = this.metrics.filter(
      (metric) =>
        metric.customerName === query.metricName &&
        metric.timestamp >= query.startDate &&
        metric.timestamp <= query.endDate
    );

    // Group data by time period
    const groupedData = this.groupByTimePeriod(
      filteredMetrics,
      query.groupBy || 'day'
    );

    // Calculate summary statistics
    const values = filteredMetrics.map((m) => m.value);
    const summary = {
      total: values.reduce((sum, val) => sum + val, 0),
      average: values.length > 0 ? values.reduce((sum, val) => sum + val, 0) / values.length : 0,
      min: values.length > 0 ? Math.min(...values) : 0,
      max: values.length > 0 ? Math.max(...values) : 0,
    };

    return {
      metricName: query.metricName,
      period: { start: query.startDate, end: query.endDate },
      data: groupedData,
      summary,
    };
  }

  private groupByTimePeriod(
    metrics: MetricData[],
    groupBy: 'hour' | 'day' | 'week' | 'month'
  ): TimeSeriesData[] {
    const grouped = new Map<string, number[]>();

    metrics.forEach((metric) => {
      const key = this.getTimePeriodKey(metric.timestamp, groupBy);
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key)!.push(metric.value);
    });

    return Array.from(grouped.entries())
      .map(([key, values]) => ({
        timestamp: new Date(key),
        value: values.reduce((sum, val) => sum + val, 0),
      }))
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  private getTimePeriodKey(
    date: Date,
    groupBy: 'hour' | 'day' | 'week' | 'month'
  ): string {
    const d = new Date(date);
    switch (groupBy) {
      case 'hour':
        return new Date(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()).toISOString();
      case 'day':
        return new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();
      case 'week':
        const weekStart = new Date(d);
        weekStart.setDate(d.getDate() - d.getDay());
        return new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate()).toISOString();
      case 'month':
        return new Date(d.getFullYear(), d.getMonth(), 1).toISOString();
    }
  }

  async getConversionFunnel(
    funnelName: string
  ): Promise<ConversionFunnel> {
    // Mock funnel data based on funnel name
    const funnels: Record<string, ConversionFunnel> = {
      'ticket-purchase': {
        name: 'Ticket Purchase',
        steps: [
          { name: 'View Event', count: 1000, conversionRate: 100 },
          { name: 'Select Tickets', count: 650, conversionRate: 65 },
          { name: 'Enter Details', count: 520, conversionRate: 80 },
          { name: 'Payment', count: 450, conversionRate: 86.5 },
          { name: 'Confirmation', count: 430, conversionRate: 95.6 },
        ],
      },
      'sponsorship-inquiry': {
        name: 'Sponsorship Inquiry',
        steps: [
          { name: 'View Packages', count: 500, conversionRate: 100 },
          { name: 'Submit Inquiry', count: 150, conversionRate: 30 },
          { name: 'Proposal Sent', count: 120, conversionRate: 80 },
          { name: 'Contract Signed', count: 75, conversionRate: 62.5 },
          { name: 'Payment Complete', count: 70, conversionRate: 93.3 },
        ],
      },
    };

    return funnels[funnelName] || funnels['ticket-purchase'] || {} as ConversionFunnel;
  }

  async getRealTimeMetrics(metricNames: string[]): Promise<Record<string, number>> {
    const result: Record<string, number> = {};

    metricNames.forEach((name) => {
      result[name] = this.realTimeMetrics.get(name) || 0;
    });

    return result;
  }

  async trackPageView(page: string, properties?: Record<string, unknown>): Promise<void> {
    await this.trackEvent({
      eventName: 'page_view',
      category: 'navigation',
      properties: { page, ...properties },
    });
  }

  async trackAction(
    action: string,
    category: string,
    properties?: Record<string, unknown>
  ): Promise<void> {
    await this.trackEvent({
      eventName: action,
      category,
      properties,
    });
  }

  // Helper methods for testing
  getTrackedEvents(): AnalyticsEvent[] {
    return this.events;
  }

  getTrackedMetrics(): MetricData[] {
    return this.metrics;
  }

  clearData(): void {
    this.events = [];
    this.metrics = [];
    this.realTimeMetrics.clear();
  }
}

// Export singleton instance
export const analyticsService = new MockAnalyticsService();
