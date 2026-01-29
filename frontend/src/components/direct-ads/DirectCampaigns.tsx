/**
 * Orders Management (Direct Ad Campaigns)
 * Manage orders and line items
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Plus, Target, Calendar, Loader2, Search, Smartphone } from 'lucide-react';
import { CampaignTable } from './CampaignTable';
import { Button } from '../../shared/components/ui/button';
import { MetricCard } from '../../shared/components/ui/MetricCard';
import { DeviceTargeting } from './targeting/DeviceTargeting';
import { DayTargeting } from './targeting/DayTargeting';
import { KeywordTargeting } from './targeting/KeywordTargeting';
import { GeoTargetingEnhanced } from './targeting/GeoTargetingEnhanced';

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
        deliveryType
        zone {
          id
          name
          dimensions
        }
      }
    }
  }
`;

const ADVERTISERS_QUERY = gql`
  query GetDirectAdvertisersForCampaign($networkId: String!) {
    directAdvertisers(networkId: $networkId, status: ACTIVE) {
      id
      name
    }
  }
`;

const ZONES_QUERY = gql`
  query GetZonesForCampaign($networkId: String!) {
    zones(networkId: $networkId) {
      id
      name
      dimensions
      style
    }
  }
`;

const ASSIGN_ZONES_MUTATION = gql`
  mutation AssignZonesToCampaign($campaignId: ID!, $zoneBookings: [CreateZoneBookingInput!]!) {
    assignZonesToCampaign(campaignId: $campaignId, zoneBookings: $zoneBookings) {
      id
      name
    }
  }
`;

const UPDATE_CAMPAIGN_MUTATION = gql`
  mutation UpdateDirectCampaign($id: ID!, $input: UpdateDirectCampaignInput!) {
    updateDirectCampaign(id: $id, input: $input) {
      id
      name
      status
      startDate
      endDate
      startTime
      endTime
      capType
      capValue
      weight
      targeting {
        geo {
          include {
            type
            value
            name
            radius
          }
          exclude {
            type
            value
            name
            radius
          }
        }
        device {
          types
        }
        schedule {
          daysOfWeek
        }
        keywords {
          include
          exclude
          exclusive
        }
      }
    }
  }
`;

const UPDATE_CAMPAIGN_STATUS_MUTATION = gql`
  mutation UpdateCampaignStatus($id: ID!, $status: DirectCampaignStatus!) {
    updateDirectCampaignStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

const DELETE_CAMPAIGN_MUTATION = gql`
  mutation DeleteDirectCampaign($id: ID!) {
    deleteDirectCampaign(id: $id)
  }
`;

export const DirectCampaigns: React.FC = () => {
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<any>(null);
  const [networkId, setNetworkId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    advertiserId: '',
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    capType: 'IMPRESSIONS',
    capValue: '',
    weight: '5',
    status: 'ACTIVE',
  });
  const [selectedZones, setSelectedZones] = useState<{[zoneId: string]: number}>({});
  const [targeting, setTargeting] = useState<any>({});
  const [activeTab, setActiveTab] = useState<'basic' | 'zones' | 'targeting'>('basic');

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
    fetchPolicy: 'network-only', // Always fetch from network, not cache
    onCompleted: (data) => {
      console.log('Campaigns query completed:', data);
    },
    onError: (error) => {
      console.error('Error fetching campaigns:', error);
    },
  });

  const { data: advertisersData } = useQuery(ADVERTISERS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const { data: zonesData } = useQuery(ZONES_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const [updateCampaign, { loading: updating }] = useMutation(UPDATE_CAMPAIGN_MUTATION, {
    onCompleted: () => {
      setShowEditModal(false);
      setEditingCampaign(null);
      refetch();
    },
    onError: (error) => {
      console.error('Error updating campaign:', error);
      alert(`Error updating campaign: ${error.message}`);
    },
  });

  const [updateCampaignStatus] = useMutation(UPDATE_CAMPAIGN_STATUS_MUTATION, {
    onCompleted: () => {
      refetch();
    },
    onError: (error) => {
      console.error('Error updating campaign status:', error);
      alert(`Error updating campaign status: ${error.message}`);
    },
  });

  const [assignZones] = useMutation(ASSIGN_ZONES_MUTATION, {
    onCompleted: () => {
      setShowEditModal(false);
      setEditingCampaign(null);
      refetch();
    },
    onError: (error) => {
      console.error('Error assigning zones:', error);
      alert(`Error assigning zones: ${error.message}`);
    },
  });

  const [deleteCampaign] = useMutation(DELETE_CAMPAIGN_MUTATION, {
    onCompleted: () => {
      refetch();
    },
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this campaign?')) {
      deleteCampaign({ variables: { id } });
    }
  };

  const handleEdit = (campaign: any) => {
    setEditingCampaign(campaign);
    // Format dates for input fields (YYYY-MM-DD)
    const startDate = campaign.startDate ? new Date(campaign.startDate).toISOString().split('T')[0] : '';
    const endDate = campaign.endDate ? new Date(campaign.endDate).toISOString().split('T')[0] : '';
    
    setFormData({
      name: campaign.name,
      advertiserId: campaign.advertiserId,
      startDate,
      endDate,
      startTime: campaign.startTime || '',
      endTime: campaign.endTime || '',
      capType: campaign.capType,
      capValue: campaign.capValue?.toString() || '',
      weight: campaign.weight?.toString() || '5',
      status: campaign.status || 'ACTIVE',
    });

    // Set selected zones from existing zone bookings
    const zones: {[zoneId: string]: number} = {};
    if (campaign.zoneBookings) {
      campaign.zoneBookings.forEach((booking: any) => {
        zones[booking.zone.id] = booking.allocationPercentage;
      });
    }
    setSelectedZones(zones);

    // Set targeting if it exists
    if (campaign.targeting) {
      try {
        const targetingData = typeof campaign.targeting === 'string' 
          ? JSON.parse(campaign.targeting) 
          : campaign.targeting;
        setTargeting(targetingData);
      } catch (e) {
        console.error('Error parsing targeting:', e);
        setTargeting({});
      }
    } else {
      setTargeting({});
    }

    setActiveTab('basic');
    setShowEditModal(true);
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCampaign) return;
    if (!formData.advertiserId) {
      alert('Please select an advertiser.');
      return;
    }

    const input: any = {
      name: formData.name,
      startDate: formData.startDate,
      endDate: formData.endDate,
      capType: formData.capType,
      weight: parseInt(formData.weight) || 5,
      status: formData.status || 'ACTIVE',
    };

    if (formData.capType !== 'UNLIMITED' && formData.capValue) {
      input.capValue = parseInt(formData.capValue);
    }

    if (formData.startTime) {
      input.startTime = formData.startTime;
    }
    if (formData.endTime) {
      input.endTime = formData.endTime;
    }

    // Add targeting if specified
    if (Object.keys(targeting).length > 0) {
      const processedTargeting = { ...targeting };
      if (processedTargeting.device?.types) {
        processedTargeting.device = {
          ...processedTargeting.device,
          types: processedTargeting.device.types.map((type: string) => 
            type.toUpperCase()
          ),
        };
      }
      input.targeting = processedTargeting;
    }

    updateCampaign({
      variables: {
        id: editingCampaign.id,
        input,
      },
    });

    // Update zones if changed
    const zoneBookings = Object.entries(selectedZones)
      .filter(([_, allocation]) => allocation > 0)
      .map(([zoneId, allocation]) => ({
        campaignId: editingCampaign.id,
        zoneId,
        allocationPercentage: allocation,
        deliveryType: 'EVEN' as const,
      }));

    if (zoneBookings.length > 0) {
      assignZones({
        variables: {
          campaignId: editingCampaign.id,
          zoneBookings,
        },
      });
    }
  };

  const handlePause = (campaignId: string) => {
    updateCampaignStatus({
      variables: { id: campaignId, status: 'PAUSED' },
    });
  };

  const handleResume = (campaignId: string) => {
    updateCampaignStatus({
      variables: { id: campaignId, status: 'ACTIVE' },
    });
  };

  const campaigns = data?.directCampaigns || [];
  const advertisers = advertisersData?.directAdvertisers || [];
  const zones = zonesData?.zones || [];

  const handleZoneToggle = (zoneId: string) => {
    setSelectedZones(prev => {
      const newSelected = { ...prev };
      if (newSelected[zoneId]) {
        delete newSelected[zoneId];
      } else {
        newSelected[zoneId] = 50; // Default 50% allocation
      }
      return newSelected;
    });
  };

  const handleAllocationChange = (zoneId: string, value: number) => {
    setSelectedZones(prev => ({
      ...prev,
      [zoneId]: Math.max(0, Math.min(100, value)), // Clamp between 0-100
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-success-100 text-success-700';
      case 'PAUSED': return 'bg-warning-100 text-warning-700';
      case 'COMPLETED': return 'bg-gray-100 text-gray-700';
      default: return 'bg-ocean-100 text-ocean-700';
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-ocean-800 mb-2">Orders</h1>
            <p className="text-base text-gray-600">Manage orders and line items for direct campaigns</p>
          </div>
          <Button
            onClick={() => navigate('/orders/new')}
            className="flex items-center gap-2 bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
          >
            <Plus size={18} />
            New Order
          </Button>
        </div>

        {/* Campaigns Display */}
        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Loader2 className="text-ocean-600 animate-spin" size={48} />
              </div>
              <p className="text-gray-600">Initializing network...</p>
            </div>
          </div>
        ) : loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Loader2 className="text-ocean-600 animate-spin" size={48} />
              </div>
              <p className="text-gray-600">Loading orders...</p>
            </div>
          </div>
        ) : campaigns.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Target className="text-ocean-600" size={64} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h2>
              <p className="text-gray-600 mb-6">
                Create your first order to start delivering ads to your inventory.
              </p>
              <Button
                onClick={() => navigate('/orders/new')}
                size="lg"
                className="bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
              >
                Create Your First Order
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Overview - Metric cards per METRIC_CARDS_DESIGN_STANDARD */}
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
                title="Total Orders"
                value={campaigns.length}
                format="number"
                color="ocean"
                subtitle="in network"
                tooltipDescription="Total number of orders (campaigns) in this network"
              />
              <MetricCard
                title="Delivering"
                value={campaigns.filter((c: any) => c.status === 'ACTIVE').length}
                format="number"
                color="green"
                subtitle="active now"
                tooltipDescription="Orders currently active and delivering"
              />
              <MetricCard
                title="Paused"
                value={campaigns.filter((c: any) => c.status === 'PAUSED').length}
                format="number"
                color="orange"
                subtitle="temporarily stopped"
                tooltipDescription="Orders that are paused"
              />
              <MetricCard
                title="Draft"
                value={campaigns.filter((c: any) => c.status === 'DRAFT').length}
                format="number"
                color="purple"
                subtitle="not started"
                tooltipDescription="Orders in draft status, not yet delivering"
              />
            </div>

            {/* Order Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {campaigns.map((campaign: any) => (
                <div
                  key={campaign.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Card Header */}
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-ocean-800 mb-1">
                          {campaign.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {campaign.advertiser?.name || 'Unknown Advertiser'}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(campaign.status)}`}>
                        {campaign.status === 'ACTIVE' ? 'DELIVERING' : campaign.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    {/* Date Range */}
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-gray-600">
                        {campaign.startDate ? new Date(campaign.startDate).toLocaleDateString() : 'Invalid'} - {campaign.endDate ? new Date(campaign.endDate).toLocaleDateString() : 'Invalid'}
                      </span>
                    </div>

                    {/* Goal Info */}
                    <div className="flex items-center gap-2 text-sm">
                      <Target size={16} className="text-gray-400" />
                      <span className="text-gray-600">
                        {campaign.capType === 'UNLIMITED' 
                          ? 'Unlimited impressions' 
                          : `Goal: ${campaign.capValue?.toLocaleString() || 0} ${campaign.capType.toLowerCase()}`
                        }
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">Priority: {campaign.weight}</span>
                    </div>

                    {/* Ad Units */}
                    {campaign.zoneBookings && campaign.zoneBookings.length > 0 && (
                      <div>
                        <div className="text-xs font-semibold text-ocean-800 mb-2">TARGETED AD UNITS</div>
                        <div className="flex flex-wrap gap-2">
                          {campaign.zoneBookings.map((booking: any) => (
                            <div
                              key={booking.id}
                              className="px-3 py-1 bg-ocean-50 text-ocean-800 rounded-lg text-xs font-medium"
                            >
                              {booking.zone.name} ({booking.allocationPercentage}%)
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex gap-2">
                    <button
                      onClick={() => handleEdit(campaign)}
                      className="flex-1 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                    {campaign.status === 'ACTIVE' ? (
                      <button
                        onClick={() => handlePause(campaign.id)}
                        className="px-4 py-2 bg-warning-100 text-warning-700 rounded-lg hover:bg-warning-200 transition-colors text-sm font-medium"
                      >
                        Pause
                      </button>
                    ) : campaign.status === 'PAUSED' ? (
                      <button
                        onClick={() => handleResume(campaign.id)}
                        className="px-4 py-2 bg-success-100 text-success-700 rounded-lg hover:bg-success-200 transition-colors text-sm font-medium"
                      >
                        Resume
                      </button>
                    ) : null}
                    <button
                      onClick={() => handleDelete(campaign.id)}
                      className="px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {showEditModal && editingCampaign && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-ocean-800">Edit Order</h2>
                <p className="text-base text-gray-600 mt-1">Update order settings and targeting</p>
              </div>

              <form onSubmit={handleUpdateSubmit} className="p-6 space-y-6">
                {/* Tab Navigation */}
                <div className="flex gap-2 border-b border-gray-200 pb-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab('basic')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === 'basic'
                        ? 'bg-ocean-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Basic Info
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('zones')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === 'zones'
                        ? 'bg-ocean-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Ad Unit Targeting
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('targeting')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === 'targeting'
                        ? 'bg-ocean-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Targeting (Optional)
                  </button>
                </div>

                {/* Basic Info Tab */}
                {activeTab === 'basic' && (
                  <div className="space-y-6">
                    {/* Advertiser Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-ocean-600 mb-2">
                        Advertiser *
                      </label>
                      <select
                        required
                        value={formData.advertiserId}
                        onChange={(e) => setFormData({ ...formData, advertiserId: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                      >
                        <option value="">Select an advertiser</option>
                        {advertisers.map((adv: any) => (
                          <option key={adv.id} value={adv.id}>{adv.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Campaign Name */}
                    <div>
                      <label className="block text-sm font-semibold text-ocean-600 mb-2">
                        Campaign Name *
                      </label>
                      <div className="relative">
                        <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                          placeholder="Summer Sale 2024"
                        />
                      </div>
                    </div>

                    {/* Status Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-ocean-600 mb-2">
                        Status *
                      </label>
                      <select
                        required
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                      >
                        <option value="DRAFT">Draft</option>
                        <option value="ACTIVE">Active</option>
                        <option value="PAUSED">Paused</option>
                      </select>
                    </div>

                    {/* Date Range */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-ocean-600 mb-2">
                          Start Date *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                          <input
                            type="date"
                            required
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-ocean-600 mb-2">
                          End Date *
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                          <input
                            type="date"
                            required
                            value={formData.endDate}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Cap Type & Value */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-ocean-600 mb-2">
                          Cap Type *
                        </label>
                        <select
                          value={formData.capType}
                          onChange={(e) => setFormData({ ...formData, capType: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                        >
                          <option value="IMPRESSIONS">Impressions</option>
                          <option value="CLICKS">Clicks</option>
                          <option value="UNLIMITED">Unlimited</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-ocean-600 mb-2">
                          Cap Value
                        </label>
                        <input
                          type="number"
                          value={formData.capValue}
                          onChange={(e) => setFormData({ ...formData, capValue: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                          placeholder="100000"
                          disabled={formData.capType === 'UNLIMITED'}
                        />
                      </div>
                    </div>

                    {/* Weight */}
                    <div>
                      <label className="block text-sm font-semibold text-ocean-600 mb-2">
                        Weight (Priority)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                        placeholder="5"
                      />
                      <p className="text-xs text-gray-500 mt-1">Higher weight = higher priority (1-100)</p>
                    </div>

                    {/* Time Targeting */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-ocean-600 mb-2">
                          Start Time (Optional)
                        </label>
                        <input
                          type="time"
                          value={formData.startTime}
                          onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">Daily start time (24-hour format)</p>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-ocean-600 mb-2">
                          End Time (Optional)
                        </label>
                        <input
                          type="time"
                          value={formData.endTime}
                          onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">Daily end time (24-hour format)</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Zone Assignment Tab */}
                {activeTab === 'zones' && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-ocean-600 mb-3">
                        Assign to Ad Units (Optional)
                      </label>
                      <p className="text-xs text-gray-500 mb-4">
                        Select which ad units this campaign should appear in and set allocation percentages.
                      </p>
                      
                      {zones.length === 0 ? (
                        <div className="text-center py-6 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-600">No ad units available. Create ad units first.</p>
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                          {zones.map((zone: any) => (
                            <div key={zone.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                              <input
                                type="checkbox"
                                checked={!!selectedZones[zone.id]}
                                onChange={() => handleZoneToggle(zone.id)}
                                className="w-4 h-4 text-ocean-600 rounded focus:ring-2 focus:ring-ocean-500"
                              />
                              <div className="flex-1">
                                <div className="font-medium text-gray-900">{zone.name}</div>
                                <div className="text-xs text-gray-500">{zone.dimensions} • {zone.style}</div>
                              </div>
                              {selectedZones[zone.id] !== undefined && (
                                <div className="flex items-center gap-2">
                                  <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={selectedZones[zone.id]}
                                    onChange={(e) => handleAllocationChange(zone.id, parseInt(e.target.value) || 0)}
                                    className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                                  />
                                  <span className="text-sm text-gray-600">%</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {Object.keys(selectedZones).length > 0 && (
                        <div className="mt-3 p-3 bg-ocean-50 rounded-lg">
                          <p className="text-xs text-ocean-800">
                            <strong>Note:</strong> Total allocation across all zones can exceed 100%. 
                            Each percentage represents how much of that specific ad unit's traffic this campaign gets.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Targeting Tab */}
                {activeTab === 'targeting' && (
                  <div className="space-y-6">
                    <div className="bg-ocean-50 border border-ocean-200 rounded-lg p-4 mb-4">
                      <p className="text-sm text-ocean-800">
                        <strong>Optional:</strong> Add targeting criteria to control when and where your ads appear. 
                        Leave blank to show ads to all users.
                      </p>
                    </div>

                    {/* Geotargeting */}
                    <div className="border-b border-gray-200 pb-6">
                      <h3 className="text-lg font-semibold text-ocean-800 mb-4">📍 Geotargeting</h3>
                      <GeoTargetingEnhanced
                        value={targeting.geo}
                        onChange={(geo) => setTargeting({ ...targeting, geo })}
                      />
                    </div>

                    {/* Device Targeting */}
                    <div className="border-b border-gray-200 pb-6">
                      <h3 className="text-lg font-semibold text-ocean-800 mb-4 flex items-center gap-2">
                        <Smartphone className="text-gray-500" size={20} />
                        Device Targeting
                      </h3>
                      <DeviceTargeting
                        value={targeting.device}
                        onChange={(device) => setTargeting({ ...targeting, device })}
                      />
                    </div>

                    {/* Day Targeting */}
                    <div className="border-b border-gray-200 pb-6">
                      <h3 className="text-lg font-semibold text-ocean-800 mb-4 flex items-center gap-2">
                        <Calendar className="text-gray-500" size={20} />
                        Day Targeting
                      </h3>
                      <DayTargeting
                        value={targeting.schedule}
                        onChange={(schedule) => setTargeting({ ...targeting, schedule })}
                      />
                    </div>

                    {/* Keyword Targeting */}
                    <div>
                      <h3 className="text-lg font-semibold text-ocean-800 mb-4 flex items-center gap-2">
                        <Search className="text-gray-500" size={20} />
                        Keyword Targeting
                      </h3>
                      <KeywordTargeting
                        value={targeting.keywords}
                        onChange={(keywords) => setTargeting({ ...targeting, keywords })}
                      />
                    </div>
                  </div>
                )}
                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <Button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingCampaign(null);
                      setFormData({
                        name: '',
                        advertiserId: '',
                        startDate: '',
                        endDate: '',
                        startTime: '',
                        endTime: '',
                        capType: 'IMPRESSIONS',
                        capValue: '',
                        weight: '5',
                        status: 'ACTIVE',
                      });
                      setSelectedZones({});
                      setTargeting({});
                      setActiveTab('basic');
                    }}
                    disabled={updating}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={updating || advertisers.length === 0}
                    className="flex-1 bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
                  >
                    {updating ? 'Updating...' : 'Update Campaign'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
