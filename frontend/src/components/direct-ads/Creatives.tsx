/**
 * Ad Creatives Management
 * Manage creative assets for direct ad campaigns
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Plus, Upload, Image as ImageIcon, Video, Code, Trash2, ExternalLink, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '../../shared/components/ui/button';

const CAMPAIGNS_QUERY = gql`
  query GetDirectCampaignsForCreatives($networkId: String!) {
    directCampaigns(networkId: $networkId) {
      id
      name
      status
    }
  }
`;

const CREATIVES_QUERY = gql`
  query GetAdCreatives($campaignId: String!) {
    adCreatives(campaignId: $campaignId) {
      id
      type
      dimensions
      clickUrl
      assetUrl
      htmlBlob
      scriptContent
      videoUrl
      posterUrl
      duration
      autoplay
      muted
      controls
      status
      createdAt
    }
  }
`;

const DELETE_CREATIVE_MUTATION = gql`
  mutation DeleteAdCreative($id: ID!) {
    deleteAdCreative(id: $id)
  }
`;

export const Creatives: React.FC = () => {
  const navigate = useNavigate();
  const [networkId, setNetworkId] = useState<string | null>(null);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('');

  // Get network ID from localStorage
  React.useEffect(() => {
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
    }
  }, []);

  const { data: campaignsData } = useQuery(CAMPAIGNS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const { data: creativesData, loading, refetch } = useQuery(CREATIVES_QUERY, {
    variables: { campaignId: selectedCampaignId },
    skip: !selectedCampaignId,
    fetchPolicy: 'network-only',
  });

  const [deleteCreative] = useMutation(DELETE_CREATIVE_MUTATION, {
    onCompleted: () => {
      refetch();
    },
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this creative?')) {
      deleteCreative({ variables: { id } });
    }
  };

  const campaigns = campaignsData?.directCampaigns || [];
  const creatives = creativesData?.adCreatives || [];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'IMAGE': return <ImageIcon size={20} />;
      case 'HTML': return <Code size={20} />;
      case 'SCRIPT': return <Code size={20} />;
      default: return <ImageIcon size={20} />;
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-ocean-800 mb-2">Creatives</h1>
            <p className="text-base text-gray-600">Manage creative assets for your orders</p>
          </div>
          <Button
            onClick={() => navigate('/creatives/new')}
            className="flex items-center gap-2 bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
          >
            <Plus size={18} />
            Upload Creative
          </Button>
        </div>

        {/* Campaign Selector */}
        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <AlertTriangle className="text-yellow-500" size={48} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Network Not Initialized</h2>
              <p className="text-gray-600 mb-6">
                Please visit the Ad Units page first to initialize your network.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-ocean-600 mb-2">
                Select Campaign to View Creatives
              </label>
              <select
                value={selectedCampaignId}
                onChange={(e) => setSelectedCampaignId(e.target.value)}
                className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">-- Select a campaign --</option>
                {campaigns.map((campaign: any) => (
                  <option key={campaign.id} value={campaign.id}>
                    {campaign.name} ({campaign.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Creatives List */}
            {!selectedCampaignId ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center py-12">
                  <div className="flex justify-center mb-4">
                    <ImageIcon className="text-primary-500" size={64} />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Select a Campaign</h2>
                  <p className="text-gray-600">
                    Choose a campaign from the dropdown above to view and manage its creatives.
                  </p>
                </div>
              </div>
            ) : loading ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center py-12">
                  <div className="flex justify-center mb-4">
                    <Loader2 className="text-primary-500 animate-spin" size={48} />
                  </div>
                  <p className="text-gray-600">Loading creatives...</p>
                </div>
              </div>
            ) : creatives.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                <div className="text-center py-12">
                  <div className="flex justify-center mb-4">
                    <ImageIcon className="text-primary-500" size={64} />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">No Creatives Yet</h2>
                  <p className="text-gray-600 mb-6">
                    Upload and manage images, videos, and HTML5 creatives for this campaign.
                  </p>
                  <Button
                    onClick={() => navigate('/creatives/new')}
                    size="lg"
                    className="bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
                  >
                    Upload Your First Creative
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {creatives.map((creative: any) => (
                  <div key={creative.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(creative.type)}
                        <span className="font-semibold text-gray-900">{creative.type}</span>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        creative.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {creative.status}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="text-sm">
                        <span className="text-gray-500">Dimensions:</span>
                        <span className="ml-2 text-gray-900 font-medium">{creative.dimensions}</span>
                      </div>
                      {creative.clickUrl && (
                        <div className="text-sm">
                          <span className="text-gray-500">Click URL:</span>
                          <a
                            href={creative.clickUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-blue-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink size={12} />
                            Link
                          </a>
                        </div>
                      )}
                      {creative.assetUrl && (
                        <div className="text-sm">
                          <span className="text-gray-500">Asset:</span>
                          <a
                            href={creative.assetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-blue-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink size={12} />
                            View
                          </a>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleDelete(creative.id)}
                      className="w-full px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                    >
                      <Trash2 size={16} className="inline mr-2" />
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};
