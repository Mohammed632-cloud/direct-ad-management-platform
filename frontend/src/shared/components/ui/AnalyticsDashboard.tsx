/**
 * AnalyticsDashboard Component
 * Base analytics dashboard for events and sponsorships
 * Provides charts, metrics, and reporting functionality
 */

import React, { useState, useEffect } from 'react';
import { Card } from './card';
import { Button } from './button';
import { Spinner } from './Spinner';
import { analyticsService, AnalyticsQuery, AnalyticsReport } from '@/shared/services/analyticsService';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Calendar,
  Download,
  RefreshCw,
} from 'lucide-react';

export interface MetricCardData {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}

export interface AnalyticsDashboardProps {
  title?: string;
  metrics?: MetricCardData[];
  queries?: AnalyticsQuery[];
  dateRange?: { start: Date; end: Date };
  onExport?: () => void;
  onRefresh?: () => void;
  className?: string;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  title = 'Analytics Dashboard',
  metrics = [],
  queries = [],
  dateRange,
  onExport,
  onRefresh,
  className = '',
}) => {
  const [reports, setReports] = useState<AnalyticsReport[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (queries.length > 0) {
      loadAnalytics();
    }
  }, [queries, dateRange]);

  const loadAnalytics = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const reportPromises = queries.map((query) => analyticsService.query(query));
      const loadedReports = await Promise.all(reportPromises);
      setReports(loadedReports);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load analytics';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    } else {
      loadAnalytics();
    }
  };

  const formatNumber = (value: number): string => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toFixed(0);
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="flex space-x-2">
          {onRefresh && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isLoading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          )}
          {onExport && (
            <Button variant="outline" size="sm" onClick={onExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Metric Cards */}
      {metrics.length > 0 && (
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 'var(--space-3)',
            justifyItems: 'stretch',
            alignItems: 'stretch',
            gridAutoRows: '1fr'
          }}
        >
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <Card className="p-4 bg-red-50 border-red-200">
          <p className="text-sm text-red-900">{error}</p>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <Card className="p-8 flex flex-col items-center justify-center">
          <Spinner className="h-8 w-8 text-ocean-600 mb-3" />
          <p className="text-sm text-gray-600">Loading analytics...</p>
        </Card>
      )}

      {/* Reports Display */}
      {!isLoading && reports.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {reports.map((report, index) => (
            <ReportCard key={index} report={report} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && reports.length === 0 && queries.length > 0 && !error && (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No analytics data available</p>
        </Card>
      )}
    </div>
  );
};

/**
 * MetricCard Component
 * Displays a single metric with optional trend indicator
 */
const MetricCard: React.FC<MetricCardData> = ({
  label,
  value,
  change,
  changeLabel,
  icon,
  trend,
}) => {
  const getTrendColor = () => {
    if (!trend) return 'text-gray-600';
    return trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  };

  const getTrendIcon = () => {
    if (!trend || trend === 'neutral') return null;
    return trend === 'up' ? (
      <TrendingUp className="h-4 w-4" />
    ) : (
      <TrendingDown className="h-4 w-4" />
    );
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {change !== undefined && (
            <div className={`flex items-center space-x-1 mt-2 ${getTrendColor()}`}>
              {getTrendIcon()}
              <span className="text-sm font-medium">
                {change > 0 ? '+' : ''}
                {change}%
              </span>
              {changeLabel && <span className="text-xs text-gray-500">{changeLabel}</span>}
            </div>
          )}
        </div>
        {icon && (
          <div className="p-3 bg-ocean-50 rounded-lg">
            {React.cloneElement(icon as React.ReactElement, {
              className: 'h-6 w-6 text-ocean-600',
            })}
          </div>
        )}
      </div>
    </Card>
  );
};

/**
 * ReportCard Component
 * Displays a single analytics report with chart
 */
const ReportCard: React.FC<{ report: AnalyticsReport }> = ({ report }) => {
  const maxValue = Math.max(...report.data.map((d) => d.value));

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Report Header */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 capitalize">
            {report.metricName.replace(/_/g, ' ')}
          </h3>
          <p className="text-sm text-gray-600">
            {new Date(report.period.start).toLocaleDateString()} -{' '}
            {new Date(report.period.end).toLocaleDateString()}
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-4 py-3 border-y">
          <div>
            <p className="text-xs text-gray-600">Total</p>
            <p className="text-lg font-semibold text-gray-900">
              {report.summary.total.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Average</p>
            <p className="text-lg font-semibold text-gray-900">
              {report.summary.average.toFixed(0)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Min</p>
            <p className="text-lg font-semibold text-gray-900">{report.summary.min}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Max</p>
            <p className="text-lg font-semibold text-gray-900">{report.summary.max}</p>
          </div>
        </div>

        {/* Simple Bar Chart */}
        <div className="space-y-2">
          {report.data.slice(-10).map((dataPoint, index) => (
            <div key={index} className="flex items-center space-x-3">
              <span className="text-xs text-gray-600 w-20 text-right">
                {new Date(dataPoint.timestamp).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
              <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                <div
                  className="bg-ocean-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(dataPoint.value / maxValue) * 100}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-700">
                  {dataPoint.value.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

/**
 * Pre-configured metric card icons
 */
export const MetricIcons = {
  Revenue: <DollarSign />,
  Users: <Users />,
  Events: <Calendar />,
  TrendUp: <TrendingUp />,
  TrendDown: <TrendingDown />,
};
