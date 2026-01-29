/**
 * Direct Ad Advertisers Management
 * Manage advertisers for direct ad placements
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Plus, Building2, Mail, Phone, MapPin, Trash2, Edit, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '../../shared/components/ui/button';

const ADVERTISERS_QUERY = gql`
  query GetDirectAdvertisers($networkId: String!) {
    directAdvertisers(networkId: $networkId) {
      id
      name
      status
      createdAt
    }
  }
`;

const DELETE_ADVERTISER_MUTATION = gql`
  mutation DeleteDirectAdvertiser($id: ID!) {
    deleteDirectAdvertiser(id: $id)
  }
`;

export const DirectAdvertisers: React.FC = () => {
  const navigate = useNavigate();
  const [networkId, setNetworkId] = useState<string | null>(null);

  // Get network ID from localStorage (set by AdZones component)
  React.useEffect(() => {
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
    }
  }, []);

  const { data, loading, refetch } = useQuery(ADVERTISERS_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const [deleteAdvertiser] = useMutation(DELETE_ADVERTISER_MUTATION, {
    onCompleted: () => {
      refetch();
    },
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this advertiser?')) {
      deleteAdvertiser({ variables: { id } });
    }
  };

  const advertisers = data?.directAdvertisers || [];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-ocean-800 mb-2">Advertisers</h1>
            <p className="text-base text-gray-600">Manage advertiser accounts and relationships</p>
          </div>
          <Button
            onClick={() => navigate('/advertisers/new')}
            className="flex items-center gap-2 bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
          >
            <Plus size={18} />
            New Advertiser
          </Button>
        </div>

        {/* Advertisers List */}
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
        ) : loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Loader2 className="text-primary-500 animate-spin" size={48} />
              </div>
              <p className="text-gray-600">Loading advertisers...</p>
            </div>
          </div>
        ) : advertisers.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Building2 className="text-primary-500" size={64} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No Advertisers Yet</h2>
              <p className="text-gray-600 mb-6">
                Create and manage advertisers who purchase direct ad placements on your network.
              </p>
              <Button
                onClick={() => navigate('/advertisers/new')}
                size="lg"
                className="bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
              >
                Create Your First Advertiser
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advertisers.map((advertiser: any) => (
              <div key={advertiser.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-ocean-600 rounded-lg flex items-center justify-center text-white">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{advertiser.name}</h3>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                        advertiser.status === 'ACTIVE' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {advertiser.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {advertiser.createdAt ? (
                    <p className="text-sm text-gray-500">
                      Created: {(() => {
                        try {
                          const date = new Date(parseInt(advertiser.createdAt));
                          return date.toLocaleDateString();
                        } catch {
                          return 'Recently';
                        }
                      })()}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-500">Status: {advertiser.status}</p>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(advertiser.id)}
                    className="flex-1 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                  >
                    <Trash2 size={16} className="inline mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
