---
name: standardize-page
description: Complete page standardization workflow - runs all common fixes in sequence
---

# 🔄 Standardize Page - Complete Workflow

Runs a complete page standardization workflow that combines multiple commands into one efficient sequence.

---

## 📋 What This Workflow Does

This workflow runs the following commands in sequence:

1. **`/fix-import-paths [path]`** - Fix broken imports and standardize import order
2. **`/cleanup-unused-code [path]`** - Remove unused imports, commented code, unused variables
3. **`/fix-spacing-layout [path]`** - Convert hardcoded spacing to design tokens
4. **`/fix-filter-bar [path]`** - Standardize filter bar layout and functionality
5. **`/implement-view-modes [path]`** - Add missing table/card views if needed
6. **`/fix-data-table [path]`** - Standardize data table implementation
7. **`/fix-form-fields [path]`** - Standardize form fields (if forms exist)
8. **`/test-page-quick`** - Quick verification that page still works

---

## 🎯 Usage

```
/standardize-page [path-to-page-or-directory]
```

**Examples:**
```
/standardize-page src/features/email-marketing/pages/FormsPage.tsx
/standardize-page src/features/subscription-management/pages/
```

---

## ⏱️ Time Estimate

**Total Time:** ~5-10 minutes (depends on page complexity)

**Breakdown:**
- Import fixes: ~30s
- Cleanup: ~1-2min
- Spacing: ~30s-1min
- Filter bar: ~1-2min
- View modes: ~1-2min
- Data table: ~1-2min
- Form fields: ~30s-1min (if needed)
- Testing: ~2min

---

## 🎯 When to Use

### ✅ Perfect For:
- **New pages** that need standardization
- **Legacy pages** being updated to new standards
- **Before major refactoring** - ensure standards first
- **After copying code** from another project
- **Quick standardization** of multiple pages

### ❌ Not For:
- Pages that are already standardized
- Pages with complex custom logic (review manually)
- Production hotfixes (use individual commands for precision)

---

## 📊 What Gets Fixed

### Code Quality
- ✅ Broken import paths
- ✅ Unused imports
- ✅ Commented-out code
- ✅ Unused variables/functions

### Design System
- ✅ Hardcoded spacing → Design tokens
- ✅ Inline styles → Tailwind classes
- ✅ Inconsistent spacing → Standard scale

### UI Components
- ✅ Filter bar layout and functionality
- ✅ Missing view modes (table/card)
- ✅ Data table standardization
- ✅ Form field standardization

### Verification
- ✅ Quick page test to ensure nothing broke

---

## 🔄 Workflow Steps

### Step 1: Import Fixes
Fixes broken imports, standardizes import order, converts relative to absolute paths.

### Step 2: Code Cleanup
Removes unused code, commented blocks, and optional console.log statements.

### Step 3: Spacing Standardization
Converts hardcoded pixel values to design tokens, fixes layout inconsistencies.

### Step 4: Filter Bar Standardization
Ensures filter bar follows standard layout with search, filters, pagination, view toggles.

### Step 5: View Modes
Adds missing table or card views if page only has one view mode.

### Step 6: Data Table Standardization
Standardizes table columns, widths, sorting, and other table features.

### Step 7: Form Field Standardization
Standardizes form fields with Label components, proper spacing, design tokens.

### Step 8: Verification
Runs quick page test to ensure all changes work correctly.

---

## 💡 Pro Tips

### Tip 1: Review Changes
After running, review the changes to ensure they're correct:
```bash
git diff [path]
```

### Tip 2: Run on Single Page First
Test on one page before running on entire directory:
```bash
/standardize-page src/features/email-marketing/pages/FormsPage.tsx
```

### Tip 3: Use with Git
Run before committing to ensure standards:
```bash
/standardize-page [your-changes]
git add .
git commit -m "Standardize page"
```

### Tip 4: Combine with Testing
After standardization, run full tests:
```bash
/standardize-page [path]
/test-feature-pages [feature-name]
```

---

## ⚠️ Important Notes

### Before Running
- ✅ **Backup your work** - Workflow makes many changes
- ✅ **Commit current work** - Easier to review changes
- ✅ **Test after** - Verify page still works

### After Running
- ✅ **Review changes** - Ensure they're correct
- ✅ **Test page** - Verify functionality
- ✅ **Fix any issues** - Manual fixes if needed

### Limitations
- ⚠️ **Complex custom logic** - May need manual review
- ⚠️ **Large files** - May take longer
- ⚠️ **Multiple pages** - Run individually for better control

---

## 🔗 Related Commands

### Individual Commands (if you need specific fixes)
- `/fix-import-paths` - Just fix imports
- `/cleanup-unused-code` - Just cleanup
- `/fix-filter-bar` - Just filter bar
- `/fix-data-table` - Just data table

### Other Workflows
- `/pre-commit-checklist` - Pre-commit quality checks
- `/daily-cleanup` - Quick daily cleanup
- `/ui-component-standardization` - Just UI components

---

## 📚 Examples

### Example 1: Standardize New Page
```bash
# After creating a new page
/standardize-page src/features/email-marketing/pages/CampaignsPage.tsx

# Review changes
git diff src/features/email-marketing/pages/CampaignsPage.tsx

# Test
/test-page-quick
```

### Example 2: Standardize Multiple Pages
```bash
# One at a time (recommended)
/standardize-page src/features/email-marketing/pages/FormsPage.tsx
/standardize-page src/features/email-marketing/pages/ContactsPage.tsx
/standardize-page src/features/email-marketing/pages/CampaignsPage.tsx

# Or entire directory
/standardize-page src/features/email-marketing/pages/
```

### Example 3: Before Refactoring
```bash
# Standardize first
/standardize-page src/features/subscription-management/pages/PlansPage.tsx

# Then refactor
# ... your refactoring work ...

# Clean up after
/cleanup-unused-code src/features/subscription-management/pages/PlansPage.tsx
```

---

## ✅ Success Checklist

After running this workflow, you should have:
- [ ] All imports fixed and standardized
- [ ] No unused code
- [ ] Spacing uses design tokens
- [ ] Filter bar follows standards
- [ ] Both table and card views (if applicable)
- [ ] Data table standardized
- [ ] Form fields standardized (if forms exist)
- [ ] Page passes quick test

---

**Ready to standardize your pages!** 🚀

Run `/standardize-page [path]` to get started.

