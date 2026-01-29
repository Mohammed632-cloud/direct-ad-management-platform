---
name: daily-cleanup
description: Quick daily cleanup routine - fast cleanup for daily development
---

# 🧹 Daily Cleanup - Quick Routine

Fast daily cleanup routine for maintaining code quality during development.

---

## 📋 What This Workflow Does

This workflow runs the following commands in sequence:

1. **`/cleanup-unused-code [path]`** - Remove unused code
2. **`/fix-import-paths [path]`** - Fix and standardize imports
3. **`/test-page-quick`** - Quick validation test

---

## 🎯 Usage

```
/daily-cleanup [path-to-work]
```

**Examples:**
```
/daily-cleanup src/features/email-marketing/
/daily-cleanup src/features/subscription-management/pages/PlansPage.tsx
```

---

## ⏱️ Time Estimate

**Total Time:** ~2-3 minutes

**Breakdown:**
- Cleanup: ~1min
- Import fixes: ~30s
- Quick test: ~2min

---

## 🎯 When to Use

### ✅ Perfect For:
- **Start of day** - Clean up yesterday's work
- **End of day** - Clean up today's work
- **Before starting new work** - Fresh start
- **Quick maintenance** - Regular cleanup

### ❌ Not For:
- Major refactoring (use `/refactor-cleanup`)
- Before PR (use `/pre-commit-checklist`)
- Comprehensive fixes (use `/standardize-page`)

---

## 📊 What Gets Fixed

### Code Quality
- ✅ Unused imports removed
- ✅ Commented code removed
- ✅ Unused variables removed
- ✅ Imports standardized

### Verification
- ✅ Quick test to ensure nothing broke

---

## 🔄 Workflow Steps

### Step 1: Code Cleanup
Removes unused imports, commented code, unused variables.

### Step 2: Import Standardization
Fixes broken imports, standardizes order.

### Step 3: Quick Test
Runs quick smoke test to verify everything still works.

---

## 💡 Pro Tips

### Tip 1: Make It a Habit
Run at start or end of each day:
```bash
# Start of day
/daily-cleanup [yesterday's-work]

# End of day
/daily-cleanup [today's-work]
```

### Tip 2: Use Aliases
Save time with aliases:
```bash
# Quick cleanup
/clean [path]
/imports [path]
/test
```

### Tip 3: Focus on Your Work
Run on files you've been working on:
```bash
/daily-cleanup src/features/email-marketing/pages/
```

### Tip 4: Combine with Git
Clean up before committing:
```bash
/daily-cleanup [path]
git add .
git commit -m "Daily cleanup"
```

---

## ⚠️ Important Notes

### What It Does
- ✅ Removes unused code
- ✅ Fixes imports
- ✅ Quick validation

### What It Doesn't Do
- ❌ Fix spacing (use `/fix-spacing-layout`)
- ❌ Fix UI components (use `/fix-filter-bar`, etc.)
- ❌ Full test suite (use `/test-pages`)
- ❌ Design token check (use `/design-token-check`)

---

## 🔗 Related Commands

### Individual Commands
- `/cleanup-unused-code` - Just cleanup
- `/fix-import-paths` - Just imports
- `/test-page-quick` - Just quick test

### Other Workflows
- `/pre-commit-checklist` - Comprehensive pre-commit checks
- `/standardize-page` - Complete page standardization
- `/refactor-cleanup` - Major refactoring cleanup

---

## 📚 Examples

### Example 1: Start of Day
```bash
# Clean up yesterday's work
/daily-cleanup src/features/email-marketing/pages/

# Start fresh
# ... your new work ...
```

### Example 2: End of Day
```bash
# Clean up today's work
/daily-cleanup src/features/subscription-management/

# Commit if ready
git add .
git commit -m "Daily work"
```

### Example 3: Before New Feature
```bash
# Clean up current work
/daily-cleanup [current-work-path]

# Start new feature
# ... new feature work ...
```

---

## ✅ Success Checklist

After running this workflow, you should have:
- [ ] No unused code
- [ ] Imports standardized
- [ ] Quick test passes
- [ ] Ready for continued work

---

**Quick and efficient daily maintenance!** 🧹

Run `/daily-cleanup [path]` to get started.

