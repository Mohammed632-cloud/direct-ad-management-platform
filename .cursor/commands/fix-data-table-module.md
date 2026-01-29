---
name: fix-data-table-module
description: Fix data tables across an entire module to follow standard implementation
---

# 🔧 Fix Data Table - Standardize Data Table Implementation (Module-Level)

## Purpose

Audit and fix data tables across an **entire module** to ensure they follow the standardized table styling based on the Products table implementation. This command searches all files in the specified module directory for table implementations and fixes them.

**Note:** This is a **module-level** command. For page-level fixes, use `/fix-data-table [file-path]`.

---

## 📋 Usage

```
/fix-data-table-module [path-to-module]
```

**Examples:**
```
/fix-data-table-module src/features/products/
/fix-data-table-module src/features/events/
/fix-data-table-module src/features/email-marketing/
```

---

## 🔍 Module Search Strategy

This command searches the entire module directory for data table patterns:

1. **List all files** in the module directory recursively
2. **Filter** for React component files (`.tsx`, `.jsx`)
3. **Search each file** for table patterns:
   - `AdvancedDataTable` or `EnhancedDataTable` components
   - Custom `<table>` implementations
   - Table-related code patterns
4. **Collect all violations** across the module
5. **Apply fixes** to all affected files

---

## 📊 Standard Reference

**Primary Reference**: Products Table (`src/features/products/pages/ProductsPage.tsx`)
**Documentation**: `src/shared/design-system/components/tables.md`

---

## 🎯 Table Standards Checklist

### 1. Component Usage
- [ ] Uses `AdvancedDataTable` or `EnhancedDataTable` component
- [ ] NOT a custom `<table>` implementation
- [ ] Virtual scrolling enabled for 100+ items
- [ ] **CRITICAL: No duplicate selection columns** - If manually adding selection column, set `enableSelection={false}`
- [ ] **CRITICAL: Table container has no padding** - Gray header background must extend to edges

### 2. Action Buttons
- [ ] All buttons are `h-9 w-9 p-0`
- [ ] All icons are `h-4 w-4`
- [ ] All have tooltips with `theme="default"`
- [ ] All use `e.stopPropagation()`
- [ ] Delete buttons have red hover states

### 3. Typography
- [ ] Primary text: `font-semibold text-sm text-ocean-800`
- [ ] Secondary text: `text-xs text-gray-600`
- [ ] All text has truncation and title attribute

### 4. Badges
- [ ] Base: `inline-flex px-2 py-1 text-xs font-medium rounded-full`
- [ ] Correct color pairing (bg-*-100 text-*-800)

### 5. Selection
- [ ] Checkbox in header row
- [ ] Checkbox in each data row
- [ ] Events properly isolated
- [ ] Bulk actions bar only when items selected

---

## 📊 Report Format

### **Summary:**
```
🔧 Data Table Module Audit Report
━━━━━━━━━━━━━━━━━━━━━━━━
Module: src/features/products/
Files Scanned: 30
Files with Tables: 12
Total Violations: 28
Status: ❌ NON-COMPLIANT
```

### **Files with Violations:**

```
📁 src/features/products/pages/ProductsPage.tsx
  Tables: 1
  Violations: 5
  
  🔴 CRITICAL - Line 245
    Issue: Custom <table> implementation
    Fixed: Replaced with EnhancedDataTable
  
  🔴 CRITICAL - Line 250
    Issue: Duplicate selection columns
    Fixed: Set enableSelection={false}
  
  🟡 IMPORTANT - Line 280
    Issue: Action buttons wrong size
    Fixed: Changed to h-9 w-9 p-0
  
  🟡 IMPORTANT - Line 285
    Issue: Icons wrong size
    Fixed: Changed to h-4 w-4
  
  🟡 IMPORTANT - Line 290
    Issue: Table container has padding
    Fixed: Removed padding, set p-0

📁 src/features/products/components/ProductTable.tsx
  Tables: 1
  Violations: 3
  ...

📁 src/features/products/pages/CategoriesPage.tsx
  Tables: 1
  Violations: 4
  ...
```

### **Action Items Summary:**
```
✅ Module-wide fixes:
  - Replaced 5 custom tables with EnhancedDataTable
  - Fixed 8 duplicate selection column issues
  - Standardized 15 action button sizes
  - Fixed 12 icon sizes
  - Removed padding from 7 table containers
```

---

## 🚀 Execution Steps

When this command is invoked:

1. **LIST** all files in the specified module directory recursively
2. **FILTER** for React component files (`.tsx`, `.jsx`)
3. **SEARCH** each file for table patterns
4. **COLLECT** all violations across the module
5. **AUDIT** against the table standards
6. **IDENTIFY** all violations with file paths and line numbers
7. **GENERATE** detailed module-wide report with specific fixes
8. **ASK** user if they want automatic fixes applied
9. **APPLY** fixes if confirmed (replace code in all affected files)
10. **VERIFY** no linter errors introduced
11. **SUMMARIZE** changes made across the module

---

## 📚 Additional References

- **Page-Level Command:** `.cursor/commands/fix-data-table.md`
- **Table Documentation:** `src/shared/design-system/components/tables.md`
- **Reference Implementation:** `src/features/products/pages/ProductsPage.tsx`
- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`

---

**This is a MODULE-LEVEL command. It searches all files in the specified module directory.**
**For single-page fixes, use `/fix-data-table [file-path]`.**
**All fixes are applied automatically if confirmed by the user.**


