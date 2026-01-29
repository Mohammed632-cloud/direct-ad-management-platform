/**
 * New Ad Unit Page
 * Create a new ad unit (full page, no modal)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, gql } from '@apollo/client';
import { Layout, Palette, Ruler, ArrowLeft } from 'lucide-react';
import { Button } from '../../../shared/components/ui/button';
import { Label } from '../../../shared/components/ui/label';
import { Input } from '../../../shared/components/ui/input';

const VERIFY_NETWORK_QUERY = gql`
  query VerifyNetwork($id: ID!) {
    network(id: $id) {
      id
      name
      domain
    }
  }
`;

const CREATE_ZONE_MUTATION = gql`
  mutation CreateZone($input: CreateZoneInput!) {
    createZone(input: $input) {
      id
      name
      dimensions
      width
      height
      style
    }
  }
`;

const commonSizes = [
  '300x250', '728x90', '160x600', '300x600', '320x50', '970x250', '336x280', '468x60'
];

export const NewAdUnitPage: React.FC = () => {
  const navigate = useNavigate();
  const [networkId] = useState<string | null>(() => localStorage.getItem('defaultNetworkId'));

  const [formData, setFormData] = useState({
    name: '',
    dimensions: '300x250',
    width: 300,
    height: 250,
    style: 'STANDARD',
    advertisementCount: 1,
    allowDuplicateAds: false,
    concurrentCampaigns: null as number | null,
    advertisementLabel: '',
    archived: false,
    rssShuffleEnabled: false,
    customCss: '',
    alias: '',
  });

  useQuery(VERIFY_NETWORK_QUERY, {
    variables: { id: networkId || '' },
    skip: !networkId,
  });

  const [createZone, { loading: creating, error: createZoneError }] = useMutation(CREATE_ZONE_MUTATION, {
    onCompleted: () => {
      navigate('/units');
    },
    onError: (err) => {
      console.error('Error creating ad unit:', err);
      alert(`Error creating ad unit: ${err.message}`);
    },
  });

  React.useEffect(() => {
    if (createZoneError) {
      alert(`Error creating ad unit: ${createZoneError.message}`);
    }
  }, [createZoneError]);

  const handleDimensionChange = (dimensions: string) => {
    const [width, height] = dimensions.split('x').map(Number);
    setFormData((prev) => ({ ...prev, dimensions, width, height }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!networkId) {
      alert('Network not initialized. Please go to Inventory first.');
      return;
    }
    const input: Record<string, unknown> = {
      networkId,
      name: formData.name,
      dimensions: formData.dimensions,
      style: formData.style,
      advertisementCount: formData.advertisementCount,
      allowDuplicateAds: formData.allowDuplicateAds,
      archived: formData.archived,
      rssShuffleEnabled: formData.rssShuffleEnabled,
    };
    if (formData.width) input.width = formData.width;
    if (formData.height) input.height = formData.height;
    if (formData.concurrentCampaigns !== null) input.concurrentCampaigns = formData.concurrentCampaigns;
    if (formData.advertisementLabel) input.advertisementLabel = formData.advertisementLabel;
    if (formData.customCss) input.customCss = formData.customCss;
    if (formData.alias) input.alias = formData.alias;
    createZone({ variables: { input } });
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/units')}
            className="flex items-center gap-2 text-ocean-600 hover:text-ocean-700 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Inventory
          </Button>
          <h1 className="text-2xl font-semibold text-ocean-800">New Ad Unit</h1>
          <p className="text-sm text-gray-500 mt-1">Create an ad unit to define where ads can appear on your site</p>
        </div>

        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-600 mb-4">Network not initialized. Please visit Inventory first.</p>
            <Button onClick={() => navigate('/units')} variant="outline">Go to Inventory</Button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-ocean-800 border-b pb-2">Settings</h2>
                <div className="space-y-2">
                  <Label htmlFor="adUnitName" required>
                    Name
                  </Label>
                  <div className="relative">
                    <Layout className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="adUnitName"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-12"
                      placeholder="Enter ad unit name"
                      minLength={2}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Unique identifier for this ad unit</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adCount">Number of Ads</Label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, advertisementCount: Math.max(1, formData.advertisementCount - 1) })}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                    >−</button>
                    <Input
                      id="adCount"
                      type="number"
                      min={1}
                      value={formData.advertisementCount}
                      onChange={(e) => setFormData({ ...formData, advertisementCount: parseInt(e.target.value) || 1 })}
                      className="w-20 text-center"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, advertisementCount: formData.advertisementCount + 1 })}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50"
                    >+</button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Maximum number of creatives that can serve in this ad unit</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adLabel">Label (Optional)</Label>
                  <Input
                    id="adLabel"
                    type="text"
                    value={formData.advertisementLabel}
                    onChange={(e) => setFormData({ ...formData, advertisementLabel: e.target.value })}
                    placeholder="Enter label text"
                  />
                  <p className="text-xs text-gray-500 mt-1">Disclosure text displayed with ads (e.g., &quot;Advertisement&quot;, &quot;Sponsored&quot;)</p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h2 className="text-lg font-semibold text-ocean-800">Ad Unit Type</h2>
                <div className="space-y-2">
                  <Label htmlFor="adType">Type</Label>
                  <div className="relative">
                    <Palette className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      id="adType"
                      value={formData.style}
                      onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                      className="flex h-10 w-full pl-12 pr-4 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
                    >
                      <option value="STANDARD">Banner</option>
                      <option value="STICKY">Anchor (Sticky)</option>
                      <option value="INTERSTITIAL">Interstitial</option>
                      <option value="NATIVE">Native</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <h2 className="text-lg font-semibold text-ocean-800">Size</h2>
                <div className="space-y-2">
                  <Label htmlFor="adSize" required>
                    Size
                  </Label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <select
                      id="adSize"
                      value={formData.dimensions}
                      onChange={(e) => handleDimensionChange(e.target.value)}
                      className="flex h-10 w-full pl-12 pr-4 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
                    >
                      {commonSizes.map((size) => (
                        <option key={size} value={size}>{size}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="width">Width (px)</Label>
                    <Input
                      id="width"
                      type="number"
                      value={formData.width || ''}
                      onChange={(e) => {
                        const width = parseInt(e.target.value) || 0;
                        setFormData((prev) => ({
                          ...prev,
                          width,
                          dimensions: width && prev.height ? `${width}x${prev.height}` : prev.dimensions,
                        }));
                      }}
                      placeholder="Enter width"
                      min={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (px)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={formData.height || ''}
                      onChange={(e) => {
                        const height = parseInt(e.target.value) || 0;
                        setFormData((prev) => ({
                          ...prev,
                          height,
                          dimensions: prev.width && height ? `${prev.width}x${height}` : prev.dimensions,
                        }));
                      }}
                      placeholder="Enter height"
                      min={1}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button type="button" onClick={() => navigate('/units')} variant="outline" className="flex-1" disabled={creating}>
                  Cancel
                </Button>
                <Button type="submit" disabled={creating} className="flex-1 bg-ocean-600 hover:bg-ocean-700 text-white">
                  {creating ? 'Creating...' : 'Create Ad Unit'}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
