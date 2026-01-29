# Gradient Tab Bar Component

**Component Name:** 📦 **GradientTabBar**

## Overview

The Gradient Tab Bar is a navigation component that provides a visually appealing way to switch between different views or sections. It features a distinctive ocean blue gradient for the active tab and smooth hover transitions.

## Design Specifications

### Visual Design
- **Container**: Light blue background (`bg-blue-50`) with rounded corners
- **Active Tab**: Ocean blue gradient (`from-ocean-500 to-ocean-600`) with white text and subtle shadow
- **Inactive Tabs**: Muted text with hover states that show white semi-transparent background
- **Icons**: 16px Lucide icons with proper color inheritance
- **Transitions**: 200ms smooth transitions for all state changes

### Layout
- **Grid Layout**: Automatically adjusts columns based on tab count (max 6 columns)
- **Spacing**: 4px gap between tabs (`gap-1`)
- **Padding**: 4px container padding for default variant, 2px for compact
- **Button Padding**: 16px horizontal, 8px vertical for default; 12px horizontal, 6px vertical for compact

## Component API

### Props

```typescript
interface TabItem {
  id: string           // Unique identifier for the tab
  label: string        // Display text for the tab
  icon?: LucideIcon   // Optional Lucide icon component
  disabled?: boolean   // Whether the tab is disabled
}

interface GradientTabBarProps {
  tabs: TabItem[]                    // Array of tab items
  activeTab: string                  // ID of currently active tab
  onTabChange: (tabId: string) => void  // Callback when tab is clicked
  className?: string                 // Additional CSS classes
  variant?: 'default' | 'compact'   // Size variant
}
```

### Variants

#### Default Variant
- **Container Padding**: 4px (`p-1`)
- **Button Padding**: 16px horizontal, 8px vertical (`px-4 py-2`)
- **Use Case**: Main navigation, full-width layouts

#### Compact Variant
- **Container Padding**: 2px (`p-0.5`)
- **Button Padding**: 12px horizontal, 6px vertical (`px-3 py-1.5`)
- **Use Case**: Sidebar navigation, constrained spaces

## Usage Examples

### Basic Usage
```tsx
import { GradientTabBar } from '@/shared/components/ui/GradientTabBar'
import { Clock, Timer, FileText } from 'lucide-react'

const tabs = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'timer', label: 'Timer', icon: Timer },
  { id: 'entries', label: 'Time Entries', icon: Clock },
  { id: 'templates', label: 'Templates', icon: FileText },
]

function MyComponent() {
  const [activeTab, setActiveTab] = useState('overview')
  
  return (
    <GradientTabBar
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  )
}
```

### Compact Variant
```tsx
<GradientTabBar
  tabs={tabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  variant="compact"
  className="max-w-md"
/>
```

### With Disabled Tabs
```tsx
const tabs = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings, disabled: true },
  { id: 'reports', label: 'Reports', icon: FileText },
]
```

## Design Tokens Used

### Colors
- **Container Background**: `bg-blue-50` - Light blue container
- **Active Gradient**: `from-ocean-500 to-ocean-600` - Ocean blue gradient
- **Active Text**: `text-white` - White text for active state
- **Inactive Text**: `text-muted-foreground` - Muted text color
- **Hover Text**: `hover:text-gray-700` - Darker text on hover
- **Hover Background**: `hover:bg-white/50` - Semi-transparent white
- **Disabled Text**: `text-gray-400` - Light gray for disabled state

### Spacing
- **Container Padding**: `p-1` (4px) default, `p-0.5` (2px) compact
- **Button Padding**: `px-4 py-2` default, `px-3 py-1.5` compact
- **Gap**: `gap-1` (4px) between tabs
- **Icon Size**: `w-4 h-4` (16px)

### Typography
- **Font Weight**: `font-medium` (500)
- **Font Size**: `text-sm` (14px)

### Effects
- **Border Radius**: `rounded-md` (6px)
- **Shadow**: `shadow-sm` for active tab
- **Transition**: `transition-all duration-200` (200ms)

## Accessibility

### Keyboard Navigation
- **Tab Key**: Navigate between tab buttons
- **Enter/Space**: Activate focused tab
- **Arrow Keys**: Navigate between tabs (recommended to implement)

### Screen Reader Support
- **Role**: Implicit button role for each tab
- **State**: Active state communicated through styling
- **Labels**: Clear, descriptive tab labels
- **Disabled State**: Properly communicated to screen readers

### ARIA Attributes (Recommended Enhancement)
```tsx
// Recommended ARIA implementation
<div role="tablist" aria-label="Navigation tabs">
  <button
    role="tab"
    aria-selected={isActive}
    aria-controls={`panel-${tab.id}`}
    id={`tab-${tab.id}`}
    disabled={tab.disabled}
  >
    {tab.label}
  </button>
</div>
```

## Implementation Guidelines

### Grid Layout Behavior
- **1-6 tabs**: Uses exact column count (`grid-cols-{count}`)
- **7+ tabs**: Falls back to 6 columns with wrapping
- **Responsive**: Consider using responsive grid classes for mobile

### State Management
- **Controlled Component**: Always requires `activeTab` and `onTabChange`
- **Tab IDs**: Must be unique strings
- **State Persistence**: Consider persisting active tab in URL or localStorage

### Performance Considerations
- **Icon Loading**: Icons are loaded on-demand through Lucide React
- **Transition Performance**: Uses CSS transitions for smooth animations
- **Re-rendering**: Component re-renders when `activeTab` changes

## Common Patterns

### Time Tracking Navigation
```tsx
const timeTrackingTabs = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'timer', label: 'Timer', icon: Timer },
  { id: 'entries', label: 'Time Entries', icon: Clock },
  { id: 'templates', label: 'Templates', icon: FileText },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
]
```

### Settings Navigation
```tsx
const settingsTabs = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'account', label: 'Account', icon: User },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
]
```

### Dashboard Sections
```tsx
const dashboardTabs = [
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'customers', label: 'Customers', icon: Users },
]
```

## Customization

### Custom Styling
```tsx
<GradientTabBar
  tabs={tabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  className="max-w-4xl mx-auto shadow-lg"
/>
```

### Theme Variations
The component uses design tokens, so theme changes will automatically apply:
- **Ocean Theme**: Current implementation with ocean blue gradients
- **Custom Themes**: Modify CSS custom properties for different color schemes

## Browser Support

- **Modern Browsers**: Full support for CSS Grid and gradients
- **Fallbacks**: Consider providing fallbacks for older browsers
- **Mobile**: Touch-friendly button sizes (minimum 44px touch target)

## Related Components

- **Tabs**: For content switching with panels
- **Navigation**: For page-level navigation
- **Breadcrumbs**: For hierarchical navigation
- **Pagination**: For data navigation

## Migration Notes

### From Custom Tab Implementations
1. Replace custom tab styling with `GradientTabBar`
2. Update tab data structure to match `TabItem` interface
3. Ensure proper state management with controlled component pattern
4. Add icons using Lucide React components

### Design System Integration
- **Consistent Styling**: Matches ocean theme and design tokens
- **Accessibility**: Follows design system accessibility standards
- **Performance**: Optimized for design system performance requirements