---
name: breaking-changes
description: Identify potential breaking changes before release
---

# 💥 Breaking Changes Detector

Identify breaking changes in your code before they affect users.

---

## What Constitutes a Breaking Change?

### 1. 🔧 Component API Changes

#### Changed/Removed Props

```typescript
// ❌ BREAKING: Removed prop
// Before
interface ButtonProps {
  onClick: () => void;
  label: string;
  variant: 'primary' | 'secondary';
}

// After
interface ButtonProps {
  onClick: () => void;
  // label prop removed! ⚠️  BREAKING CHANGE
  variant: 'primary' | 'secondary';
}

// ✅ NON-BREAKING: Add new optional prop
interface ButtonProps {
  onClick: () => void;
  label: string;
  variant: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg'; // Optional - safe to add
}
```

#### Changed Prop Types

```typescript
// ❌ BREAKING: Changed type
// Before
interface FormProps {
  onSubmit: (data: FormData) => void;
}

// After  
interface FormProps {
  onSubmit: (data: FormData) => Promise<void>; // Now requires Promise! ⚠️  BREAKING
}

// ✅ NON-BREAKING: Widen type
// Before
type Status = 'active' | 'inactive';

// After
type Status = 'active' | 'inactive' | 'pending'; // Adding option is safe
```

#### Changed Prop Defaults

```typescript
// ❌ BREAKING: Changed default behavior
// Before
function Button({ variant = 'primary' }) { }

// After
function Button({ variant = 'secondary' }) { } // Different default! ⚠️  BREAKING
```

#### Required vs Optional Props

```typescript
// ❌ BREAKING: Made optional prop required
// Before
interface ModalProps {
  isOpen: boolean;
  onClose?: () => void; // Optional
}

// After
interface ModalProps {
  isOpen: boolean;
  onClose: () => void; // Now required! ⚠️  BREAKING
}

// ✅ NON-BREAKING: Made required prop optional
// Before
interface ModalProps {
  title: string; // Required
}

// After
interface ModalProps {
  title?: string; // Now optional - components without title still work
}
```

---

### 2. 📦 Export Changes

#### Removed Exports

```typescript
// ❌ BREAKING: Removed export
// Before - index.ts
export { Button } from './Button';
export { Input } from './Input';
export { Modal } from './Modal';

// After - index.ts
export { Button } from './Button';
export { Input } from './Input';
// Modal export removed! ⚠️  BREAKING CHANGE
```

#### Renamed Exports

```typescript
// ❌ BREAKING: Renamed export
// Before
export { ProductForm } from './ProductForm';

// After
export { ProductFormModal } from './ProductForm'; // Different name! ⚠️  BREAKING

// ✅ NON-BREAKING: Provide both during transition
export { ProductFormModal } from './ProductForm';
export { ProductFormModal as ProductForm } from './ProductForm'; // Alias for backwards compat
```

#### Changed Export Path

```typescript
// ❌ BREAKING: Moved export location
// Before
import { Button } from '@/components/ui/Button';

// After
import { Button } from '@/components/ui/buttons/Button'; // Different path! ⚠️  BREAKING

// ✅ NON-BREAKING: Re-export from old location
// In @/components/ui/Button.ts
export { Button } from './buttons/Button'; // Maintain old path
```

---

### 3. 🔄 Function Signature Changes

#### Changed Parameters

```typescript
// ❌ BREAKING: Changed parameters
// Before
function formatPrice(price: number): string

// After
function formatPrice(price: number, currency: string): string // New required param! ⚠️  BREAKING

// ✅ NON-BREAKING: Add optional parameter
function formatPrice(price: number, currency?: string): string // Optional - safe
```

#### Changed Return Type

```typescript
// ❌ BREAKING: Changed return type
// Before
function getUser(id: string): User

// After
function getUser(id: string): Promise<User> // Now async! ⚠️  BREAKING

// ✅ NON-BREAKING: Widen return type
// Before
function getStatus(): 'active' | 'inactive'

// After
function getStatus(): 'active' | 'inactive' | 'pending' // Added option - safe
```

---

### 4. 🎨 Style/Design Token Changes

#### Removed Design Tokens

```css
/* ❌ BREAKING: Removed token */
/* Before */
:root {
  --color-primary: #007bff;
  --color-secondary: #6c757d;
}

/* After */
:root {
  --color-primary: #007bff;
  /* --color-secondary removed! ⚠️  BREAKING */
}
```

#### Changed Token Values (Potentially Breaking)

```css
/* ⚠️  POTENTIALLY BREAKING: Changed token value significantly */
/* Before */
:root {
  --space-4: 16px;
}

/* After */
:root {
  --space-4: 8px; /* Halved! Could break layouts */
}

/* ✅ NON-BREAKING: Minor adjustment */
:root {
  --space-4: 15px; /* 1px difference unlikely to break */
}
```

---

### 5. 🗄️ Data Structure Changes

#### Changed Data Shape

```typescript
// ❌ BREAKING: Changed structure
// Before
interface Product {
  id: string;
  name: string;
  price: number;
}

// After
interface Product {
  id: string;
  name: string;
  pricing: {  // Nested now! ⚠️  BREAKING
    amount: number;
    currency: string;
  };
}

// ✅ NON-BREAKING: Add optional fields
interface Product {
  id: string;
  name: string;
  price: number;
  description?: string; // Optional - safe to add
}
```

---

### 6. 🔧 Hook Changes

#### Changed Hook Return Value

```typescript
// ❌ BREAKING: Changed return structure
// Before
function useProduct(id) {
  return { product, loading, error };
}

// After
function useProduct(id) {
  return [product, loading, error]; // Array instead of object! ⚠️  BREAKING
}

// ✅ NON-BREAKING: Add to return object
function useProduct(id) {
  return { 
    product, 
    loading, 
    error,
    refetch, // New addition - safe
  };
}
```

---

### 7. 📡 API Changes

#### Changed Endpoint

```typescript
// ❌ BREAKING: Changed endpoint
// Before
POST /api/products

// After
POST /api/v2/products // Different endpoint! ⚠️  BREAKING

// ✅ NON-BREAKING: Support both
// Keep /api/products working, add /api/v2/products
```

#### Changed Request/Response Format

```typescript
// ❌ BREAKING: Changed request format
// Before
POST /api/products
{ "name": "Product", "price": 9.99 }

// After
POST /api/products
{ "product": { "name": "Product", "price": 9.99 } } // Wrapped! ⚠️  BREAKING
```

---

### 8. ⚙️ Configuration Changes

#### Changed Environment Variables

```bash
# ❌ BREAKING: Renamed env var
# Before
REACT_APP_API_URL=http://api.example.com

# After
VITE_API_URL=http://api.example.com  # Different name! ⚠️  BREAKING
```

#### Changed Config File Format

```json
// ❌ BREAKING: Changed config structure
// Before - config.json
{
  "apiUrl": "http://api.example.com"
}

// After - config.json
{
  "api": {
    "baseUrl": "http://api.example.com"  // Nested! ⚠️  BREAKING
  }
}
```

---

## Detection Strategy

### Analyze Changes

**Compare:**
1. Current version exported APIs
2. Modified version exported APIs
3. Public interfaces
4. Component props
5. Function signatures
6. Type definitions
7. Design tokens
8. Documentation

**Check:**
- Removed exports
- Renamed exports
- Changed prop types
- Removed props
- Changed function signatures
- Changed return types
- Modified data structures

---

## Migration Guide Template

For each breaking change, provide:

```markdown
## Breaking Change: [Description]

### What Changed
[Clear description of the change]

### Why We Changed It
[Reason for the change]

### Who Is Affected
- Users of [component/function/API]
- Projects importing from [path]

### Migration Steps

**Before:**
```typescript
// Old code
```

**After:**
```typescript
// New code
```

### Migration Script (if applicable)
```bash
# Automated migration command
npm run migrate
```

### Timeline
- Deprecated: [date]
- Breaking change: [date]
- Support ends: [date]
```

---

## Deprecation Strategy

### ✅ Non-Breaking Deprecation

```typescript
// Step 1: Add new API alongside old
export function formatPrice(price: number): string { /* old */ }
export function formatCurrency(price: number, currency: string): string { /* new */ }

// Step 2: Mark old as deprecated
/**
 * @deprecated Use formatCurrency instead. Will be removed in v3.0.0
 */
export function formatPrice(price: number): string { /* old */ }

// Step 3: Update internal usage to new API

// Step 4: After deprecation period, remove old API
```

---

## Versioning Guide

### Semantic Versioning (semver)

**MAJOR version (X.0.0)** - Breaking changes
- Removed exports
- Changed component props (removed/renamed)
- Changed function signatures
- Changed return types in incompatible ways
- Data structure changes

**MINOR version (0.X.0)** - New features (backwards compatible)
- Added new optional props
- Added new exports
- Added new optional parameters
- New features that don't break existing code

**PATCH version (0.0.X)** - Bug fixes
- Bug fixes
- Performance improvements
- Documentation updates
- Internal refactoring

---

## Report Format

```
💥 BREAKING CHANGES DETECTED

## Summary
Found: 3 breaking changes, 2 deprecations

**Severity:**
🔴 Critical: 1 (affects all users)
🟡 High: 2 (affects many users)
🟢 Low: 0

---

## Breaking Change #1 - 🔴 CRITICAL

**Component: Button**
**Type: Removed Prop**
**File: src/shared/components/ui/button.tsx**

### What Changed
```diff
interface ButtonProps {
  onClick: () => void;
- label: string;
+ children: React.ReactNode;
}
```

### Impact
- All Button components using `label` prop will break
- Estimated affected files: 47

### Migration

**Before:**
```typescript
<Button label="Click me" onClick={handleClick} />
```

**After:**
```typescript
<Button onClick={handleClick}>Click me</Button>
```

### Search Command
```bash
grep -r "label=" --include="*.tsx" src/
```

### Automated Fix Available
```bash
npm run migrate:button-label-to-children
```

---

## Breaking Change #2 - 🟡 HIGH

**Function: formatPrice**
**Type: Changed Signature**
**File: src/shared/utils/currency.ts**

### What Changed
```diff
- function formatPrice(price: number): string
+ function formatPrice(price: number, currency: string): string
```

### Impact
- All calls to formatPrice without currency parameter will fail
- Estimated affected files: 23

### Migration

**Before:**
```typescript
const formatted = formatPrice(9.99);
```

**After:**
```typescript
const formatted = formatPrice(9.99, 'USD');
```

### Suggested Alternative (Non-Breaking)
Make currency optional:
```typescript
function formatPrice(price: number, currency: string = 'USD'): string
```

---

## Deprecations (Not Breaking Yet)

### Deprecation #1 - ProductForm

**File:** src/features/products/components/ProductForm.tsx
**Status:** Deprecated in v2.1.0
**Will be removed:** v3.0.0 (3 months)
**Replacement:** ProductFormModal

**Action Required:**
```typescript
// Update imports
- import { ProductForm } from '@/features/products';
+ import { ProductFormModal } from '@/features/products';
```

---

## Recommended Actions

### Immediate (Before Release)
1. ⚠️  Review all breaking changes
2. ⚠️  Update CHANGELOG.md
3. ⚠️  Bump MAJOR version (v2.0.0 → v3.0.0)
4. ⚠️  Create migration guide
5. ⚠️  Test migration in example project

### Communication
1. 📢 Announce breaking changes to team
2. 📢 Update documentation
3. 📢 Post migration guide
4. 📢 Consider deprecation period first

### Alternative: Avoid Breaking Changes
1. ✅ Make new parameters optional
2. ✅ Provide backwards-compatible aliases
3. ✅ Deprecate old API, add new alongside
4. ✅ Version the API (v1, v2 endpoints)

---

## Migration Checklist

Before merging breaking changes:

- [ ] All breaking changes documented
- [ ] Migration guide created
- [ ] Deprecation notices added to code
- [ ] Version bumped appropriately (MAJOR)
- [ ] CHANGELOG.md updated
- [ ] Team notified
- [ ] Migration tested
- [ ] Automated migration scripts created (if possible)
- [ ] Documentation updated
- [ ] Example project updated
```

**Provides comprehensive breaking change analysis with migration paths!**











