---
name: create-feature
description: Set up new feature with proper architecture
---

# 🏗️ Create New Feature with Proper Structure

Create a new feature following the Magazine Manager architecture standards.

**Reference Documents:**
- `ENHANCED_MODULAR_ARCHITECTURE.md` (PRIMARY - Complete feature architecture & dependency injection)
- `PROJECT_ARCHITECTURE.md` (Quick overview of feature structure)
- `ARCHITECTURE_FEATURES.md` (Feature system details)
- `.cursorrules` (Feature requirements)
- `DOCUMENTATION_INDEX.md` (All references)

## Feature Structure Required

```
src/features/[feature-name]/
  ├── components/          # Feature-specific components
  ├── hooks/              # Custom hooks for this feature
  ├── types/              # TypeScript interfaces and types
  ├── services/           # API calls and business logic
  ├── utils/              # Helper functions
  └── index.ts            # Public API exports
```

## Creation Checklist

1. **Ask for Feature Name**
   - Use kebab-case (e.g., `subscription-manager`)
   - Ensure it's descriptive and follows existing naming

2. **Create Directory Structure**
   - All subdirectories listed above
   - Create index.ts in root and each subdirectory

3. **Setup Rules**
   - ✅ Use ONLY shared components from `src/shared/components/ui/`
   - ✅ No cross-feature dependencies
   - ✅ All styling via design tokens
   - ✅ TypeScript strict mode - no 'any' types
   - ✅ Export public API through root index.ts

4. **Create Initial Files**
   - `index.ts` - Feature public exports
   - `components/index.ts` - Component exports
   - `types/index.ts` - Type definitions
   - `README.md` - Feature documentation

5. **Verify Independence**
   - Feature can be tested independently
   - No imports from other features (only from `src/shared/`)
   - Self-contained with own types and utilities

## After Creation

Provide:
- Directory tree of what was created
- Next steps for implementation
- Reminders about design token usage
- Links to relevant shared components

**Ask for feature name to begin.**

