---
name: test-generator
description: Generate comprehensive test cases for components and functions
---

# 🧪 Test Generator

Generate comprehensive test suites for components, hooks, and utility functions.

---

## What This Command Generates

### For React Components:
- Render tests
- Props tests
- User interaction tests
- Edge case tests
- Accessibility tests

### For Custom Hooks:
- State management tests
- Side effect tests
- Dependency tests
- Return value tests

### For Utility Functions:
- Input/output tests
- Edge case tests
- Error handling tests
- Type validation tests

---

## Test Structure

### 1. 📦 Component Tests

Generate test file structure:

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { ComponentName } from './ComponentName';

expect.extend(toHaveNoViolations);

describe('ComponentName', () => {
  // 1. RENDER TESTS
  describe('Rendering', () => {
    test('renders without crashing', () => {
      render(<ComponentName />);
      expect(screen.getByRole('...')).toBeInTheDocument();
    });

    test('renders with required props', () => {
      render(<ComponentName prop1="value" />);
      expect(screen.getByText('...')).toBeInTheDocument();
    });

    test('renders loading state', () => {
      render(<ComponentName isLoading />);
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    test('renders error state', () => {
      render(<ComponentName error="Error message" />);
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });

    test('renders empty state', () => {
      render(<ComponentName items={[]} />);
      expect(screen.getByText('No items found')).toBeInTheDocument();
    });
  });

  // 2. INTERACTION TESTS
  describe('User Interactions', () => {
    test('handles button click', async () => {
      const handleClick = jest.fn();
      render(<ComponentName onClick={handleClick} />);
      
      const button = screen.getByRole('button', { name: '...' });
      await userEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('handles form submission', async () => {
      const handleSubmit = jest.fn();
      render(<ComponentName onSubmit={handleSubmit} />);
      
      const input = screen.getByLabelText('...');
      await userEvent.type(input, 'test value');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await userEvent.click(submitButton);
      
      expect(handleSubmit).toHaveBeenCalledWith({
        // expected data
      });
    });

    test('handles keyboard navigation', async () => {
      render(<ComponentName />);
      
      const button = screen.getByRole('button');
      button.focus();
      
      expect(button).toHaveFocus();
      
      await userEvent.keyboard('{Enter}');
      // Assert expected behavior
    });
  });

  // 3. PROPS TESTS
  describe('Props', () => {
    test('applies custom className', () => {
      render(<ComponentName className="custom-class" />);
      expect(screen.getByRole('...')).toHaveClass('custom-class');
    });

    test('handles disabled state', () => {
      render(<ComponentName disabled />);
      expect(screen.getByRole('button')).toBeDisabled();
    });

    test('shows different variants', () => {
      const { rerender } = render(<ComponentName variant="primary" />);
      expect(screen.getByRole('button')).toHaveClass('variant-primary');
      
      rerender(<ComponentName variant="secondary" />);
      expect(screen.getByRole('button')).toHaveClass('variant-secondary');
    });
  });

  // 4. STATE TESTS
  describe('State Management', () => {
    test('updates state on user input', async () => {
      render(<ComponentName />);
      
      const input = screen.getByRole('textbox');
      await userEvent.type(input, 'new value');
      
      expect(input).toHaveValue('new value');
    });

    test('resets state on clear', async () => {
      render(<ComponentName />);
      
      const input = screen.getByRole('textbox');
      await userEvent.type(input, 'value');
      
      const clearButton = screen.getByRole('button', { name: 'Clear' });
      await userEvent.click(clearButton);
      
      expect(input).toHaveValue('');
    });
  });

  // 5. ASYNC TESTS
  describe('Async Behavior', () => {
    test('loads data on mount', async () => {
      render(<ComponentName />);
      
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
      
      await waitFor(() => {
        expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
      });
      
      expect(screen.getByText('Loaded data')).toBeInTheDocument();
    });

    test('handles API errors', async () => {
      // Mock API to return error
      jest.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('API Error'));
      
      render(<ComponentName />);
      
      await waitFor(() => {
        expect(screen.getByText(/error/i)).toBeInTheDocument();
      });
    });
  });

  // 6. EDGE CASES
  describe('Edge Cases', () => {
    test('handles null/undefined props gracefully', () => {
      render(<ComponentName data={null} />);
      expect(screen.getByText('No data')).toBeInTheDocument();
    });

    test('handles empty arrays', () => {
      render(<ComponentName items={[]} />);
      expect(screen.getByText('No items')).toBeInTheDocument();
    });

    test('handles very long text', () => {
      const longText = 'a'.repeat(1000);
      render(<ComponentName text={longText} />);
      // Assert truncation or scrolling
    });

    test('handles special characters', () => {
      render(<ComponentName text="<script>alert('xss')</script>" />);
      // Assert XSS prevention
    });
  });

  // 7. ACCESSIBILITY TESTS
  describe('Accessibility', () => {
    test('has no accessibility violations', async () => {
      const { container } = render(<ComponentName />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test('has proper ARIA labels', () => {
      render(<ComponentName />);
      expect(screen.getByLabelText('...')).toBeInTheDocument();
    });

    test('supports keyboard navigation', async () => {
      render(<ComponentName />);
      
      await userEvent.tab();
      expect(screen.getByRole('button')).toHaveFocus();
      
      await userEvent.keyboard('{Enter}');
      // Assert expected behavior
    });

    test('announces screen reader updates', () => {
      render(<ComponentName />);
      
      const liveRegion = screen.getByRole('status');
      expect(liveRegion).toHaveAttribute('aria-live', 'polite');
    });
  });

  // 8. INTEGRATION TESTS
  describe('Integration', () => {
    test('works with parent component', () => {
      render(
        <ParentComponent>
          <ComponentName />
        </ParentComponent>
      );
      // Assert integration behavior
    });
  });
});
```

---

### 2. 🪝 Custom Hook Tests

```typescript
import { renderHook, act, waitFor } from '@testing-library/react';
import { useCustomHook } from './useCustomHook';

describe('useCustomHook', () => {
  // 1. BASIC TESTS
  test('returns initial state', () => {
    const { result } = renderHook(() => useCustomHook());
    
    expect(result.current.value).toBe(initialValue);
    expect(result.current.isLoading).toBe(false);
  });

  test('accepts configuration options', () => {
    const { result } = renderHook(() => useCustomHook({ option: true }));
    
    expect(result.current.config.option).toBe(true);
  });

  // 2. STATE UPDATES
  test('updates state when action called', () => {
    const { result } = renderHook(() => useCustomHook());
    
    act(() => {
      result.current.updateValue('new value');
    });
    
    expect(result.current.value).toBe('new value');
  });

  // 3. ASYNC BEHAVIOR
  test('handles async operations', async () => {
    const { result } = renderHook(() => useCustomHook());
    
    expect(result.current.isLoading).toBe(false);
    
    act(() => {
      result.current.fetchData();
    });
    
    expect(result.current.isLoading).toBe(true);
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    
    expect(result.current.data).toBeDefined();
  });

  // 4. ERROR HANDLING
  test('handles errors', async () => {
    const { result } = renderHook(() => useCustomHook());
    
    act(() => {
      result.current.fetchData();
    });
    
    await waitFor(() => {
      expect(result.current.error).toBeDefined();
    });
  });

  // 5. CLEANUP
  test('cleans up on unmount', () => {
    const cleanup = jest.fn();
    const { unmount } = renderHook(() => useCustomHook({ onCleanup: cleanup }));
    
    unmount();
    
    expect(cleanup).toHaveBeenCalled();
  });

  // 6. DEPENDENCIES
  test('updates when dependencies change', () => {
    const { result, rerender } = renderHook(
      ({ dep }) => useCustomHook(dep),
      { initialProps: { dep: 'value1' } }
    );
    
    expect(result.current.dependency).toBe('value1');
    
    rerender({ dep: 'value2' });
    
    expect(result.current.dependency).toBe('value2');
  });
});
```

---

### 3. 🔧 Utility Function Tests

```typescript
import { utilityFunction } from './utils';

describe('utilityFunction', () => {
  // 1. HAPPY PATH
  test('returns expected output for valid input', () => {
    const result = utilityFunction('input');
    expect(result).toBe('expected output');
  });

  test('handles typical use cases', () => {
    expect(utilityFunction('case1')).toBe('result1');
    expect(utilityFunction('case2')).toBe('result2');
  });

  // 2. EDGE CASES
  test('handles empty input', () => {
    expect(utilityFunction('')).toBe('');
    // or throws error, depending on expected behavior
  });

  test('handles null/undefined', () => {
    expect(utilityFunction(null)).toBe(null);
    expect(utilityFunction(undefined)).toBe(undefined);
  });

  test('handles very large input', () => {
    const largeInput = 'x'.repeat(10000);
    expect(utilityFunction(largeInput)).toBeDefined();
  });

  test('handles special characters', () => {
    expect(utilityFunction('!@#$%^&*()')).toBeDefined();
  });

  // 3. ERROR CASES
  test('throws error for invalid input', () => {
    expect(() => utilityFunction(123)).toThrow('Expected string');
  });

  test('returns error for malformed input', () => {
    const result = utilityFunction('malformed');
    expect(result.error).toBeDefined();
  });

  // 4. TYPE TESTS
  test('accepts correct types', () => {
    expect(() => utilityFunction('string')).not.toThrow();
  });

  test('rejects incorrect types', () => {
    // @ts-expect-error - testing runtime behavior
    expect(() => utilityFunction(123)).toThrow();
  });

  // 5. PERFORMANCE
  test('completes in reasonable time', () => {
    const start = Date.now();
    utilityFunction('input');
    const duration = Date.now() - start;
    
    expect(duration).toBeLessThan(100); // milliseconds
  });

  // 6. IMMUTABILITY
  test('does not mutate input', () => {
    const input = { value: 'original' };
    utilityFunction(input);
    expect(input.value).toBe('original');
  });
});
```

---

## Test Coverage Goals

**Aim for:**
- **Statements:** 80%+
- **Branches:** 75%+
- **Functions:** 80%+
- **Lines:** 80%+

**Focus on:**
- Critical paths (100% coverage)
- Error handling
- Edge cases
- User interactions
- Accessibility

---

## Mock Data Helpers

Generate mock data factories:

```typescript
// Test helpers
export const mockProduct = (overrides = {}) => ({
  id: '1',
  name: 'Test Product',
  price: 9.99,
  ...overrides,
});

export const mockUser = (overrides = {}) => ({
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  ...overrides,
});

// Usage in tests
test('renders product', () => {
  const product = mockProduct({ name: 'Custom Name' });
  render(<ProductCard product={product} />);
  expect(screen.getByText('Custom Name')).toBeInTheDocument();
});
```

---

## Report Format

```
🧪 GENERATED TESTS

## Test File Created
📁 src/features/products/components/__tests__/ProductCard.test.tsx

## Test Coverage

**Generated test suites:**
1. ✅ Rendering (5 tests)
2. ✅ User Interactions (3 tests)
3. ✅ Props (4 tests)
4. ✅ State Management (2 tests)
5. ✅ Async Behavior (2 tests)
6. ✅ Edge Cases (4 tests)
7. ✅ Accessibility (4 tests)

**Total tests: 24**

## Quick Start

1. Install dependencies (if not already):
   npm install --save-dev @testing-library/react @testing-library/user-event @testing-library/jest-dom jest-axe

2. Run tests:
   npm test ProductCard

3. Check coverage:
   npm test -- --coverage ProductCard

## Next Steps

- [ ] Review generated tests
- [ ] Add component-specific edge cases
- [ ] Run and verify all tests pass
- [ ] Check coverage meets goals (80%+)
- [ ] Update tests as component changes
```

---

## Usage Examples

```
Generate tests for ProductCard component
/test-generator

Generate tests for useProductForm hook
/test-generator

Generate tests for formatCurrency utility
/test-generator
```

**Provides comprehensive test suites ready to run!**











