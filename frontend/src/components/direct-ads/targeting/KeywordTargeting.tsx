import React from 'react';

interface KeywordTargetingProps {
  value?: {
    include?: string[];
    exclude?: string[];
    exclusive?: boolean;
  };
  onChange: (value: {
    include?: string[];
    exclude?: string[];
    exclusive?: boolean;
  }) => void;
}

export function KeywordTargeting({ value, onChange }: KeywordTargetingProps) {
  const [includeKeywords, setIncludeKeywords] = React.useState<string>(
    value?.include?.join(', ') || ''
  );
  const [excludeKeywords, setExcludeKeywords] = React.useState<string>(
    value?.exclude?.join(', ') || ''
  );
  const [exclusive, setExclusive] = React.useState(value?.exclusive || false);

  const handleIncludeChange = (text: string) => {
    setIncludeKeywords(text);
    const keywords = text
      .split(',')
      .map((k) => k.trim())
      .filter((k) => k.length > 0);
    onChange({
      include: keywords.length > 0 ? keywords : undefined,
      exclude: value?.exclude,
      exclusive,
    });
  };

  const handleExcludeChange = (text: string) => {
    setExcludeKeywords(text);
    const keywords = text
      .split(',')
      .map((k) => k.trim())
      .filter((k) => k.length > 0);
    onChange({
      include: value?.include,
      exclude: keywords.length > 0 ? keywords : undefined,
      exclusive,
    });
  };

  const handleExclusiveChange = (checked: boolean) => {
    setExclusive(checked);
    onChange({
      include: value?.include,
      exclude: value?.exclude,
      exclusive: checked,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Match Keywords
        </label>
        <input
          type="text"
          placeholder="e.g., sports, technology, business"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={includeKeywords}
          onChange={(e) => handleIncludeChange(e.target.value)}
        />
        <p className="text-sm text-gray-500 mt-1">
          Enter keywords separated by commas. Matches article slugs or categories.
        </p>
      </div>

      {includeKeywords.length > 0 && (
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={exclusive}
            onChange={(e) => handleExclusiveChange(e.target.checked)}
            className="rounded text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">
            <strong>Exclusive:</strong> Only show ads on pages with these keywords
          </span>
        </label>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Exclude Keywords
        </label>
        <input
          type="text"
          placeholder="e.g., politics, crime"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={excludeKeywords}
          onChange={(e) => handleExcludeChange(e.target.value)}
        />
        <p className="text-sm text-gray-500 mt-1">
          Ads will NOT show on pages with these keywords.
        </p>
      </div>

      {!includeKeywords && !excludeKeywords && (
        <p className="text-sm text-gray-500">
          No keyword targeting (ads will show on all pages)
        </p>
      )}
    </div>
  );
}
