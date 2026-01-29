---
name: fix-filter-bar-module
description: Fix filter bars across an entire module to follow standard layout
---

# 🔧 Fix Filter Bar - Standardize Filter Bar Layout (Module-Level)

## Purpose

Audit and fix filter bar layouts across an **entire module** to ensure they fit on one line on a 14-inch screen. This command searches all files in the specified module directory for filter bar implementations and fixes them.

**Note:** This is a **module-level** command. For page-level fixes, use `/fix-filter-bar [file-path]`.

---

## 📋 Usage

```
/fix-filter-bar-module [path-to-module]
```

**Examples:**
```
/fix-filter-bar-module src/features/email-marketing/
/fix-filter-bar-module src/features/events/
/fix-filter-bar-module src/automation/ui/pages/automation-dashboard/
```

---

## 🔍 Module Search Strategy

This command searches the entire module directory for filter bar patterns:

1. **List all files** in the module directory recursively
2. **Filter** for React component files (`.tsx`, `.jsx`)
3. **Search each file** for filter bar patterns:
   - `EnhancedFilterBar` or `SimpleFilterBar` components
   - Custom filter bar implementations
   - Filter-related code patterns
4. **Collect all violations** across the module
5. **Apply fixes** to all affected files

---

## 🎯 Filter Bar Standard Layout

A properly designed filter bar MUST fit on one line on a 14-inch screen (~1280px width). The layout is divided into three sections:

### Left Section (Filters)
1. **Search Input** - `w-40` (160px)
2. **Connected Filter Dropdowns** - Up to 3 filters, each `w-[140px]`
3. **Reset Button** - Compact icon-only when filters active

### Center Section (Pagination)
- **Paging Info** - `1-25 of 150` with prev/next buttons

### Right Section (Actions)
1. **Refresh Button** - Icon only `h-9 w-9 p-0` with `size="sm"`
2. **View Toggle Group** - Table and Card icons (2 buttons, `h-9 w-9 p-0` each) with `size="sm"`
3. **Views Button** - Column manager `h-9 px-4` with `size="sm"` and `variant="outline"`
4. **Filter Button** - Advanced filter panel `h-9 px-4` with `size="sm"` and `variant="outline"` ⚠️ **MUST match Views button size**

### Total Width Calculation
```
Left:   160px (search) + 3×140px (filters) + 36px (reset) = 616px
Center: ~150px (pagination with arrows)
Right:  36px (refresh) + 72px (views) + 60px (Views) + 80px (Filter) = 248px
Total:  ~1050px ✅ Fits on 14" screen (1280px with padding)
```

---

## ❌ Elements That Do NOT Belong in the Filter Bar

These elements must be **removed from the filter bar** and placed elsewhere:

| Element | Where to Move |
|---------|---------------|
| **Sort Button** | ❌ REMOVE - Sorting is done via column headers |
| **Export Button** | Move to page header/action bar (top of page) |
| **Import Button** | Move to page header/action bar (top of page) |
| **Select Button** | Move to bulk actions (appears when items selected) |
| **Gallery Button** | Move to page header or as modal trigger |
| **Star/Favorites Toggle** | Move to filter panel or as filter option |
| **Create/New Button** | Move to page header (primary action) |

---

## 📊 Report Format

### **Summary:**
```
🔧 Filter Bar Module Audit Report
━━━━━━━━━━━━━━━━━━━━━━━━
Module: src/features/email-marketing/
Files Scanned: 25
Files with Filter Bars: 8
Total Violations: 18
Status: ❌ NON-COMPLIANT
```

### **Files with Violations:**

```
📁 src/features/email-marketing/components/templates/TemplateList.tsx
  Filter Bar: 1
  Violations: 3
  
  🔴 CRITICAL - Line 120
    Issue: Actions in filter bar (onCreate, onExport)
    Fixed: Moved to PageHeader actions prop
  
  🟡 IMPORTANT - Line 85
    Issue: Filter bar wraps to two lines
    Fixed: Reduced filters to 3, adjusted widths
  
  🟡 IMPORTANT - Line 90
    Issue: Sort button present
    Fixed: Removed (sorting via column headers)

📁 src/features/email-marketing/pages/CampaignsPage.tsx
  Filter Bar: 1
  Violations: 4
  ...

📁 src/features/email-marketing/components/contacts/ContactsList.tsx
  Filter Bar: 1
  Violations: 2
  ...
```

### **Action Items Summary:**
```
✅ Module-wide fixes:
  - Moved 12 actions to page headers across 8 files
  - Reduced filters to 3 inline in 5 files
  - Removed 6 sort buttons
  - Fixed 3 filter bar width issues
```

---

## 🚀 Execution Steps

When this command is invoked:

1. **LIST** all files in the specified module directory recursively
2. **FILTER** for React component files (`.tsx`, `.jsx`)
3. **SEARCH** each file for filter bar patterns
4. **COLLECT** all violations across the module
5. **AUDIT** against the filter bar standards
6. **IDENTIFY** all violations with file paths and line numbers
7. **GENERATE** detailed module-wide report with specific fixes
8. **ASK** user if they want automatic fixes applied
9. **APPLY** fixes if confirmed (replace code in all affected files)
10. **VERIFY** no linter errors introduced
11. **SUMMARIZE** changes made across the module

---

## 📚 Additional References

- **Page-Level Command:** `.cursor/commands/fix-filter-bar.md`
- **Filter Bar Standard:** `FILTER_BAR_DESIGN_STANDARDS.md`
- **Shared Components:** `src/shared/components/ui/EnhancedFilterBar.tsx`
- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`

---

**This is a MODULE-LEVEL command. It searches all files in the specified module directory.**
**For single-page fixes, use `/fix-filter-bar [file-path]`.**
**All fixes are applied automatically if confirmed by the user.**

