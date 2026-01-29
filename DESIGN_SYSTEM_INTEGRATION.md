# Ad Manager - Design System Integration Guide

## Overview
This document outlines the integration of the Ad Manager module with your existing design system based on the components folder guidelines.

## ✅ Completed Changes

### 1. Navigation Bar
- **Updated**: Reduced height from `h-16` to `h-14` (56px)
- **Border**: Changed from `shadow-sm` to `border-b border-gray-200`
- **Typography**: Reduced from `text-xl` to `text-lg` for title
- **Links**: Changed to `text-sm` with `hover:text-ocean-600` transition
- **Spacing**: Reduced from `space-x-8` to `space-x-6`

### 2. Color Scheme
- **Primary Brand**: Using `ocean-600` for interactive elements
- **Backgrounds**: `bg-gray-50` for page backgrounds
- **Borders**: `border-gray-200` for subtle borders
- **Text**: `text-gray-900` for primary, `text-gray-600` for secondary

### 3. Terminology (Google Ad Manager Standard)
- ✅ "Ad Zones" → "Ad Units" (Inventory)
- ✅ "Campaigns" → "Orders"
- ✅ "Analytics" → "Reporting"
- ✅ All loading states updated
- ✅ All UI labels updated

## 🔄 Recommended Next Steps

### Phase 1: Form Components (High Priority)

#### Update Modal Forms
Current modals need to be migrated to use your `StandardModal` component:

```tsx
// Current implementation
<div className="fixed inset-0 bg-black bg-opacity-50...">
  <div className="bg-white rounded-xl...">
    {/* Modal content */}
  </div>
</div>

// Should become
<StandardModal
  isOpen={showCreateModal}
  onClose={() => setShowCreateModal(false)}
  title="New Ad Unit"
  size="lg"
  icon={<Layout className="h-5 w-5" />}
  footer={/* Action buttons */}
>
  {/* Form content */}
</StandardModal>
```

**Files to update:**
- `frontend/src/components/direct-ads/AdZones.tsx` - Ad Unit creation modal
- `frontend/src/components/direct-ads/DirectCampaigns.tsx` - Order creation modal
- `frontend/src/components/direct-ads/DirectAdvertisers.tsx` - Advertiser modal
- `frontend/src/components/direct-ads/Creatives.tsx` - Creative upload modal

#### Update Form Inputs
Replace custom inputs with your standard form components:

```tsx
// Current
<input
  type="text"
  className="w-full px-4 py-3 border border-secondary-300 rounded-lg..."
/>

// Should become
<div className="space-y-2">
  <Label htmlFor="name">Name</Label>
  <Input
    id="name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Enter name"
  />
</div>
```

**Required imports:**
```tsx
import { Input } from '@/shared/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/shared/components/ui/select'
import { Label } from '@/shared/components/ui/label'
import { Textarea } from '@/shared/components/ui/textarea'
import { Button } from '@/shared/components/ui/button'
```

### Phase 2: Card Views (Medium Priority)

#### Update Order Cards
Replace current gradient cards with your standard card pattern:

```tsx
// Current
<div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
  <div className="text-sm opacity-90 mb-1">Total Orders</div>
  <div className="text-3xl font-bold">{campaigns.length}</div>
</div>

// Should become (using your card-views.md pattern)
<div className="card-base">
  <div className="card-content">
    <div className="card-header">
      <h3 className="card-title">Order Name</h3>
      <StatusBadge variant="success">Delivering</StatusBadge>
    </div>
    <div className="card-body">
      {/* Order details */}
    </div>
    <div className="card-footer">
      {/* Actions */}
    </div>
  </div>
</div>
```

### Phase 3: Table Components (Medium Priority)

#### Implement EnhancedDataTable
Replace the current CampaignTable with your `EnhancedDataTable`:

```tsx
// Define columns following your table standards
const columns = [
  {
    id: 'edit',
    header: '',
    width: 50,
    minWidth: 50,
    align: 'center',
    render: (_, row) => (
      <Button
        variant="ghost"
        size="sm"
        className="h-9 w-9 p-0 hover:bg-gray-100"
      >
        <Edit className="h-4 w-4" />
      </Button>
    )
  },
  {
    id: 'name',
    header: 'Order Name',
    accessor: 'name',
    sortable: true,
    render: (value) => (
      <span className="font-semibold text-sm text-ocean-800">{value}</span>
    )
  },
  // ... more columns
]

<EnhancedDataTable
  data={orders}
  columns={columns}
  rowDensity="compact"
/>
```

### Phase 4: Filter Bar (Low Priority)

#### Add Enhanced Filter Bar
Implement your connected filter dropdown pattern:

```tsx
<EnhancedFilterBar
  total={orders.length}
  page={currentPage}
  perPage={perPage}
  activeView={activeView}
  onViewChange={setActiveView}
  filters={[
    {
      id: 'status',
      type: 'select',
      placeholder: 'Status',
      options: statusOptions
    },
    {
      id: 'advertiser',
      type: 'select',
      placeholder: 'Advertiser',
      options: advertiserOptions
    }
  ]}
  onSearch={handleSearch}
  searchPlaceholder="Search orders..."
/>
```

### Phase 5: Buttons & Actions (Low Priority)

#### Standardize Button Styles
Update all buttons to use your Button component:

```tsx
// Current
<button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600...">
  Create Order
</button>

// Should become
<Button 
  variant="default" 
  size="default"
  className="bg-ocean-600 hover:bg-ocean-700"
>
  <Plus className="h-4 w-4 mr-2" />
  New Order
</Button>
```

## 📋 Component Mapping

### Your Design System → Ad Manager

| Your Component | Current Ad Manager | Priority |
|----------------|-------------------|----------|
| `StandardModal` | Custom modal divs | High |
| `Input` | Custom input elements | High |
| `Select` | Custom select elements | High |
| `Label` | Inline labels | High |
| `Button` | Custom button classes | Medium |
| `EnhancedDataTable` | CampaignTable | Medium |
| `Card` components | Custom card divs | Medium |
| `EnhancedFilterBar` | Basic search/filter | Low |
| `Badge` | Custom badge spans | Low |
| `Tooltip` | No tooltips currently | Low |

## 🎨 Design Tokens to Use

### Colors
```css
/* Primary Brand */
--ocean-500: /* Your ocean blue */
--ocean-600: /* Darker ocean blue */
--ocean-700: /* Even darker */

/* Backgrounds */
--gray-50: /* Light background */
--gray-100: /* Subtle background */

/* Borders */
--gray-200: /* Default borders */
--gray-300: /* Hover borders */

/* Text */
--gray-900: /* Primary text */
--gray-700: /* Secondary text */
--gray-600: /* Muted text */
--gray-400: /* Disabled text */
```

### Spacing
```css
/* Follow your spacing scale */
--space-1: 0.25rem  /* 4px */
--space-2: 0.5rem   /* 8px */
--space-3: 0.75rem  /* 12px */
--space-4: 1rem     /* 16px */
--space-6: 1.5rem   /* 24px */
```

### Typography
```css
/* Text Sizes */
--text-xs: 0.75rem   /* 12px */
--text-sm: 0.875rem  /* 14px */
--text-base: 1rem    /* 16px */
--text-lg: 1.125rem  /* 18px */

/* Font Weights */
--font-normal: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
```

## 🔧 Implementation Checklist

### Immediate (Before Launch)
- [ ] Update navigation bar styling
- [ ] Replace modal implementations with StandardModal
- [ ] Update all form inputs to use Input/Select/Label components
- [ ] Standardize button styles
- [ ] Update color scheme to use ocean-* colors

### Short Term (Within 1 Week)
- [ ] Migrate card views to standard card pattern
- [ ] Implement EnhancedDataTable for orders list
- [ ] Add proper badges using Badge component
- [ ] Update spacing to match design system

### Medium Term (Within 2 Weeks)
- [ ] Add EnhancedFilterBar for filtering
- [ ] Implement proper tooltips
- [ ] Add keyboard navigation
- [ ] Accessibility audit and fixes

### Long Term (Within 1 Month)
- [ ] Performance optimization
- [ ] Mobile responsiveness improvements
- [ ] Add animations and transitions
- [ ] Complete design system alignment

## 📝 Code Examples

### Example: Ad Unit Creation Modal (Fully Integrated)

```tsx
import { StandardModal } from '@/shared/components/ui/StandardModal'
import { Input } from '@/shared/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/shared/components/ui/select'
import { Label } from '@/shared/components/ui/label'
import { Button } from '@/shared/components/ui/button'
import { Layout } from 'lucide-react'

const AdUnitModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    size: '300x250',
    type: 'STANDARD'
  })

  return (
    <StandardModal
      isOpen={isOpen}
      onClose={onClose}
      title="New Ad Unit"
      size="md"
      icon={<Layout className="h-5 w-5" />}
      footer={
        <>
          <div />
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={() => onSubmit(formData)}
              className="bg-ocean-600 hover:bg-ocean-700"
            >
              Create Ad Unit
            </Button>
          </div>
        </>
      }
    >
      <form className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="name">Name</Label>
          <Input
            modal
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Homepage_Top_Banner"
          />
        </div>

        <div className="space-y-1">
          <Label>Size</Label>
          <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
            <SelectTrigger modal>
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="300x250">300x250</SelectItem>
              <SelectItem value="728x90">728x90</SelectItem>
              <SelectItem value="160x600">160x600</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <Label>Type</Label>
          <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
            <SelectTrigger modal>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="STANDARD">Banner</SelectItem>
              <SelectItem value="STICKY">Anchor (Sticky)</SelectItem>
              <SelectItem value="INTERSTITIAL">Interstitial</SelectItem>
              <SelectItem value="NATIVE">Native</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </form>
    </StandardModal>
  )
}
```

## 🚀 Migration Strategy

1. **Create shared components** - Set up the design system components in your shared folder
2. **Update one page at a time** - Start with Ad Units (Inventory) page
3. **Test thoroughly** - Ensure functionality remains intact
4. **Document changes** - Keep this guide updated
5. **Train team** - Ensure everyone understands the new patterns

## 📚 Resources

- **Forms Guide**: `components/forms.md`
- **Tables Guide**: `components/tables.md`
- **Cards Guide**: `components/card-views.md`
- **Modals Guide**: `components/modal-sizing.md`
- **Filter Bar Guide**: `components/filter-bars.md`

---

**Last Updated**: January 2026
**Status**: Navigation and terminology updated, forms and components pending
**Next Review**: After Phase 1 completion
