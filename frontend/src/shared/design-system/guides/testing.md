# Testing Guidelines

## 🎯 Testing Philosophy

### **Component-Driven Testing**
Test components in isolation and integration to ensure reliability and maintainability.

### **Accessibility-First**
Every component must pass accessibility tests before being considered complete.

### **User-Centric Approach**
Test how users interact with components, not implementation details.

## 🧪 Testing Types

### **1. Unit Tests**
Test individual component functionality and props.

```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { FloatingLabelInput } from '../FloatingLabelInput'

describe('FloatingLabelInput', () => {
  it('renders with label and input', () => {
    render(
      <FloatingLabelInput 
        label="Product Name" 
        value="" 
        onChange={() => {}} 
      />
    )
    
    expect(screen.getByLabelText('Product Name')).toBeInTheDocument()
  })

  it('floats label when input has value', () => {
    render(
      <FloatingLabelInput 
        label="Product Name" 
        value="Test Product" 
        onChange={() => {}} 
      />
    )
    
    const label = screen.getByText('Product Name')
    expect(label).toHaveClass('floating-label--active')
  })
})
```

### **2. Integration Tests**
Test component interactions and data flow.

```tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { EnhancedDataTable } from '../EnhancedDataTable'

describe('EnhancedDataTable Integration', () => {
  it('handles sorting and selection together', async () => {
    const mockData = [
      { id: '1', name: 'Product A', status: 'active' },
      { id: '2', name: 'Product B', status: 'inactive' }
    ]
    
    const onSort = vi.fn()
    const onRowSelect = vi.fn()
    
    render(
      <EnhancedDataTable
        data={mockData}
        columns={mockColumns}
        onSort={onSort}
        onRowSelect={onRowSelect}
        enableSelection
      />
    )
    
    // Test sorting
    fireEvent.click(screen.getByRole('columnheader', { name: 'Name' }))
    expect(onSort).toHaveBeenCalled()
    
    // Test selection
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select Product A' }))
    expect(onRowSelect).toHaveBeenCalledWith([mockData[0]])
  })
})
```

### **3. Accessibility Tests**
Ensure components meet WCAG standards.

```tsx
import { render } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { ProductFormModal } from '../ProductFormModal'

expect.extend(toHaveNoViolations)

describe('ProductFormModal Accessibility', () => {
  it('has no accessibility violations', async () => {
    const { container } = render(
      <ProductFormModal isOpen onClose={() => {}} />
    )
    
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('manages focus correctly', () => {
    render(<ProductFormModal isOpen onClose={() => {}} />)
    
    // Modal should trap focus
    expect(document.activeElement).toBeInTheDocument()
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement)
  })
})
```

### **4. Visual Regression Tests**
Ensure components render consistently across changes.

```tsx
import { render } from '@testing-library/react'
import { ProductCard } from '../ProductCard'

describe('ProductCard Visual', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ProductCard
        product={{
          id: '1',
          name: 'Test Product',
          status: 'active',
          price: 99.99
        }}
      />
    )
    
    expect(container.firstChild).toMatchSnapshot()
  })
})
```

## 🎨 Design System Testing

### **Component Library Tests**
```tsx
// Test design system components follow standards
describe('Design System Compliance', () => {
  it('uses consistent button heights', () => {
    render(<Button size="sm">Small</Button>)
    render(<Button size="md">Medium</Button>)
    render(<Button size="lg">Large</Button>)
    
    expect(screen.getByRole('button', { name: 'Small' })).toHaveClass('h-8')
    expect(screen.getByRole('button', { name: 'Medium' })).toHaveClass('h-10')
    expect(screen.getByRole('button', { name: 'Large' })).toHaveClass('h-12')
  })

  it('applies ocean theme colors correctly', () => {
    render(<Button variant="primary">Primary</Button>)
    
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-ocean-600', 'hover:bg-ocean-700')
  })
})
```

### **Token Validation Tests**
```tsx
// Test design tokens are applied correctly
describe('Design Tokens', () => {
  it('uses correct spacing tokens', () => {
    render(
      <div className="space-y-4">
        <div>Item 1</div>
        <div>Item 2</div>
      </div>
    )
    
    // Verify spacing is applied via CSS custom properties
    const container = screen.getByText('Item 1').parentElement
    const styles = getComputedStyle(container)
    expect(styles.getPropertyValue('--space-4')).toBe('1rem')
  })
})
```

## 📱 Responsive Testing

### **Viewport Testing**
```tsx
import { render } from '@testing-library/react'
import { ResizeObserver } from '@testing-library/jest-dom'

// Mock ResizeObserver for responsive tests
global.ResizeObserver = ResizeObserver

describe('Responsive Behavior', () => {
  it('adapts layout for mobile', () => {
    // Mock mobile viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    })
    
    render(<ResponsiveGrid items={mockItems} />)
    
    // Should show single column on mobile
    expect(screen.getByTestId('grid')).toHaveClass('grid-cols-1')
  })

  it('shows full layout on desktop', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })
    
    render(<ResponsiveGrid items={mockItems} />)
    
    // Should show multiple columns on desktop
    expect(screen.getByTestId('grid')).toHaveClass('lg:grid-cols-3')
  })
})
```

## 🔧 Testing Utilities

### **Custom Render Function**
```tsx
// test-utils.tsx
import { render, RenderOptions } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </QueryClientProvider>
  )
}

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options })

export * from '@testing-library/react'
export { customRender as render }
```

### **Mock Data Factories**
```tsx
// test-factories.ts
export const createMockProduct = (overrides = {}) => ({
  id: '1',
  name: 'Test Product',
  description: 'Test description',
  status: 'active' as const,
  price: 99.99,
  sku: 'TEST-001',
  ...overrides,
})

export const createMockProducts = (count = 3) =>
  Array.from({ length: count }, (_, i) =>
    createMockProduct({
      id: String(i + 1),
      name: `Product ${i + 1}`,
      sku: `TEST-${String(i + 1).padStart(3, '0')}`,
    })
  )
```

### **Component Test Helpers**
```tsx
// component-test-helpers.ts
export const expectToBeAccessible = async (container: HTMLElement) => {
  const results = await axe(container)
  expect(results).toHaveNoViolations()
}

export const expectFocusManagement = (element: HTMLElement) => {
  expect(element).toHaveFocus()
  expect(element).toHaveAttribute('tabindex', '0')
}

export const expectDesignSystemCompliance = (element: HTMLElement) => {
  // Check for consistent spacing, colors, typography
  const styles = getComputedStyle(element)
  expect(styles.fontFamily).toContain('Inter') // Design system font
}
```

## 🚀 Testing Workflows

### **Pre-commit Testing**
```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "prettier --write",
      "npm run test:related"
    ]
  }
}
```

### **CI/CD Pipeline**
```yaml
# .github/workflows/test.yml
name: Test Suite
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run unit tests
        run: npm run test:unit
      
      - name: Run integration tests
        run: npm run test:integration
      
      - name: Run accessibility tests
        run: npm run test:a11y
      
      - name: Run visual regression tests
        run: npm run test:visual
```

### **Test Coverage Requirements**
```json
// jest.config.js
module.exports = {
  collectCoverageFrom: [
    'src/shared/components/**/*.{ts,tsx}',
    'src/features/**/components/**/*.{ts,tsx}',
    '!**/*.stories.{ts,tsx}',
    '!**/*.test.{ts,tsx}',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
    './src/shared/components/': {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
}
```

## 📋 Testing Checklist

### **Component Testing**
- [ ] **Rendering**: Component renders without crashing
- [ ] **Props**: All props work as expected
- [ ] **Events**: User interactions trigger correct callbacks
- [ ] **States**: Component handles different states correctly
- [ ] **Edge cases**: Handles empty data, errors, loading states

### **Accessibility Testing**
- [ ] **Automated**: Passes axe accessibility tests
- [ ] **Keyboard**: Full keyboard navigation support
- [ ] **Screen reader**: Content announced correctly
- [ ] **Focus**: Proper focus management
- [ ] **Contrast**: Meets WCAG color contrast requirements

### **Integration Testing**
- [ ] **Data flow**: Props and callbacks work in context
- [ ] **Router**: Navigation and routing work correctly
- [ ] **API**: Handles API responses and errors
- [ ] **State management**: Global state updates correctly

### **Visual Testing**
- [ ] **Snapshots**: Visual regression tests pass
- [ ] **Responsive**: Works across different screen sizes
- [ ] **Themes**: Supports light/dark themes if applicable
- [ ] **Browser**: Cross-browser compatibility

## 🔍 Common Testing Patterns

### **Form Testing**
```tsx
describe('ProductForm', () => {
  it('validates required fields', async () => {
    render(<ProductForm onSubmit={mockSubmit} />)
    
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    
    await waitFor(() => {
      expect(screen.getByText('Product name is required')).toBeInTheDocument()
    })
    expect(mockSubmit).not.toHaveBeenCalled()
  })

  it('submits valid data', async () => {
    render(<ProductForm onSubmit={mockSubmit} />)
    
    fireEvent.change(screen.getByLabelText('Product Name'), {
      target: { value: 'Test Product' }
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        name: 'Test Product'
      })
    })
  })
})
```

### **Table Testing**
```tsx
describe('ProductTable', () => {
  it('displays products correctly', () => {
    render(<ProductTable products={mockProducts} />)
    
    mockProducts.forEach(product => {
      expect(screen.getByText(product.name)).toBeInTheDocument()
    })
  })

  it('handles sorting', async () => {
    const onSort = vi.fn()
    render(<ProductTable products={mockProducts} onSort={onSort} />)
    
    fireEvent.click(screen.getByRole('columnheader', { name: 'Name' }))
    
    expect(onSort).toHaveBeenCalledWith([
      { field: 'name', direction: 'asc' }
    ])
  })
})
```

---

**Remember**: Good tests make refactoring safe and catch bugs before users do. Invest in comprehensive testing for long-term maintainability.