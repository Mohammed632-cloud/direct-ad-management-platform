# Component Creation Guide

## 🚨 BEFORE YOU START - CSS CONFLICT PREVENTION

### ✅ CHECKLIST - MUST COMPLETE BEFORE CODING
- [ ] **Check existing design system components** - Does what you need already exist?
- [ ] **NO CSS files** - You will NOT create any `.css` files in feature directories
- [ ] **Use EnhancedDataTable** - For any table/list display
- [ ] **Use design system forms** - FloatingLabelInput, FloatingLabelSelect, etc.
- [ ] **Tailwind only** - All styling via Tailwind classes

---

## 📋 COMPONENT TEMPLATE

```tsx
import React from 'react'
// ✅ GOOD - Design system imports
import { Button } from '@/shared/components/ui/button'
import { EnhancedDataTable, ColumnDefinition } from '@/shared/components/ui/advanced-table'
import { FloatingLabelInput } from '@/shared/components/ui/FloatingLabelInput'
import { Tooltip } from '@/shared/components/ui/tooltip'

// ❌ FORBIDDEN - No CSS imports
// import './MyComponent.css'
// import '../styles/component.css'

interface MyComponentProps {
  // Define your props
}

const MyComponent: React.FC<MyComponentProps> = ({
  // Props destructuring
}) => {
  // Component logic here
  
  return (
    {/* ✅ GOOD - Tailwind classes for styling */}
    <div className="bg-white border rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Component Title
      </h2>
      
      {/* ✅ GOOD - Design system components */}
      <FloatingLabelInput
        label="Input Label"
        value={value}
        onChange={setValue}
      />
      
      <Button 
        onClick={handleClick}
        className="mt-4"
      >
        Action Button
      </Button>
      
      {/* ✅ GOOD - EnhancedDataTable for any data display */}
      <EnhancedDataTable
        data={data}
        columns={columns}
        loading={loading}
        error={error}
      />
    </div>
  )
}

export default MyComponent
```

---

## 🎨 STYLING GUIDELINES

### ✅ APPROVED STYLING METHODS

#### 1. Tailwind Utility Classes
```tsx
<div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
  <span className="text-sm font-medium text-gray-900">Content</span>
</div>
```

#### 2. Design System Components
```tsx
<FloatingLabelInput label="Name" value={name} onChange={setName} />
<Button variant="primary" size="sm">Save</Button>
<Tooltip content="Help text">Hover me</Tooltip>
```

#### 3. Design Tokens (when available)
```tsx
<div className="text-label"> {/* Uses --label-color token */}
  Label Text
</div>
```

### ❌ FORBIDDEN STYLING METHODS

#### 1. CSS File Imports
```tsx
❌ import './Component.css'
❌ import '../styles/feature.css'
```

#### 2. Inline Styles
```tsx
❌ <div style={{ fontSize: '14px', color: '#374151' }}>
✅ <div className="text-sm text-gray-700">
```

#### 3. Custom CSS Classes
```tsx
❌ <div className="my-custom-class">
✅ <div className="bg-white border rounded-lg p-4">
```

---

## 📊 COMMON PATTERNS

### Data Display
```tsx
// ✅ ALWAYS use EnhancedDataTable
<EnhancedDataTable
  data={items}
  columns={columnDefinitions}
  loading={loading}
  error={error}
  onRowSelect={setSelectedRows}
  enableSelection={true}
/>
```

### Forms
```tsx
// ✅ Use floating label components
<div className="space-y-4">
  <FloatingLabelInput
    label="Product Name"
    value={name}
    onChange={setName}
  />
  <FloatingLabelSelect
    label="Category"
    value={category}
    onChange={setCategory}
    options={categoryOptions}
  />
</div>
```

### Layout
```tsx
// ✅ Tailwind grid/flex classes
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <div key={item.id} className="bg-white border rounded-lg p-4">
      {/* Card content */}
    </div>
  ))}
</div>
```

---

## 🔧 TROUBLESHOOTING

### "My styles aren't working"
1. **Check browser dev tools** - Look for conflicting CSS
2. **Remove any CSS imports** - Delete feature CSS files
3. **Use design system components** - Don't fight the system
4. **Check Tailwind classes** - Ensure correct class names

### "I need custom styling"
1. **Check design system first** - Component might exist
2. **Use Tailwind utilities** - Combine classes for custom looks
3. **Create design system component** - If truly reusable
4. **Use CSS modules** - Only if absolutely necessary (scoped)

### "Table styling is wrong"
1. **Use EnhancedDataTable** - Don't create custom tables
2. **Define column configurations** - Follow existing patterns
3. **Remove table CSS files** - Let EnhancedDataTable handle it

---

## ✅ FINAL CHECKLIST

Before submitting your component:

- [ ] No `.css` files created in feature directories
- [ ] No CSS imports in component files
- [ ] Uses design system components where possible
- [ ] All styling via Tailwind classes
- [ ] Tables use EnhancedDataTable
- [ ] Forms use FloatingLabel components
- [ ] Tested with existing components (no conflicts)
- [ ] Follows established patterns

---

## 🚨 REMEMBER

**Every CSS file you create in a feature directory WILL cause conflicts and double development time. Use the design system. It's faster, more consistent, and conflict-free.**