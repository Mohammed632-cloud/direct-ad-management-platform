import React from 'react';

interface GeoTarget {
  type: 'COUNTRY' | 'REGION' | 'CITY' | 'ZIP_CODE';
  value: string;
  radius?: number;
  name?: string;
}

interface GeoTargetingProps {
  value?: {
    include?: GeoTarget[];
    exclude?: GeoTarget[];
  };
  onChange: (value: { include?: GeoTarget[]; exclude?: GeoTarget[] }) => void;
}

export function GeoTargeting({ value, onChange }: GeoTargetingProps) {
  const [includeTargets, setIncludeTargets] = React.useState<GeoTarget[]>(
    value?.include || []
  );
  const [excludeTargets, setExcludeTargets] = React.useState<GeoTarget[]>(
    value?.exclude || []
  );
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [isInclude, setIsInclude] = React.useState(true);

  // Form state for adding new target
  const [newTarget, setNewTarget] = React.useState<GeoTarget>({
    type: 'COUNTRY',
    value: '',
    name: '',
  });

  const addTarget = () => {
    if (!newTarget.value) return;

    if (isInclude) {
      const updated = [...includeTargets, newTarget];
      setIncludeTargets(updated);
      onChange({ include: updated, exclude: excludeTargets });
    } else {
      const updated = [...excludeTargets, newTarget];
      setExcludeTargets(updated);
      onChange({ include: includeTargets, exclude: updated });
    }

    // Reset form
    setNewTarget({ type: 'COUNTRY', value: '', name: '' });
    setShowAddModal(false);
  };

  const removeTarget = (index: number, isIncludeList: boolean) => {
    if (isIncludeList) {
      const updated = includeTargets.filter((_, i) => i !== index);
      setIncludeTargets(updated);
      onChange({ include: updated, exclude: excludeTargets });
    } else {
      const updated = excludeTargets.filter((_, i) => i !== index);
      setExcludeTargets(updated);
      onChange({ include: includeTargets, exclude: updated });
    }
  };

  const GeoTargetItem = ({
    target,
    onRemove,
  }: {
    target: GeoTarget;
    onRemove: () => void;
  }) => (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div>
        <span className="font-medium">{target.name || target.value}</span>
        <span className="text-sm text-gray-500 ml-2">
          ({target.type.toLowerCase()})
        </span>
        {target.radius && (
          <span className="text-sm text-gray-500 ml-2">
            within {target.radius} miles
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="text-red-600 hover:text-red-800"
      >
        ✕
      </button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Target Locations
        </label>
        <button
          type="button"
          onClick={() => {
            setIsInclude(true);
            setShowAddModal(true);
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          + Add Location
        </button>
        <div className="mt-3 space-y-2">
          {includeTargets.map((target, idx) => (
            <GeoTargetItem
              key={idx}
              target={target}
              onRemove={() => removeTarget(idx, true)}
            />
          ))}
          {includeTargets.length === 0 && (
            <p className="text-sm text-gray-500">No location targeting</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Exclude Locations
        </label>
        <button
          type="button"
          onClick={() => {
            setIsInclude(false);
            setShowAddModal(true);
          }}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
        >
          + Add Exclusion
        </button>
        <div className="mt-3 space-y-2">
          {excludeTargets.map((target, idx) => (
            <GeoTargetItem
              key={idx}
              target={target}
              onRemove={() => removeTarget(idx, false)}
            />
          ))}
        </div>
      </div>

      {/* Add Target Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">
              {isInclude ? 'Add Target Location' : 'Add Exclusion'}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type
                </label>
                <select
                  value={newTarget.type}
                  onChange={(e) =>
                    setNewTarget({
                      ...newTarget,
                      type: e.target.value as GeoTarget['type'],
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="COUNTRY">Country</option>
                  <option value="REGION">State/Region</option>
                  <option value="CITY">City</option>
                  <option value="ZIP_CODE">Zip Code</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Value
                </label>
                <input
                  type="text"
                  placeholder={
                    newTarget.type === 'COUNTRY'
                      ? 'e.g., US, CA, UK'
                      : newTarget.type === 'REGION'
                      ? 'e.g., NY, CA, TX'
                      : newTarget.type === 'CITY'
                      ? 'e.g., New York, Los Angeles'
                      : 'e.g., 10001, 90210'
                  }
                  value={newTarget.value}
                  onChange={(e) =>
                    setNewTarget({ ...newTarget, value: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Display Name (optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., United States, New York City"
                  value={newTarget.name || ''}
                  onChange={(e) =>
                    setNewTarget({ ...newTarget, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              {(newTarget.type === 'CITY' || newTarget.type === 'ZIP_CODE') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Radius (miles, optional)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g., 25"
                    value={newTarget.radius || ''}
                    onChange={(e) =>
                      setNewTarget({
                        ...newTarget,
                        radius: e.target.value ? parseInt(e.target.value) : undefined,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={addTarget}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  setNewTarget({ type: 'COUNTRY', value: '', name: '' });
                }}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
