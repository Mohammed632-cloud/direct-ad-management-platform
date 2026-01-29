---
name: copy-module
description: Copy a complete module/feature from one branch to another - Generic template
---

# 🔄 Copy Module Command

Generic, comprehensive prompt template to copy any module/feature from one branch to another.

---

## 📋 Quick Copy-Paste Prompt

Replace `[FEATURE]`, `[SOURCE_BRANCH]`, and `[TARGET_BRANCH]` with your values:

```
Copy the "[FEATURE]" module from branch "[SOURCE_BRANCH]" to "[TARGET_BRANCH]" including all:

FRONTEND FILES:
1. Feature directory: src/features/[FEATURE]/
   - All components, pages, hooks, providers, services
   - GraphQL queries/mutations (if in feature folder)
   - Types and utilities
   
2. Routes: src/routing/routes/feature-routes/[FEATURE]Routes.tsx
   - Update src/routing/routes/mainRoutes.tsx with [FEATURE] routes

3. Services: src/services/[FEATURE]*.ts
   - GraphQL services
   - API services
   - Local storage services

4. Navigation: src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts
   - Update navbar/navigation-data/index.ts export
   - Update Navbar.tsx menu items

5. Page Context: Add routes to src/shared/hooks/usePageContext.ts

BACKEND FILES:
1. GraphQL Schema: backend/graphql/[FEATURE].graphql
   - Type definitions, queries, mutations

2. GraphQL Resolver: backend/graphql/[FEATURE].resolver.ts
   - All resolver functions
   - Update backend/graphql/schema.ts imports and exports

3. Prisma Schema (if applicable):
   - backend/prisma/[FEATURE]-schema.prisma
   - backend/prisma/[FEATURE].config.ts (Prisma 7)
   - backend/prisma/migrations/[FEATURE]/
   - backend/config/[FEATURE]Database.ts

4. Backend Services (if applicable):
   - backend/services/[FEATURE]/
   - backend/config/[FEATURE]*.ts

CONFIGURATION:
1. Update package.json scripts:
   - Add Prisma scripts for [FEATURE]
   - Add seed scripts
   - Add test scripts

2. Environment variables (.env):
   - Add [FEATURE]_DATABASE_URL
   - Add any [FEATURE]-specific env vars

3. Update tsconfig paths (if needed)

POST-COPY STEPS:
1. npm install
2. npm run prisma:generate:[feature] (if Prisma schema)
3. npm run type-check
4. npm run lint
5. npm run dev (verify routes work)
```

---

## 🎯 Detailed Step-by-Step Template

### Copy Command for Any Feature

```markdown
# Copy [FEATURE] Module from [SOURCE_BRANCH] to [TARGET_BRANCH]

## Step 1: Prepare Target Branch
```bash
git checkout -b [TARGET_BRANCH]
# Or if branch exists:
git checkout [TARGET_BRANCH]
```

## Step 2: Copy Frontend Files

### A. Feature Directory
```bash
git checkout [SOURCE_BRANCH] -- src/features/[FEATURE]
```

**Includes:**
- [ ] `src/features/[FEATURE]/components/` - All React components
- [ ] `src/features/[FEATURE]/pages/` - All pages
- [ ] `src/features/[FEATURE]/hooks/` - Custom hooks
- [ ] `src/features/[FEATURE]/graphql/` - GraphQL queries/mutations (if client-side)
- [ ] `src/features/[FEATURE]/providers/` - Context providers
- [ ] `src/features/[FEATURE]/services/` - Business logic services
- [ ] `src/features/[FEATURE]/types/` - TypeScript types
- [ ] `src/features/[FEATURE]/utils/` - Utility functions
- [ ] `src/features/[FEATURE]/testing/` - Tests
- [ ] `src/features/[FEATURE]/README.md` - Documentation

### B. Routes
```bash
git checkout [SOURCE_BRANCH] -- src/routing/routes/feature-routes/[FEATURE]Routes.tsx
```

**Then update:**
- [ ] `src/routing/routes/mainRoutes.tsx` - Add route imports and definitions

### C. Services (if separate)
```bash
git checkout [SOURCE_BRANCH] -- src/services/[FEATURE]*
```

**Check for:**
- [ ] `src/services/[FEATURE]Service.ts` - Main service
- [ ] `src/services/[FEATURE]GraphQLService.ts` - GraphQL service
- [ ] `src/services/[FEATURE]Repository.js` - Data repository
- [ ] `src/services/[FEATURE]LocalStorage*.ts` - Local storage utilities
- [ ] `src/services/mock[FEATURE]Data.ts` - Mock data

### D. Navigation
```bash
git checkout [SOURCE_BRANCH] -- src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts
```

**Then update:**
- [ ] `src/shared/components/layout/navbar/navigation-data/index.ts` - Add export
- [ ] `src/shared/components/layout/Navbar.tsx` - Add menu items

### E. Page Context
**Manually add** to `src/shared/hooks/usePageContext.ts`:
```typescript
{
  path: '/[FEATURE]',
  context: {
    pageName: '[Feature Name]',
    filePath: 'src/features/[FEATURE]/pages/[Feature]Page.tsx',
    description: '[Feature description]'
  }
}
```

## Step 3: Copy Backend Files

### A. GraphQL Schema
```bash
git checkout [SOURCE_BRANCH] -- backend/graphql/[FEATURE].graphql
```

**Contains:**
- [ ] Type definitions
- [ ] Query definitions
- [ ] Mutation definitions
- [ ] Input types
- [ ] Enums

### B. GraphQL Resolver
```bash
git checkout [SOURCE_BRANCH] -- backend/graphql/[FEATURE].resolver.ts
```

**Contains:**
- [ ] Query resolvers
- [ ] Mutation resolvers
- [ ] Field resolvers
- [ ] Helper functions

### C. Update GraphQL Schema Registry
**Manually update** `backend/graphql/schema.ts`:

```typescript
// Add import
import { [feature]Resolver } from './[FEATURE].resolver.js';

// Add to typeDefs array
const typeDefs = [
  rootTypeDefs,
  loadGraphQLFile('[FEATURE].graphql'), // Add this
  // ... other typeDefs
];

// Add to resolvers array
const resolvers = [
  { JSON: JSONScalar },
  [feature]Resolver, // Add this
  // ... other resolvers
];
```

### D. Prisma Schema (if applicable)
```bash
git checkout [SOURCE_BRANCH] -- backend/prisma/[FEATURE]-schema.prisma
git checkout [SOURCE_BRANCH] -- backend/prisma/[FEATURE].config.ts
git checkout [SOURCE_BRANCH] -- backend/config/[FEATURE]Database.ts
```

**Verify:**
- [ ] Schema file exists
- [ ] Config file exists (Prisma 7)
- [ ] Database connection config exists
- [ ] Migrations directory (optional)

### E. Backend Services (if applicable)
```bash
git checkout [SOURCE_BRANCH] -- backend/services/[FEATURE]/
```

## Step 4: Update Configuration Files

### A. package.json
**Add scripts:**

```json
{
  "scripts": {
    // Prisma scripts (if Prisma schema exists)
    "prisma:generate:[feature]": "prisma generate --config=backend/prisma/[FEATURE].config.ts",
    "prisma:migrate:[feature]": "prisma migrate dev --config=backend/prisma/[FEATURE].config.ts",
    "prisma:push:[feature]": "prisma db push --config=backend/prisma/[FEATURE].config.ts",
    "prisma:studio:[feature]": "prisma studio --config=backend/prisma/[FEATURE].config.ts",
    
    // Seed scripts
    "db:seed:[feature]": "tsx prisma/seed-[FEATURE].ts",
    
    // Test scripts
    "test:[feature]": "vitest src/features/[FEATURE]",
    "test:[feature]:ui": "vitest --ui src/features/[FEATURE]"
  }
}
```

### B. Environment Variables
**Add to `.env`:**

```env
# [FEATURE] Configuration
[FEATURE]_DATABASE_URL="postgresql://user:password@localhost:5432/[FEATURE]?schema=public"
[FEATURE]_GRAPHQL_URL="http://localhost:400X/graphql"
VITE_[FEATURE]_API_URL="http://localhost:400X"
```

### C. TypeScript Config (if needed)
**Add to `tsconfig.json` paths:**

```json
{
  "compilerOptions": {
    "paths": {
      "@/features/[FEATURE]/*": ["./src/features/[FEATURE]/*"]
    }
  }
}
```

## Step 5: Post-Copy Verification

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client (if applicable)
npm run prisma:generate:[feature]

# 3. Type check
npm run type-check

# 4. Lint check
npm run lint

# 5. Build check
npm run build

# 6. Search for missing dependencies
grep -r "from.*[FEATURE]" src/ backend/ --include="*.ts" --include="*.tsx"

# 7. Test the routes
npm run dev
# Navigate to /[FEATURE] routes
```

## Step 6: Commit Changes

```bash
git add .
git commit -m "Copy [FEATURE] module from [SOURCE_BRANCH]

Includes:
- Frontend components, pages, hooks
- GraphQL queries and mutations
- Backend resolvers and schema
- Prisma schema and configuration (if applicable)
- Routes and navigation
- Package scripts and configuration
"
```
```

---

## 💡 Complete Examples

### Example 1: Copy "products" Module

```
Copy the "products" module from branch "main" to "feature/products-only" including all:

FRONTEND FILES:
1. Feature directory: src/features/products/
2. Routes: src/routing/routes/feature-routes/productsRoutes.tsx
   - Update mainRoutes.tsx
3. Services: src/services/products*.ts
4. Navigation: navbar/navigation-data/productsNav.ts
5. Update usePageContext.ts

BACKEND FILES:
1. GraphQL Schema: backend/graphql/products.graphql
2. GraphQL Resolver: backend/graphql/products.resolver.ts
   - Update backend/graphql/schema.ts
3. Prisma Schema:
   - backend/prisma/products-schema.prisma
   - backend/prisma/products.config.ts
   - backend/config/productsDatabase.ts

CONFIGURATION:
1. Add to package.json:
   - prisma:generate:products
   - prisma:migrate:products
   - db:seed:products
2. Add PRODUCTS_DATABASE_URL to .env

POST-COPY:
1. npm install
2. npm run prisma:generate:products
3. npm run type-check
4. npm run dev
```

### Example 2: Copy "inventory" Module

```
Copy the "inventory" module from "develop" to "feature/inventory-migration":

FRONTEND: src/features/inventory/, inventoryRoutes.tsx, inventoryNav.ts
BACKEND: backend/graphql/inventory.{graphql,resolver.ts}, update schema.ts
PRISMA: backend/prisma/inventory-schema.prisma, inventory.config.ts
CONFIG: Update package.json, .env with INVENTORY_DATABASE_URL
VERIFY: npm install && npm run prisma:generate:inventory && npm run dev
```

### Example 3: Copy "analytics" Module (GraphQL Only)

```
Copy "analytics" from "main" to "feature/analytics":

FRONTEND:
- src/features/analytics/
- src/routing/routes/feature-routes/analyticsRoutes.tsx
- Update mainRoutes.tsx and usePageContext.ts

BACKEND:
- backend/graphql/analytics.graphql
- backend/graphql/analytics.resolver.ts
- Update backend/graphql/schema.ts

NO PRISMA: Analytics uses external API

CONFIG:
- Add VITE_ANALYTICS_API_URL to .env
- Update package.json with test scripts

VERIFY: npm run type-check && npm run dev
```

---

## 🗂️ Complete File Checklist Template

```markdown
## Copying [FEATURE] Module

### Frontend Files
- [ ] src/features/[FEATURE]/ (entire directory)
  - [ ] components/
  - [ ] pages/
  - [ ] hooks/
  - [ ] providers/
  - [ ] services/
  - [ ] graphql/ (if client-side)
  - [ ] types/
  - [ ] utils/
  - [ ] testing/
  - [ ] README.md

- [ ] src/routing/routes/feature-routes/[FEATURE]Routes.tsx
- [ ] src/services/[FEATURE]*.ts
- [ ] src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts

### Files to Update (Frontend)
- [ ] src/routing/routes/mainRoutes.tsx (add routes)
- [ ] src/shared/components/layout/navbar/navigation-data/index.ts (add export)
- [ ] src/shared/components/layout/Navbar.tsx (add menu items)
- [ ] src/shared/hooks/usePageContext.ts (add page contexts)

### Backend Files
- [ ] backend/graphql/[FEATURE].graphql
- [ ] backend/graphql/[FEATURE].resolver.ts
- [ ] backend/services/[FEATURE]/ (if exists)
- [ ] backend/config/[FEATURE]*.ts

### Files to Update (Backend)
- [ ] backend/graphql/schema.ts (add imports, typeDefs, resolvers)

### Prisma Files (if applicable)
- [ ] backend/prisma/[FEATURE]-schema.prisma
- [ ] backend/prisma/[FEATURE].config.ts
- [ ] backend/prisma/migrations/[FEATURE]/
- [ ] backend/config/[FEATURE]Database.ts
- [ ] prisma/seed-[FEATURE].ts

### Configuration Files
- [ ] package.json (add scripts)
- [ ] .env (add environment variables)
- [ ] tsconfig.json (add paths if needed)

### Verification
- [ ] npm install
- [ ] npm run prisma:generate:[feature] (if Prisma)
- [ ] npm run type-check
- [ ] npm run lint
- [ ] npm run build
- [ ] npm run dev (test routes)
```

---

## 🚀 PowerShell Script Template

Save as `copy-module.ps1`:

```powershell
#!/usr/bin/env pwsh
<#
.SYNOPSIS
    Copy a complete module/feature from source to target branch

.PARAMETER Feature
    Feature name (e.g., "products", "inventory", "analytics")

.PARAMETER SourceBranch
    Source branch to copy from

.PARAMETER TargetBranch
    Target branch to copy to

.EXAMPLE
    .\copy-module.ps1 -Feature "products" -SourceBranch "main" -TargetBranch "feature/products-only"
#>

param(
    [Parameter(Mandatory=$true)]
    [string]$Feature,
    
    [Parameter(Mandatory=$true)]
    [string]$SourceBranch,
    
    [Parameter(Mandatory=$true)]
    [string]$TargetBranch
)

Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Magenta
Write-Host "  🔄 Copy Module: $Feature" -ForegroundColor Cyan
Write-Host "  From: $SourceBranch → To: $TargetBranch" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Magenta
Write-Host ""

# Checkout target branch
git checkout -b $TargetBranch 2>$null
if ($LASTEXITCODE -ne 0) {
    git checkout $TargetBranch
}

Write-Host "📦 Copying $Feature files..." -ForegroundColor Cyan
Write-Host ""

# Files to copy
$filesToCopy = @(
    # Frontend
    "src/features/$Feature",
    "src/routing/routes/feature-routes/${Feature}Routes.tsx",
    "src/shared/components/layout/navbar/navigation-data/${Feature}Nav.ts",
    
    # Backend GraphQL
    "backend/graphql/$Feature.graphql",
    "backend/graphql/$Feature.resolver.ts",
    
    # Prisma (if exists)
    "backend/prisma/$Feature-schema.prisma",
    "backend/prisma/$Feature.config.ts",
    "backend/config/${Feature}Database.ts",
    
    # Services (if exists)
    "src/services/$Feature*",
    "backend/services/$Feature",
    
    # Seed (if exists)
    "prisma/seed-$Feature.ts"
)

$copied = 0
$missing = 0

foreach ($file in $filesToCopy) {
    if (Test-Path $file) {
        git checkout $SourceBranch -- $file 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ Copied: $file" -ForegroundColor Green
            $copied++
        }
    } else {
        Write-Host "⚠ Missing: $file (skipped)" -ForegroundColor Yellow
        $missing++
    }
}

Write-Host ""
Write-Host "📊 Summary: Copied $copied files, $missing not found" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  MANUAL UPDATES REQUIRED:" -ForegroundColor Yellow
Write-Host "  1. Update src/routing/routes/mainRoutes.tsx (add routes)" -ForegroundColor White
Write-Host "  2. Update backend/graphql/schema.ts (add resolver imports)" -ForegroundColor White
Write-Host "  3. Update navbar/navigation-data/index.ts (add nav export)" -ForegroundColor White
Write-Host "  4. Update src/shared/hooks/usePageContext.ts (add page contexts)" -ForegroundColor White
Write-Host "  5. Update package.json (add scripts)" -ForegroundColor White
Write-Host "  6. Update .env (add environment variables)" -ForegroundColor White
Write-Host ""
Write-Host "✅ Ready for manual updates!" -ForegroundColor Green
```

---

## 📝 Git Checkout Command Template

### Single Command Copy (Bash)

```bash
# Replace [FEATURE] and [SOURCE_BRANCH]
git checkout [SOURCE_BRANCH] -- \
  src/features/[FEATURE] \
  src/routing/routes/feature-routes/[FEATURE]Routes.tsx \
  src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts \
  backend/graphql/[FEATURE].graphql \
  backend/graphql/[FEATURE].resolver.ts \
  backend/prisma/[FEATURE]-schema.prisma \
  backend/prisma/[FEATURE].config.ts \
  backend/config/[FEATURE]Database.ts \
  src/services/[FEATURE]*.ts \
  prisma/seed-[FEATURE].ts
```

### Single Command Copy (PowerShell)

```powershell
# Replace [FEATURE] and [SOURCE_BRANCH]
git checkout [SOURCE_BRANCH] -- src/features/[FEATURE] src/routing/routes/feature-routes/[FEATURE]Routes.tsx src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts backend/graphql/[FEATURE].graphql backend/graphql/[FEATURE].resolver.ts backend/prisma/[FEATURE]-schema.prisma backend/prisma/[FEATURE].config.ts backend/config/[FEATURE]Database.ts
```

---

## 🔍 Search for Feature Files

Before copying, find all related files:

```bash
# Search for feature name (case-insensitive)
find . -iname "*[FEATURE]*" -type f | grep -v node_modules | grep -v dist

# Search in source code
grep -r "[FEATURE]" src/ backend/ --include="*.ts" --include="*.tsx" --include="*.graphql" | cut -d: -f1 | sort -u

# Search for routes
grep -r "/[FEATURE]" src/ --include="*.tsx"

# Search for GraphQL
grep -r "[FEATURE]Resolver\|[FEATURE].graphql" backend/

# Search for Prisma models
grep -r "model.*[Feature]" backend/prisma/
```

---

## 📋 Manual Update Templates

### Update mainRoutes.tsx

```typescript
// Add imports
import { [Feature]FeatureProvider } from '../../features/[FEATURE]/providers/FeatureProvider'
const [Feature]Page = safeLazy(() => import('../../features/[FEATURE]/pages/[Feature]Page'), '[Feature]Page')

// Add routes
<Route key="[FEATURE]" path="/[FEATURE]" element={
  <[Feature]FeatureProvider>
    <RouteWrapper>
      <[Feature]Page />
    </RouteWrapper>
  </[Feature]FeatureProvider>
} />,
```

### Update backend/graphql/schema.ts

```typescript
// Add import
import { [feature]Resolver } from './[FEATURE].resolver.js';

// Add to typeDefs
const typeDefs = [
  rootTypeDefs,
  loadGraphQLFile('[FEATURE].graphql'),
  // ... other typeDefs
];

// Add to resolvers
const resolvers = [
  { JSON: JSONScalar },
  [feature]Resolver,
  // ... other resolvers
];
```

### Update navbar/navigation-data/index.ts

```typescript
export { [feature]NavItems } from './[FEATURE]Nav';
```

### Update usePageContext.ts

```typescript
{
  path: '/[FEATURE]',
  context: {
    pageName: '[Feature Name]',
    filePath: 'src/features/[FEATURE]/pages/[Feature]Page.tsx',
    description: '[Feature description]'
  }
},
{
  path: '/[FEATURE]/create',
  context: {
    pageName: 'Create [Feature]',
    filePath: 'src/features/[FEATURE]/pages/Create[Feature]Page.tsx',
    description: 'Create new [feature]'
  }
},
```

---

## 🎓 Best Practices

### Before Copying
1. **Commit current work** - Ensure clean working directory
2. **List all files** - Use search commands to find all related files
3. **Check dependencies** - Verify shared dependencies exist in target branch
4. **Document changes** - Keep notes of what you're copying

### During Copy
1. **Copy in order** - Frontend → Backend → Config
2. **Verify each step** - Check files copied successfully
3. **Track manual updates** - Keep checklist of files to update manually

### After Copy
1. **Install dependencies** - `npm install`
2. **Generate Prisma** - If schema was copied
3. **Type check** - Catch any missing imports
4. **Test routes** - Verify all pages load
5. **Test functionality** - Check GraphQL queries/mutations work

---

## 🆘 Troubleshooting

### Issue: "Cannot find module" errors

**Solution:**
```bash
# Find missing imports
grep -r "from.*[FEATURE]" src/ --include="*.ts" --include="*.tsx"

# Check if file was copied
git status | grep [FEATURE]
```

### Issue: GraphQL schema validation fails

**Solution:**
- Check `backend/graphql/schema.ts` has imports
- Check `.graphql` file was copied
- Check resolver was added to resolvers array

### Issue: Prisma client not found

**Solution:**
```bash
# Regenerate Prisma client
npm run prisma:generate:[feature]

# Check config file exists
ls backend/prisma/[FEATURE].config.ts
```

### Issue: Routes don't work

**Solution:**
- Check `mainRoutes.tsx` imports and route definitions
- Check route file was copied
- Check lazy-loaded components exist

---

## 📚 Real-World Examples

### Copy Lead-Generation Module

```bash
# Checkout target branch
git checkout -b feature/lead-gen-only

# Copy files
git checkout main -- \
  src/features/lead-generation \
  backend/graphql/leadGeneration \
  backend/prisma/lead-generation-schema.prisma \
  backend/prisma/lead-generation.config.ts \
  src/routing/routes/feature-routes/leadGenerationRoutes.tsx

# Manual updates needed:
# - mainRoutes.tsx
# - schema.ts
# - package.json
# - usePageContext.ts
```

### Copy Project-Management Module

```powershell
# PowerShell
git checkout -b feature/pm-only

git checkout develop -- src/features/project-management
git checkout develop -- backend/prisma/project-management-schema.prisma
git checkout develop -- backend/prisma/project-management.config.ts
git checkout develop -- backend/graphql/projects.graphql
git checkout develop -- backend/graphql/projects.resolver.ts

# Then manually update:
# - mainRoutes.tsx, schema.ts, package.json, navbar, usePageContext.ts
```

---

## 📦 Quick Reference Commands

```bash
# Copy frontend feature
git checkout [SOURCE] -- src/features/[FEATURE]

# Copy routes
git checkout [SOURCE] -- src/routing/routes/feature-routes/[FEATURE]Routes.tsx

# Copy navigation
git checkout [SOURCE] -- src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts

# Copy GraphQL schema & resolver
git checkout [SOURCE] -- backend/graphql/[FEATURE].graphql backend/graphql/[FEATURE].resolver.ts

# Copy Prisma schema
git checkout [SOURCE] -- backend/prisma/[FEATURE]-schema.prisma backend/prisma/[FEATURE].config.ts

# Copy database config
git checkout [SOURCE] -- backend/config/[FEATURE]Database.ts

# Copy seed file
git checkout [SOURCE] -- prisma/seed-[FEATURE].ts
```

---

**Last Updated:** 2026-01-21
**Type:** Generic Template
**Status:** ✅ Ready for Any Module
