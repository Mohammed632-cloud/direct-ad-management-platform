/**
 * New Advertiser Page
 * Create a new advertiser (full page, no modal)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, gql } from '@apollo/client';
import { Building2, Mail, Phone, ArrowLeft } from 'lucide-react';
import { Button } from '../../../shared/components/ui/button';
import { Label } from '../../../shared/components/ui/label';
import { Input } from '../../../shared/components/ui/input';

const CREATE_ADVERTISER_MUTATION = gql`
  mutation CreateDirectAdvertiser($input: CreateDirectAdvertiserInput!) {
    createDirectAdvertiser(input: $input) {
      id
      name
      status
    }
  }
`;

export const NewAdvertiserPage: React.FC = () => {
  const navigate = useNavigate();
  const [networkId] = useState<string | null>(() => localStorage.getItem('defaultNetworkId'));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    address: '',
  });

  const [createAdvertiser, { loading: creating }] = useMutation(CREATE_ADVERTISER_MUTATION, {
    onCompleted: () => {
      navigate('/advertisers');
    },
    onError: (error) => {
      console.error('Error creating advertiser:', error);
      const isNetworkError =
        error.networkError != null ||
        (error.message && error.message.toLowerCase().includes('failed to fetch'));
      const message = isNetworkError
        ? 'Could not reach the server. Make sure the backend is running at http://localhost:4000.'
        : error.message;
      alert(`Error creating advertiser: ${message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!networkId) {
      alert('Network not initialized. Please visit Inventory first.');
      return;
    }
    createAdvertiser({
      variables: {
        input: {
          networkId,
          name: formData.name,
          status: 'ACTIVE',
          createdBy: 'current-user',
        },
      },
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/advertisers')}
            className="flex items-center gap-2 text-ocean-600 hover:text-ocean-700 mb-4"
          >
            <ArrowLeft size={18} />
            Back to Advertisers
          </Button>
          <h1 className="text-2xl font-semibold text-ocean-800">Create New Advertiser</h1>
          <p className="text-sm text-gray-500 mt-1">Add a new advertiser to your direct ad network</p>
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
                <Label htmlFor="name" required>
                  Company Name
                </Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-12"
                    placeholder="Enter company name"
                    minLength={2}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-12"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="pl-12"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="Enter website URL"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" onClick={() => navigate('/advertisers')} variant="outline" className="flex-1" disabled={creating}>
                  Cancel
                </Button>
                <Button type="submit" disabled={creating} className="flex-1 bg-ocean-600 hover:bg-ocean-700 text-white">
                  {creating ? 'Creating...' : 'Create Advertiser'}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
