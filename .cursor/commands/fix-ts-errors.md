---
name: fix-ts-errors
description: Find and fix TypeScript errors in a specific module/feature
---

# 🔧 Fix TypeScript Errors (Module-Specific)

Find and fix TypeScript compilation errors in a specific feature or module.

---

## What This Command Does

Analyzes TypeScript errors in a single module and provides:
1. Complete list of TypeScript errors in the module
2. Root cause analysis for each error
3. Prioritized fixes (critical → minor)
4. Automated fixes where possible
5. Verification after fixes

---

## When to Use

- ✅ After working on a feature
- ✅ Before committing/pushing code
- ✅ When you see TS errors in your IDE
- ✅ After updating dependencies
- ✅ Before creating a PR
- ✅ Daily development workflow

---

## How It Works

### Step 1: You Specify the Module

Choose which feature/module to check:
- `products` - Product management
- `chargebrite` - Chargebrite integration (customers, subscriptions, plans)
- `classified-ads` - Classified ads management
- `events` - Event management
- `sponsorships` - Sponsorship management
- `portal` - Customer portal
- `shared` - Shared components and utilities
- `api` - API services
- `core` - Core application (root, auth, layout)

### Step 2: AI Scans for TypeScript Errors

**Command run:**
```bash
npx tsc --noEmit --pretty
```

**Filters to module:**
- Only shows errors in: `src/features/[module-name]/`
- Or for shared: `src/shared/`
- Or for api: `src/api/`

### Step 3: Error Analysis and Prioritization

**Categorizes errors:**

**🔴 CRITICAL (Fix First)**
- Type errors that break compilation
- Missing required properties
- Incorrect function signatures
- Database field mismatches

**🟡 MEDIUM (Fix Second)**
- Type assertions that could be improved
- Missing null checks
- `any` types that should be typed
- Implicit any parameters

**🟢 LOW (Fix Last)**
- Unused variables/imports
- Deprecated API usage
- Style/formatting issues
- Non-critical warnings

### Step 4: Automated Fixes

AI will fix errors automatically with explanations:

```typescript
// Before (Error: Property 'CustomerName' does not exist on type 'Customer')
const name = customer.CustomerName;

// After (Fixed using correct database field from schema.prisma)
const name = customer.Customer; // Mirabel DB uses 'Customer' field
```

### Step 5: Verification

After fixes, AI will:
1. Re-run TypeScript check
2. Confirm all errors resolved
3. Show remaining warnings (if any)
4. Suggest improvements

---

## Pre-Flight Checks (CRITICAL)

Before fixing errors, AI will verify:

### ✅ 1. Database Schema Check
**Files to check:**
- `prisma/schema.prisma` - Exact table and field names
- `scripts/field-mappings.json` - Field name mappings
- `FIELD_MAPPING_ISSUE_FOUND.md` - Common pitfalls

**Common database field mistakes:**
```typescript
// ❌ WRONG - camelCase doesn't exist in Mirabel DB
customer.customerId      // Error!
invoice.invoiceNumber    // Error!

// ✅ CORRECT - Use actual database field names
customer.gsCustomersID   // Primary key
invoice.InvoiceNumber    // PascalCase in Mirabel
```

### ✅ 2. Design Tokens Check
**Files to check:**
- `DESIGN_TOKENS_REFERENCE.md` - Token values

**Common mistakes:**
```typescript
// ❌ WRONG - Hardcoded values
style={{ color: '#075985', padding: '16px' }}

// ✅ CORRECT - Design tokens
style={{ color: 'var(--label-color)', padding: 'var(--space-4)' }}
```

### ✅ 3. Component Imports Check
**Files to check:**
- `AVAILABLE_COMPONENTS_CATALOG.md` - Existing components
- `src/shared/components/ui/` - UI component library

**Common mistakes:**
```typescript
// ❌ WRONG - Wrong import path
import { Button } from '../../../shared/Button';

// ✅ CORRECT - Proper alias
import { Button } from '@/shared/components/ui/button';
```

### ✅ 4. Type Definition Check
**Files to check:**
- `src/features/[feature]/types/` - Feature-specific types
- `src/shared/types/` - Shared types

---

## Error Patterns and Fixes

### Pattern 1: Database Field Name Mismatch

**Error:**
```
Property 'customerId' does not exist on type 'gsCustomers'
```

**Root Cause:**
Using camelCase instead of actual database field names

**Fix Strategy:**
1. Check `prisma/schema.prisma` for correct field name
2. Look up in `scripts/field-mappings.json` if needed
3. Use exact database field name (often PascalCase for Mirabel)

**Example Fix:**
```typescript
// ❌ Error
const customer = await prisma.gsCustomers.findUnique({
  where: { customerId: 123 }  // customerId doesn't exist!
});

// ✅ Fixed
const customer = await prisma.gsCustomers.findUnique({
  where: { gsCustomersID: 123 }  // Correct database field
});
```

### Pattern 2: Missing Null/Undefined Checks

**Error:**
```
Object is possibly 'undefined'
```

**Fix Strategy:**
1. Add optional chaining (`?.`)
2. Add null coalescing (`??`)
3. Add type guards
4. Add early returns

**Example Fix:**
```typescript
// ❌ Error
const name = customer.FirstName.toLowerCase();

// ✅ Fixed - Option 1: Optional chaining
const name = customer.FirstName?.toLowerCase();

// ✅ Fixed - Option 2: Default value
const name = customer.FirstName?.toLowerCase() ?? 'N/A';

// ✅ Fixed - Option 3: Early return
if (!customer.FirstName) {
  return <div>No name available</div>;
}
const name = customer.FirstName.toLowerCase();
```

### Pattern 3: Wrong Import Paths

**Error:**
```
Cannot find module '@/components/Button' or its corresponding type declarations
```

**Fix Strategy:**
1. Check `AVAILABLE_COMPONENTS_CATALOG.md` for component location
2. Use correct import alias
3. Verify component exists

**Example Fix:**
```typescript
// ❌ Error
import { Button } from '@/components/Button';

// ✅ Fixed
import { Button } from '@/shared/components/ui/button';
```

### Pattern 4: Type vs Interface Mismatch

**Error:**
```
Type '{ id: string }' is not assignable to type '{ gsCustomersID: number }'
```

**Fix Strategy:**
1. Check if using TypeScript entity (id) vs Database entity (gsCustomersID)
2. Mock data uses `id`, database queries use `gsCustomersID`
3. Map between them correctly

**Example Fix:**
```typescript
// ❌ Error - Mixing TypeScript and database types
interface Customer {
  id: string;  // TypeScript convention
}

const dbCustomer = await prisma.gsCustomers.findUnique({
  where: { id: customer.id }  // id field doesn't exist in DB!
});

// ✅ Fixed - Use correct field for context
interface Customer {
  id: string;  // For TypeScript/mock data
}

// When querying database, use database field names
const dbCustomer = await prisma.gsCustomers.findUnique({
  where: { gsCustomersID: parseInt(customer.id) }
});
```

### Pattern 5: Missing Type Definitions

**Error:**
```
Parameter 'data' implicitly has an 'any' type
```

**Fix Strategy:**
1. Check feature's `types/` folder for existing interfaces
2. Create new interface if needed
3. Import and use proper types

**Example Fix:**
```typescript
// ❌ Error
const handleSubmit = (data) => {
  // ...
};

// ✅ Fixed - Define interface
interface FormData {
  name: string;
  email: string;
  phone?: string;
}

const handleSubmit = (data: FormData) => {
  // ...
};
```

### Pattern 6: Incorrect Function Signatures

**Error:**
```
Argument of type 'string' is not assignable to parameter of type 'number'
```

**Fix Strategy:**
1. Check function definition
2. Convert types appropriately
3. Update function signature if needed

**Example Fix:**
```typescript
// ❌ Error
function getCustomer(id: number) { ... }
const customer = getCustomer(customerId); // customerId is string

// ✅ Fixed - Option 1: Parse to number
const customer = getCustomer(parseInt(customerId, 10));

// ✅ Fixed - Option 2: Change function signature
function getCustomer(id: string | number) {
  const numericId = typeof id === 'string' ? parseInt(id, 10) : id;
  // ...
}
```

---

## Execution Flow

### Interactive Prompts

**Prompt 1: Select Module**
```
Which module would you like to check for TypeScript errors?

1. products
2. chargebrite
3. classified-ads
4. events
5. sponsorships
6. portal
7. shared
8. api
9. core

Enter module name:
```

**Prompt 2: Scan Results**
```
🔍 Scanning src/features/chargebrite/ for TypeScript errors...

Found 12 TypeScript errors:
- 🔴 CRITICAL: 5 errors
- 🟡 MEDIUM: 4 errors
- 🟢 LOW: 3 errors

Would you like me to:
1. Fix all errors automatically
2. Show me the errors first
3. Fix only critical errors

Enter choice (1-3):
```

**Prompt 3: Fix Confirmation**
```
✅ Fixed 5 critical errors in:
- src/features/chargebrite/pages/CustomerListPage.tsx (3 errors)
- src/features/chargebrite/components/SubscriptionCard.tsx (2 errors)

Re-running TypeScript check...

✅ ALL ERRORS RESOLVED!

Summary:
- Fixed: 5 errors
- Time: 2.3 seconds
- Files modified: 2

Remaining warnings: 2 (non-blocking)
Would you like to see the warnings? (y/n)
```

---

## Output Format

```
🔧 TYPESCRIPT ERROR FIX REPORT
Module: chargebrite
──────────────────────────────────────────────────────

📊 SCAN RESULTS
Total Errors Found: 12
- 🔴 CRITICAL: 5
- 🟡 MEDIUM: 4
- 🟢 LOW: 3

──────────────────────────────────────────────────────

🔴 CRITICAL ERRORS (Must Fix)

1. src/features/chargebrite/pages/CustomerListPage.tsx:45
   Error: Property 'customerId' does not exist on type 'gsCustomers'
   
   Root Cause: Using camelCase instead of database field name
   
   Fix Applied:
   - Changed: customer.customerId
   - To: customer.gsCustomersID
   
   Reference: prisma/schema.prisma:62 (gsCustomers model)
   ✅ FIXED

2. src/features/chargebrite/components/SubscriptionCard.tsx:28
   Error: Object is possibly 'undefined'
   
   Root Cause: Missing null check for subscription.NextBillingDate
   
   Fix Applied:
   - Added optional chaining
   - Added nullish coalescing with default value
   
   ✅ FIXED

[... more errors ...]

──────────────────────────────────────────────────────

🟡 MEDIUM ERRORS (Should Fix)

[... medium priority errors ...]

──────────────────────────────────────────────────────

🟢 LOW PRIORITY (Nice to Fix)

[... low priority errors ...]

──────────────────────────────────────────────────────

✅ VERIFICATION

Re-running: npx tsc --noEmit

Result: ✅ NO ERRORS

Files Modified: 4
- CustomerListPage.tsx
- SubscriptionCard.tsx
- PlanSelector.tsx
- types/subscription.ts

Total Time: 3.7 seconds

──────────────────────────────────────────────────────

📝 RECOMMENDATIONS

1. Consider adding runtime validation for subscription dates
2. Update tests to cover the null cases
3. Add JSDoc comments to clarify database field mappings

──────────────────────────────────────────────────────
```

---

## Usage Examples

### Example 1: After Working on Chargebrite Feature
```
I just finished working on the Chargebrite customer list.
/fix-ts-errors
Module: chargebrite
```

### Example 2: Before Committing
```
About to commit my changes to the products feature.
/fix-ts-errors
Module: products
```

### Example 3: After Dependency Update
```
Just ran npm update, want to check for any TS errors.
/fix-ts-errors
Module: shared
```

### Example 4: Fixing Shared Components
```
Made changes to shared UI components.
/fix-ts-errors
Module: shared
```

---

## Best Practices

### ✅ DO
- Run before every commit
- Fix critical errors immediately
- Run after modifying shared types
- Check after updating dependencies
- Use before creating PR
- Run on modules you're actively working on

### ❌ DON'T
- Ignore type errors (they'll cause runtime issues)
- Use `@ts-ignore` or `@ts-expect-error` without comments
- Skip verification step
- Assume errors in other modules don't affect yours
- Use `any` type to bypass errors

---

## Integration with Other Commands

**Combine with:**

1. **`/pre-flight-check`** - Run before fixing to verify design tokens
2. **`/debug-assistant`** - If TS fix doesn't solve runtime error
3. **`/test-feature-pages`** - After fixing to verify functionality
4. **`/pr-ready`** - Before submitting PR

**Recommended Workflow:**
```bash
# 1. Pre-flight check
/pre-flight-check

# 2. Fix TypeScript errors
/fix-ts-errors
[Your module]

# 3. Test the feature
/test-feature-pages
[Your module]

# 4. Ready for PR
/pr-ready
```

---

## Common Questions

**Q: How long does this take?**
A: Typically 2-5 minutes per module (much faster than full app check)

**Q: Will it break my code?**
A: No - fixes are conservative and follow TypeScript best practices. You can review before applying.

**Q: What if I disagree with a fix?**
A: You can ask for alternatives or manually adjust. AI explains each fix.

**Q: Can it fix all errors?**
A: Most common errors yes. Complex architectural issues may need manual review.

**Q: Should I run this on every module?**
A: Only run on modules you're actively working on. Use `/fix-ts-errors-all` for full app.

---

**Fast, focused TypeScript error fixing for modular development!** 🚀


