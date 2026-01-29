import React from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

interface DeviceTargetingProps {
  value?: {
    types: string[];
  };
  onChange: (value: { types: string[] }) => void;
}

export function DeviceTargeting({ value, onChange }: DeviceTargetingProps) {
  const [selectedDevices, setSelectedDevices] = React.useState<string[]>(
    value?.types || []
  );

  const toggleDevice = (device: string) => {
    const updated = selectedDevices.includes(device)
      ? selectedDevices.filter((d) => d !== device)
      : [...selectedDevices, device];

    setSelectedDevices(updated);
    onChange({ types: updated });
  };

  const devices = [
    { value: 'DESKTOP', label: 'Desktop', icon: Monitor },
    { value: 'MOBILE', label: 'Mobile', icon: Smartphone },
    { value: 'TABLET', label: 'Tablet', icon: Tablet },
  ];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Target Devices
      </label>
      <div className="flex gap-3">
        {devices.map((device) => (
          <label
            key={device.value}
            className={`flex items-center gap-2 px-4 py-3 border rounded-lg cursor-pointer transition-colors ${
              selectedDevices.includes(device.value)
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input
              type="checkbox"
              checked={selectedDevices.includes(device.value)}
              onChange={() => toggleDevice(device.value)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            {React.createElement(device.icon, { size: 20, className: selectedDevices.includes(device.value) ? 'text-blue-600' : 'text-gray-500' })}
            <span className="font-medium">{device.label}</span>
          </label>
        ))}
      </div>
      {selectedDevices.length === 0 && (
        <p className="text-sm text-gray-500">
          No device targeting (ads will show on all devices)
        </p>
      )}
    </div>
  );
}
