# `/add-component-tests` - Add Component Tests

## Purpose

Automatically generates comprehensive React component tests using React Testing Library. Creates test files with proper structure, mocks, and common test cases.

## Usage

```bash
/add-component-tests Component: [ComponentName] File: [path/to/Component.tsx] Description: [Brief description]
```

## Examples

### Basic Component Test

```bash
/add-component-tests Component: ContactCardView File: src/features/email-marketing/components/contacts/ContactCardView.tsx Description: Contact card display component
```

### Form Component Test

```bash
/add-component-tests Component: ContactFormModal File: src/features/email-marketing/components/contacts/ContactFormModal.tsx Description: Contact form with validation
```

### Table Component Test

```bash
/add-component-tests Component: SubscriptionList File: src/features/subscription-management/components/list-page/SubscriptionList.tsx Description: Subscription table with sorting and filtering
```

## What It Does

1. **Analyzes the component** to understand:
   - Props interface
   - Event handlers
   - Conditional rendering
   - State management
   - External dependencies

2. **Generates comprehensive test file** with:
   - Test setup and utilities
   - Mock data factories
   - Rendering tests
   - Interaction tests
   - Edge case tests
   - Accessibility tests
   - Error state tests

3. **Creates test structure**:
   - Uses `@/shared/testing/component-test-utils` for rendering
   - Follows Testing Library best practices
   - Includes proper TypeScript types
   - Uses Vitest for test runner

## Generated Test Structure

```tsx
/**
 * [ComponentName] Component Tests
 * 
 * Tests for [description] including:
 * - [Key functionality 1]
 * - [Key functionality 2]
 * - [Key functionality 3]
 */

import React from 'react'
import { vi } from 'vitest'
import { render, screen, userEvent } from '@/shared/testing/component-test-utils'
import { ComponentName } from '../ComponentName'
import type { ComponentProps } from '../types'

describe('ComponentName', () => {
  // Mock data
  const mockProps: ComponentProps = {
    // ... props
  }

  const defaultProps = {
    // ... default props
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Rendering', () => {
    it('should render component', () => {
      // Test implementation
    })

    it('should render with required props', () => {
      // Test implementation
    })

    it('should handle empty state', () => {
      // Test implementation
    })
  })

  describe('Interactions', () => {
    it('should handle click events', async () => {
      // Test implementation
    })

    it('should handle form submissions', async () => {
      // Test implementation
    })
  })

  describe('Edge Cases', () => {
    it('should handle null/undefined values', () => {
      // Test implementation
    })
  })

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      // Test implementation
    })
  })
})
```

## Test Categories Generated

### 1. Rendering Tests
- Basic rendering
- Conditional rendering
- Empty states
- Loading states
- Error states

### 2. Interaction Tests
- Click handlers
- Form submissions
- Input changes
- Dropdown selections
- Modal open/close

### 3. Props Tests
- Required props
- Optional props
- Default values
- Prop validation

### 4. State Tests
- State changes
- State persistence
- State reset

### 5. Edge Cases
- Null/undefined handling
- Empty arrays/objects
- Boundary values
- Error conditions

### 6. Accessibility
- ARIA labels
- Keyboard navigation
- Screen reader support
- Focus management

## Implementation Steps

### Step 1: Analyze Component

1. Read the component file
2. Identify:
   - Props interface
   - Event handlers
   - Conditional logic
   - External dependencies
   - State management

### Step 2: Generate Test File

1. Create test file at: `[component-dir]/__tests__/[ComponentName].test.tsx`
2. Import necessary dependencies
3. Create mock data factories
4. Generate test structure

### Step 3: Add Test Cases

1. **Rendering Tests**
   ```tsx
   describe('Rendering', () => {
     it('should render component', () => {
       render(<ComponentName {...defaultProps} />)
       expect(screen.getByText('Expected Text')).toBeInTheDocument()
     })
   })
   ```

2. **Interaction Tests**
   ```tsx
   describe('Interactions', () => {
     it('should call onClick when button is clicked', async () => {
       const onClick = vi.fn()
       const { user } = render(<ComponentName onClick={onClick} />)
       
       await user.click(screen.getByRole('button'))
       expect(onClick).toHaveBeenCalled()
     })
   })
   ```

3. **Edge Case Tests**
   ```tsx
   describe('Edge Cases', () => {
     it('should handle empty data', () => {
       render(<ComponentName data={[]} />)
       expect(screen.getByText('No data')).toBeInTheDocument()
     })
   })
   ```

### Step 4: Add Mocks

1. Mock external dependencies
2. Mock API calls
3. Mock hooks
4. Mock context providers

### Step 5: Verify Test File

1. Check imports are correct
2. Verify test structure
3. Ensure all props are tested
4. Check accessibility tests

## Test Utilities Used

### From `@/shared/testing/component-test-utils`:

- `renderWithProviders()` - Render with providers
- `userEvent` - User interaction simulation
- `waitForAsync()` - Wait for async operations
- `createMockHandlers()` - Create mock event handlers

## Best Practices

### ✅ DO

- Test user-facing behavior, not implementation
- Use `screen.getByRole()` for queries
- Test accessibility
- Test edge cases
- Use descriptive test names
- Group related tests with `describe`
- Clean up mocks in `beforeEach`

### ❌ DON'T

- Don't test implementation details
- Don't use `container.querySelector()` unless necessary
- Don't skip accessibility tests
- Don't test third-party library code
- Don't create overly complex mocks

## Common Patterns

### Testing Forms

```tsx
describe('Form Submission', () => {
  it('should submit form with valid data', async () => {
    const onSubmit = vi.fn()
    const { user } = render(<ContactForm onSubmit={onSubmit} />)
    
    await user.type(screen.getByLabelText('Email'), 'test@example.com')
    await user.click(screen.getByRole('button', { name: /submit/i }))
    
    expect(onSubmit).toHaveBeenCalledWith({
      email: 'test@example.com'
    })
  })
})
```

### Testing Modals

```tsx
describe('Modal', () => {
  it('should open when trigger is clicked', async () => {
    const { user } = render(<Modal trigger={<Button>Open</Button>} />)
    
    await user.click(screen.getByRole('button', { name: /open/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })
})
```

### Testing Tables

```tsx
describe('Table', () => {
  it('should render table rows', () => {
    render(<DataTable data={mockData} />)
    
    expect(screen.getByText('Row 1')).toBeInTheDocument()
    expect(screen.getByText('Row 2')).toBeInTheDocument()
  })
})
```

## Integration with Existing Tests

The command will:
- ✅ Check if test file already exists
- ✅ Preserve existing tests
- ✅ Add new test cases if needed
- ✅ Update imports if necessary

## File Location

Tests are created in:
```
[component-dir]/__tests__/[ComponentName].test.tsx
```

For example:
- Component: `src/features/email-marketing/components/contacts/ContactCardView.tsx`
- Test: `src/features/email-marketing/components/contacts/__tests__/ContactCardView.test.tsx`

## Dependencies

- `@testing-library/react` - Component testing
- `@testing-library/user-event` - User interactions
- `vitest` - Test runner
- `@/shared/testing/component-test-utils` - Shared utilities

## Related Commands

- `/add-column-picker-to-pages` - Add column picker to tables
- `/fix-filter-bar` - Fix filter bar implementation
- `/add-unit-tests` - Add unit tests for services/hooks

## Notes

- Tests use Vitest, not Jest
- Tests use React Testing Library best practices
- All tests should be accessible and user-focused
- Mock external dependencies appropriately
- Follow the existing test patterns in the codebase

