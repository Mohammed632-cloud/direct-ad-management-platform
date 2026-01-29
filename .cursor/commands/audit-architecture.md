---
name: audit-architecture
description: Check page/module compliance against Enhanced Modular Architecture
---

# 🏗️ Architecture Compliance Audit

Perform a comprehensive architectural compliance check against `ENHANCED_MODULAR_ARCHITECTURE.md` for a page, module, or feature.

## Usage

```
/audit-architecture [path]
```

**Examples:**
- `/audit-architecture subscription-management`
- `/audit-architecture src/features/subscription-management/components/import`
- `/audit-architecture src/features/subscription-management/pages/SubscriptionListPage.tsx`

If no path is provided, analyzes the current file or directory.

---

## Reference Documents

**PRIMARY ARCHITECTURE REFERENCE:**
- `ENHANCED_MODULAR_ARCHITECTURE.md` (PRIMARY - Complete guide, 2,380 lines)
- `PROJECT_ARCHITECTURE.md` (Quick overview, 229 lines)
- `.cursorrules` (Architecture rules)

---

## 1. Directory Structure Compliance ✅

**Required Structure (per ENHANCED_MODULAR_ARCHITECTURE.md):**
```
features/[feature]/
├── components/          # Feature UI components
│   └── index.ts        # Public component API
├── hooks/              # Custom hooks for the feature
├── services/           # API integration logic
│   ├── dependencies.ts # Dependency interfaces
│   ├── adapters/       # All adapters in subfolder
│   └── index.ts
├── types/              # Feature-specific TypeScript types
├── pages/              # Feature page components
├── providers/          # Feature providers
│   └── index.ts
├── routes/             # Feature route definitions
│   └── index.ts
├── security/           # Security configurations
├── performance/        # Performance monitoring
├── testing/            # Feature testing utilities
├── types/              # Feature type definitions
├── feature.manifest.ts  # Feature metadata
└── index.tsx           # Entry point: exports, providers, routing
```

**Check:**
- ✅ Correct directory structure matches architecture
- ✅ Required subdirectories exist (`components/`, `services/`, `hooks/`, `types/`)
- ✅ Index files exist for public API (`components/index.ts`, `services/index.ts`)
- ✅ Components organized in subdirectories when appropriate
- ✅ Services properly modularized

---

## 2. Cross-Feature Dependency Compliance ✅

**Architecture Requirement:**
> **Zero Global Coupling**: Features never import global state or services directly  
> **No cross-feature imports** (only from `src/shared/`)

**Check:**
- ✅ No imports from other features (`features/[other-feature]`)
- ✅ All external imports from `@/shared/` or `src/shared/`
- ✅ No direct global state access
- ✅ No direct service imports from other features
- ✅ Proper use of dependency injection through adapters

**Violations to Find:**
- ❌ `import { ... } from '@/features/other-feature'`
- ❌ `import { ... } from '../../other-feature'`
- ❌ Direct imports from global state/store
- ❌ Direct service imports from other features

---

## 3. Shared Resource Usage ✅

**Architecture Requirement:**
> Use ONLY shared components from `src/shared/components/ui/`  
> All styling via design tokens

**Check:**
- ✅ Components use shared UI library (`@/shared/components/ui/`)
- ✅ No custom UI components that duplicate shared functionality
- ✅ Design tokens used for all styling (no hardcoded values)
- ✅ Proper use of design system adapters

**Verify:**
- All UI components imported from `@/shared/components/ui/`
- No duplicate component implementations
- Design tokens used: `var(--color-*)`, `var(--space-*)`, `var(--text-*)`

---

## 4. CSS Files Compliance ✅

**Architecture Requirement:**
> **No CSS files in feature folders** - All styling through design system

**Check:**
- ✅ No `.css` files in feature directories
- ✅ No `.scss` or `.less` files
- ✅ All styling via inline styles with design tokens
- ✅ No CSS modules in feature folders

---

## 5. Public API Exports ✅

**Architecture Requirement:**
> Components must be exported through `components/index.ts`  
> Services must be exported through `services/index.ts`  
> Types must be exported through `types/index.ts`  
> Main feature exports through `index.tsx`

**Check:**
- ✅ `components/index.ts` exports all public components
- ✅ `services/index.ts` exports all public services
- ✅ `types/index.ts` or individual type files properly export types
- ✅ Main `index.tsx` exports feature provider, routes, and public API
- ✅ Internal components/services not exported (kept private)

---

## 6. Component Organization ✅

**Architecture Requirement:**
> Components should be self-contained  
> Proper separation of concerns  
> Components follow standard structure

**Check:**
- ✅ Components are self-contained
- ✅ Proper prop interfaces defined
- ✅ Components use hooks for state management
- ✅ Standard structure: imports → interfaces → component → handlers → render
- ✅ Components under reasonable size limits (< 300 lines recommended)
- ✅ Complex components split into smaller sub-components

---

## 7. Service Organization ✅

**Architecture Requirement:**
> Services should be modular and focused  
> Proper separation of concerns  
> Services use dependency injection

**Check:**
- ✅ Services are modular and focused (single responsibility)
- ✅ Services accept dependencies via constructor (dependency injection)
- ✅ Services use adapter interfaces (not direct implementations)
- ✅ Services are testable and modular
- ✅ No circular dependencies between services
- ✅ Services properly exported through `services/index.ts`

---

## 8. Type Organization ✅

**Architecture Requirement:**
> Types should be exported from `types/` directory  
> Proper TypeScript interfaces  
> No `any` types

**Check:**
- ✅ All types in `types/` directory
- ✅ Proper interfaces defined (no `any` types)
- ✅ Types properly exported
- ✅ Type imports use `import type { ... }` where appropriate
- ✅ Types match database schema (PascalCase for database fields)

---

## 9. Hook Organization ✅

**Architecture Requirement:**
> Hooks should be in `hooks/` directory  
> Hooks should be reusable and focused

**Check:**
- ✅ Hooks in `hooks/` directory
- ✅ Hooks are reusable and focused (single responsibility)
- ✅ Proper return type interfaces defined
- ✅ Uses `useMemo` and `useCallback` appropriately
- ✅ Hooks properly exported (if part of public API)

---

## 10. Dependency Injection Compliance ✅

**Architecture Requirement:**
> All external dependencies go through adapter interfaces  
> Features use `FeatureDependencies` interface  
> No direct imports of global services

**Check:**
- ✅ Services use adapter interfaces (`StorageAdapter`, `AuthAdapter`, etc.)
- ✅ No direct imports of global services
- ✅ Dependencies injected via constructor or context
- ✅ Feature uses `FeatureProvider` pattern
- ✅ Adapters in `services/adapters/` subdirectory

---

## 11. Feature Manifest Compliance ✅

**Architecture Requirement:**
> Features should have `feature.manifest.ts` with metadata

**Check:**
- ✅ `feature.manifest.ts` exists
- ✅ Manifest includes: name, version, description, exports, requirements
- ✅ Security configuration defined
- ✅ Performance budgets defined
- ✅ Compatibility matrix defined

---

## 12. Error Handling & Boundaries ✅

**Architecture Requirement:**
> Features should have `FeatureErrorBoundary` component  
> Proper error isolation

**Check:**
- ✅ `FeatureErrorBoundary` component exists
- ✅ Error boundaries properly implemented
- ✅ Error fallback components defined
- ✅ Proper error handling in services

---

## Report Format

For each section, provide:

1. **Status**: ✅ PASS, ⚠️ PARTIAL, or ❌ FAIL
2. **Score**: X/100 points
3. **Issues Found**: 
   - Specific file paths and line numbers
   - Code snippets showing violations
   - Explanation of why it violates architecture
4. **Recommended Fixes**: 
   - Exact code changes needed
   - File structure changes
   - Migration steps
5. **Priority**: 🔴 Critical, 🟡 Important, 🟢 Nice-to-have

---

## Final Compliance Score

Provide an overall compliance score (0-100) with breakdown:

| Category | Score | Status | Issues |
|----------|-------|--------|--------|
| Directory Structure | X/100 | ✅/⚠️/❌ | Count |
| Cross-Feature Dependencies | X/100 | ✅/⚠️/❌ | Count |
| Shared Resource Usage | X/100 | ✅/⚠️/❌ | Count |
| CSS Files Compliance | X/100 | ✅/⚠️/❌ | Count |
| Public API Exports | X/100 | ✅/⚠️/❌ | Count |
| Component Organization | X/100 | ✅/⚠️/❌ | Count |
| Service Organization | X/100 | ✅/⚠️/❌ | Count |
| Type Organization | X/100 | ✅/⚠️/❌ | Count |
| Hook Organization | X/100 | ✅/⚠️/❌ | Count |
| Dependency Injection | X/100 | ✅/⚠️/❌ | Count |
| Feature Manifest | X/100 | ✅/⚠️/❌ | Count |
| Error Handling | X/100 | ✅/⚠️/❌ | Count |
| **TOTAL** | **X/100** | **✅/⚠️/❌** | **Total** |

---

## Compliance Levels

- **✅ FULLY COMPLIANT (90-100)**: Meets all architectural requirements
- **⚠️ MOSTLY COMPLIANT (70-89)**: Minor issues, mostly compliant
- **❌ NEEDS IMPROVEMENT (<70)**: Significant architectural violations

---

## Action Items

After the audit, provide:
1. **Critical Issues** (🔴): Must fix before production
2. **Important Issues** (🟡): Should fix soon
3. **Nice-to-Have** (🟢): Can be addressed later
4. **Migration Path**: Step-by-step guide to fix issues

---

## Example Output

```
🏗️ Architecture Compliance Audit: subscription-management/components/import

✅ Directory Structure: 100/100 PASS
   - All required directories present
   - Index files exist

✅ Cross-Feature Dependencies: 100/100 PASS
   - Zero cross-feature imports found
   - All imports from @/shared/ or within feature

⚠️ Public API Exports: 80/100 PARTIAL
   - Issue: Import components not exported from components/index.ts
   - Fix: Add export * from './import' to components/index.ts
   - Priority: 🟡 Important

Overall Score: 95/100 ✅ MOSTLY COMPLIANT
```

---

**Provide actionable fixes, not just observations. Include specific file paths, line numbers, and code examples.**


