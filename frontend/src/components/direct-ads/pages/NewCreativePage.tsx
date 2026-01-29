/**
 * New Creative Page
 * Create a new creative (full page, no modal)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Upload, Image as ImageIcon, Video, Code, ArrowLeft } from 'lucide-react';
import { Button } from '../../../shared/components/ui/button';
import { Label } from '../../../shared/components/ui/label';
import { Input } from '../../../shared/components/ui/input';

const CAMPAIGNS_QUERY = gql`
  query GetDirectCampaignsForCreatives($networkId: String!) {
    directCampaigns(networkId: $networkId) {
      id
      name
      status
    }
  }
`;

const CREATE_CREATIVE_MUTATION = gql`
  mutation CreateAdCreative($input: CreateAdCreativeInput!) {
    createAdCreative(input: $input) {
      id
      type
      dimensions
      status
    }
  }
`;

export const NewCreativePage: React.FC = () => {
  const navigate = useNavigate();
  const [networkId] = useState<string | null>(() => localStorage.getItem('defaultNetworkId'));
  const [formData, setFormData] = useState({
    campaignId: '',
    type: 'IMAGE' as 'IMAGE' | 'VIDEO' | 'HTML' | 'SCRIPT',
    dimensions: '300x250',
    clickUrl: '',
    assetUrl: '',
    htmlBlob: '',
    scriptContent: '',
    videoUrl: '',
    posterUrl: '',
    duration: '30',
    autoplay: true,
    muted: true,
    controls: true,
  });

  const { data: campaignsData } = useQuery(CAMPAIGNS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const [createCreative, { loading: creating }] = useMutation(CREATE_CREATIVE_MUTATION, {
    onCompleted: () => {
      navigate('/creatives');
    },
    onError: (error) => {
      console.error('Error creating creative:', error);
      alert(`Error creating creative: ${error.message}`);
    },
  });

  const campaigns = campaignsData?.directCampaigns || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.campaignId) {
      alert('Please select a campaign.');
      return;
    }
    const input: Record<string, unknown> = {
      campaignId: formData.campaignId,
      type: formData.type,
      dimensions: formData.dimensions,
      clickUrl: formData.clickUrl || null,
      status: 'ACTIVE',
    };
    if (formData.type === 'IMAGE') {
      input.assetUrl = formData.assetUrl;
    } else if (formData.type === 'VIDEO') {
      input.videoUrl = formData.videoUrl;
      input.posterUrl = formData.posterUrl || null;
      input.duration = parseInt(formData.duration) || null;
      input.autoplay = formData.autoplay;
      input.muted = formData.muted;
      input.controls = formData.controls;
    } else if (formData.type === 'HTML') {
      input.htmlBlob = formData.htmlBlob;
    } else if (formData.type === 'SCRIPT') {
      input.scriptContent = formData.scriptContent;
    }
    createCreative({ variables: { input } });
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/creatives')}
            className="flex items-center gap-2 text-ocean-600 hover:text-ocean-700 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Creatives
          </Button>
          <h1 className="text-2xl font-semibold text-ocean-800">Upload New Creative</h1>
          <p className="text-sm text-gray-500 mt-1">Add a new creative asset</p>
        </div>

        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <p className="text-gray-600 mb-4">Network not initialized. Please visit Inventory first.</p>
            <Button onClick={() => navigate('/units')} variant="outline">Go to Inventory</Button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="campaign" required>
                  Campaign
                </Label>
                <select
                  id="campaign"
                  required
                  value={formData.campaignId}
                  onChange={(e) => setFormData({ ...formData, campaignId: e.target.value })}
                  className="flex h-10 w-full px-3 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500"
                >
                  <option value="">Select a campaign</option>
                  {campaigns.map((campaign: { id: string; name: string; status: string }) => (
                    <option key={campaign.id} value={campaign.id}>
                      {campaign.name} ({campaign.status})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label required>Creative Type</Label>
                <div className="grid grid-cols-4 gap-3">
                  {(['IMAGE', 'VIDEO', 'HTML', 'SCRIPT'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, type })}
                      className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all ${
                        formData.type === type ? 'border-ocean-600 bg-ocean-50' : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {type === 'IMAGE' && <ImageIcon size={24} />}
                      {(type === 'VIDEO') && <Video size={24} />}
                      {(type === 'HTML' || type === 'SCRIPT') && <Code size={24} />}
                      <span className="text-sm font-medium">{type === 'IMAGE' ? 'Image' : type === 'VIDEO' ? 'Video' : type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dimensions" required>
                  Dimensions
                </Label>
                <Input
                  id="dimensions"
                  type="text"
                  required
                  value={formData.dimensions}
                  onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                  placeholder="Enter dimensions (e.g., 300x250)"
                />
              </div>

              {formData.type === 'IMAGE' && (
                <div className="space-y-2">
                  <Label htmlFor="assetUrl" required>
                    Asset URL
                  </Label>
                  <div className="relative">
                    <Upload className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      id="assetUrl"
                      type="url"
                      required
                      value={formData.assetUrl}
                      onChange={(e) => setFormData({ ...formData, assetUrl: e.target.value })}
                      className="pl-12"
                      placeholder="Enter image URL"
                    />
                  </div>
                </div>
              )}

              {formData.type === 'VIDEO' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="videoUrl" required>
                      Video URL
                    </Label>
                    <div className="relative">
                      <Upload className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <Input
                        id="videoUrl"
                        type="url"
                        required
                        value={formData.videoUrl}
                        onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                        className="pl-12"
                        placeholder="Enter video URL"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">MP4, WebM, or OGG format</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="posterUrl">Poster Image URL</Label>
                    <Input
                      id="posterUrl"
                      type="url"
                      value={formData.posterUrl}
                      onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
                      placeholder="Enter poster image URL"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (seconds)</Label>
                    <Input
                      id="duration"
                      type="number"
                      min={1}
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="Enter duration"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label>Video Settings</Label>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.autoplay}
                        onChange={(e) => setFormData({ ...formData, autoplay: e.target.checked })}
                        className="w-4 h-4 text-ocean-600 rounded focus:ring-2 focus:ring-ocean-500"
                      />
                      <span className="text-sm text-ocean-600">Autoplay</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.muted}
                        onChange={(e) => setFormData({ ...formData, muted: e.target.checked })}
                        className="w-4 h-4 text-ocean-600 rounded focus:ring-2 focus:ring-ocean-500"
                      />
                      <span className="text-sm text-ocean-600">Muted by default</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.controls}
                        onChange={(e) => setFormData({ ...formData, controls: e.target.checked })}
                        className="w-4 h-4 text-ocean-600 rounded focus:ring-2 focus:ring-ocean-500"
                      />
                      <span className="text-sm text-ocean-600">Show controls</span>
                    </div>
                  </div>
                </>
              )}

              {formData.type === 'HTML' && (
                <div className="space-y-2">
                  <Label htmlFor="htmlCode" required>
                    HTML Code
                  </Label>
                  <textarea
                    id="htmlCode"
                    required
                    value={formData.htmlBlob}
                    onChange={(e) => setFormData({ ...formData, htmlBlob: e.target.value })}
                    className="flex w-full px-3 py-2 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500 font-mono"
                    rows={6}
                    placeholder="<div>Your HTML here</div>"
                  />
                </div>
              )}

              {formData.type === 'SCRIPT' && (
                <div className="space-y-2">
                  <Label htmlFor="scriptContent" required>
                    Script Content
                  </Label>
                  <textarea
                    id="scriptContent"
                    required
                    value={formData.scriptContent}
                    onChange={(e) => setFormData({ ...formData, scriptContent: e.target.value })}
                    className="flex w-full px-3 py-2 text-sm border rounded-md focus:outline-none bg-white transition-colors border-gray-300 focus:border-ocean-500 focus:ring-1 focus:ring-ocean-500 font-mono"
                    rows={6}
                    placeholder="<script>Your script here</script>"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="clickUrl">Click URL</Label>
                <Input
                  id="clickUrl"
                  type="url"
                  value={formData.clickUrl}
                  onChange={(e) => setFormData({ ...formData, clickUrl: e.target.value })}
                  placeholder="Enter landing page URL"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" onClick={() => navigate('/creatives')} variant="outline" className="flex-1" disabled={creating}>
                  Cancel
                </Button>
                <Button type="submit" disabled={creating || campaigns.length === 0} className="flex-1 bg-ocean-600 hover:bg-ocean-700 text-white">
                  {creating ? 'Uploading...' : 'Upload Creative'}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
