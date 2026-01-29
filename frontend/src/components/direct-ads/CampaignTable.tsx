/**
 * Campaign Table View
 * Broadstreet-style campaign listing with filters and date range
 */

import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import {
  Calendar,
  Filter,
  Download,
  Search,
  ChevronDown,
  ChevronUp,
  Edit,
  Trash2,
  Play,
  Pause,
  BarChart3,
  Eye,
} from 'lucide-react';

const CAMPAIGNS_QUERY = gql`
  query GetDirectCampaigns($networkId: String!) {
    directCampaigns(networkId: $networkId) {
      id
      name
      startDate
      endDate
      status
      capType
      capValue
      weight
      advertiser {
        id
        name
      }
      zoneBookings {
        id
        allocationPercentage
        zone {
          id
          name
        }
      }
      metrics {
        impressions
        clicks
      }
      createdAt
      updatedAt
    }
  }
`;

const UPDATE_CAMPAIGN_STATUS = gql`
  mutation UpdateCampaignStatus($id: ID!, $status: DirectCampaignStatus!) {
    updateDirectCampaignStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

const DELETE_CAMPAIGN = gql`
  mutation DeleteCampaign($id: ID!) {
    deleteDirectCampaign(id: $id)
  }
`;

type SortField = 'name' | 'startDate' | 'endDate' | 'impressions' | 'clicks' | 'ctr' | 'progress';
type SortDirection = 'asc' | 'desc';

interface DateRange {
  start: string;
  end: string;
}

export function CampaignTable() {
  const [networkId, setNetworkId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<DateRange>({
    start: '',
    end: '',
  });
  const [sortField, setSortField] = useState<SortField>('startDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [showFilters, setShowFilters] = useState(false);

  // Helper function to format dates safely
  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'Invalid';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Invalid';
      return date.toLocaleDateString();
    } catch {
      return 'Invalid';
    }
  };

  // Get network ID from localStorage
  React.useEffect(() => {
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
    }
  }, []);

  const { data, loading, refetch } = useQuery(CAMPAIGNS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const [updateStatus] = useMutation(UPDATE_CAMPAIGN_STATUS, {
    onCompleted: () => refetch(),
  });

  const [deleteCampaign] = useMutation(DELETE_CAMPAIGN, {
    onCompleted: () => refetch(),
  });

  // Calculate metrics for each campaign
  const campaigns = useMemo(() => {
    if (!data?.directCampaigns) return [];

    return data.directCampaigns.map((campaign: any) => {
      const totalImpressions = campaign.metrics?.reduce(
        (sum: number, m: any) => sum + (m.impressions || 0),
        0
      ) || 0;
      const totalClicks = campaign.metrics?.reduce(
        (sum: number, m: any) => sum + (m.clicks || 0),
        0
      ) || 0;
      const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

      // Calculate progress
      let progress = 0;
      if (campaign.capType !== 'UNLIMITED' && campaign.capValue) {
        if (campaign.capType === 'IMPRESSIONS') {
          progress = (totalImpressions / campaign.capValue) * 100;
        } else if (campaign.capType === 'CLICKS') {
          progress = (totalClicks / campaign.capValue) * 100;
        }
      }

      // Determine campaign status based on dates
      const now = new Date();
      const start = campaign.startDate ? new Date(campaign.startDate) : null;
      const end = campaign.endDate ? new Date(campaign.endDate) : null;
      let dateStatus = 'active';
      if (start && end) {
        if (now < start) dateStatus = 'upcoming';
        else if (now > end) dateStatus = 'completed';
      }

      return {
        ...campaign,
        totalImpressions,
        totalClicks,
        ctr,
        progress: Math.min(progress, 100),
        dateStatus,
      };
    });
  }, [data]);

  // Filter campaigns
  const filteredCampaigns = useMemo(() => {
    let filtered = [...campaigns];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.advertiser?.name.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((c) => c.status === statusFilter.toUpperCase());
    }

    // Date range filter
      if (dateRange.start) {
        filtered = filtered.filter((c) => {
          if (!c.startDate) return false;
          const start = new Date(c.startDate);
          return !isNaN(start.getTime()) && start >= new Date(dateRange.start);
        });
      }
      if (dateRange.end) {
        filtered = filtered.filter((c) => {
          if (!c.endDate) return false;
          const end = new Date(c.endDate);
          return !isNaN(end.getTime()) && end <= new Date(dateRange.end);
        });
      }

    // Sort
    filtered.sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];

      if (sortField === 'startDate' || sortField === 'endDate') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }

      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  }, [campaigns, searchQuery, statusFilter, dateRange, sortField, sortDirection]);

  // Group campaigns by status
  const campaignGroups = useMemo(() => {
    const upcoming = filteredCampaigns.filter((c) => c.dateStatus === 'upcoming');
    const active = filteredCampaigns.filter((c) => c.dateStatus === 'active');
    const completed = filteredCampaigns.filter((c) => c.dateStatus === 'completed');

    return { upcoming, active, completed };
  }, [filteredCampaigns]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleStatusChange = (campaignId: string, newStatus: string) => {
    updateStatus({
      variables: { id: campaignId, status: newStatus },
    });
  };

  const handleDelete = (campaignId: string, campaignName: string) => {
    if (confirm(`Are you sure you want to delete "${campaignName}"?`)) {
      deleteCampaign({ variables: { id: campaignId } });
    }
  };

  const exportToCSV = () => {
    const headers = [
      'Campaign',
      'Advertiser',
      'Start Date',
      'End Date',
      'Status',
      'Cap',
      'Weight',
      'Impressions',
      'Clicks',
      'CTR',
      'Progress',
    ];

    const rows = filteredCampaigns.map((c) => [
      c.name,
      c.advertiser?.name || '',
      formatDate(c.startDate),
      formatDate(c.endDate),
      c.status,
      c.capType === 'UNLIMITED' ? 'Unlimited' : `${c.capValue} ${c.capType}`,
      c.weight,
      c.totalImpressions,
      c.totalClicks,
      c.ctr.toFixed(2) + '%',
      c.progress.toFixed(1) + '%',
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `campaigns-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp size={16} className="inline" />
    ) : (
      <ChevronDown size={16} className="inline" />
    );
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const colors: Record<string, string> = {
      ACTIVE: 'bg-green-100 text-green-800',
      PAUSED: 'bg-yellow-100 text-yellow-800',
      DRAFT: 'bg-gray-100 text-gray-800',
      COMPLETED: 'bg-blue-100 text-blue-800',
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  if (!networkId) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Please select a network first</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaign Status Report</h1>
          <p className="text-sm text-gray-600 mt-1">
            See how your campaigns have performed on or between a start and end date
          </p>
        </div>
        <button
          onClick={exportToCSV}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <Download size={18} />
          Download as CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Date Range */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex-1 relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <button
                onClick={() => setDateRange({ start: '', end: '' })}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Go
              </button>
            </div>
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Filter..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="draft">Draft</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Campaign Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('name')}
                >
                  Campaign <SortIcon field="name" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Advertiser
                </th>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('startDate')}
                >
                  Start Date <SortIcon field="startDate" />
                </th>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('endDate')}
                >
                  End Date <SortIcon field="endDate" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Cap
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Weight
                </th>
                <th
                  className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('impressions')}
                >
                  Impressions <SortIcon field="impressions" />
                </th>
                <th
                  className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('clicks')}
                >
                  Clicks <SortIcon field="clicks" />
                </th>
                <th
                  className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('ctr')}
                >
                  CTR <SortIcon field="ctr" />
                </th>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('progress')}
                >
                  Progress <SortIcon field="progress" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={12} className="px-4 py-8 text-center text-gray-500">
                    Loading orders...
                  </td>
                </tr>
              ) : filteredCampaigns.length === 0 ? (
                <tr>
                  <td colSpan={12} className="px-4 py-8 text-center text-gray-500">
                    No campaigns found
                  </td>
                </tr>
              ) : (
                filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{campaign.name}</div>
                      <div className="text-xs text-gray-500">
                        {campaign.zoneBookings?.length || 0} zones
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {campaign.advertiser?.name || '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {formatDate(campaign.startDate)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {formatDate(campaign.endDate)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {campaign.capType === 'UNLIMITED'
                        ? 'Unlimited'
                        : `${campaign.capValue?.toLocaleString()} ${campaign.capType.toLowerCase()}`}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{campaign.weight}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 text-right">
                      {campaign.totalImpressions.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 text-right">
                      {campaign.totalClicks.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 text-right">
                      {campaign.ctr.toFixed(2)}%
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${campaign.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-600 w-12 text-right">
                          {campaign.progress.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={campaign.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {campaign.status === 'ACTIVE' ? (
                          <button
                            onClick={() => handleStatusChange(campaign.id, 'PAUSED')}
                            className="p-1 text-yellow-600 hover:bg-yellow-50 rounded"
                            title="Pause"
                          >
                            <Pause size={16} />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(campaign.id, 'ACTIVE')}
                            className="p-1 text-green-600 hover:bg-green-50 rounded"
                            title="Activate"
                          >
                            <Play size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(campaign.id, campaign.name)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Campaign Groups Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">
            Upcoming Campaign Expirations
          </h3>
          {campaignGroups.upcoming.length === 0 ? (
            <p className="text-sm text-blue-700 italic">No Upcoming Campaign Expirations</p>
          ) : (
            <div className="space-y-2">
              {campaignGroups.upcoming.slice(0, 3).map((c) => (
                <div key={c.id} className="text-sm text-blue-800">
                  • {c.name} - {formatDate(c.startDate)}
                </div>
              ))}
              {campaignGroups.upcoming.length > 3 && (
                <div className="text-sm text-blue-700">
                  +{campaignGroups.upcoming.length - 3} more
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-green-900 mb-2">Active Campaigns</h3>
          <div className="text-3xl font-bold text-green-600">
            {campaignGroups.active.length}
          </div>
          <p className="text-sm text-green-700 mt-1">Currently running</p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            Recent Campaign Expirations
          </h3>
          {campaignGroups.completed.length === 0 ? (
            <p className="text-sm text-gray-700 italic">No Recent Campaign Expirations</p>
          ) : (
            <div className="space-y-2">
              {campaignGroups.completed.slice(0, 3).map((c) => (
                <div key={c.id} className="text-sm text-gray-800">
                  • {c.name} - {formatDate(c.endDate)}
                </div>
              ))}
              {campaignGroups.completed.length > 3 && (
                <div className="text-sm text-gray-700">
                  +{campaignGroups.completed.length - 3} more
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
