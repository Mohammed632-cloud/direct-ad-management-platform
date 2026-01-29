/**
 * Comprehensive Reporting & Analytics
 * Advanced reporting suite for direct ads management
 */

import React, { useState, useMemo } from 'react';
import { useQuery, gql } from '@apollo/client';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Target,
  MousePointerClick,
  Eye,
  Activity,
  Users,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Loader2,
} from 'lucide-react';
import { EnhancedFilterBar } from '../../shared/components/ui/EnhancedFilterBar';
import { MetricCard } from '../../shared/components/ui/MetricCard';

const METRICS_QUERY = gql`
  query GetMetrics($startDate: String, $endDate: String, $campaignId: String, $zoneId: String) {
    directMetrics(startDate: $startDate, endDate: $endDate, campaignId: $campaignId, zoneId: $zoneId) {
      id
      date
      impressions
      clicks
      ctr
      campaign {
        id
        name
        advertiser {
          id
          name
        }
      }
      zone {
        id
        name
        dimensions
      }
    }
  }
`;

const CAMPAIGNS_QUERY = gql`
  query GetCampaignsForReporting($networkId: String!) {
    directCampaigns(networkId: $networkId) {
      id
      name
      status
      advertiser {
        id
        name
      }
    }
  }
`;

const ZONES_QUERY = gql`
  query GetZonesForReporting($networkId: String!) {
    zones(networkId: $networkId) {
      id
      name
      dimensions
    }
  }
`;

export const DirectAnalytics: React.FC = () => {
  const [networkId, setNetworkId] = useState<string | null>(null);
  const [datePreset, setDatePreset] = useState<'last30' | 'last7' | 'today' | 'custom'>('last30');
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });
  const [selectedCampaign, setSelectedCampaign] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'overview' | 'campaigns' | 'zones' | 'advertisers'>('overview');

  // Get network ID from localStorage
  React.useEffect(() => {
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
    }
  }, []);

  const { data: metricsData, loading: metricsLoading, refetch: refetchMetrics } = useQuery(METRICS_QUERY, {
    variables: {
      startDate: dateRange.start ? new Date(dateRange.start).toISOString() : undefined,
      endDate: dateRange.end ? new Date(dateRange.end + 'T23:59:59').toISOString() : undefined,
      campaignId: selectedCampaign !== 'all' ? selectedCampaign : undefined,
      zoneId: selectedZone !== 'all' ? selectedZone : undefined,
    },
    skip: !networkId,
  });

  const { data: campaignsData } = useQuery(CAMPAIGNS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const { data: zonesData } = useQuery(ZONES_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const metrics = metricsData?.directMetrics || [];
  const campaigns = campaignsData?.directCampaigns || [];
  const zones = zonesData?.zones || [];

  const applyDatePreset = (preset: 'last30' | 'last7' | 'today' | 'custom') => {
    setDatePreset(preset);
    if (preset === 'custom') return;
    const end = new Date();
    let start = new Date();
    if (preset === 'last30') {
      start = new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000);
    } else if (preset === 'last7') {
      start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (preset === 'today') {
      start = new Date(end.getFullYear(), end.getMonth(), end.getDate());
    }
    setDateRange({
      start: start.toISOString().split('T')[0],
      end: end.toISOString().split('T')[0],
    });
  };

  // Calculate aggregate metrics
  const aggregateMetrics = useMemo(() => {
    const totalImpressions = metrics.reduce((sum: number, m: any) => sum + m.impressions, 0);
    const totalClicks = metrics.reduce((sum: number, m: any) => sum + m.clicks, 0);
    const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

    // Calculate previous period for comparison
    const previousStart = new Date(dateRange.start);
    previousStart.setDate(previousStart.getDate() - (new Date(dateRange.end).getTime() - new Date(dateRange.start).getTime()) / (1000 * 60 * 60 * 24));
    const previousEnd = new Date(dateRange.start);
    previousEnd.setDate(previousEnd.getDate() - 1);

    return {
      totalImpressions,
      totalClicks,
      avgCTR,
      previousStart: previousStart.toISOString().split('T')[0],
      previousEnd: previousEnd.toISOString().split('T')[0],
    };
  }, [metrics, dateRange]);

  // Group metrics by campaign
  const campaignMetrics = useMemo(() => {
    const grouped: { [key: string]: any } = {};
    metrics.forEach((metric: any) => {
      if (!metric.campaign) return;
      const campaignId = metric.campaign.id;
      if (!grouped[campaignId]) {
        grouped[campaignId] = {
          campaign: metric.campaign,
          impressions: 0,
          clicks: 0,
        };
      }
      grouped[campaignId].impressions += metric.impressions;
      grouped[campaignId].clicks += metric.clicks;
    });
    return Object.values(grouped).map((item: any) => ({
      ...item,
      ctr: item.impressions > 0 ? (item.clicks / item.impressions) * 100 : 0,
    })).sort((a: any, b: any) => b.impressions - a.impressions);
  }, [metrics]);

  // Group metrics by zone
  const zoneMetrics = useMemo(() => {
    const grouped: { [key: string]: any } = {};
    metrics.forEach((metric: any) => {
      if (!metric.zone) return;
      const zoneId = metric.zone.id;
      if (!grouped[zoneId]) {
        grouped[zoneId] = {
          zone: metric.zone,
          impressions: 0,
          clicks: 0,
        };
      }
      grouped[zoneId].impressions += metric.impressions;
      grouped[zoneId].clicks += metric.clicks;
    });
    return Object.values(grouped).map((item: any) => ({
      ...item,
      ctr: item.impressions > 0 ? (item.clicks / item.impressions) * 100 : 0,
    })).sort((a: any, b: any) => b.impressions - a.impressions);
  }, [metrics]);

  // Group metrics by advertiser
  const advertiserMetrics = useMemo(() => {
    const grouped: { [key: string]: any } = {};
    metrics.forEach((metric: any) => {
      if (!metric.campaign?.advertiser) return;
      const advertiserId = metric.campaign.advertiser.id;
      if (!grouped[advertiserId]) {
        grouped[advertiserId] = {
          advertiser: metric.campaign.advertiser,
          impressions: 0,
          clicks: 0,
          campaigns: new Set(),
        };
      }
      grouped[advertiserId].impressions += metric.impressions;
      grouped[advertiserId].clicks += metric.clicks;
      if (metric.campaign?.id) {
        grouped[advertiserId].campaigns.add(metric.campaign.id);
      }
    });
    return Object.values(grouped).map((item: any) => ({
      advertiser: item.advertiser,
      impressions: item.impressions,
      clicks: item.clicks,
      campaignCount: item.campaigns.size,
      ctr: item.impressions > 0 ? (item.clicks / item.impressions) * 100 : 0,
    })).sort((a: any, b: any) => b.impressions - a.impressions);
  }, [metrics]);

  // Time series data (daily)
  const timeSeriesData = useMemo(() => {
    const grouped: { [key: string]: { impressions: number; clicks: number } } = {};
    metrics.forEach((metric: any) => {
      const date = new Date(metric.date).toISOString().split('T')[0];
      if (!grouped[date]) {
        grouped[date] = { impressions: 0, clicks: 0 };
      }
      grouped[date].impressions += metric.impressions;
      grouped[date].clicks += metric.clicks;
    });
    return Object.entries(grouped)
      .map(([date, data]) => ({
        date,
        impressions: data.impressions,
        clicks: data.clicks,
        ctr: data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [metrics]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Campaign', 'Advertiser', 'Ad Unit', 'Impressions', 'Clicks', 'CTR'];
    const rows = metrics.map((m: any) => [
      formatDate(m.date),
      m.campaign?.name || 'N/A',
      m.campaign?.advertiser?.name || 'N/A',
      m.zone?.name || 'N/A',
      m.impressions,
      m.clicks,
      m.ctr.toFixed(2) + '%',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row: any[]) => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ad-metrics-${dateRange.start}-to-${dateRange.end}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (!networkId) {
    return (
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Loader2 className="text-primary-500 animate-spin" size={48} />
              </div>
              <p className="text-gray-600">Initializing network...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-ocean-800 mb-2">Reporting & Analytics</h1>
            <p className="text-base text-gray-600">Comprehensive performance metrics and insights</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => refetchMetrics()}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center gap-2"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
            <button
              onClick={exportToCSV}
              disabled={metrics.length === 0}
              className="px-4 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition-colors text-sm font-medium flex items-center gap-2 disabled:opacity-50"
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <EnhancedFilterBar
            filters={[
              {
                id: 'dateRange',
                placeholder: 'Date range',
                value: datePreset,
                options: [
                  { value: 'last7', label: 'Last 7 days' },
                  { value: 'last30', label: 'Last 30 days' },
                  { value: 'today', label: 'Today' },
                  { value: 'custom', label: 'Custom range' },
                ],
                onChange: (value: string) => applyDatePreset(value as 'last30' | 'last7' | 'today' | 'custom'),
              },
              {
                id: 'campaign',
                placeholder: 'All Campaigns',
                value: selectedCampaign,
                options: [
                  { value: 'all', label: 'All Campaigns' },
                  ...campaigns.map((campaign: any) => ({
                    value: campaign.id,
                    label: campaign.name,
                  })),
                ],
                onChange: (value: string) => setSelectedCampaign(value),
              },
              {
                id: 'adUnit',
                placeholder: 'All Ad Units',
                value: selectedZone,
                options: [
                  { value: 'all', label: 'All Ad Units' },
                  ...zones.map((zone: any) => ({
                    value: zone.id,
                    label: zone.name,
                  })),
                ],
                onChange: (value: string) => setSelectedZone(value),
              },
            ]}
            onRefresh={refetchMetrics}
            searchPlaceholder="Search by campaign or ad unit..."
          />

          {datePreset === 'custom' && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-ocean-600 mb-2">
                  <Calendar size={16} className="inline mr-1" />
                  Start Date
                </label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ocean-600 mb-2">
                  <Calendar size={16} className="inline mr-1" />
                  End Date
                </label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                />
              </div>
            </div>
          )}
        </div>

        {/* Key Metrics Cards - Compliant with METRIC_CARDS_DESIGN_STANDARD */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-3)',
            justifyItems: 'stretch',
            marginBottom: 'var(--space-6)',
          }}
        >
          <MetricCard
            title="Total Impressions"
            value={metricsLoading ? '...' : aggregateMetrics.totalImpressions}
            format="number"
            color="ocean"
            subtitle="across all campaigns"
            tooltipDescription="Total number of ad impressions delivered across all campaigns in the selected date range"
          />
          
          <MetricCard
            title="Total Clicks"
            value={metricsLoading ? '...' : aggregateMetrics.totalClicks}
            format="number"
            color="green"
            subtitle="user interactions"
            tooltipDescription="Total number of clicks on ads across all campaigns"
          />
          
          <MetricCard
            title="Average CTR"
            value={metricsLoading ? '...' : aggregateMetrics.avgCTR}
            format="percentage"
            color="purple"
            subtitle="click-through rate"
            tooltipDescription="Average click-through rate calculated as (total clicks / total impressions) × 100"
          />
          
          <MetricCard
            title="Data Points"
            value={metricsLoading ? '...' : metrics.length}
            format="number"
            color="orange"
            subtitle="metric records"
            tooltipDescription="Number of individual metric data points in the selected date range"
          />
        </div>

        {/* View Mode Tabs */}
        <div className="mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1 inline-flex">
            <button
              onClick={() => setViewMode('overview')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'overview'
                  ? 'bg-ocean-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setViewMode('campaigns')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'campaigns'
                  ? 'bg-ocean-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              By Campaign
            </button>
            <button
              onClick={() => setViewMode('zones')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'zones'
                  ? 'bg-ocean-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              By Ad Unit
            </button>
            <button
              onClick={() => setViewMode('advertisers')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'advertisers'
                  ? 'bg-ocean-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              By Advertiser
            </button>
          </div>
        </div>

        {/* Content based on view mode */}
        {metricsLoading ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Loader2 className="text-ocean-600 animate-spin" size={48} />
              </div>
              <p className="text-gray-600">Loading metrics...</p>
            </div>
          </div>
        ) : metrics.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="text-center py-16">
              <div className="flex justify-center mb-4">
                <BarChart3 className="text-ocean-600" size={64} />
              </div>
              <h2 className="text-xl font-semibold text-ocean-800 mb-2">No Data Available</h2>
              <p className="text-gray-600 mb-6">
                No metrics found for the selected date range and filters. Try adjusting your filters or create campaigns to start tracking performance.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Overview Tab */}
            {viewMode === 'overview' && (
              <div className="space-y-6">
                {/* Time Series Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-lg font-semibold text-ocean-800 mb-4">Performance Over Time</h2>
                  <div className="space-y-4">
                    {timeSeriesData.map((data) => (
                      <div key={data.date} className="flex items-center gap-4">
                        <div className="w-24 text-sm text-gray-600">{formatDate(data.date)}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                              <div
                                className="bg-ocean-600 h-full rounded-full flex items-center justify-end pr-2 text-white text-xs font-semibold"
                                style={{ width: `${Math.min((data.impressions / Math.max(...timeSeriesData.map(d => d.impressions))) * 100, 100)}%` }}
                              >
                                {data.impressions > 0 && data.impressions.toLocaleString()}
                              </div>
                            </div>
                            <div className="w-20 text-sm text-gray-600 text-right">
                              {data.impressions.toLocaleString()}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <span>{data.clicks} clicks</span>
                            <span>CTR: {data.ctr.toFixed(2)}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Performers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-ocean-800 mb-4">Top Campaigns</h2>
                    <div className="space-y-3">
                      {campaignMetrics.slice(0, 5).map((item: any) => (
                        <div key={item.campaign.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{item.campaign.name}</div>
                            <div className="text-sm text-gray-600">{item.campaign.advertiser?.name}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">{item.impressions.toLocaleString()}</div>
                            <div className="text-xs text-gray-500">{item.ctr.toFixed(2)}% CTR</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-ocean-800 mb-4">Top Ad Units</h2>
                    <div className="space-y-3">
                      {zoneMetrics.slice(0, 5).map((item: any) => (
                        <div key={item.zone.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{item.zone.name}</div>
                            <div className="text-sm text-gray-600">{item.zone.dimensions}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">{item.impressions.toLocaleString()}</div>
                            <div className="text-xs text-gray-500">{item.ctr.toFixed(2)}% CTR</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Campaigns Tab */}
            {viewMode === 'campaigns' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-ocean-800 mb-4">Campaign Performance</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-ocean-600">Campaign</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-ocean-600">Advertiser</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Impressions</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Clicks</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">CTR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {campaignMetrics.map((item: any) => (
                        <tr key={item.campaign.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="font-medium text-gray-900">{item.campaign.name}</div>
                            <div className="text-xs text-gray-500">{item.campaign.status}</div>
                          </td>
                          <td className="py-3 px-4 text-gray-700">{item.campaign.advertiser?.name || 'N/A'}</td>
                          <td className="py-3 px-4 text-right font-semibold text-gray-900">
                            {item.impressions.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right text-gray-700">{item.clicks.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">
                            <span className={`font-semibold ${item.ctr > 1 ? 'text-green-600' : item.ctr > 0.5 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {item.ctr.toFixed(2)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Ad Units Tab */}
            {viewMode === 'zones' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-ocean-800 mb-4">Ad Unit Performance</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-ocean-600">Ad Unit</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-ocean-600">Dimensions</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Impressions</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Clicks</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">CTR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {zoneMetrics.map((item: any) => (
                        <tr key={item.zone.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="font-medium text-gray-900">{item.zone.name}</div>
                          </td>
                          <td className="py-3 px-4 text-gray-700">{item.zone.dimensions}</td>
                          <td className="py-3 px-4 text-right font-semibold text-gray-900">
                            {item.impressions.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right text-gray-700">{item.clicks.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">
                            <span className={`font-semibold ${item.ctr > 1 ? 'text-green-600' : item.ctr > 0.5 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {item.ctr.toFixed(2)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Advertisers Tab */}
            {viewMode === 'advertisers' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-ocean-800 mb-4">Advertiser Performance</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-ocean-600">Advertiser</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Campaigns</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Impressions</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">Clicks</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-ocean-600">CTR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {advertiserMetrics.map((item: any) => (
                        <tr key={item.advertiser.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="font-medium text-gray-900">{item.advertiser.name}</div>
                          </td>
                          <td className="py-3 px-4 text-right text-gray-700">{item.campaignCount}</td>
                          <td className="py-3 px-4 text-right font-semibold text-gray-900">
                            {item.impressions.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-right text-gray-700">{item.clicks.toLocaleString()}</td>
                          <td className="py-3 px-4 text-right">
                            <span className={`font-semibold ${item.ctr > 1 ? 'text-green-600' : item.ctr > 0.5 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {item.ctr.toFixed(2)}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
