/**
 * New Order Page
 * Create a new order/campaign (full page, no modal)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Target, Calendar, ArrowLeft, Smartphone, Search } from 'lucide-react';
import { Button } from '../../../shared/components/ui/button';
import { Label } from '../../../shared/components/ui/label';
import { Input } from '../../../shared/components/ui/input';
import { DeviceTargeting } from '../targeting/DeviceTargeting';
import { DayTargeting } from '../targeting/DayTargeting';
import { KeywordTargeting } from '../targeting/KeywordTargeting';
import { GeoTargetingEnhanced } from '../targeting/GeoTargetingEnhanced';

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

const CREATE_CAMPAIGN_MUTATION = gql`
  mutation CreateDirectCampaign($input: CreateDirectCampaignInput!) {
    createDirectCampaign(input: $input) {
      id
      name
      status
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

export const NewOrderPage: React.FC = () => {
  const navigate = useNavigate();
  const [networkId] = useState<string | null>(() => localStorage.getItem('defaultNetworkId'));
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
  const [selectedZones, setSelectedZones] = useState<Record<string, number>>({});
  const [targeting, setTargeting] = useState<Record<string, unknown>>({});
  const [activeTab, setActiveTab] = useState<'basic' | 'zones' | 'targeting'>('basic');

  const { data: advertisersData } = useQuery(ADVERTISERS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });
  const { data: zonesData } = useQuery(ZONES_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const advertisers = advertisersData?.directAdvertisers || [];
  const zones = zonesData?.zones || [];

  const [createCampaign, { loading: creating }] = useMutation(CREATE_CAMPAIGN_MUTATION, {
    onCompleted: (data) => {
      const campaignId = data?.createDirectCampaign?.id;
      if (campaignId) {
        const zoneBookings = Object.entries(selectedZones)
          .filter(([_, allocation]) => allocation > 0)
          .map(([zoneId, allocation]) => ({
            campaignId,
            zoneId,
            allocationPercentage: allocation,
            deliveryType: 'EVEN' as const,
          }));
        if (zoneBookings.length > 0) {
          assignZones({
            variables: { campaignId, zoneBookings },
          });
        } else {
          navigate('/orders');
        }
      } else {
        navigate('/orders');
      }
    },
    onError: (error) => {
      console.error('Error creating campaign:', error);
      alert(`Error creating campaign: ${error.message}`);
    },
  });

  const [assignZones] = useMutation(ASSIGN_ZONES_MUTATION, {
    onCompleted: () => {
      navigate('/orders');
    },
    onError: (error) => {
      console.error('Error assigning zones:', error);
      alert(`Error assigning zones: ${error.message}`);
    },
  });

  const handleZoneToggle = (zoneId: string) => {
    setSelectedZones((prev) => {
      const next = { ...prev };
      if (next[zoneId] !== undefined) {
        delete next[zoneId];
      } else {
        next[zoneId] = 100;
      }
      return next;
    });
  };

  const handleAllocationChange = (zoneId: string, value: number) => {
    setSelectedZones((prev) => ({ ...prev, [zoneId]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!networkId) {
      alert('Network not initialized. Please visit Inventory first.');
      return;
    }
    if (!formData.advertiserId) {
      alert('Please select an advertiser.');
      return;
    }
    const input: Record<string, unknown> = {
      networkId,
      advertiserId: formData.advertiserId,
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
    if (formData.startTime) input.startTime = formData.startTime;
    if (formData.endTime) input.endTime = formData.endTime;
    if (Object.keys(targeting).length > 0) {
      const processedTargeting = { ...targeting };
      if ((processedTargeting.device as { types?: string[] })?.types) {
        (processedTargeting.device as { types: string[] }).types = (processedTargeting.device as { types: string[] }).types.map((t: string) => t.toUpperCase());
      }
      input.targeting = processedTargeting;
    }
    createCampaign({ variables: { input } });
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/orders')}
            className="flex items-center gap-2 text-ocean-600 hover:text-ocean-700 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Orders
          </Button>
          <h1 className="text-2xl font-semibold text-ocean-800">New Order</h1>
          <p className="text-sm text-gray-500 mt-1">Create a new order with line item settings</p>
        </div>

        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-600 mb-4">Network not initialized. Please visit Inventory first.</p>
            <Button onClick={() => navigate('/units')} variant="outline">Go to Inventory</Button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="flex gap-2 border-b border-gray-200 pb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab('basic')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === 'basic' ? 'bg-ocean-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Basic Info
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('zones')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === 'zones' ? 'bg-ocean-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Ad Unit Targeting
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('targeting')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === 'targeting' ? 'bg-ocean-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Targeting (Optional)
                </button>
              </div>

              {activeTab === 'basic' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="advertiser" required>
                      Advertiser
                    </Label>
                    <select
                      id="advertiser"
                      required
                      value={formData.advertiserId}
                      onChange={(e) => setFormData({ ...formData, advertiserId: e.target.value })}
                      className="flex h-10 w-full px-3 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
                    >
                      <option value="">Select an advertiser</option>
                      {advertisers.map((adv: { id: string; name: string }) => (
                        <option key={adv.id} value={adv.id}>{adv.name}</option>
                      ))}
                    </select>
                    {advertisers.length === 0 && (
                      <p className="text-xs text-red-600 mt-1">No advertisers found. Please create an advertiser first.</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="campaignName" required>
                      Campaign Name
                    </Label>
                    <div className="relative">
                      <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <Input
                        id="campaignName"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="pl-12"
                        placeholder="Enter campaign name"
                        minLength={2}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status" required>
                      Status
                    </Label>
                    <select
                      id="status"
                      required
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="flex h-10 w-full px-3 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="ACTIVE">Active</option>
                      <option value="PAUSED">Paused</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startDate" required>
                        Start Date
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                          id="startDate"
                          type="date"
                          required
                          value={formData.startDate}
                          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                          className="pl-12"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endDate" required>
                        End Date
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                          id="endDate"
                          type="date"
                          required
                          value={formData.endDate}
                          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                          className="pl-12"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="capType" required>
                        Cap Type
                      </Label>
                      <select
                        id="capType"
                        value={formData.capType}
                        onChange={(e) => setFormData({ ...formData, capType: e.target.value })}
                        className="flex h-10 w-full px-3 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
                      >
                        <option value="IMPRESSIONS">Impressions</option>
                        <option value="CLICKS">Clicks</option>
                        <option value="UNLIMITED">Unlimited</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="capValue">Cap Value</Label>
                      <Input
                        id="capValue"
                        type="number"
                        value={formData.capValue}
                        onChange={(e) => setFormData({ ...formData, capValue: e.target.value })}
                        placeholder="Enter cap value"
                        disabled={formData.capType === 'UNLIMITED'}
                        min={0}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (Priority)</Label>
                    <Input
                      id="weight"
                      type="number"
                      min={1}
                      max={100}
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      placeholder="Enter weight (1-100)"
                    />
                    <p className="text-xs text-gray-500 mt-1">Higher weight = higher priority (1-100)</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startTime">Start Time (Optional)</Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={formData.startTime}
                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endTime">End Time (Optional)</Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={formData.endTime}
                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'zones' && (
                <div className="space-y-6">
                  <div>
                    <Label>Assign to Ad Units (Optional)</Label>
                    <p className="text-xs text-gray-500 mt-2 mb-4">Select which ad units this campaign should appear in and set allocation percentages.</p>
                    {zones.length === 0 ? (
                      <div className="text-center py-6 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">No ad units available. Create ad units first.</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-64 overflow-y-auto">
                        {zones.map((zone: { id: string; name: string; dimensions: string; style: string }) => (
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
                                  min={0}
                                  max={100}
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
                  </div>
                </div>
              )}

              {activeTab === 'targeting' && (
                <div className="space-y-6">
                  <div className="bg-ocean-50 border border-ocean-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-ocean-800">
                      <strong>Optional:</strong> Add targeting criteria to control when and where your ads appear. Leave blank to show ads to all users.
                    </p>
                  </div>
                  <div className="border-b border-gray-200 pb-6">
                    <h3 className="text-lg font-semibold text-ocean-800 mb-4">📍 Geotargeting</h3>
                    <GeoTargetingEnhanced
                      value={targeting.geo as { include?: Array<{ type: string; value?: string; name?: string; radius?: number }>; exclude?: Array<{ type: string; value?: string; name?: string; radius?: number }> } | undefined}
                      onChange={(geo) => setTargeting({ ...targeting, geo })}
                    />
                  </div>
                  <div className="border-b border-gray-200 pb-6">
                    <h3 className="text-lg font-semibold text-ocean-800 mb-4 flex items-center gap-2">
                      <Smartphone className="text-gray-500" size={20} />
                      Device Targeting
                    </h3>
                    <DeviceTargeting
                      value={targeting.device as { types: string[] } | undefined}
                      onChange={(device) => setTargeting({ ...targeting, device })}
                    />
                  </div>
                  <div className="border-b border-gray-200 pb-6">
                    <h3 className="text-lg font-semibold text-ocean-800 mb-4 flex items-center gap-2">
                      <Calendar className="text-gray-500" size={20} />
                      Day Targeting
                    </h3>
                    <DayTargeting
                      value={targeting.schedule as { daysOfWeek: number[] } | undefined}
                      onChange={(schedule) => setTargeting({ ...targeting, schedule })}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-ocean-800 mb-4 flex items-center gap-2">
                      <Search className="text-gray-500" size={20} />
                      Keyword Targeting
                    </h3>
                    <KeywordTargeting
                      value={targeting.keywords as { include?: string[]; exclude?: string[]; exclusive?: boolean } | undefined}
                      onChange={(keywords) => setTargeting({ ...targeting, keywords })}
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <Button type="button" onClick={() => navigate('/orders')} variant="outline" className="flex-1" disabled={creating}>
                  Cancel
                </Button>
                <Button type="submit" disabled={creating || advertisers.length === 0} className="flex-1 bg-ocean-600 hover:bg-ocean-700 text-white">
                  {creating ? 'Creating...' : 'Create Order'}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
