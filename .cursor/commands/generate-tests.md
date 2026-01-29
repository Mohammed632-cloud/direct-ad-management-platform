# Generate Tests Command

## Purpose
Automatically generates comprehensive test files for components, services, and hooks across the codebase.

## Usage
```
/generate-tests [module-name]
```

## Parameters
- `module-name` (optional): Specific feature module to generate tests for
  - Examples: `email-marketing`, `subscription-management`, `classified-ads`
  - If omitted, scans all features

## What It Does

1. **Scans for Untested Files**
   - Finds all `.tsx` and `.ts` files without corresponding test files
   - Excludes: type definitions, stories, existing tests, node_modules
   - Categorizes by type: components, services, hooks

2. **Generates Test Files**
   - Creates `__tests__` directory next to source files
   - Uses appropriate template based on file type
   - Includes comprehensive test structure

3. **Test Templates Include**
   - **Components**: Rendering, interactions, accessibility, error states
   - **Services**: Method tests, error handling, edge cases
   - **Hooks**: Initialization, state changes, cleanup

## Examples

### Generate Tests for All Features
```
/generate-tests
```

### Generate Tests for Specific Module
```
/generate-tests subscription-management
```

### Generate Tests for Classified Ads
```
/generate-tests classified-ads
```

## Output

The command will:
- Display count of files needing tests
- Show progress as tests are created
- Report final count by category
- List test file locations

Example output:
```
🔍 Scanning for files needing tests...

📝 Found 1059 files needing tests

Breakdown:
  Components: 445
  Services: 464
  Hooks: 150

✅ Created 50/1059 tests...
✅ Created 100/1059 tests...
...
✅ Created 1050/1059 tests...

✅ Successfully created 1059 test files
```

## Test File Structure

### Component Test Template
```typescript
import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, userEvent } from '@/shared/testing/component-test-utils'
import { ComponentName } from '../ComponentName'

describe('ComponentName', () => {
  const defaultProps = {
    // Add required props
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<ComponentName {...defaultProps} />)
      expect(screen.getByRole('...').toBeInTheDocument()
    })

    it('displays correct content', () => {
      // Test content rendering
    })
  })

  describe('Interactions', () => {
    it('handles user interactions', async () => {
      const user = userEvent.setup()
      // Test interactions
    })
  })

  describe('Accessibility', () => {
    it('has proper ARIA labels', () => {
      // Test accessibility
    })
  })

  describe('Error Handling', () => {
    it('handles errors gracefully', () => {
      // Test error states
    })
  })
})
```

### Service Test Template
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ServiceName } from '../ServiceName'

describe('ServiceName', () => {
  let service: ServiceName

  beforeEach(() => {
    vi.clearAllMocks()
    service = new ServiceName()
  })

  describe('methodName', () => {
    it('returns expected result', async () => {
      const result = await service.methodName()
      expect(result).toBeDefined()
    })

    it('handles errors', async () => {
      // Test error handling
    })

    it('validates input', async () => {
      // Test validation
    })
  })
})
```

### Hook Test Template
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useHookName } from '../useHookName'

describe('useHookName', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('initializes with default values', () => {
    const { result } = renderHook(() => useHookName())
    expect(result.current).toBeDefined()
  })

  it('updates state correctly', async () => {
    const { result } = renderHook(() => useHookName())
    // Test state changes
  })

  it('cleans up on unmount', () => {
    const { unmount } = renderHook(() => useHookName())
    unmount()
    // Test cleanup
  })
})
```

## Implementation Details

### Script Location
`scripts/generate-tests.ts`

### Key Features
- **Smart Detection**: Identifies file type (component/service/hook) automatically
- **Template Selection**: Uses appropriate template based on file type
- **Progress Tracking**: Shows real-time progress during generation
- **Batch Processing**: Creates tests in batches of 50 for performance
- **Error Handling**: Continues on errors, reports at end

### File Patterns

**Included:**
- `src/features/**/*.tsx` (components)
- `src/features/**/*.ts` (services, hooks)

**Excluded:**
- `**/*.test.ts`
- `**/*.test.tsx`
- `**/*.spec.ts`
- `**/*.spec.tsx`
- `**/*.d.ts`
- `**/*.stories.tsx`
- `**/node_modules/**`
- `**/__tests__/**`
- `**/testing/**`
- `**/mocks/**`
- `**/types/**`

### Test File Naming
- Source: `ComponentName.tsx` → Test: `ComponentName.test.tsx`
- Source: `serviceName.ts` → Test: `serviceName.test.ts`
- Source: `useHookName.ts` → Test: `useHookName.test.ts`

## After Generation

### 1. Run Tests
```bash
npm test
```

### 2. Check Coverage
```bash
npm run test:coverage
```

### 3. Customize Tests
- Add specific props for your components
- Mock dependencies as needed
- Add business logic assertions
- Test edge cases specific to your domain

### 4. Fix Failing Tests
- Update props to match component requirements
- Add missing mocks for services
- Adjust assertions for actual behavior

## Best Practices

### DO:
- ✅ Run the command when adding new features
- ✅ Customize generated tests for your use case
- ✅ Add specific business logic tests
- ✅ Test edge cases and error scenarios
- ✅ Use shared test utilities from `src/shared/testing/`

### DON'T:
- ❌ Commit generated tests without reviewing
- ❌ Skip customization for complex components
- ❌ Ignore failing tests
- ❌ Duplicate test logic across files
- ❌ Test implementation details

## Integration with Workflow

### When to Use
1. **New Feature Development**: Generate tests for all new files
2. **Coverage Gaps**: Identify and fill missing tests
3. **Refactoring**: Ensure all refactored code has tests
4. **Code Review**: Verify test coverage before merge

### Workflow Example
```bash
# 1. Create new feature
mkdir -p src/features/my-feature/components

# 2. Implement components
# ... write code ...

# 3. Generate tests
/generate-tests my-feature

# 4. Customize tests
# ... add specific assertions ...

# 5. Run tests
npm test

# 6. Check coverage
npm run test:coverage
```

## Configuration

### Modify Templates
Edit `scripts/generate-tests.ts` to customize templates:
- `generateComponentTest()` - Component template
- `generateServiceTest()` - Service template
- `generateHookTest()` - Hook template

### Adjust Patterns
Modify `findFilesNeedingTests()` to change:
- File patterns to scan
- Exclusion patterns
- Target directories

## Troubleshooting

### No Files Found
- Check that source files exist
- Verify file extensions (`.tsx`, `.ts`)
- Ensure files aren't in excluded directories

### Tests Fail After Generation
- Add required props to component tests
- Mock dependencies in service tests
- Update assertions to match actual behavior

### Import Errors
- Check import paths in generated tests
- Verify shared utilities are available
- Update imports for your project structure

## Related Commands
- `/add-component-tests` - Manual component test creation
- `/test-coverage` - Check current test coverage
- `/fix-tests` - Fix failing tests

## Performance

### Speed
- Generates ~1000 tests in seconds
- Processes files in batches of 50
- Shows progress every 50 files

### Time Savings
- Manual test creation: ~5-10 minutes per file
- Automated generation: ~1 second per file
- **Estimated savings: 95+ hours for 1000 files**

## Notes

- Generated tests provide a foundation, not complete coverage
- Always customize tests for your specific use cases
- Review and enhance generated tests before committing
- Use as a starting point, not a final solution
- Tests follow project standards from `src/shared/testing/`

## See Also
- `AUTOMATED_TEST_GENERATION_GUIDE.md` - Detailed usage guide
- `TEST_100_PERCENT_COVERAGE_PLAN.md` - Coverage strategy
- `src/shared/testing/component-test-utils.tsx` - Shared test utilities
- `.cursor/commands/add-component-tests.md` - Manual test creation




