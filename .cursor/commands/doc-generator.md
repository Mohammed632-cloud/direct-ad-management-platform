---
name: doc-generator
description: Generate comprehensive documentation for components and functions
---

# 📝 Documentation Generator

Generate comprehensive documentation for components, hooks, functions, and APIs.

---

## Documentation Types

### 1. 📦 Component Documentation

Generate:
- Purpose and usage
- Props documentation
- Examples
- Accessibility notes
- Styling/theming info

**Template:**

```markdown
# ComponentName

Brief description of what this component does and when to use it.

## Import

```typescript
import { ComponentName } from '@/shared/components/ui';
```

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `title` | `string` | - | Yes | The title text displayed in the header |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | No | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | No | Size of the component |
| `isLoading` | `boolean` | `false` | No | Shows loading state when true |
| `onClose` | `() => void` | - | No | Callback fired when component is closed |
| `className` | `string` | - | No | Additional CSS classes |

## Usage

### Basic Example

```typescript
import { ComponentName } from '@/shared/components/ui';

function Example() {
  return (
    <ComponentName
      title="Hello World"
      variant="primary"
    />
  );
}
```

### With All Props

```typescript
<ComponentName
  title="Complete Example"
  variant="secondary"
  size="lg"
  isLoading={false}
  onClose={() => console.log('Closed')}
  className="custom-class"
/>
```

### Advanced Usage

```typescript
function AdvancedExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <ComponentName
        title="Advanced"
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
```

## Variants

### Primary (default)
```typescript
<ComponentName variant="primary" />
```
Used for main actions and primary content.

### Secondary
```typescript
<ComponentName variant="secondary" />
```
Used for supporting actions and secondary content.

## Sizes

- `sm` (small) - Compact version for tight spaces
- `md` (medium) - Default size for most use cases
- `lg` (large) - Prominent version for emphasis

## States

### Loading State
```typescript
<ComponentName isLoading={true} />
```
Shows a loading spinner and disables interactions.

### Disabled State
```typescript
<ComponentName disabled={true} />
```
Visually indicates component is disabled.

### Error State
```typescript
<ComponentName error="Something went wrong" />
```
Displays error message with appropriate styling.

## Accessibility

- ✅ Keyboard navigable (Tab, Enter, Escape)
- ✅ ARIA labels provided automatically
- ✅ Focus indicators visible
- ✅ Screen reader friendly
- ✅ WCAG AA contrast compliant

**Keyboard shortcuts:**
- `Tab` - Focus the component
- `Enter` - Activate primary action
- `Escape` - Close/cancel

## Styling

Uses design tokens from the design system:

```typescript
// Override styles via className
<ComponentName className="custom-styles" />
```

**Design tokens used:**
- `--color-ocean-600` - Primary color
- `--space-4` - Default padding
- `--text-base` - Font size

## Best Practices

✅ **Do:**
- Use appropriate variant for context
- Provide meaningful titles
- Handle onClose for dismissible components

❌ **Don't:**
- Use without required props
- Override core functionality
- Ignore accessibility features

## Common Issues

### Issue: Component not rendering
**Solution:** Ensure all required props are provided

### Issue: Styles not applying
**Solution:** Check that design tokens are loaded

## Examples

See live examples in [Storybook](link-to-storybook).

## Related Components

- [RelatedComponent1](#) - For similar use case
- [RelatedComponent2](#) - Alternative approach

## Changelog

### v2.0.0
- Added `size` prop
- Changed `onCancel` to `onClose` (**breaking**)

### v1.1.0
- Added `isLoading` prop
- Improved accessibility

## Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.
```

---

### 2. 🪝 Hook Documentation

```markdown
# useHookName

Brief description of what this hook does and when to use it.

## Import

```typescript
import { useHookName } from '@/shared/hooks';
```

## Type Signature

```typescript
function useHookName<T>(
  initialValue: T,
  options?: HookOptions
): HookReturn<T>
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `initialValue` | `T` | Yes | Initial value for the hook state |
| `options` | `HookOptions` | No | Configuration options |

### HookOptions

```typescript
interface HookOptions {
  debounce?: number;      // Debounce delay in ms
  onChanged?: (value: T) => void;  // Callback on value change
}
```

## Return Value

```typescript
interface HookReturn<T> {
  value: T;                      // Current value
  setValue: (value: T) => void;  // Update value
  reset: () => void;             // Reset to initial value
  isModified: boolean;           // Whether value changed from initial
}
```

## Usage

### Basic Example

```typescript
function Component() {
  const { value, setValue, reset } = useHookName('initial');
  
  return (
    <div>
      <p>Value: {value}</p>
      <button onClick={() => setValue('new value')}>Update</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

### With Options

```typescript
function Component() {
  const { value, setValue } = useHookName('', {
    debounce: 300,
    onChanged: (newValue) => console.log('Changed to:', newValue),
  });
  
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
}
```

### Advanced Usage

```typescript
function FormComponent() {
  const name = useHookName('');
  const email = useHookName('');
  
  const handleSubmit = () => {
    if (name.isModified && email.isModified) {
      // Submit form
      console.log({ name: name.value, email: email.value });
      
      // Reset after submit
      name.reset();
      email.reset();
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input value={name.value} onChange={(e) => name.setValue(e.target.value)} />
      <input value={email.value} onChange={(e) => email.setValue(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}
```

## Examples

See [examples](./examples) directory.

## Notes

- Hook follows React hooks rules
- Safe to use in multiple components
- State is local to each component instance

## Related Hooks

- [useRelatedHook](#) - For similar functionality
```

---

### 3. 🔧 Utility Function Documentation

```markdown
# functionName

Brief description of what this function does.

## Signature

```typescript
function functionName(
  param1: string,
  param2: number,
  options?: Options
): ReturnType
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `param1` | `string` | Yes | Description of param1 |
| `param2` | `number` | Yes | Description of param2 |
| `options` | `Options` | No | Optional configuration |

## Return Value

Returns `ReturnType` - Description of return value

## Usage

```typescript
import { functionName } from '@/shared/utils';

const result = functionName('value', 42);
console.log(result); // Output description
```

## Examples

### Basic Usage
```typescript
const result = functionName('hello', 10);
// result: ...
```

### With Options
```typescript
const result = functionName('hello', 10, {
  option1: true,
  option2: 'value'
});
```

### Edge Cases
```typescript
// Empty string
functionName('', 0); // Returns: ...

// Large numbers
functionName('test', 999999); // Returns: ...
```

## Error Handling

```typescript
try {
  functionName(invalidValue, -1);
} catch (error) {
  console.error('Error:', error.message);
}
```

**Throws:**
- `TypeError` - When param1 is not a string
- `RangeError` - When param2 is negative

## Notes

- Function is pure (no side effects)
- Safe for concurrent use
- Performance: O(n) time complexity

## See Also

- [relatedFunction](#) - Related functionality
```

---

### 4. 📡 API Endpoint Documentation

```markdown
# POST /api/products

Create a new product.

## Authentication

Requires authentication: **Yes**

```
Authorization: Bearer {token}
```

## Request

### Headers

```
Content-Type: application/json
Authorization: Bearer {token}
```

### Body

```typescript
interface CreateProductRequest {
  name: string;          // Product name (max 100 chars)
  price: number;         // Price in dollars (positive)
  description?: string;  // Optional description (max 500 chars)
  categoryId: string;    // Valid category UUID
  tags?: string[];       // Optional tags array
}
```

### Example Request

```json
{
  "name": "Premium Widget",
  "price": 29.99,
  "description": "High-quality widget for all your needs",
  "categoryId": "550e8400-e29b-41d4-a716-446655440000",
  "tags": ["premium", "bestseller"]
}
```

## Response

### Success (201 Created)

```typescript
interface CreateProductResponse {
  id: string;
  name: string;
  price: number;
  description: string | null;
  categoryId: string;
  tags: string[];
  createdAt: string;     // ISO 8601 timestamp
  updatedAt: string;     // ISO 8601 timestamp
}
```

### Example Response

```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "name": "Premium Widget",
  "price": 29.99,
  "description": "High-quality widget for all your needs",
  "categoryId": "550e8400-e29b-41d4-a716-446655440000",
  "tags": ["premium", "bestseller"],
  "createdAt": "2025-10-30T12:00:00Z",
  "updatedAt": "2025-10-30T12:00:00Z"
}
```

## Error Responses

### 400 Bad Request

Invalid request data.

```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "price",
      "message": "Price must be positive"
    }
  ]
}
```

### 401 Unauthorized

Missing or invalid authentication token.

```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

### 403 Forbidden

User doesn't have permission to create products.

```json
{
  "error": "Forbidden",
  "message": "Insufficient permissions"
}
```

### 422 Unprocessable Entity

Business logic validation failed.

```json
{
  "error": "Invalid category",
  "message": "Category with ID xxx does not exist"
}
```

### 429 Too Many Requests

Rate limit exceeded.

```json
{
  "error": "Rate limit exceeded",
  "message": "Maximum 100 requests per hour",
  "retryAfter": 3600
}
```

## Rate Limiting

- **Limit:** 100 requests per hour per user
- **Headers:**
  - `X-RateLimit-Limit: 100`
  - `X-RateLimit-Remaining: 95`
  - `X-RateLimit-Reset: 1635724800`

## Code Example

```typescript
async function createProduct(product: CreateProductRequest) {
  const token = localStorage.getItem('authToken');
  
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(product),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }
  
  return await response.json();
}
```

## Testing

```bash
curl -X POST https://api.example.com/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-token-here" \
  -d '{
    "name": "Test Product",
    "price": 9.99,
    "categoryId": "550e8400-e29b-41d4-a716-446655440000"
  }'
```

## Changelog

### v2.0.0
- Added `tags` field
- Changed `category` to `categoryId` (**breaking**)

### v1.1.0
- Added rate limiting
- Improved error messages
```

---

## JSDoc Comments

Generate inline documentation:

```typescript
/**
 * Formats a price value with currency symbol and proper decimal places.
 * 
 * @param price - The numeric price value to format
 * @param currency - ISO 4217 currency code (default: 'USD')
 * @param locale - BCP 47 language tag for formatting (default: 'en-US')
 * 
 * @returns Formatted price string with currency symbol
 * 
 * @example
 * ```typescript
 * formatPrice(9.99); // "$9.99"
 * formatPrice(1234.56, 'EUR', 'de-DE'); // "1.234,56 €"
 * ```
 * 
 * @throws {TypeError} If price is not a number
 * @throws {RangeError} If price is negative
 * 
 * @see {@link formatCurrency} for more advanced formatting options
 * 
 * @since 1.0.0
 * @public
 */
export function formatPrice(
  price: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  if (typeof price !== 'number') {
    throw new TypeError('Price must be a number');
  }
  
  if (price < 0) {
    throw new RangeError('Price cannot be negative');
  }
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(price);
}
```

---

## README Generator

```markdown
# Feature/Component Name

One-line description of what this is.

## Overview

Detailed description of the feature/component, its purpose, and when to use it.

## Features

- ✨ Feature 1 description
- ✨ Feature 2 description
- ✨ Feature 3 description

## Installation

```bash
npm install package-name
```

## Quick Start

```typescript
import { Component } from 'package-name';

function App() {
  return <Component prop="value" />;
}
```

## Documentation

- [API Reference](./docs/api.md)
- [Examples](./examples)
- [Migration Guide](./docs/migration.md)

## Examples

See [examples directory](./examples) for complete examples.

## Configuration

```typescript
interface Config {
  option1: string;
  option2: number;
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md)

## License

MIT
```

---

## Report Format

```
📝 GENERATED DOCUMENTATION

## Files Created

1. ✅ src/shared/components/ui/button/README.md
2. ✅ src/shared/hooks/useProductForm/README.md
3. ✅ docs/api/products.md

## Documentation Includes

**Component Documentation:**
- Props table with types and descriptions
- Usage examples (basic, advanced, edge cases)
- Variants and sizes
- Accessibility notes
- Styling guide
- Best practices

**Hook Documentation:**
- Type signatures
- Parameters and return values
- Usage examples
- Related hooks

**API Documentation:**
- Request/response formats
- Authentication requirements
- Error handling
- Code examples
- Rate limiting info

## Next Steps

1. Review generated docs for accuracy
2. Add custom examples if needed
3. Update with project-specific info
4. Link to Storybook/live demos
5. Commit to repository

## Generated JSDoc Comments

Added inline documentation to:
- 15 functions
- 8 components
- 5 hooks

Run TypeScript to generate type documentation:
```bash
npm run docs:generate
```
```

**Provides comprehensive, ready-to-use documentation!**











