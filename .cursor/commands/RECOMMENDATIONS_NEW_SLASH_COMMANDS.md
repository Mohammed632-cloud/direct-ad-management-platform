# 🎯 Recommendations: New Slash Commands Based on Developer Work Patterns

## Executive Summary

After analyzing 6-7 developer daily work summaries, I've identified **12 repetitive task categories** that could be automated with slash commands. Some tasks are already partially covered by existing commands, but need enhancement. Others require entirely new commands.

---

## 📊 Task Frequency Analysis

### High Frequency (Appears 5+ times)
1. **Spacing/Layout Fixes** - "Fix space issues", padding/margin adjustments
2. **Import Path Corrections** - Wrong import paths, component relocation
3. **Filter/Search Enhancements** - Adding "All" option, fixing filter logic
4. **View Mode Implementation** - Table/Card views, view toggles
5. **Code Cleanup** - Unused imports, commented code removal

### Medium Frequency (Appears 3-4 times)
6. **Form Field Updates** - Labels, placeholders, validation
7. **Component Relocation** - Moving between shared/feature folders
8. **Status Badge Updates** - Colors, labels, styling
9. **Column Configuration** - Table columns, visibility
10. **Navigation/Routing** - Route updates, URL redirection

### Lower Frequency (Appears 1-2 times but high impact)
11. **Error Handling** - API error handling, validation
12. **Styling Standardization** - Design token compliance

---

## 🔧 Recommended New Commands

### 1. `/fix-spacing-layout` ⭐ HIGH PRIORITY
**Frequency:** 5+ instances  
**Pattern:** "Fix space issues", "improved spacing", "layout adjustments"

**What it should do:**
- Detect spacing inconsistencies (hardcoded px values)
- Convert to design tokens (`var(--space-*)`)
- Fix padding/margin issues in components
- Standardize gap values in flex/grid layouts
- Fix alignment issues

**Example fixes:**
```tsx
// ❌ BEFORE
<div className="p-4 m-2 gap-3">

// ✅ AFTER  
<div className="p-4 m-3 gap-3"> // Using design tokens
```

**Scope:** Page-level and module-level versions

---

### 2. `/fix-import-paths` ⭐ HIGH PRIORITY
**Frequency:** 5+ instances  
**Pattern:** "Fixed import path", "corrected import", "updated imports"

**What it should do:**
- Detect broken import paths
- Fix relative vs absolute imports
- Update imports after component relocation
- Remove unused imports
- Standardize import order (React, external, internal, types)

**Example fixes:**
```tsx
// ❌ BEFORE
import { Button } from '../../../shared/components/ui/button'
import { useState } from 'react' // Wrong order

// ✅ AFTER
import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
```

**Scope:** File-level, can be run on directories

---

### 3. `/add-filter-all-option` ⭐ MEDIUM PRIORITY
**Frequency:** 3+ instances  
**Pattern:** "Added 'All' option to filter", "Added 'All' option support"

**What it should do:**
- Detect filter dropdowns without "All" option
- Add "All" option to enum/type definitions
- Update filter options arrays
- Handle case sensitivity ('all' vs 'ALL')
- Update default filter values

**Example fixes:**
```tsx
// ❌ BEFORE
const STATUS_OPTIONS = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'DRAFT', label: 'Draft' },
]

// ✅ AFTER
const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'DRAFT', label: 'Draft' },
]
```

**Scope:** Component-level, can detect across module

---

### 4. `/implement-view-modes` ⭐ HIGH PRIORITY
**Frequency:** 4+ instances  
**Pattern:** "Implemented table/card views", "Added view toggle", "PlanCardView component"

**What it should do:**
- Detect pages with only one view (table OR card, not both)
- Create missing view implementation
- Add view mode state management
- Add view toggle to filter bar
- Ensure both views have full functionality

**Example fixes:**
```tsx
// ❌ BEFORE - Only card view exists
{viewMode === 'cards' && <CardView data={data} />}

// ✅ AFTER - Both views exist
{viewMode === 'table' && <EnhancedDataTable data={data} columns={columns} />}
{viewMode === 'cards' && <CardView data={data} />}
```

**Note:** This should integrate with `/fix-filter-bar` to ensure view toggles are present

**Scope:** Page-level

---

### 5. `/cleanup-unused-code` ⭐ HIGH PRIORITY
**Frequency:** 5+ instances  
**Pattern:** "Removed unused imports", "Cleaned up commented code", "Removed unused components"

**What it should do:**
- Remove unused imports
- Remove commented-out code blocks
- Detect and remove unused components
- Remove unused variables/functions
- Clean up console.log statements (optional flag)

**Example fixes:**
```tsx
// ❌ BEFORE
import { useState, useEffect, useMemo } from 'react' // useEffect unused
// const oldFunction = () => {} // Commented code
console.log('debug')

// ✅ AFTER
import { useState, useMemo } from 'react'
```

**Scope:** File-level, can be run on directories

---

### 6. `/fix-form-fields` ⭐ MEDIUM PRIORITY
**Frequency:** 3+ instances  
**Pattern:** "Updated label", "Fixed placeholder", "Enhanced form field"

**What it should do:**
- Standardize form field labels (use Label component)
- Fix placeholder text consistency
- Add missing validation
- Fix field alignment/spacing
- Ensure all fields use design tokens

**Example fixes:**
```tsx
// ❌ BEFORE
<label>Name</label>
<input placeholder="Enter name" />

// ✅ AFTER
<Label className="text-ocean-600">Name</Label>
<Input placeholder="Enter name" className="h-10" />
```

**Scope:** Component-level

---

### 7. `/relocate-component` ⭐ MEDIUM PRIORITY
**Frequency:** 3+ instances  
**Pattern:** "Moved component to feature folder", "Updated import paths after relocation"

**What it should do:**
- Move component from shared to feature folder (or vice versa)
- Update all import paths automatically
- Update exports in index files
- Verify no broken references
- Update relative imports

**Example workflow:**
```
/relocate-component src/shared/components/ui/MyComponent.tsx src/features/email-marketing/components/
```

**Scope:** File-level with cross-file updates

---

### 8. `/standardize-status-badges` ⭐ MEDIUM PRIORITY
**Frequency:** 3+ instances  
**Pattern:** "Updated status colors", "Fixed badge styling", "Status label updates"

**What it should do:**
- Detect inconsistent status badge colors
- Standardize status color mappings
- Ensure badges use design tokens
- Fix status label consistency
- Update status enum/type definitions

**Example fixes:**
```tsx
// ❌ BEFORE
<Badge className="bg-blue-100 text-blue-800">Active</Badge>

// ✅ AFTER
<Badge className="bg-success-100 text-success-800">Active</Badge>
```

**Scope:** Component-level, can detect across module

---

### 9. `/fix-table-columns` ⭐ MEDIUM PRIORITY
**Frequency:** 3+ instances  
**Pattern:** "Updated column configuration", "Fixed column visibility", "Enhanced table columns"

**What it should do:**
- Standardize column definitions
- Fix column width/resizing
- Add missing sortable/filterable flags
- Ensure proper column types
- Fix column header alignment

**Example fixes:**
```tsx
// ❌ BEFORE
{
  id: 'name',
  header: 'Name',
  accessor: 'name',
  // Missing sortable, width, etc.
}

// ✅ AFTER
{
  id: 'name',
  header: 'Name',
  accessor: 'name',
  sortable: true,
  resizable: true,
  width: 200,
  minWidth: 150,
}
```

**Scope:** Component-level

---

### 10. `/fix-navigation-routes` ⭐ LOW PRIORITY
**Frequency:** 2+ instances  
**Pattern:** "Updated route paths", "Fixed navigation", "URL redirection"

**What it should do:**
- Detect broken route paths
- Update route definitions
- Fix navigation logic
- Standardize route naming
- Update route imports

**Scope:** Module-level (routes are usually centralized)

---

### 11. `/add-error-handling` ⭐ LOW PRIORITY
**Frequency:** 2+ instances  
**Pattern:** "Added API error handling", "Error state management"

**What it should do:**
- Detect API calls without error handling
- Add try-catch blocks
- Add error state management
- Add error UI components
- Standardize error messages

**Scope:** Component-level

---

### 12. `/audit-design-tokens` ⭐ MEDIUM PRIORITY
**Frequency:** Implicit in many tasks  
**Pattern:** Hardcoded colors, spacing, font sizes

**What it should do:**
- Detect hardcoded values (#hex, rgb, px)
- Suggest design token replacements
- Fix spacing/padding to use tokens
- Fix colors to use token system
- Fix typography to use tokens

**Note:** You already have `/design-token-check` - this should enhance it

**Scope:** File-level, can be run on directories

---

## 🔄 Enhancements to Existing Commands

### `/fix-filter-bar` - ENHANCE
**Current:** Good coverage  
**Enhancements needed:**
- Auto-detect and fix spacing issues in filter bars
- Auto-add "All" option if missing
- Better integration with view mode detection
- Auto-fix import paths for filter components

### `/fix-data-table` - ENHANCE
**Current:** Good coverage  
**Enhancements needed:**
- Auto-fix column definitions (width, sortable, etc.)
- Auto-detect and fix spacing issues
- Better status badge standardization in tables
- Auto-cleanup unused table code

### `/refactor-cleanup` - ENHANCE
**Current:** Exists but may need improvement  
**Enhancements needed:**
- Better detection of unused code
- Integration with import path fixes
- More aggressive commented code removal

---

## 📋 Implementation Priority

### Phase 1 (Immediate - High Impact)
1. ✅ `/fix-spacing-layout` - Most frequent issue
2. ✅ `/fix-import-paths` - Very frequent, high frustration
3. ✅ `/cleanup-unused-code` - Quick wins, code quality
4. ✅ `/implement-view-modes` - Completes filter bar work

### Phase 2 (Short-term - Medium Impact)
5. `/add-filter-all-option` - Common pattern
6. `/fix-form-fields` - Form standardization
7. `/standardize-status-badges` - Consistency
8. `/fix-table-columns` - Table improvements

### Phase 3 (Long-term - Lower Priority)
9. `/relocate-component` - Less frequent but high value
10. `/fix-navigation-routes` - Less frequent
11. `/add-error-handling` - Less frequent
12. Enhance existing commands

---

## 🎯 Command Design Principles

### 1. **Idempotency**
- Commands should be safe to run multiple times
- Should detect if fix is already applied
- Should not break working code

### 2. **Incremental**
- Should work on single files or directories
- Should provide preview before applying
- Should allow selective fixes

### 3. **Context-Aware**
- Should understand project structure
- Should respect existing patterns
- Should follow design system rules

### 4. **Documentation**
- Each command should have clear examples
- Should explain what it fixes and why
- Should link to related commands

---

## 📝 Next Steps

1. **Review & Approve** - Review these recommendations
2. **Prioritize** - Select which commands to implement first
3. **Design** - Create detailed specifications for each command
4. **Implement** - Build commands in priority order
5. **Test** - Test on real codebase examples
6. **Document** - Add to SLASH_COMMANDS_CHEATSHEET.md

---

## 💡 Additional Observations

### Patterns Not Worth Automating
- **Database stored procedures** - Too domain-specific
- **API integration** - Too varied
- **Business logic changes** - Too context-dependent
- **Architecture decisions** - Requires human judgment

### Commands That Could Combine
- `/fix-spacing-layout` + `/audit-design-tokens` = Could be one command
- `/cleanup-unused-code` + `/fix-import-paths` = Could be one command
- `/fix-form-fields` + `/standardize-status-badges` = Could be part of component audit

---

**Ready for your review and approval!** 🚀


