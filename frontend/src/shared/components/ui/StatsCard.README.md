# Generic StatsCard Component

A highly reusable, configurable statistics card component that can be used across the entire application.

## Features

- **Fully Generic**: Not tied to any specific domain (opportunities, proposals, etc.)
- **Configuration-Driven**: Define cards through JSON or programmatic configuration
- **TypeScript Support**: Full type safety with comprehensive interfaces
- **Responsive Design**: Configurable grid layouts
- **Icon Support**: Extensive icon library with dynamic resolution
- **Customizable Styling**: Tailwind CSS classes for colors and layouts

## Basic Usage

```tsx
import StatsCard, { CardConfig, StatsData } from '@/shared/components/ui/StatsCard';

const MyComponent = () => {
  const data: StatsData = {
    totalUsers: 1250,
    activeUsers: 890,
    newSignups: 45
  };

  const configs: CardConfig[] = [
    {
      title: 'Total Users',
      valueKey: 'totalUsers',
      description: 'All registered users',
      icon: 'Users',
      numberColor: 'text-blue-400',
      bgColor: 'bg-blue-50'
    },
    // ... more configs
  ];

  return <StatsCard stats={data} cardConfigs={configs} />;
};
```

## Using Configuration Loader

```tsx
import { StatsConfigLoader } from '@/shared/utils/statsConfigLoader';

// Create configs programmatically
const configs = StatsConfigLoader.createMultipleConfigs([
  {
    title: 'Revenue',
    valueKey: 'revenue',
    description: 'Total revenue this month',
    icon: 'DollarSign',
    numberColor: 'text-green-400',
    bgColor: 'bg-green-50'
  }
]);

// Load from JSON configuration
const configs = StatsConfigLoader.loadConfig(myJsonConfig, 'sales');
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `stats` | `StatsData` | Required | Object containing the statistical data |
| `cardConfigs` | `CardConfig[]` | Required | Array of card configurations |
| `columns` | `number` | `6` | Number of columns in the grid |
| `className` | `string` | `""` | Additional CSS classes |

## CardConfig Interface

```tsx
interface CardConfig {
  title: string;        // Display title
  valueKey: string;     // Key to extract from stats data
  description: string;  // Description text
  icon: string;         // Icon name (from iconMap)
  numberColor: string;  // Tailwind color class for number
  bgColor: string;      // Tailwind background color for icon
}
```

## Available Icons

The component supports these Lucide icons:
- `DollarSign`, `Target`, `CheckCircle`, `XCircle`, `Clock`
- `BarChart3`, `FileText`, `Send`, `TrendingUp`, `TrendingDown`
- `Users`, `Phone`, `Mail`, `Calendar`, `Building`
- `Briefcase`, `Star`, `Award`, `Activity`, `AlertCircle`, `Info`

## Color Themes

Common color combinations:
- **Blue**: `text-blue-400` + `bg-blue-50`
- **Green**: `text-green-400` + `bg-green-50`
- **Red**: `text-red-400` + `bg-red-50`
- **Orange**: `text-orange-400` + `bg-orange-50`
- **Purple**: `text-purple-400` + `bg-purple-50`
- **Yellow**: `text-yellow-400` + `bg-yellow-50`

## Grid Layouts

- `columns={3}` - 3-column layout (good for dashboards)
- `columns={4}` - 4-column layout (balanced)
- `columns={6}` - 6-column layout (compact, default)
- `columns={8}` - 8-column layout (very compact)

## Examples

See `StatsCard.examples.tsx` for comprehensive usage examples including:
- Sales statistics
- Contact management stats
- Task management stats
- Custom layouts and styling

## Integration with Existing Code

For domain-specific components (like OpportunityStatsCards), create wrapper components:

```tsx
const OpportunityStatsCards = ({ stats, type }) => {
  const configs = StatsConfigLoader.loadConfig(opportunityConfig, type);
  return <StatsCard stats={stats} cardConfigs={configs} />;
};
```

This maintains backward compatibility while leveraging the generic component.