/**
 * Ad Units Management
 * Manage ad units (placements) on publisher sites
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Plus, Layout, Ruler, Palette, Code, Copy, Trash2, Edit, AlertTriangle, Loader2, Sparkles, Clipboard, FileText, Settings } from 'lucide-react';
import { Button } from '../../shared/components/ui/button';

const ZONES_QUERY = gql`
  query GetZones($networkId: String!) {
    zones(networkId: $networkId) {
      id
      name
      dimensions
      width
      height
      style
      advertisementCount
      allowDuplicateAds
      concurrentCampaigns
      advertisementLabel
      archived
      rssShuffleEnabled
      customCss
      alias
      createdAt
    }
  }
`;

const VERIFY_NETWORK_QUERY = gql`
  query VerifyNetwork($id: ID!) {
    network(id: $id) {
      id
      name
      domain
    }
  }
`;

const CREATE_NETWORK_MUTATION = gql`
  mutation CreateNetwork($input: CreateNetworkInput!) {
    createNetwork(input: $input) {
      id
      name
      domain
    }
  }
`;

const DELETE_ZONE_MUTATION = gql`
  mutation DeleteZone($id: ID!) {
    deleteZone(id: $id)
  }
`;

export const AdZones: React.FC = () => {
  const navigate = useNavigate();
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState<any>(null);
  const [networkId, setNetworkId] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState<string | null>(null);
  const [isCreatingNetwork, setIsCreatingNetwork] = useState(false);
  const initialNetworkLoadDone = React.useRef(false);

  // Create default network on mount if needed
  const [createNetwork, { data: createNetworkData, error: createNetworkError }] = useMutation(CREATE_NETWORK_MUTATION);

  // Handle network creation success
  React.useEffect(() => {
    if (createNetworkData?.createNetwork) {
      console.log('Network created:', createNetworkData.createNetwork);
      setNetworkId(createNetworkData.createNetwork.id);
      setNetworkError(null);
      setIsCreatingNetwork(false);
      localStorage.setItem('defaultNetworkId', createNetworkData.createNetwork.id);
    }
  }, [createNetworkData]);

  // Handle network creation error
  React.useEffect(() => {
    if (createNetworkError) {
      console.error('Error creating network:', createNetworkError);
      setNetworkError(createNetworkError.message || 'Failed to create network. Please check if the backend server is running.');
      setIsCreatingNetwork(false);
    }
  }, [createNetworkError]);

  const { data: networkData, loading: networkLoading, error: networkVerificationError } = useQuery(VERIFY_NETWORK_QUERY, {
    variables: { id: networkId || '' },
    skip: !networkId,
    errorPolicy: 'all',
  });

  // Handle network verification error: only clear and recreate when server says network not found.
  // When backend is unreachable (Failed to fetch), show error and do NOT clear or retry in a loop.
  React.useEffect(() => {
    if (!networkVerificationError) return;
    const isNetworkUnreachable =
      networkVerificationError.networkError != null ||
      (networkVerificationError.message && networkVerificationError.message.includes('Failed to fetch'));
    if (isNetworkUnreachable) {
      setNetworkError(networkVerificationError.message || 'Failed to fetch. Make sure the backend is running at http://localhost:4000');
      return;
    }
    // GraphQL error (e.g. network not found): clear and allow manual retry
    console.error('Network verification failed:', networkVerificationError);
    localStorage.removeItem('defaultNetworkId');
    setNetworkId(null);
    setNetworkError(null);
  }, [networkVerificationError]);

  // Initialize network once on mount: load from localStorage or try to create once.
  React.useEffect(() => {
    if (initialNetworkLoadDone.current) return;
    initialNetworkLoadDone.current = true;
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
      setNetworkError(null);
      return;
    }
    setIsCreatingNetwork(true);
    setNetworkError(null);
    createNetwork({
      variables: {
        input: {
          name: 'Default Network',
          domain: 'example.com',
        },
      },
    });
  }, []);

  const handleRetryNetworkCreation = () => {
    setNetworkError(null);
    const storedNetworkId = localStorage.getItem('defaultNetworkId');
    if (storedNetworkId) {
      setNetworkId(storedNetworkId);
      return;
    }
    setIsCreatingNetwork(true);
    createNetwork({
      variables: {
        input: {
          name: 'Default Network',
          domain: 'example.com',
        },
      },
    });
  };

  const { data, loading, refetch } = useQuery(ZONES_QUERY, {
    variables: { networkId: networkId || '' },
    skip: !networkId,
  });

  const [deleteZone, { data: deleteZoneData }] = useMutation(DELETE_ZONE_MUTATION);

  // Handle ad unit deletion success
  React.useEffect(() => {
    if (deleteZoneData?.deleteZone) {
      refetch();
    }
  }, [deleteZoneData, refetch]);

  const handleResetNetwork = () => {
    if (confirm('This will create a new network. Are you sure?')) {
      localStorage.removeItem('defaultNetworkId');
      setNetworkId(null);
      createNetwork({
        variables: {
          input: {
            name: 'Default Network',
            domain: 'example.com',
          },
        },
      });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this ad unit?')) {
      deleteZone({ variables: { id } });
    }
  };

  const generateEmbedCode = (zone: any) => {
    const backendUrl = 'http://localhost:4000'; // TODO: Use environment variable
    return `<!-- PROS Ad Unit: ${zone.name} -->
<div id="pros-ad-zone-${zone.id}" 
     data-zone-id="${zone.id}"
     data-dimensions="${zone.dimensions}"
     style="width: ${zone.dimensions.split('x')[0]}px; height: ${zone.dimensions.split('x')[1]}px;">
  <script>
    (function() {
      var zoneId = '${zone.id}';
      var container = document.getElementById('pros-ad-zone-${zone.id}');
      var pageUrl = typeof window !== 'undefined' && window.location ? encodeURIComponent(window.location.href) : '';
      var serveUrl = '${backendUrl}/api/ads/serve?zoneId=' + zoneId + (pageUrl ? '&pageUrl=' + pageUrl : '');
      
      // Fetch ad from server (zoneId required; pageUrl optional for reporting/targeting)
      fetch(serveUrl)
        .then(function(response) {
          if (response.status === 204) {
            // No ads available
            container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#f3f4f6;color:#6b7280;font-size:12px;">No ads available</div>';
            return null;
          }
          if (!response.ok) {
            // Handle HTTP errors
            return response.text().then(function(text) {
              throw new Error('HTTP ' + response.status + ': ' + text);
            });
          }
          return response.json();
        })
        .then(function(ad) {
          if (!ad) return;
          
          // Validate ad response structure
          if (!ad.campaignId || !ad.creative) {
            throw new Error('Invalid ad response: missing campaignId or creative');
          }
          
          // Render the ad based on type
          if (ad.creative.type === 'IMAGE') {
            var link = document.createElement('a');
            link.href = '${backendUrl}/api/ads/track/click?campaignId=' + ad.campaignId + '&zoneId=' + zoneId + '&destination=' + encodeURIComponent(ad.creative.clickUrl || '#');
            link.target = '_blank';
            
            var img = document.createElement('img');
            img.src = ad.creative.assetUrl;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'contain';
            img.onload = function() {
              // Track impression
              var pixel = new Image();
              pixel.src = '${backendUrl}/api/ads/track/impression?campaignId=' + ad.campaignId + '&zoneId=' + zoneId;
            };
            
            link.appendChild(img);
            container.innerHTML = '';
            container.appendChild(link);
          } else if (ad.creative.type === 'VIDEO') {
            var video = document.createElement('video');
            video.src = ad.creative.videoUrl;
            if (ad.creative.posterUrl) video.poster = ad.creative.posterUrl;
            video.controls = ad.creative.controls !== false;
            video.autoplay = ad.creative.autoplay === true;
            video.muted = ad.creative.muted !== false;
            video.playsInline = true;
            video.style.width = '100%';
            video.style.height = '100%';
            video.style.objectFit = 'contain';
            
            // Track video events
            var tracked = { start: false, q25: false, q50: false, q75: false, complete: false };
            
            video.addEventListener('play', function() {
              if (!tracked.start) {
                tracked.start = true;
                fetch('${backendUrl}/api/ads/track/video-start?campaignId=' + ad.campaignId + '&zoneId=' + zoneId);
                // Also track as impression
                var pixel = new Image();
                pixel.src = '${backendUrl}/api/ads/track/impression?campaignId=' + ad.campaignId + '&zoneId=' + zoneId;
              }
            });
            
            video.addEventListener('timeupdate', function() {
              var progress = (video.currentTime / video.duration) * 100;
              if (progress >= 25 && !tracked.q25) {
                tracked.q25 = true;
                fetch('${backendUrl}/api/ads/track/video-quartile?campaignId=' + ad.campaignId + '&zoneId=' + zoneId + '&quartile=25');
              }
              if (progress >= 50 && !tracked.q50) {
                tracked.q50 = true;
                fetch('${backendUrl}/api/ads/track/video-quartile?campaignId=' + ad.campaignId + '&zoneId=' + zoneId + '&quartile=50');
              }
              if (progress >= 75 && !tracked.q75) {
                tracked.q75 = true;
                fetch('${backendUrl}/api/ads/track/video-quartile?campaignId=' + ad.campaignId + '&zoneId=' + zoneId + '&quartile=75');
              }
            });
            
            video.addEventListener('ended', function() {
              if (!tracked.complete) {
                tracked.complete = true;
                fetch('${backendUrl}/api/ads/track/video-complete?campaignId=' + ad.campaignId + '&zoneId=' + zoneId);
              }
            });
            
            // Click tracking overlay
            if (ad.creative.clickUrl) {
              var overlay = document.createElement('div');
              overlay.style.position = 'absolute';
              overlay.style.top = '0';
              overlay.style.left = '0';
              overlay.style.width = '100%';
              overlay.style.height = '100%';
              overlay.style.cursor = 'pointer';
              overlay.onclick = function() {
                window.open('${backendUrl}/api/ads/track/click?campaignId=' + ad.campaignId + '&zoneId=' + zoneId + '&destination=' + encodeURIComponent(ad.creative.clickUrl), '_blank');
              };
              container.style.position = 'relative';
              container.appendChild(overlay);
            }
            
            container.innerHTML = '';
            container.appendChild(video);
          } else if (ad.creative.type === 'HTML') {
            container.innerHTML = ad.creative.htmlBlob;
            // Track impression
            var pixel = new Image();
            pixel.src = '${backendUrl}/api/ads/track/impression?campaignId=' + ad.campaignId + '&zoneId=' + zoneId;
          } else if (ad.creative.type === 'SCRIPT') {
            var script = document.createElement('script');
            script.textContent = ad.creative.scriptContent;
            container.appendChild(script);
            // Track impression
            var pixel = new Image();
            pixel.src = '${backendUrl}/api/ads/track/impression?campaignId=' + ad.campaignId + '&zoneId=' + zoneId;
          }
        })
        .catch(function(error) {
          console.error('Error loading ad:', error);
          var errorMsg = 'Error loading ad';
          if (error.message) {
            errorMsg += ': ' + error.message;
          }
          container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#fee;color:#c00;font-size:12px;padding:10px;text-align:center;">' + errorMsg + '</div>';
        });
    })();
  </script>
</div>`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Embed code copied to clipboard!');
  };

  const zones = data?.zones || [];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-ocean-800 mb-2">Inventory</h1>
            <p className="text-base text-gray-600">Manage ad unit inventory across your properties</p>
          </div>
          <Button
            onClick={() => navigate('/units/new')}
            className="flex items-center gap-2 bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
          >
            <Plus size={18} />
            New Ad Unit
          </Button>
        </div>

        {/* Ad Units List */}
        {!networkId ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              {networkError ? (
                <>
                  <div className="flex justify-center mb-4">
                    <AlertTriangle className="text-yellow-500" size={48} />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Network Initialization Failed</h2>
                  <p className="text-gray-600 mb-4">{networkError}</p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
                    <p className="text-sm font-semibold text-yellow-900 mb-2">Troubleshooting Steps:</p>
                    <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
                      <li>Make sure the backend server is running at http://localhost:4000</li>
                      <li>Check your browser console (F12) for detailed error messages</li>
                      <li>Verify the GraphQL endpoint is accessible</li>
                      <li>Check if there are any CORS or network errors in the browser's Network tab</li>
                    </ul>
                  </div>
                  <button
                    onClick={handleRetryNetworkCreation}
                    disabled={isCreatingNetwork}
                    className="px-6 py-3 bg-ocean-600 text-white rounded-lg font-semibold hover:bg-ocean-700 transition-colors disabled:opacity-50"
                  >
                    {isCreatingNetwork ? 'Creating...' : 'Retry'}
                  </button>
                </>
              ) : (
                <>
                  <div className="flex justify-center mb-4">
                    <Loader2 className="text-ocean-600 animate-spin" size={48} />
                  </div>
                  <p className="text-gray-600">Initializing network...</p>
                </>
              )}
            </div>
          </div>
        ) : loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Loader2 className="text-primary-500 animate-spin" size={48} />
              </div>
              <p className="text-gray-600">Loading ad units...</p>
            </div>
          </div>
        ) : zones.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <Palette className="text-primary-500" size={64} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">No Ad Units Yet</h2>
              <p className="text-gray-600 mb-6">
                Create ad units to define inventory positions where line items can serve ads.
              </p>
              <Button
                onClick={() => navigate('/units/new')}
                size="lg"
                className="bg-gradient-to-r from-ocean-500 to-ocean-600 hover:from-ocean-600 hover:to-ocean-700 text-white"
              >
                Create Your First Ad Unit
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zones.map((zone: any) => (
              <div key={zone.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-ocean-600 rounded-lg flex items-center justify-center text-white">
                      <Layout size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                      <p className="text-sm text-gray-500">{zone.dimensions}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Palette size={16} className="text-gray-400" />
                    <span className="text-gray-600">{zone.style}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      setSelectedZone(zone);
                      setShowEmbedModal(true);
                    }}
                    variant="outline"
                    className="flex-1 flex items-center justify-center gap-2"
                  >
                    <Code size={16} />
                    Get Tag
                  </Button>
                  <Button
                    onClick={() => handleDelete(zone.id)}
                    variant="destructive"
                    size="icon"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Embed Code Modal */}
        {showEmbedModal && selectedZone && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
              {/* Header - Fixed */}
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-ocean-800">Embed Code</h2>
                  <p className="text-base text-gray-600 mt-1">Ad Unit: {selectedZone.name} ({selectedZone.dimensions})</p>
                </div>
                <Button
                  onClick={() => copyToClipboard(generateEmbedCode(selectedZone))}
                  className="flex items-center gap-2"
                >
                  <Copy size={20} />
                  Copy Embed Code
                </Button>
              </div>

              {/* Content - Scrollable */}
              <div className="p-6 space-y-4 overflow-y-auto flex-1">
                <div>
                  <label className="block text-sm font-semibold text-ocean-600 mb-2">
                    Embed Code
                  </label>
                  <div className="relative">
                    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-xs leading-relaxed max-h-96 overflow-y-auto">
                      <code>{generateEmbedCode(selectedZone)}</code>
                    </pre>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                    <Clipboard className="text-blue-600" size={20} />
                    Integration Instructions
                  </h3>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
                    <li>Click the "Copy Embed Code" button above</li>
                    <li>Paste the code into your website HTML where you want the ad to appear</li>
                    <li>The ad unit works on any page of your site; no need to hardcode a website URL</li>
                    <li>The current page URL is sent automatically for reporting and future targeting</li>
                    <li>Ads are served based on campaign targeting and availability</li>
                  </ol>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                    <Sparkles className="text-green-600" size={20} />
                    Features
                  </h3>
                  <ul className="space-y-2 text-sm text-green-800">
                    <li>• Automatic ad selection based on campaign weight and allocation</li>
                    <li>• Built-in impression and click tracking</li>
                    <li>• Supports IMAGE, HTML, and SCRIPT creative types</li>
                    <li>• Graceful fallback when no ads are available</li>
                    <li>• No external dependencies required</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-3 flex items-center gap-2">
                    <Settings className="text-yellow-600" size={20} />
                    Configuration
                  </h3>
                  <div className="space-y-2 text-sm text-yellow-800">
                    <p><strong>Backend URL:</strong> http://localhost:4000</p>
                    <p><strong>Ad Unit ID:</strong> {selectedZone.id}</p>
                    <p><strong>Dimensions:</strong> {selectedZone.dimensions}</p>
                    <p className="text-xs mt-2 text-yellow-700">
                      Note: Update the backend URL in production to point to your live server.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer - Fixed */}
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <Button
                  onClick={() => {
                    setShowEmbedModal(false);
                    setSelectedZone(null);
                  }}
                  className="w-full"
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
