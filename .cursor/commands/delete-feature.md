---
name: delete-feature
description: Delete a feature and all its related references from the codebase
---

# 🗑️ Delete Feature Command

Complete guide to systematically remove a feature from the codebase.

---

## 📋 Quick Start

### Copy-Paste Prompt Template

Replace `[FEATURE]` with your feature name (e.g., "products", "inventory", "analytics"):

```
Delete the "[FEATURE]" feature completely from the codebase:

1. Delete `src/features/[FEATURE]/` directory
2. Remove routes from `src/routing/routes/mainRoutes.tsx` and delete `feature-routes/[FEATURE]Routes.tsx`
3. Delete navigation: `navbar/navigation-data/[FEATURE]Nav.ts` and update `index.ts` and `Navbar.tsx`
4. Delete GraphQL files: `backend/graphql/[FEATURE].graphql` and `[FEATURE].resolver.ts`, update `schema.ts`
5. Remove database: delete `prisma/seed-[FEATURE].ts` and update `package.json` scripts
6. Delete tests and remove test scripts from `package.json`
7. Remove documentation files and update README.md
8. Remove from `src/shared/hooks/usePageContext.ts`
9. Clean up all imports and verify no TypeScript errors
```

---

## 🎯 What Gets Deleted

When you delete a feature, the following will be removed:

### ✅ Frontend Files
- `src/features/[FEATURE]/` - Entire feature directory
- `src/routing/routes/feature-routes/[FEATURE]Routes.tsx` - Feature routes
- Route definitions in `mainRoutes.tsx`
- Navigation menu items

### ✅ Backend Files
- `backend/graphql/[FEATURE].graphql` - GraphQL schema
- `backend/graphql/[FEATURE].resolver.ts` - GraphQL resolvers
- GraphQL imports in `schema.ts`

### ✅ Database Files
- `prisma/seed-[FEATURE].ts` - Seed data
- Seed scripts in `package.json`
- Feature-specific Prisma models (if applicable)

### ✅ Navigation Files
- `src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts`
- Navigation exports in `index.ts`
- Menu items in `Navbar.tsx`

### ✅ Configuration
- Page context entries in `usePageContext.ts`
- Test scripts in `package.json`
- Documentation references

---

## 📝 Step-by-Step Process

### Step 1: Find All Feature References

Search for all occurrences of your feature:

```bash
# Search for feature name
grep -ri "products" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.md"

# Search for routes
grep -r "/products" --include="*.ts" --include="*.tsx"

# Search for components
grep -r "ProductsPage\|ProductForm\|ProductsTable" --include="*.ts" --include="*.tsx"

# Search for navigation
grep -r "productsNav" --include="*.ts" --include="*.tsx"
```

### Step 2: Delete Feature Directory

```bash
# Delete entire feature folder
src/features/[FEATURE]/
```

This removes:
- All components, pages, hooks
- Feature providers
- Types and interfaces
- Services and utilities
- Documentation (context.md, migration.md, .FEATURE_LOCK)

### Step 3: Remove Routes

**File: `src/routing/routes/mainRoutes.tsx`**

Remove:
```typescript
// ❌ Remove imports
import { ProductsFeatureProvider } from '../../features/products/providers/FeatureProvider'
const ProductsPage = safeLazy(() => import('../../features/products/pages/ProductsPage'), 'ProductsPage')

// ❌ Remove route definitions
<Route key="products" path="/products" element={
  <ProductsFeatureProvider>
    <ProductsPage />
  </ProductsFeatureProvider>
} />
```

**File: `src/routing/routes/feature-routes/[FEATURE]Routes.tsx`**

Delete the entire file.

### Step 4: Remove Navigation Menu Items

**File: `src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts`**

Delete the entire file.

**File: `src/shared/components/layout/navbar/navigation-data/index.ts`**

Remove:
```typescript
// ❌ Remove this export
export { productsNavItems } from './productsNav';
```

**File: `src/shared/components/layout/Navbar.tsx`**

Remove:
```typescript
// ❌ Remove imports
import { productsNavItems } from './navbar/navigation-data';

// ❌ Remove menu sections
{
  label: 'Products',
  path: '/products',
  items: productsNavItems
}
```

### Step 5: Remove GraphQL Files

**File: `backend/graphql/schema.ts`**

Remove:
```typescript
// ❌ Remove imports
import { productsResolver } from './products.resolver.js';
const typeDefs = [
  // ... other typeDefs
  loadGraphQLFile('products.graphql'), // ❌ Remove
];

const resolvers = [
  // ... other resolvers
  productsResolver, // ❌ Remove
];
```

**Delete Files:**
- `backend/graphql/[FEATURE].graphql`
- `backend/graphql/[FEATURE].resolver.ts`

### Step 6: Remove Database References

**File: `package.json`**

Remove:
```json
{
  "scripts": {
    "db:seed:products": "tsx prisma/seed-products.ts", // ❌ Remove
    "test:products": "...", // ❌ Remove
    "setup-products-db": "..." // ❌ Remove
  }
}
```

**Delete File:**
- `prisma/seed-[FEATURE].ts`

**File: `prisma/schema.prisma` (if feature has specific models)**

Remove feature-specific models and enums.

### Step 7: Remove Page Context

**File: `src/shared/hooks/usePageContext.ts`**

Remove:
```typescript
// ❌ Remove all feature route entries
{
  path: '/products',
  context: {
    pageName: 'Products Management',
    filePath: 'src/features/products/pages/ProductsPage.tsx',
    description: '...'
  }
},
```

### Step 8: Update Documentation

**File: `README.md`**

Remove:
- Feature mentions in project overview
- Feature setup instructions
- Feature-specific scripts
- Feature examples

**File: `.cursorrules`** (if applicable)

Remove feature-specific rules or locks.

### Step 9: Verify & Clean Up

```bash
# Check for TypeScript errors
npm run type-check

# Check for linting issues
npm run lint

# Try building
npm run build

# Search for any remaining references
grep -ri "products" src/ backend/
```

---

## 💡 Complete Examples

### Example 1: Delete "products" Feature

**Files to Delete:**
```
✓ src/features/products/
✓ src/routing/routes/feature-routes/productsRoutes.tsx
✓ src/shared/components/layout/navbar/navigation-data/productsNav.ts
✓ backend/graphql/products.graphql
✓ backend/graphql/products.resolver.ts
✓ prisma/seed-products.ts
```

**Files to Update:**

1. **`mainRoutes.tsx`** - Remove products routes and imports
2. **`navbar/navigation-data/index.ts`** - Remove `export { productsNavItems }`
3. **`Navbar.tsx`** - Remove products menu items
4. **`backend/graphql/schema.ts`** - Remove products GraphQL imports
5. **`package.json`** - Remove `db:seed:products`, `test:products` scripts
6. **`usePageContext.ts`** - Remove all `/products` route contexts
7. **`README.md`** - Remove products documentation

### Example 2: Delete "inventory" Feature

**Command:**
```
Delete the "inventory" feature completely from the codebase:

1. Delete `src/features/inventory/` directory
2. Remove routes from `mainRoutes.tsx` and delete `feature-routes/inventoryRoutes.tsx`
3. Delete navigation: `navbar/navigation-data/inventoryNav.ts` and update exports
4. Delete GraphQL: `backend/graphql/inventory.graphql` and `inventory.resolver.ts`
5. Delete seed: `prisma/seed-inventory.ts` and update package.json
6. Remove from `usePageContext.ts`
7. Update README.md and verify no errors
```

### Example 3: Delete "analytics" Feature

**Quick Checklist:**
- [ ] Delete `src/features/analytics/`
- [ ] Remove from `mainRoutes.tsx`
- [ ] Delete `analyticsNav.ts` and update navbar
- [ ] Delete GraphQL files and update `schema.ts`
- [ ] Remove seed file and scripts
- [ ] Clean up `usePageContext.ts`
- [ ] Update documentation
- [ ] Run `npm run type-check`

---

## ⚠️ Safety Checklist

**Before deleting, verify:**

- [ ] Feature is not used by other features
- [ ] No shared dependencies other features need
- [ ] Database models are feature-specific (not shared)
- [ ] GraphQL types not referenced elsewhere
- [ ] Routes not used by other features
- [ ] Tests for other features don't depend on this feature
- [ ] You have a backup or git commit

---

## 🔍 Search Patterns

Use these patterns to find all feature references:

```bash
# Feature name (case-insensitive)
grep -ri "[FEATURE]" src/ backend/

# Routes
grep -r "/[FEATURE]" --include="*.tsx"

# Components (PascalCase)
grep -r "[Feature]Page\|[Feature]Form" --include="*.tsx"

# Navigation
grep -r "[feature]Nav" --include="*.ts"

# GraphQL
grep -r "[feature]Resolver\|[feature]TypeDefs" backend/

# Scripts
grep "[feature]" package.json
```

---

## 📦 Feature Types & Deletion Notes

### Simple Features (Pages Only)
**Examples:** About, Contact, Help

**What to delete:**
- Feature directory
- Routes
- Page context

**Skip:**
- GraphQL (if none)
- Database (if none)
- Navigation (if not in navbar)

### Data-Driven Features
**Examples:** Products, Customers, Orders

**What to delete:**
- Feature directory
- Routes & navigation
- GraphQL schema & resolvers
- Database models & seeds
- Page context

**Important:** Check database relationships before deleting models!

### Integrated Features
**Examples:** Authentication, Notifications

**What to delete:**
- Feature directory
- Routes (if any)
- Configuration

**Warning:** These may be used by other features. Check dependencies carefully!

---

## 🛠️ Automated Cleanup Script

Create a helper script to delete files (manual cleanup still needed):

```bash
#!/bin/bash
# delete-feature.sh
FEATURE=$1

if [ -z "$FEATURE" ]; then
  echo "Usage: ./delete-feature.sh <feature-name>"
  exit 1
fi

echo "Deleting $FEATURE feature files..."

# Delete directories
rm -rf "src/features/$FEATURE"
rm -f "src/routing/routes/feature-routes/${FEATURE}Routes.tsx"
rm -f "src/shared/components/layout/navbar/navigation-data/${FEATURE}Nav.ts"

# Delete backend files
rm -f "backend/graphql/$FEATURE.graphql"
rm -f "backend/graphql/$FEATURE.resolver.ts"

# Delete database files
rm -f "prisma/seed-$FEATURE.ts"

echo "✓ Deleted feature files"
echo "⚠️  Now manually update:"
echo "  - src/routing/routes/mainRoutes.tsx"
echo "  - src/shared/components/layout/navbar/navigation-data/index.ts"
echo "  - src/shared/components/layout/Navbar.tsx"
echo "  - backend/graphql/schema.ts"
echo "  - package.json"
echo "  - src/shared/hooks/usePageContext.ts"
echo "  - README.md"
```

Usage:
```bash
chmod +x delete-feature.sh
./delete-feature.sh products
```

---

## ✅ Post-Deletion Verification

After deletion, run these checks:

```bash
# 1. Type checking
npm run type-check

# 2. Linting
npm run lint

# 3. Build
npm run build

# 4. Search for remaining references
grep -ri "products" src/ backend/ --exclude-dir=node_modules

# 5. Check GraphQL schema validity
npm run graphql:validate # (if you have this script)

# 6. Test remaining features
npm test
```

---

## 🚨 Common Issues & Solutions

### Issue: TypeScript errors after deletion

**Solution:**
```bash
# Clear TypeScript cache
rm -rf node_modules/.cache
rm -rf dist

# Restart TypeScript server in your IDE
# In VS Code: Cmd+Shift+P → "TypeScript: Restart TS Server"
```

### Issue: "Cannot find module" errors

**Solution:** Search for remaining imports:
```bash
grep -r "from.*products" src/ --include="*.ts" --include="*.tsx"
```

### Issue: GraphQL schema validation fails

**Solution:** Check `backend/graphql/schema.ts`:
- Remove imports
- Remove from `typeDefs` array
- Remove from `resolvers` array

### Issue: Routes still exist

**Solution:** Check all route files:
```bash
grep -r "path.*products" src/routing/ --include="*.tsx"
```

---

## 📚 Reference: Complete Deletion Checklist

```markdown
## Deleting [FEATURE] Feature

### Frontend
- [ ] Delete `src/features/[FEATURE]/` directory
- [ ] Remove routes from `mainRoutes.tsx`
- [ ] Delete `feature-routes/[FEATURE]Routes.tsx`
- [ ] Remove from `usePageContext.ts`

### Navigation
- [ ] Delete `navbar/navigation-data/[FEATURE]Nav.ts`
- [ ] Remove export from `navbar/navigation-data/index.ts`
- [ ] Remove menu items from `Navbar.tsx`

### Backend
- [ ] Delete `backend/graphql/[FEATURE].graphql`
- [ ] Delete `backend/graphql/[FEATURE].resolver.ts`
- [ ] Update `backend/graphql/schema.ts`

### Database
- [ ] Delete `prisma/seed-[FEATURE].ts`
- [ ] Remove seed scripts from `package.json`
- [ ] Remove models from `prisma/schema.prisma` (if feature-specific)

### Tests
- [ ] Delete test directories
- [ ] Remove test scripts from `package.json`

### Documentation
- [ ] Update `README.md`
- [ ] Update `.cursorrules` (if needed)

### Verification
- [ ] Run `npm run type-check`
- [ ] Run `npm run lint`
- [ ] Run `npm run build`
- [ ] Search for remaining references
- [ ] Test remaining features work
```

---

## 🎓 Tips & Best Practices

1. **Always commit first** - Make sure your work is saved before deleting
2. **Delete in order** - Follow the steps sequentially to avoid confusion
3. **Search thoroughly** - Use grep/search to find all references
4. **Test incrementally** - Run type-check after each major deletion
5. **Keep notes** - Document what you delete in case you need to reference it
6. **Check dependencies** - Ensure no other features depend on this one
7. **Update tests** - Remove or update tests that reference the deleted feature

---

## 🆘 Need Help?

If you run into issues:

1. **Check case sensitivity** - Search for both `products` and `Products`
2. **Check partial matches** - Search for `product` (singular) too
3. **Check aliased imports** - Look for `@/features/products` imports
4. **Check dynamic imports** - Search for string literals like `'/products'`
5. **Ask for help** - Provide the specific error message and what you've tried

---

**Remember:** It's better to be thorough than fast. Take your time and verify each step!
