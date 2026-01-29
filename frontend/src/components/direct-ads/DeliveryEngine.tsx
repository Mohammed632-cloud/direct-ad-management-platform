/**
 * Delivery Engine Dashboard
 * Monitor and control ad delivery
 */

import React, { useState } from 'react';
import { useQuery, gql } from '@apollo/client';
import { Activity, TrendingUp, Target, AlertTriangle, Check } from 'lucide-react';

const DELIVERY_STATS_QUERY = gql`
  query GetDeliveryStats($networkId: String!) {
    directCampaigns(networkId: $networkId, status: ACTIVE) {
      id
      name
      status
      capType
      capValue
      weight
      startDate
      endDate
      advertiser {
        name
      }
      zoneBookings {
        zone {
          name
        }
        allocationPercentage
      }
      creatives {
        id
        status
      }
    }
    
    zones(networkId: $networkId) {
      id
      name
      dimensions
    }
  }
`;

const METRICS_QUERY = gql`
  query GetTodayMetrics($startDate: String!, $endDate: String!) {
    directMetrics(startDate: $startDate, endDate: $endDate) {
      id
      date
      impressions
      clicks
      ctr
      campaign {
        id
        name
      }
      zone {
        id
        name
      }
    }
  }
`;

export const DeliveryEngine: React.FC = () => {
  const [networkId, setNetworkId] = useState<string | null>(null);

  // Get network ID from localStorage
  React.useEffect(() => {
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
    }
  }, []);

  // Get today's date range
  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  const { data: statsData, loading: statsLoading } = useQuery(DELIVERY_STATS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
    pollInterval: 30000, // Refresh every 30 seconds
  });

  const { data: metricsData, loading: metricsLoading } = useQuery(METRICS_QUERY, {
    variables: {
      startDate: startOfDay.toISOString(),
      endDate: endOfDay.toISOString(),
    },
    pollInterval: 30000, // Refresh every 30 seconds
  });

  const campaigns = statsData?.directCampaigns || [];
  const zones = statsData?.zones || [];
  const metrics = metricsData?.directMetrics || [];

  // Calculate stats
  const activeCampaigns = campaigns.length;
  const totalImpressions = metrics.reduce((sum: number, m: any) => sum + m.impressions, 0);
  const totalClicks = metrics.reduce((sum: number, m: any) => sum + m.clicks, 0);
  const avgCTR = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00';

  // Calculate fill rate (zones with active campaigns / total zones)
  const zonesWithCampaigns = new Set(
    campaigns.flatMap((c: any) => c.zoneBookings.map((zb: any) => zb.zone.name))
  ).size;
  const fillRate = zones.length > 0 ? ((zonesWithCampaigns / zones.length) * 100).toFixed(0) : '0';

  // Group metrics by campaign
  const campaignMetrics = metrics.reduce((acc: any, metric: any) => {
    const campaignId = metric.campaign?.id;
    if (!campaignId) return acc;
    
    if (!acc[campaignId]) {
      acc[campaignId] = {
        name: metric.campaign.name,
        impressions: 0,
        clicks: 0,
      };
    }
    
    acc[campaignId].impressions += metric.impressions;
    acc[campaignId].clicks += metric.clicks;
    
    return acc;
  }, {});

  const topCampaigns = Object.values(campaignMetrics)
    .sort((a: any, b: any) => b.impressions - a.impressions)
    .slice(0, 5);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-ocean-800 mb-2">Delivery Engine</h1>
          <p className="text-base text-gray-600">Monitor and optimize ad delivery performance</p>
        </div>

        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <AlertTriangle className="text-yellow-500" size={48} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Network Not Initialized</h2>
              <p className="text-gray-600 mb-4">
                Please visit the Ad Units page first to initialize your network.
              </p>
              <a 
                href="/units" 
                className="inline-flex items-center px-4 py-2 bg-ocean-600 text-white rounded-md hover:bg-ocean-700 transition-colors"
              >
                Go to Ad Units
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-sm font-medium text-gray-900 mb-3">Active Campaigns</div>
                <div className="text-3xl font-bold text-ocean-600 mb-2 text-center">
                  {statsLoading ? '...' : activeCampaigns}
                </div>
                <div className="text-xs text-gray-600 text-center">Currently delivering</div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-sm font-medium text-gray-900 mb-3">Impressions Today</div>
                <div className="text-3xl font-bold text-success-600 mb-2 text-center">
                  {metricsLoading ? '...' : totalImpressions.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600 text-center">
                  {totalClicks.toLocaleString()} clicks
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-sm font-medium text-gray-900 mb-3">Fill Rate</div>
                <div className="text-3xl font-bold text-purple-600 mb-2 text-center">
                  {statsLoading ? '...' : `${fillRate}%`}
                </div>
                <div className="text-xs text-gray-600 text-center">
                  {zonesWithCampaigns} of {zones.length} zones
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-sm font-medium text-gray-900 mb-3">Avg CTR</div>
                <div className="text-3xl font-bold text-orange-600 mb-2 text-center">
                  {metricsLoading ? '...' : `${avgCTR}%`}
                </div>
                <div className="text-xs text-gray-600 text-center">Click-through rate</div>
              </div>
            </div>

            {/* Active Campaigns */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Active Orders</h2>
              {statsLoading ? (
                <div className="text-center py-8 text-gray-500">Loading...</div>
              ) : campaigns.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No active orders. Create an order to start delivering ads.
                </div>
              ) : (
                <div className="space-y-4">
                  {campaigns.map((campaign: any) => {
                    const hasCreatives = campaign.creatives.filter((c: any) => c.status === 'ACTIVE').length > 0;
                    const hasZones = campaign.zoneBookings.length > 0;
                    const isDelivering = hasCreatives && hasZones;
                    
                    return (
                      <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-secondary-900">{campaign.name}</h3>
                              <span className={`px-2 py-1 text-xs rounded-full flex items-center gap-1 ${
                                isDelivering 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                {isDelivering ? (
                                  <>
                                    <Check className="inline" size={14} />
                                    Delivering
                                  </>
                                ) : (
                                  <>
                                    <AlertTriangle className="inline" size={14} />
                                    Setup Incomplete
                                  </>
                                )}
                              </span>
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                              {campaign.advertiser.name} • Weight: {campaign.weight}
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span>
                                {campaign.creatives.filter((c: any) => c.status === 'ACTIVE').length} creatives
                              </span>
                              <span>
                                {campaign.zoneBookings.length} zones assigned
                              </span>
                              <span>
                                {campaign.capType === 'UNLIMITED' 
                                  ? 'Unlimited' 
                                  : `${campaign.capValue?.toLocaleString()} ${campaign.capType.toLowerCase()}`
                                }
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {!isDelivering && (
                          <div className="mt-3 p-3 bg-yellow-50 rounded-lg text-sm text-yellow-800">
                            {!hasCreatives && (
                              <>
                                <AlertTriangle className="inline mr-1" size={14} />
                                No active creatives.{' '}
                              </>
                            )}
                            {!hasZones && (
                              <>
                                <AlertTriangle className="inline mr-1" size={14} />
                                No ad units assigned.{' '}
                              </>
                            )}
                            This campaign won't deliver until setup is complete.
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Top Performing Campaigns Today */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Top Performing Today</h2>
              {metricsLoading ? (
                <div className="text-center py-8 text-gray-500">Loading...</div>
              ) : topCampaigns.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No delivery data yet today. Ads will appear here once they start serving.
                </div>
              ) : (
                <div className="space-y-3">
                  {topCampaigns.map((campaign: any, index: number) => {
                    const ctr = campaign.impressions > 0 
                      ? ((campaign.clicks / campaign.impressions) * 100).toFixed(2) 
                      : '0.00';
                    
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="font-medium text-secondary-900">{campaign.name}</div>
                          <div className="text-sm text-gray-600">
                            {campaign.impressions.toLocaleString()} impressions • {campaign.clicks} clicks
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-secondary-900">{ctr}%</div>
                          <div className="text-xs text-gray-500">CTR</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
