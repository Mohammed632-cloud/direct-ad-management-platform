# Dropdown & Select Component Design Standards

## 📖 Document Purpose

This is the **comprehensive reference** for creating, auditing, and fixing dropdown/select components. Use this document to:
- ✅ Create new dropdown components
- 🔍 Audit existing dropdowns for issues
- 🐛 Troubleshoot dropdown problems
- 📋 Review dropdown code in PRs

---

## 🚨 Critical Rule: No Text Wrapping in Dropdowns

**NEVER design dropdowns where text wraps to multiple lines.**

All dropdown components must display their content on a **single line only**. Multi-line text in dropdowns creates a poor user experience and makes selections harder to scan.

---

## 📏 Width Requirements & Best Practices

### ⭐ Key Principle: Dropdown Can Be Wider Than Trigger

**IMPORTANT:** The dropdown menu does **NOT** need to match the trigger width. It can and often **should** be wider to accommodate longer option text.

```tsx
// ✅ RECOMMENDED: Dropdown wider than trigger
Trigger: 120px
Dropdown: 300px (or auto-width based on content)

// ✅ Also valid: Matching widths
Trigger: 200px
Dropdown: 200px

// ❌ AVOID: Dropdown narrower than trigger
Trigger: 200px
Dropdown: 150px  // Don't do this
```

### Filter Variant Dropdowns (Compact Triggers)

**Use Case:** Filter bars where space is limited

```tsx
// Trigger can be compact
min-w-[120px]  // Smaller trigger is fine

// Dropdown should be wider to show full text
min-w-[240px]  // Or use auto-width based on longest option
max-w-[400px]  // Prevent excessive width
```

**Example:**
```tsx
// Compact trigger button
<button className="min-w-[120px] px-3">
  2 selected
</button>

// Wide dropdown to show full option text
<div className="min-w-[280px] max-w-[400px]">
  <option>Magazine Manager - Summer Edition</option>
  <option>Marketing Manager - Digital Campaigns</option>
</div>
```

### Regular/Default Dropdowns

```tsx
// For standard form dropdowns
min-w-[180px]  // Button/trigger minimum width

// Dropdown can be same width or wider
min-w-[180px]  // Match trigger or wider
```

### Auto-Width Dropdowns (RECOMMENDED)

**Best Practice:** Calculate dropdown width based on content

```tsx
// ✅ BEST: Auto-width based on longest option
const calculateDropdownWidth = () => {
  const triggerWidth = triggerRef.current?.offsetWidth || 180;
  const longestOption = Math.max(...options.map(opt => opt.label.length)) * 8; // rough estimate
  const contentWidth = Math.max(longestOption, 180);
  const maxWidth = 400; // prevent excessive width
  
  return Math.min(Math.max(triggerWidth, contentWidth), maxWidth);
};

// Dropdown width: auto-calculated
width: calculateDropdownWidth()
min-width: 180px
max-width: 400px
```

### Height & Scrolling Prevention

**Critical Rule:** Avoid horizontal OR vertical scrolling whenever possible.

#### Width Scrolling (Horizontal)
```tsx
// ❌ BAD: Fixed narrow width causes horizontal scrolling
<div style={{ width: 200, overflowX: 'auto' }}>
  <option>Very Long Option Name That Gets Cut Off</option>
</div>

// ✅ GOOD: Auto-width prevents horizontal scrolling
<div style={{ 
  minWidth: 240,
  maxWidth: 400,
  width: 'auto' // Expands to fit content
}}>
  <option className="whitespace-nowrap">Very Long Option Name That Gets Cut Off</option>
</div>
```

#### Height Scrolling (Vertical)
```tsx
// ✅ RECOMMENDED: Adaptive max-height based on viewport
const calculateMaxHeight = () => {
  if (!triggerRef.current) return 320; // default
  
  const rect = triggerRef.current.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom - 20; // 20px margin
  const spaceAbove = rect.top - 20;
  
  // Use available space, but cap at reasonable maximum
  const availableSpace = Math.max(spaceBelow, spaceAbove);
  const idealHeight = Math.min(availableSpace, 400); // max 400px
  
  // Minimum height for usability
  return Math.max(idealHeight, 200);
};

// Apply to dropdown
<div style={{
  maxHeight: calculateMaxHeight(),
  overflowY: 'auto'
}}>
  {/* Options */}
</div>
```

#### Strategies to Minimize Scrolling

1. **Use wider dropdowns** - Prevents text wrapping, needs fewer rows
2. **Implement search/filter** - Reduces visible options
3. **Use option groups** - Collapsible sections
4. **Show scrollbar hints** - Fade effect at top/bottom
5. **Virtualization** - For 100+ items, use react-window

```tsx
// ✅ Search reduces scrolling
<div>
  <input placeholder="Search..." /> {/* Filter options */}
  <div className="max-h-80">
    {filteredOptions.map(...)} {/* Fewer items */}
  </div>
</div>
```

---

## 🎨 Text Display Standards

### Button/Trigger Text
```tsx
// For filter variants - NO truncation, full text display
<span className="whitespace-nowrap">
  {text}
</span>

// For full-width dropdowns - allow truncation with ellipsis
<span className="whitespace-nowrap overflow-hidden text-ellipsis">
  {text}
</span>
```

### Dropdown Option Text
```tsx
// All dropdown options should never wrap
<span className="text-sm flex-1 whitespace-nowrap">
  {option.label}
</span>
```

---

## ✅ Correct Implementation Examples

### Example 1: Compact Trigger, Wide Dropdown (RECOMMENDED)

**Best for filter bars where space is limited**

```tsx
// Compact trigger (saves space)
<button 
  ref={triggerRef}
  className="min-w-[120px] px-3 h-9"
>
  <span className="truncate">
    {value.length > 0 ? `${value.length} selected` : placeholder}
  </span>
</button>

// Wide dropdown (shows full text)
{isOpen && createPortal(
  <div
    ref={dropdownRef}
    className="fixed z-[9999]"
    style={{
      top: position.top,
      left: position.left,
      minWidth: 280, // Wider than trigger!
      maxWidth: 400,
      width: 'auto'
    }}
  >
    {options.map(option => (
      <div className="px-3 py-2 whitespace-nowrap">
        {option.label} {/* Full text visible */}
      </div>
    ))}
  </div>,
  document.body
)}
```

### Example 2: Auto-Width Dropdown

**Dropdown adjusts to longest option automatically**

```tsx
<SimpleMultiSelect
  placeholder="All Products"
  value={filters.product}
  options={products}
  onChange={(values) => onFilterChange({ product: values })}
  variant="filter"
  // Trigger: min-w-[120px]
  // Dropdown: auto-width based on longest option (min 180px, max 400px)
/>
```

### Example 3: Matching Width Dropdown

**For forms where consistent width is preferred**

```tsx
<SimpleSelect
  placeholder="Select a product"
  value={selectedProduct}
  options={productOptions}
  onChange={setSelectedProduct}
  className="w-[300px]" // Fixed width trigger
  // Dropdown matches trigger width (300px)
/>
```

---

## ❌ Anti-Patterns to Avoid

### ❌ NEVER: Hardcoded narrow widths
```tsx
// BAD - Too narrow, causes text wrapping
<SimpleMultiSelect
  variant="filter"
  className="w-[100px]"  // ❌ Override is too narrow
/>
```

### ❌ NEVER: Truncate text on filter variants
```tsx
// BAD - Truncating hides important filter information
<span className="truncate">
  {filterText}
</span>
```

### ❌ NEVER: Allow wrapping text
```tsx
// BAD - Creates two-line selections
<span className="break-words">
  {optionLabel}
</span>
```

---

## 🔧 Implementation Checklist

When creating or modifying dropdown components:

- [ ] Set `min-w-[180px]` on button/trigger element
- [ ] Set `min-w-[180px]` on dropdown menu panel
- [ ] Use `whitespace-nowrap` on displayed text in buttons
- [ ] Use `whitespace-nowrap` on all dropdown options
- [ ] For full-width dropdowns, add `overflow-hidden text-ellipsis` for long text
- [ ] Test with longest expected option text
- [ ] Verify no text wraps to second line in any state

---

## 📦 Affected Components

The following components follow these standards:

- `SimpleMultiSelect` (`src/shared/components/ui/SimpleMultiSelect.tsx`)
  - Filter variant: `min-w-[180px]` on trigger
  - Dropdown: `min-w-[180px]` minimum
  
- `SimpleSelect` (`src/shared/components/ui/SimpleSelect.tsx`)
  - Button: `min-w-[180px]`
  - Dropdown: `min-w-[180px]`
  
- `FloatingLabelSelect` (`src/shared/components/ui/FloatingLabelSelect.tsx`)
  - Full-width by default (uses `w-full`)
  
- `Select` (Radix UI) (`src/shared/components/ui/select.tsx`)
  - Viewport: `min-w-[var(--radix-select-trigger-width)]`

---

## 🎯 Design Token Integration

While we use hardcoded values for minimum widths in this case (as dropdown widths vary by content), all other styling must use design tokens:

```css
/* Colors */
--color-ocean-600    /* Labels, active states */
--color-gray-900     /* Selected text */
--color-gray-500     /* Placeholder text */

/* Spacing */
--space-3            /* Padding: 12px */
--space-4            /* Padding: 16px */

/* Typography */
--text-sm            /* 14px - Dropdown text */
--font-medium        /* 500 - Selected items */
```

---

## 📐 Responsive Considerations

On mobile/smaller screens:
- Dropdowns can take full width of their container
- Still maintain `min-w-[180px]` to prevent awkward narrow dropdowns
- Use `overflow-x-auto` on dropdown menus if needed for very long text
- Consider showing abbreviated labels on mobile if space is constrained

---

## 🧪 Testing Guidelines

Before merging dropdown changes:

1. **Visual Test:** Check with longest expected option text
2. **Responsive Test:** Verify behavior at 320px, 768px, 1024px, 1920px widths
3. **Accessibility Test:** Ensure all text is readable and not cut off
4. **Browser Test:** Check in Chrome, Firefox, Safari, Edge

---

---

## 🎨 Visual Design Standards

### Color Requirements

#### Button/Trigger Colors
```css
/* Border - Default */
border: 1px solid var(--color-gray-300);  /* rgb(209, 213, 219) */

/* Border - Focus */
border: 1px solid var(--color-ocean-600);  /* rgb(2, 132, 199) */

/* Border - Error */
border: 1px solid var(--color-error-300);  /* rgb(252, 165, 165) */

/* Background */
background: var(--color-white);  /* White */

/* Text - Selected */
color: var(--color-gray-900);  /* rgb(17, 24, 39) */

/* Text - Placeholder */
color: var(--color-gray-500);  /* rgb(107, 114, 128) */
```

#### Dropdown Menu Colors
```css
/* Panel Background */
background: var(--color-white);

/* Panel Border */
border: 1px solid var(--color-gray-200);

/* Option - Default */
background: transparent;
color: var(--color-gray-900);

/* Option - Hover */
background: var(--color-gray-50);

/* Option - Selected */
background: var(--color-ocean-50);
color: var(--color-ocean-900);

/* Option - Disabled */
opacity: 0.5;
cursor: not-allowed;
```

### State Visual Requirements

#### Focus State
- ✅ Ocean blue border (`var(--color-ocean-600)`)
- ✅ Optional: subtle ring (`ring-2 ring-ocean-500/20`)
- ✅ Smooth transition (`transition-colors duration-200`)
- ❌ NO black borders
- ❌ NO harsh focus rings

#### Hover State
- ✅ Subtle border color change (gray-300 → gray-400)
- ✅ Smooth transition
- ❌ NO background color change on trigger
- ❌ NO jarring color shifts

#### Disabled State
```css
/* Disabled Dropdown */
background-color: var(--color-gray-50);
color: var(--color-gray-500);
border-color: var(--color-gray-200);
cursor: not-allowed;
opacity: 1; /* Don't use opacity, use specific colors */
```

#### Error State
```css
/* Error Dropdown */
border-color: var(--color-error-300);
/* Optional error message below */
color: var(--color-error-600);
font-size: var(--text-sm);
margin-top: var(--space-1);
```

### Icon Standards

#### Chevron Icon
```tsx
<ChevronDown 
  className="h-4 w-4 text-gray-400 transition-transform duration-200" 
  style={{ 
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' 
  }}
/>
```

**Requirements:**
- ✅ Size: 16px (h-4 w-4)
- ✅ Color: gray-400 (`var(--color-gray-400)`)
- ✅ Rotate 180° when open
- ✅ Smooth transition (200ms)
- ✅ Positioned on the right
- ❌ NO left-side positioning
- ❌ NO different icons (except for specific variants)

#### Clear/Remove Icon
```tsx
<X 
  className="h-3 w-3 text-gray-400 hover:text-gray-600" 
/>
```

**Requirements:**
- ✅ Size: 12px (h-3 w-3)
- ✅ Show only when value is selected
- ✅ Hover state changes color
- ✅ Stop propagation to prevent dropdown toggle

---

## ♿ Accessibility Standards

### ARIA Requirements

#### Required ARIA Attributes
```tsx
<button
  role="combobox"
  aria-haspopup="listbox"
  aria-expanded={isOpen}
  aria-controls={dropdownId}
  aria-labelledby={labelId}
  aria-describedby={error ? errorId : undefined}
  aria-invalid={!!error}
  aria-required={required}
>
  {/* Trigger content */}
</button>

<div
  id={dropdownId}
  role="listbox"
  aria-labelledby={labelId}
>
  <div role="option" aria-selected={isSelected}>
    {/* Option content */}
  </div>
</div>
```

### Keyboard Navigation Requirements

**Required Keyboard Support:**
- ✅ `Enter/Space` - Open/close dropdown
- ✅ `Escape` - Close dropdown
- ✅ `Arrow Down` - Move to next option
- ✅ `Arrow Up` - Move to previous option
- ✅ `Home` - Jump to first option
- ✅ `End` - Jump to last option
- ✅ `Tab` - Close dropdown and move to next field
- ✅ Type-ahead search (optional but recommended)

**Multi-Select Additional:**
- ✅ `Ctrl/Cmd + A` - Select all
- ✅ `Space` - Toggle selection (keep dropdown open)
- ✅ `Enter` - Close dropdown

### Focus Management

```tsx
// ✅ CORRECT: Trap focus in dropdown when open
useEffect(() => {
  if (isOpen && dropdownRef.current) {
    // Focus first option or search input
    const firstOption = dropdownRef.current.querySelector('[role="option"]');
    firstOption?.focus();
  }
}, [isOpen]);

// ✅ CORRECT: Return focus to trigger when closing
const handleClose = () => {
  setIsOpen(false);
  triggerRef.current?.focus();
};
```

### Screen Reader Requirements

- ✅ Announce selected value
- ✅ Announce number of options
- ✅ Announce when filtering results
- ✅ Use `aria-live` for dynamic updates
- ✅ Provide clear labels for all actions

### Color Contrast

**WCAG AA Requirements:**
- ✅ Text contrast ratio: **4.5:1** minimum
- ✅ Focus indicator contrast: **3:1** minimum
- ✅ Check all color combinations:
  - Default text on white background
  - Placeholder text on white background
  - Selected item text on selected background
  - Disabled text on disabled background

---

## 🔄 Interaction Patterns

### Click Outside to Close

```tsx
// ✅ CORRECT: Close dropdown when clicking outside
useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      triggerRef.current &&
      !triggerRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  if (isOpen) {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }
}, [isOpen]);
```

**Common Mistakes:**
- ❌ Using 'click' instead of 'mousedown' (can miss clicks)
- ❌ Not removing event listener on cleanup
- ❌ Not checking both dropdown and trigger refs

### Portal Rendering

```tsx
// ✅ CORRECT: Use portal for dropdown menu
import { createPortal } from 'react-dom';

return (
  <>
    <button ref={triggerRef}>{/* Trigger */}</button>
    {isOpen && createPortal(
      <div 
        ref={dropdownRef}
        className="fixed z-[9999]"
        style={{
          top: position.top,
          left: position.left,
          width: position.width,
          // Critical: Ensure dropdown appears above everything
          zIndex: 9999,
          position: 'fixed' // Not absolute!
        }}
      >
        {/* Dropdown content */}
      </div>,
      document.body
    )}
  </>
);
```

**Requirements:**
- ✅ Use `createPortal` from 'react-dom'
- ✅ Portal to `document.body` or dedicated container
- ✅ Use `fixed` positioning (NOT absolute)
- ✅ High z-index (9999+)
- ✅ Calculate position dynamically
- ❌ NO absolute positioning relative to parent

#### ⚠️ Critical: Z-Index Stacking Issues

**Problem:** Dropdown appears **under** elements below it (cards, modals, other UI)

**Causes:**
1. Insufficient z-index value
2. Parent creates new stacking context (transform, filter, opacity, etc.)
3. Not using portal rendering
4. Using `absolute` instead of `fixed` positioning

**Solutions:**

```tsx
// ✅ SOLUTION 1: High z-index + Fixed positioning
<div 
  className="fixed"
  style={{
    zIndex: 9999,
    position: 'fixed', // Critical!
  }}
/>

// ✅ SOLUTION 2: Dedicated high z-index portal container
// In your app root or layout
<div id="dropdown-portal-root" style={{ zIndex: 10000 }} />

// In dropdown component
const portalContainer = document.getElementById('dropdown-portal-root');
createPortal(<Dropdown />, portalContainer);

// ✅ SOLUTION 3: CSS variable for consistent z-index
:root {
  --z-dropdown: 9999;
  --z-modal: 10000;
  --z-tooltip: 10001;
}

// In component
style={{ zIndex: 'var(--z-dropdown)' }}
```

**Debugging Stacking Issues:**

```tsx
// Add this temporarily to debug z-index issues
console.log({
  dropdownZ: window.getComputedStyle(dropdownRef.current).zIndex,
  dropdownPosition: window.getComputedStyle(dropdownRef.current).position,
  parentZ: window.getComputedStyle(dropdownRef.current.parentElement).zIndex,
  stackingContext: /* check for transform, filter, opacity on ancestors */
});
```

**Elements that create new stacking contexts (AVOID on dropdown ancestors):**
- `transform: translate(...)` or any transform
- `filter: blur(...)` or any filter
- `opacity: 0.99` or any opacity < 1
- `will-change: transform`
- `contain: layout/paint`
- `isolation: isolate`

### Position Calculation

#### ⭐ Smart Width Calculation (RECOMMENDED)

The dropdown should be **at least as wide as the trigger** but can be **wider** to show full content.

```tsx
// ✅ BEST: Auto-width dropdown that can exceed trigger width
const calculatePosition = () => {
  if (!triggerRef.current || !dropdownRef.current) return;
  
  const rect = triggerRef.current.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  
  // Calculate optimal width
  const triggerWidth = rect.width;
  const minWidth = 180;
  const maxWidth = 400;
  
  // Option 1: Use natural content width (dropdown measures itself)
  const contentWidth = dropdownRef.current.scrollWidth;
  const optimalWidth = Math.min(Math.max(contentWidth, triggerWidth, minWidth), maxWidth);
  
  // Option 2: Calculate from longest option (before rendering)
  const longestOptionLength = Math.max(...options.map(opt => opt.label.length));
  const estimatedWidth = longestOptionLength * 8 + 48; // 8px per char + padding
  const calculatedWidth = Math.min(Math.max(estimatedWidth, triggerWidth, minWidth), maxWidth);
  
  // Show above if not enough space below
  const showAbove = spaceBelow < 300 && spaceAbove > spaceBelow;
  
  setPosition({
    top: showAbove ? rect.top - dropdownHeight : rect.bottom + 4,
    left: rect.left,
    width: optimalWidth, // or calculatedWidth
    maxWidth: maxWidth
  });
};

// ✅ Recalculate on scroll and resize
useEffect(() => {
  if (isOpen) {
    calculatePosition();
    window.addEventListener('scroll', calculatePosition, true);
    window.addEventListener('resize', calculatePosition);
    
    return () => {
      window.removeEventListener('scroll', calculatePosition, true);
      window.removeEventListener('resize', calculatePosition);
    };
  }
}, [isOpen]);
```

#### Alternative: CSS-Based Auto Width

```tsx
// ✅ SIMPLE: Let CSS handle width automatically
<div
  ref={dropdownRef}
  className="fixed z-[9999]"
  style={{
    top: position.top,
    left: position.left,
    minWidth: Math.max(triggerWidth, 180),
    maxWidth: 400,
    width: 'auto', // Let content determine width
  }}
>
  <div className="whitespace-nowrap">
    {/* Options render at natural width */}
  </div>
</div>
```

### Multi-Select Display Patterns

**Selected Items Display:**

```tsx
// ✅ CORRECT: Show count for multiple selections
const getDisplayText = () => {
  if (value.length === 0) return placeholder;
  if (value.length === 1) {
    const option = options.find(opt => opt.value === value[0]);
    return option?.label || value[0];
  }
  return `${value.length} selected`;
};
```

**Alternative Patterns:**
1. Show first item + count: "Product A (+2 more)"
2. Show all items as chips in trigger (if space allows)
3. Show comma-separated list (truncate if too long)

---

## 🐛 Common Issues & Fixes

### Issue 1: Dropdown Appears Behind Other Elements

**Symptoms:**
- Dropdown menu is cut off by container
- Dropdown appears under other UI elements

**Causes:**
- Not using portal rendering
- Insufficient z-index
- Parent with `overflow: hidden`

**Fix:**
```tsx
// ✅ Use portal + high z-index
{isOpen && createPortal(
  <div className="fixed z-[9999]" style={{...}}>
    {/* Content */}
  </div>,
  document.body
)}
```

### Issue 2: Dropdown Closes When Clicking Inside

**Symptoms:**
- Dropdown closes when clicking search box
- Dropdown closes when clicking options

**Causes:**
- Missing `event.stopPropagation()`
- Wrong event listener placement

**Fix:**
```tsx
// ✅ Stop propagation on internal clicks
<div onClick={(e) => e.stopPropagation()}>
  <input 
    onClick={(e) => e.stopPropagation()}
    onChange={handleSearch}
  />
</div>
```

### Issue 3: Dropdown Position Off-Screen

**Symptoms:**
- Dropdown appears partially off-screen
- Dropdown cut off at bottom/right edge

**Causes:**
- Not checking viewport boundaries
- Static positioning

**Fix:**
```tsx
// ✅ Adjust position to stay in viewport
const adjustedLeft = Math.min(
  Math.max(position.left, 10), // At least 10px from left
  window.innerWidth - dropdownWidth - 10 // At least 10px from right
);

const showAbove = (window.innerHeight - rect.bottom) < dropdownHeight;
```

### Issue 4: Memory Leak from Event Listeners

**Symptoms:**
- Performance degradation over time
- Multiple event listeners attached

**Causes:**
- Not cleaning up event listeners
- Missing dependency arrays

**Fix:**
```tsx
// ✅ ALWAYS cleanup event listeners
useEffect(() => {
  if (isOpen) {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }
}, [isOpen]); // ✅ Include dependencies
```

### Issue 5: Search Doesn't Focus

**Symptoms:**
- Search input doesn't auto-focus when dropdown opens
- Have to click search box manually

**Causes:**
- Missing focus management
- Race condition in rendering

**Fix:**
```tsx
// ✅ Focus search on mount
const searchRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  if (isOpen && searchable && searchRef.current) {
    // Small delay to ensure portal is rendered
    setTimeout(() => {
      searchRef.current?.focus();
    }, 0);
  }
}, [isOpen, searchable]);
```

### Issue 6: Slow Performance with Large Lists

**Symptoms:**
- Dropdown takes time to open with 100+ items
- Scrolling is janky

**Causes:**
- Rendering all items at once
- No virtualization

**Fix:**
```tsx
// ✅ Use virtualization for large lists
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={300}
  itemCount={filteredOptions.length}
  itemSize={40}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>
      {/* Option content */}
    </div>
  )}
</FixedSizeList>
```

**Or limit items shown:**
```tsx
// Show first 50, then "show more" button
const visibleOptions = showAll 
  ? filteredOptions 
  : filteredOptions.slice(0, 50);
```

### Issue 7: Dropdown Has Scrolling (Horizontal or Vertical)

**Symptoms:**
- Horizontal scrollbar appears in dropdown
- Options are cut off and need scrolling to see
- Vertical scrolling with only a few items

**Causes:**
- Dropdown width too narrow for content
- Fixed max-height too restrictive
- Text wrapping creating unnecessary height

**Fix for Horizontal Scrolling:**
```tsx
// ❌ BAD: Fixed narrow width
<div style={{ width: 200, maxWidth: 200 }}>
  <option>Very Long Product Name Here</option>
</div>

// ✅ GOOD: Auto-width with reasonable max
<div style={{ 
  minWidth: 240,
  maxWidth: 400,
  width: 'auto' // Expands to content
}}>
  <option className="whitespace-nowrap">Very Long Product Name Here</option>
</div>
```

**Fix for Excessive Vertical Scrolling:**
```tsx
// ✅ Use adaptive height based on viewport
const getAdaptiveHeight = () => {
  const rect = triggerRef.current?.getBoundingClientRect();
  if (!rect) return 320;
  
  const viewportHeight = window.innerHeight;
  const spaceBelow = viewportHeight - rect.bottom - 20;
  const spaceAbove = rect.top - 20;
  
  // Use larger available space
  const maxSpace = Math.max(spaceBelow, spaceAbove);
  
  // Cap at sensible maximum, but allow more space if available
  return Math.min(maxSpace, 500);
};

<div style={{ 
  maxHeight: getAdaptiveHeight(),
  overflowY: 'auto' 
}}>
```

### Issue 8: Dropdown Appears Under Elements Below It

**Symptoms:**
- Dropdown is cut off by cards/containers below trigger
- Other UI elements appear over the dropdown
- Dropdown doesn't appear "on top"

**Causes:**
- Z-index too low
- Parent element creates stacking context
- Not using portal rendering
- Using `absolute` instead of `fixed` position

**Fix:**
```tsx
// ❌ BAD: Low z-index or absolute positioning
<div className="absolute z-10">...</div>

// ✅ GOOD: High z-index + fixed + portal
{createPortal(
  <div 
    className="fixed"
    style={{ 
      zIndex: 9999,
      position: 'fixed'
    }}
  >
    {/* Dropdown content */}
  </div>,
  document.body // Portal to body, not within parent
)}

// ✅ Check parent for stacking context issues
// Remove these from dropdown ancestors:
// - transform
// - filter  
// - opacity < 1
// - will-change: transform
```

---

## 🧪 Comprehensive Audit Checklist

### Visual Audit

#### Sizing & Layout
- [ ] Minimum width appropriate for trigger context
  - [ ] Filter variant: 120px minimum (can be compact)
  - [ ] Regular form: 180px minimum
- [ ] Dropdown panel wider than or equal to trigger
  - [ ] At least trigger width
  - [ ] Minimum 240px for filter dropdowns (wider to prevent scrolling)
  - [ ] Maximum 400px to prevent excessive width
  - [ ] Can be wider than trigger if needed (✅ RECOMMENDED)
- [ ] **NO horizontal scrolling** - Dropdown wide enough for content
  - [ ] All options visible without scrolling sideways
  - [ ] Width: 'auto' or calculated from longest option
- [ ] **Minimal vertical scrolling** - Optimized height
  - [ ] Adaptive max-height based on viewport space
  - [ ] Search/filter implemented if 10+ options
  - [ ] Virtualization if 100+ options
- [ ] No text wrapping to multiple lines
- [ ] All text uses `whitespace-nowrap`
- [ ] Proper padding (12-16px)
- [ ] Consistent height (36px modal, 40px regular)
- [ ] Auto-width calculation implemented (if using dynamic width)

#### Colors & Design Tokens
- [ ] NO hardcoded colors (no #hex or rgb())
- [ ] Borders use gray-300 (`var(--color-gray-300)`)
- [ ] Focus borders use ocean-600 (`var(--color-ocean-600)`)
- [ ] Selected items use ocean-50 background (`var(--color-ocean-50)`)
- [ ] Placeholder text uses gray-500 (`var(--color-gray-500)`)
- [ ] Selected text uses gray-900 (`var(--color-gray-900)`)
- [ ] Hover backgrounds use gray-50 (`var(--color-gray-50)`)

#### Icons & Indicators
- [ ] Chevron icon is 16px (h-4 w-4)
- [ ] Chevron rotates 180° when open
- [ ] Chevron color is gray-400
- [ ] Clear icon (X) is 12px (h-3 w-3)
- [ ] Clear icon only shows when value selected
- [ ] Selection checkmarks visible for multi-select

### Interaction Audit

#### Opening & Closing
- [ ] Click trigger opens dropdown
- [ ] Click outside closes dropdown
- [ ] Escape key closes dropdown
- [ ] Clicking an option selects it (single-select)
- [ ] Clicking an option toggles it (multi-select)
- [ ] Focus returns to trigger when closing

#### Keyboard Navigation
- [ ] Enter/Space opens dropdown
- [ ] Arrow keys navigate options
- [ ] Home/End jump to first/last
- [ ] Tab closes and moves to next field
- [ ] Type-ahead search works (if implemented)

#### Click Handling
- [ ] Clicking inside dropdown doesn't close it
- [ ] Clicking search box doesn't close dropdown
- [ ] Clear button works without opening dropdown
- [ ] Stopropagation properly implemented

### Position & Portal Audit

#### Portal Implementation
- [ ] Uses `createPortal` from react-dom
- [ ] Portals to document.body or dedicated container
- [ ] Uses `fixed` positioning (NOT absolute)
- [ ] Z-index is high enough (9999+)
- [ ] **Dropdown appears OVER all elements below it**
  - [ ] Not cut off by cards/containers below
  - [ ] Not hidden behind other UI elements
  - [ ] Visible over all page content
- [ ] No parent overflow issues
- [ ] No parent stacking context issues
  - [ ] No transform on ancestors
  - [ ] No filter on ancestors
  - [ ] No opacity < 1 on ancestors
  - [ ] No will-change on ancestors

#### Position Calculation
- [ ] Position calculated on open
- [ ] Position updates on scroll
- [ ] Position updates on resize
- [ ] Dropdown stays within viewport
- [ ] Shows above trigger if no space below
- [ ] Horizontal position adjusted if near edge
- [ ] Width accounts for longest option (no horizontal scroll)
- [ ] Height adaptive to viewport space (minimal vertical scroll)

### Accessibility Audit

#### ARIA Attributes
- [ ] `role="combobox"` on trigger
- [ ] `aria-haspopup="listbox"`
- [ ] `aria-expanded` reflects state
- [ ] `aria-controls` references dropdown
- [ ] `role="listbox"` on dropdown
- [ ] `role="option"` on each option
- [ ] `aria-selected` on selected options
- [ ] `aria-invalid` when error present
- [ ] `aria-required` when required

#### Labels & Descriptions
- [ ] Visible label present
- [ ] Label associated with control
- [ ] Error message associated with control
- [ ] Unique IDs for all ARIA references

#### Focus Management
- [ ] Focus visible indicator
- [ ] Focus moves to search/first option on open
- [ ] Focus returns to trigger on close
- [ ] Focus doesn't escape dropdown when open
- [ ] Tab closes dropdown properly

#### Color Contrast
- [ ] Default text: 4.5:1 ratio minimum
- [ ] Placeholder text: 4.5:1 ratio minimum
- [ ] Selected text: 4.5:1 ratio minimum
- [ ] Disabled text: readable (even if lower contrast)
- [ ] Focus indicator: 3:1 ratio minimum

### Content Audit

#### States
- [ ] Empty state message present
- [ ] Loading state handled
- [ ] Error state displayed properly
- [ ] Disabled state styled correctly
- [ ] No selection state (placeholder) works

#### Multi-Select Specific
- [ ] Shows count when multiple selected
- [ ] "Clear all" button present and works
- [ ] Selected items indicated visually
- [ ] Can toggle individual selections
- [ ] Selection count accurate

#### Search (if implemented)
- [ ] Search input auto-focuses
- [ ] Search filters options correctly
- [ ] No results message appears
- [ ] Search clears on close
- [ ] Case-insensitive search

### Performance Audit

#### Rendering
- [ ] No unnecessary re-renders
- [ ] Options memoized if static
- [ ] Large lists virtualized (100+ items)
- [ ] No lag when opening
- [ ] Smooth scrolling

#### Event Listeners
- [ ] Event listeners cleaned up on unmount
- [ ] No duplicate event listeners
- [ ] Proper dependency arrays in useEffect
- [ ] No memory leaks

### Code Quality Audit

#### Component Structure
- [ ] Props interface well-defined
- [ ] TypeScript types complete (no `any`)
- [ ] Default props documented
- [ ] Ref forwarding if needed

#### Error Handling
- [ ] Handles missing options gracefully
- [ ] Handles invalid values gracefully
- [ ] Console errors/warnings addressed
- [ ] Edge cases considered

### Browser & Device Audit

#### Cross-Browser
- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works in Edge
- [ ] No browser-specific bugs

#### Responsive
- [ ] Works at 320px (mobile)
- [ ] Works at 768px (tablet)
- [ ] Works at 1024px (desktop)
- [ ] Works at 1920px+ (large screens)
- [ ] Touch interactions work on mobile

---

## 🔍 Troubleshooting Guide

### Quick Diagnosis Table

| Problem | Likely Cause | Quick Fix |
|---------|--------------|-----------|
| Text wrapping | Width too narrow | Add `min-w-[240px]` and `whitespace-nowrap` |
| **Horizontal scrolling** | **Dropdown too narrow** | **Use `width: 'auto'` with `min-w-[240px]` and `max-w-[400px]`** |
| **Vertical scrolling (excessive)** | **Fixed max-height too small** | **Use adaptive height based on viewport space** |
| **Dropdown under elements below** | **Low z-index or stacking context** | **Use `z-[9999]` + `fixed` + portal to body** |
| Dropdown hidden | No portal / low z-index | Use `createPortal` with `z-[9999]` |
| Closes on click inside | Missing stopPropagation | Add `onClick={(e) => e.stopPropagation()}` |
| Position off-screen | No viewport check | Add boundary detection logic |
| Won't close on outside click | Event listener issue | Check mousedown listener setup |
| Slow with many items | No optimization | Add virtualization or limit |
| Focus not visible | Missing styles | Add focus ring styles |
| Screen reader issues | Missing ARIA | Add required ARIA attributes |
| Memory leak | No cleanup | Add useEffect cleanup functions |
| Wrong colors | Hardcoded values | Replace with design tokens |

---

## 📋 Code Review Checklist

Use this when reviewing dropdown PRs:

### Must Check
- [ ] ✅ Minimum 240px dropdown width for filters (prevents scrolling)
- [ ] ✅ **NO horizontal scrolling** - dropdown auto-sized to content
- [ ] ✅ **NO excessive vertical scrolling** - adaptive height used
- [ ] ✅ No text wrapping (`whitespace-nowrap`)
- [ ] ✅ Uses design tokens (no hardcoded colors)
- [ ] ✅ Portal rendering implemented (to document.body)
- [ ] ✅ **Z-index high enough** (9999+) - appears over all elements below
- [ ] ✅ **Fixed positioning** (not absolute)
- [ ] ✅ Click outside to close works
- [ ] ✅ ARIA attributes complete
- [ ] ✅ Keyboard navigation works
- [ ] ✅ Focus management correct
- [ ] ✅ Event listeners cleaned up
- [ ] ✅ TypeScript types complete

### Should Check
- [ ] Performance optimized for large lists
- [ ] Position adjusts for viewport boundaries
- [ ] Error states handled
- [ ] Loading states handled
- [ ] Mobile/touch interactions work
- [ ] Disabled state styled correctly

### Nice to Have
- [ ] Search functionality (if applicable)
- [ ] Type-ahead search
- [ ] Virtualization (for 100+ items)
- [ ] Animations smooth
- [ ] Tests included

---

## 📝 Summary

**Golden Rules:**
1. Dropdowns display content on **one line only** (no text wrapping)
2. **NO horizontal scrolling** - dropdown width auto-sized to content (min 240px)
3. **NO excessive vertical scrolling** - adaptive height, search/filter for long lists
4. **Dropdown appears OVER everything** - z-index 9999+, fixed position, portal to body
5. Use design tokens - **no hardcoded values**
6. Portal rendering with high z-index (not caught by parent stacking contexts)
7. Complete ARIA attributes
8. Proper keyboard navigation
9. Clean up event listeners
10. Test with real, long content

Use this document as your **complete reference** for all dropdown-related work. Audit existing dropdowns against these standards regularly.

---

## 🔗 Related Documentation

- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`
- **Components Catalog:** `AVAILABLE_COMPONENTS_CATALOG.md`
- **Accessibility Guide:** `src/shared/design-system/guides/accessibility.md`
- **Component Creation:** `src/shared/design-system/guides/component-creation.md`

