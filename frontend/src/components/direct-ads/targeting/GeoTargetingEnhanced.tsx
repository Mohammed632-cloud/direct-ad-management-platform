import React, { useState, useEffect } from 'react';
import { Search, X, MapPin, Globe } from 'lucide-react';
import {
  searchLocations,
  formatReach,
  Location,
  ALL_LOCATIONS,
} from '../../../data/locations';

interface GeoTarget {
  type: 'COUNTRY' | 'REGION' | 'CITY' | 'ZIP_CODE';
  value: string;
  radius?: number;
  name?: string;
  coordinates?: [number, number];
}

interface GeoTargetingEnhancedProps {
  value?: {
    include?: GeoTarget[];
    exclude?: GeoTarget[];
  };
  onChange: (value: { include?: GeoTarget[]; exclude?: GeoTarget[] }) => void;
}

export function GeoTargetingEnhanced({ value, onChange }: GeoTargetingEnhancedProps) {
  const [includeTargets, setIncludeTargets] = useState<GeoTarget[]>(value?.include || []);
  const [excludeTargets, setExcludeTargets] = useState<GeoTarget[]>(value?.exclude || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Location[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Search locations as user types
  useEffect(() => {
    if (searchQuery.length >= 2) {
      const results = searchLocations(searchQuery, 10);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [searchQuery]);

  const addLocation = (location: Location, isInclude: boolean) => {
    const geoTarget: GeoTarget = {
      type: location.type === 'country' ? 'COUNTRY' : 'CITY',
      value: location.code,
      name: location.name,
      coordinates: location.coordinates,
    };

    if (isInclude) {
      const updated = [...includeTargets, geoTarget];
      setIncludeTargets(updated);
      onChange({ include: updated, exclude: excludeTargets });
    } else {
      const updated = [...excludeTargets, geoTarget];
      setExcludeTargets(updated);
      onChange({ include: includeTargets, exclude: updated });
    }

    setSearchQuery('');
    setShowResults(false);
  };

  const removeTarget = (index: number, isInclude: boolean) => {
    if (isInclude) {
      const updated = includeTargets.filter((_, i) => i !== index);
      setIncludeTargets(updated);
      onChange({ include: updated, exclude: excludeTargets });
    } else {
      const updated = excludeTargets.filter((_, i) => i !== index);
      setExcludeTargets(updated);
      onChange({ include: includeTargets, exclude: updated });
    }
  };

  const totalReach = includeTargets.reduce((sum, target) => {
    const loc = ALL_LOCATIONS.find((l) => l.code === target.value || l.name === target.name);
    return sum + (loc?.reach || 0);
  }, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Panel - Search and Lists */}
      <div className="space-y-4">
        {/* Search Box */}
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for countries, cities, or regions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Search Results Dropdown */}
          {showResults && searchResults.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-96 overflow-y-auto">
              {searchResults.map((location) => (
                <div
                  key={location.id}
                  className="p-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {location.type === 'country' ? (
                          <Globe size={16} className="text-blue-500" />
                        ) : (
                          <MapPin size={16} className="text-green-500" />
                        )}
                        <span className="font-medium">{location.name}</span>
                        <span className="text-xs text-gray-500 capitalize">
                          {location.type}
                        </span>
                      </div>
                      {location.reach && (
                        <div className="text-sm text-gray-500 mt-1">
                          Reach: {formatReach(location.reach)}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => addLocation(location, true)}
                        className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Include
                      </button>
                      <button
                        type="button"
                        onClick={() => addLocation(location, false)}
                        className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Exclude
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Total Reach */}
        {totalReach > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900">Estimated Reach</span>
              <span className="text-2xl font-bold text-blue-600">
                {formatReach(totalReach)}
              </span>
            </div>
            <p className="text-xs text-blue-700 mt-1">
              Based on included locations
            </p>
          </div>
        )}

        {/* Included Locations */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            📍 Target Locations ({includeTargets.length})
          </label>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {includeTargets.length === 0 ? (
              <div className="text-center py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                <Globe size={32} className="mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-500">
                  No locations targeted
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Search and add locations above
                </p>
              </div>
            ) : (
              includeTargets.map((target, idx) => {
                const loc = ALL_LOCATIONS.find(
                  (l) => l.code === target.value || l.name === target.name
                );
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg"
                  >
                    <div className="flex items-center gap-2">
                      {target.type === 'COUNTRY' ? (
                        <Globe size={16} className="text-blue-600" />
                      ) : (
                        <MapPin size={16} className="text-blue-600" />
                      )}
                      <div>
                        <div className="font-medium text-blue-900">{target.name}</div>
                        {loc?.reach && (
                          <div className="text-xs text-blue-600">
                            Reach: {formatReach(loc.reach)}
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeTarget(idx, true)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <X size={18} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Excluded Locations */}
        {excludeTargets.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🚫 Excluded Locations ({excludeTargets.length})
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {excludeTargets.map((target, idx) => {
                const loc = ALL_LOCATIONS.find(
                  (l) => l.code === target.value || l.name === target.name
                );
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <div className="flex items-center gap-2">
                      {target.type === 'COUNTRY' ? (
                        <Globe size={16} className="text-red-600" />
                      ) : (
                        <MapPin size={16} className="text-red-600" />
                      )}
                      <div>
                        <div className="font-medium text-red-900">{target.name}</div>
                        {loc?.reach && (
                          <div className="text-xs text-red-600">
                            Reach: {formatReach(loc.reach)}
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeTarget(idx, false)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - Map Placeholder */}
      <div className="h-[600px] rounded-lg overflow-hidden border border-gray-300 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <div className="mb-6">
            <Globe size={64} className="mx-auto text-blue-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Interactive Map Preview
            </h3>
            <p className="text-gray-600 max-w-md">
              Selected locations will be visualized here with blue markers for included locations and red markers for excluded locations.
            </p>
          </div>

          {/* Location Summary */}
          {(includeTargets.length > 0 || excludeTargets.length > 0) && (
            <div className="bg-white rounded-lg shadow-md p-6 max-w-md w-full">
              <h4 className="font-semibold text-gray-800 mb-4">Location Summary</h4>
              
              {includeTargets.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm font-medium text-gray-700">
                      Included ({includeTargets.length})
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 space-y-1">
                    {includeTargets.slice(0, 3).map((target, idx) => (
                      <div key={idx}>• {target.name}</div>
                    ))}
                    {includeTargets.length > 3 && (
                      <div>• +{includeTargets.length - 3} more</div>
                    )}
                  </div>
                </div>
              )}

              {excludeTargets.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm font-medium text-gray-700">
                      Excluded ({excludeTargets.length})
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 space-y-1">
                    {excludeTargets.slice(0, 3).map((target, idx) => (
                      <div key={idx}>• {target.name}</div>
                    ))}
                    {excludeTargets.length > 3 && (
                      <div>• +{excludeTargets.length - 3} more</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="text-xs text-gray-500 mt-6">
            💡 Map visualization coming soon with interactive features
          </p>
        </div>
      </div>
    </div>
  );
}
