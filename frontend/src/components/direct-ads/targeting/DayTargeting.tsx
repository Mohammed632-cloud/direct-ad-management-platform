import React from 'react';

interface DayTargetingProps {
  value?: {
    daysOfWeek: number[];
  };
  onChange: (value: { daysOfWeek: number[] }) => void;
}

export function DayTargeting({ value, onChange }: DayTargetingProps) {
  const [selectedDays, setSelectedDays] = React.useState<number[]>(
    value?.daysOfWeek || []
  );

  const days = [
    { index: 0, label: 'Sun', full: 'Sunday' },
    { index: 1, label: 'Mon', full: 'Monday' },
    { index: 2, label: 'Tue', full: 'Tuesday' },
    { index: 3, label: 'Wed', full: 'Wednesday' },
    { index: 4, label: 'Thu', full: 'Thursday' },
    { index: 5, label: 'Fri', full: 'Friday' },
    { index: 6, label: 'Sat', full: 'Saturday' },
  ];

  const toggleDay = (dayIndex: number) => {
    const updated = selectedDays.includes(dayIndex)
      ? selectedDays.filter((d) => d !== dayIndex)
      : [...selectedDays, dayIndex].sort();

    setSelectedDays(updated);
    onChange({ daysOfWeek: updated });
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Target Days of Week
      </label>
      <div className="flex gap-2">
        {days.map((day) => (
          <button
            key={day.index}
            type="button"
            onClick={() => toggleDay(day.index)}
            title={day.full}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedDays.includes(day.index)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {day.label}
          </button>
        ))}
      </div>
      {selectedDays.length === 0 && (
        <p className="text-sm text-gray-500">
          No day targeting (ads will show every day)
        </p>
      )}
    </div>
  );
}
