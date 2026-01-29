# Accessibility Guidelines

## 🎯 Core Principles

### 1. **WCAG 2.1 AA Compliance**
All components must meet Web Content Accessibility Guidelines Level AA standards.

### 2. **Inclusive Design**
Design for users with diverse abilities, including:
- Visual impairments (blindness, low vision, color blindness)
- Motor impairments (limited fine motor control)
- Cognitive impairments (memory, attention, processing)
- Hearing impairments (deafness, hard of hearing)

### 3. **Progressive Enhancement**
Ensure core functionality works without JavaScript, then enhance with interactive features.

## 🔧 Implementation Standards

### **Semantic HTML**
```tsx
// ✅ Good - Semantic structure
<main>
  <section aria-labelledby="products-heading">
    <h2 id="products-heading">Products</h2>
    <table role="table" aria-label="Product list">
      <thead>
        <tr role="row">
          <th role="columnheader" aria-sort="ascending">Name</th>
        </tr>
      </thead>
    </table>
  </section>
</main>

// ❌ Bad - Generic divs without semantic meaning
<div>
  <div>Products</div>
  <div>
    <div>Name</div>
  </div>
</div>
```

### **ARIA Attributes**
```tsx
// Form fields
<FloatingLabelInput
  label="Product Name"
  aria-describedby="name-help"
  aria-required="true"
  aria-invalid={hasError ? 'true' : 'false'}
/>
<div id="name-help" className="text-sm text-gray-600">
  Enter a unique product name
</div>

// Interactive elements
<Button
  aria-expanded={isOpen}
  aria-haspopup="true"
  aria-controls="dropdown-menu"
>
  Options
</Button>
<div id="dropdown-menu" role="menu" aria-label="Product options">
  <button role="menuitem">Edit</button>
  <button role="menuitem">Delete</button>
</div>
```

### **Keyboard Navigation**
```tsx
// Proper focus management
const handleKeyDown = (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Escape':
      closeModal()
      previousFocusRef.current?.focus()
      break
    case 'Tab':
      // Allow natural tab order
      break
    case 'ArrowDown':
      event.preventDefault()
      focusNextItem()
      break
  }
}

// Focus indicators
<Button className="focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:ring-offset-2">
  Accessible Button
</Button>
```

## 🎨 Visual Accessibility

### **Color Contrast**
```css
/* Minimum contrast ratios (WCAG AA) */
--text-on-light: #1f2937;    /* 4.5:1 ratio */
--text-on-dark: #ffffff;     /* 4.5:1 ratio */
--link-color: #0066cc;       /* 4.5:1 on white */
--error-color: #dc2626;      /* 4.5:1 on white */

/* Enhanced contrast for better readability */
--text-primary: #111827;     /* 7:1 ratio (AAA) */
--text-secondary: #374151;   /* 5:1 ratio */
```

### **Color Independence**
```tsx
// ✅ Good - Multiple indicators
<span className={cn(
  "inline-flex items-center px-2 py-1 text-xs font-medium rounded-full",
  status === 'active' 
    ? "bg-green-100 text-green-800" 
    : "bg-red-100 text-red-800"
)}>
  {status === 'active' ? (
    <>
      <CheckCircle className="h-3 w-3 mr-1" />
      Active
    </>
  ) : (
    <>
      <XCircle className="h-3 w-3 mr-1" />
      Inactive
    </>
  )}
</span>

// ❌ Bad - Color only
<span className={status === 'active' ? 'text-green-600' : 'text-red-600'}>
  {status}
</span>
```

### **Focus Indicators**
```css
/* Consistent focus styling */
.focus-ring {
  @apply focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:ring-offset-2;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .focus-ring:focus {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
}
```

## 📱 Responsive Accessibility

### **Touch Targets**
```tsx
// Minimum 44px touch targets
<Button className="min-h-[44px] min-w-[44px] p-2">
  <Edit className="h-4 w-4" />
</Button>

// Adequate spacing between interactive elements
<div className="flex gap-2">
  <Button size="sm">Edit</Button>
  <Button size="sm">Delete</Button>
</div>
```

### **Responsive Text**
```css
/* Scalable text that respects user preferences */
.responsive-text {
  font-size: clamp(0.875rem, 2.5vw, 1rem);
  line-height: 1.5;
}

/* Respect user motion preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🧪 Testing Guidelines

### **Automated Testing**
```tsx
// Jest + Testing Library accessibility tests
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'

expect.extend(toHaveNoViolations)

test('component is accessible', async () => {
  const { container } = render(<MyComponent />)
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})

// Screen reader testing
test('announces content correctly', () => {
  render(<ProductTable products={mockProducts} />)
  
  expect(screen.getByRole('table')).toHaveAccessibleName('Product list')
  expect(screen.getByRole('columnheader', { name: 'Product Name' })).toBeInTheDocument()
})
```

### **Manual Testing Checklist**
- [ ] **Keyboard only**: Can navigate entire interface with keyboard
- [ ] **Screen reader**: Content is announced logically
- [ ] **High contrast**: Interface remains usable in high contrast mode
- [ ] **Zoom**: Interface works at 200% zoom level
- [ ] **Color blindness**: Information isn't conveyed by color alone
- [ ] **Motion**: Respects reduced motion preferences

### **Screen Reader Testing**
```tsx
// Proper heading hierarchy
<h1>Magazine Manager</h1>
  <h2>Products</h2>
    <h3>Product Details</h3>
    <h3>Product Actions</h3>
  <h2>Analytics</h2>

// Descriptive link text
<Link to="/products/123">
  View details for {productName}
</Link>

// Form labels and descriptions
<FloatingLabelInput
  label="Product SKU"
  aria-describedby="sku-help"
/>
<div id="sku-help">
  Unique identifier for inventory tracking
</div>
```

## 🎯 Component-Specific Guidelines

### **Tables**
```tsx
<EnhancedDataTable
  data={products}
  columns={columns}
  aria-label="Product inventory list"
  caption="List of all products with their details and actions"
/>

// Column headers with sorting
<th
  role="columnheader"
  aria-sort={sortDirection}
  tabIndex={0}
  onClick={handleSort}
  onKeyDown={handleKeySort}
>
  Product Name
</th>
```

### **Forms**
```tsx
// Required field indicators
<FloatingLabelInput
  label="Product Name"
  required
  aria-required="true"
  aria-describedby="name-error"
/>
{error && (
  <div id="name-error" role="alert" className="text-red-600">
    {error.message}
  </div>
)}

// Fieldset grouping
<fieldset>
  <legend>Product Details</legend>
  <FloatingLabelInput label="Name" />
  <FloatingLabelInput label="SKU" />
</fieldset>
```

### **Modals**
```tsx
const Modal = ({ isOpen, onClose, title, children }) => {
  const previousFocusRef = useRef<HTMLElement>()
  
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement
      // Focus first focusable element in modal
    } else {
      // Return focus to previous element
      previousFocusRef.current?.focus()
    }
  }, [isOpen])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50"
    >
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-md w-full">
          <h2 id="modal-title">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  )
}
```

### **Tooltips**
```tsx
<Tooltip content="Additional information about this field">
  <button
    aria-describedby="tooltip-id"
    onMouseEnter={showTooltip}
    onFocus={showTooltip}
  >
    <InfoIcon className="h-4 w-4" />
    <span className="sr-only">More information</span>
  </button>
</Tooltip>
```

## 🔍 Common Issues and Solutions

### **Missing Labels**
```tsx
// ❌ Problem
<input placeholder="Search products..." />

// ✅ Solution
<label htmlFor="search" className="sr-only">Search products</label>
<input id="search" placeholder="Search products..." />
```

### **Poor Focus Management**
```tsx
// ❌ Problem - Focus lost when content changes
const [showDetails, setShowDetails] = useState(false)

// ✅ Solution - Manage focus explicitly
const toggleDetails = () => {
  setShowDetails(!showDetails)
  if (!showDetails) {
    // Focus first element in details
    setTimeout(() => detailsRef.current?.focus(), 0)
  }
}
```

### **Insufficient Color Contrast**
```tsx
// ❌ Problem
<span className="text-gray-400">Important information</span>

// ✅ Solution
<span className="text-gray-600">Important information</span>
```

## 📚 Resources

### **Testing Tools**
- [axe DevTools](https://www.deque.com/axe/devtools/) - Browser extension for accessibility testing
- [WAVE](https://wave.webaim.org/) - Web accessibility evaluation tool
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Built-in Chrome accessibility audit

### **Screen Readers**
- **NVDA** (Windows) - Free screen reader for testing
- **JAWS** (Windows) - Popular commercial screen reader
- **VoiceOver** (macOS/iOS) - Built-in Apple screen reader
- **TalkBack** (Android) - Built-in Android screen reader

### **Guidelines and Standards**
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Resources](https://webaim.org/resources/)

---

**Remember**: Accessibility is not optional. It's a fundamental requirement for inclusive web applications.