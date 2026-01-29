# Multi-Select Component

**Component Name:** 📦 **SimpleMultiSelect**

Use `SimpleMultiSelect` for all multi-selection needs across the application.

## Overview

The `SimpleMultiSelect` component provides a consistent, accessible, and modal-safe way to handle multiple selections. It's built with Tailwind CSS and follows our design system standards.

## Usage

### Basic Implementation
```tsx
import { SimpleMultiSelect } from '@/shared/components/ui/SimpleMultiSelect'

<SimpleMultiSelect
  placeholder="Select options"
  value={selectedValues}
  onChange={setSelectedValues}
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' }
  ]}
/>
```

### With Form Label
```tsx
<div className="space-y-1">
  <label className="block text-sm font-medium text-ocean-600">
    Select Categories
  </label>
  <SimpleMultiSelect
    placeholder="Choose categories"
    value={categories}
    onChange={setCategories}
    options={categoryOptions}
  />
</div>
```

## Use Cases

- **Form fields requiring multiple selections**
  - Product categories, tags, features
  - User roles and permissions
  - Multi-category assignments

- **Filter interfaces**
  - Table filters with multiple criteria
  - Search filters with multiple options
  - Dashboard filter controls

- **Tag selection**
  - Content tagging systems
  - Product feature selection
  - Metadata assignment

- **Category assignment**
  - Multi-category content organization
  - Product classification
  - User group assignments

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placeholder` | `string` | - | Text shown when no options are selected |
| `value` | `string[]` | - | Array of selected option values |
| `options` | `MultiSelectOption[]` | - | Array of available options |
| `onChange` | `(values: string[]) => void` | - | Callback when selection changes |
| `className` | `string` | `''` | Additional CSS classes |
| `disabled` | `boolean` | `false` | Whether the component is disabled |

### MultiSelectOption Interface
```tsx
interface MultiSelectOption {
  value: string
  label: string
}
```

## Features

### ✅ Current Features
- **Clean Interface**: Button trigger with selection count
- **Dropdown Selection**: Checkbox-based multi-selection
- **Visual Feedback**: Ocean blue checkmarks and selection indicators
- **Clear Functionality**: Individual clear button and "Clear all" option
- **Modal Safe**: Proper event handling for modal contexts
- **Accessibility**: ARIA attributes and keyboard navigation
- **Responsive**: Works on all screen sizes
- **Consistent Styling**: Matches form field height (36px) and design system

### 🔮 Future Enhancements (when needed)
```tsx
interface EnhancedSimpleMultiSelectProps {
  // Current props...
  searchable?: boolean        // Add search functionality
  maxSelections?: number      // Limit number of selections
  groupBy?: string           // Group options by category
  virtualized?: boolean      // For very large option lists
  showSelectAll?: boolean    // Add "Select All" option
  sortOptions?: boolean      // Auto-sort options alphabetically
}
```

## Design Standards

### Styling
- **Height**: 36px (h-9) to match other form fields
- **Colors**: Ocean blue theme for focus states and selections
- **Border**: Gray-300 default, ocean-500 on focus
- **Typography**: 14px (text-sm) for consistency

### Behavior
- **Focus States**: Ocean blue ring on focus
- **Hover States**: Subtle border color change
- **Selection Display**: Shows count for multiple selections
- **Dropdown**: Opens below with proper z-index (z-50)
- **Outside Click**: Closes dropdown when clicking elsewhere

## Accessibility

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Tab, Enter, Escape support
- **Focus Management**: Proper focus handling
- **Color Contrast**: Meets WCAG guidelines
- **Screen Reader**: Announces selection changes

## Examples

### Product Form (Modal Context)
```tsx
<SimpleMultiSelect
  placeholder="Select tags"
  value={formState.data.tags || []}
  onChange={(value) => updateField('tags', value)}
  options={tagOptions.map(option => ({
    value: option.value,
    label: option.label
  }))}
/>
```

### Filter Bar
```tsx
<SimpleMultiSelect
  placeholder="Filter by status"
  value={statusFilters}
  onChange={setStatusFilters}
  options={[
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'pending', label: 'Pending' }
  ]}
/>
```

### Settings Page
```tsx
<SimpleMultiSelect
  placeholder="Select permissions"
  value={userPermissions}
  onChange={setUserPermissions}
  options={permissionOptions}
  disabled={!canEditPermissions}
/>
```

## Migration Guide

### From Other Multi-Select Components

#### Replace SimpleMultiSelect
```tsx
// Before
<SimpleMultiSelect
  label="Categories"
  value={categories}
  onChange={setCategories}
  options={options}
  modal={true}
/>

// After
<div className="space-y-1">
  <label className="block text-sm font-medium text-ocean-600">Categories</label>
  <SimpleMultiSelect
    placeholder="Select categories"
    value={categories}
    onChange={setCategories}
    options={options}
  />
</div>
```

#### Replace SimpleMultiSelect
```tsx
// Before
<SimpleMultiSelect
  placeholder="Select options"
  value={values}
  onChange={setValues}
  options={options}
  aria-label="Select options"
/>

// After
<SimpleMultiSelect
  placeholder="Select options"
  value={values}
  onChange={setValues}
  options={options}
/>
```

## Best Practices

### ✅ Do
- Use consistent placeholder text patterns
- Provide clear, descriptive labels
- Keep option labels concise and clear
- Use ocean blue labels for form contexts
- Test in modal contexts to ensure proper behavior

### ❌ Don't
- Mix different multi-select components in the same interface
- Use overly long option labels that cause layout issues
- Forget to handle empty state (value={[]})
- Override core styling without considering design system consistency

## Troubleshooting

### Common Issues
1. **Dropdown not appearing**: Check z-index conflicts
2. **Modal closing unexpectedly**: Ensure proper event handling
3. **Styling conflicts**: Use className prop instead of overriding base styles
4. **Selection not updating**: Verify onChange callback is properly connected

### CSS Conflicts
If you encounter styling issues:
1. Check for conflicting CSS classes
2. Use browser dev tools to inspect computed styles
3. Ensure no global CSS is overriding component styles
4. Consider using more specific Tailwind classes

---

**Remember**: This is our standard multi-select component. Use it consistently across the application for the best user experience and maintainability.