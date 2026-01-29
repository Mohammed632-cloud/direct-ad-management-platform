---
name: pre-commit-checklist
description: Pre-commit quality check workflow - runs all quality checks before committing
---

# ✅ Pre-Commit Checklist - Quality Check Workflow

Runs all quality checks before committing code to ensure code quality and standards compliance.

---

## 📋 What This Workflow Does

This workflow runs the following commands in sequence:

1. **`/cleanup-unused-code [path]`** - Remove unused code
2. **`/fix-import-paths [path]`** - Fix and standardize imports
3. **`/fix-spacing-layout [path]`** - Fix spacing with design tokens
4. **`/design-token-check [module]`** - Verify design token compliance
5. **`/test-page-quick`** - Quick validation test
6. **`/pr-ready`** - Final PR readiness check

---

## 🎯 Usage

```
/pre-commit-checklist [path-to-changes]
```

**Examples:**
```
/pre-commit-checklist src/features/email-marketing/
/pre-commit-checklist src/features/subscription-management/pages/PlansPage.tsx
```

---

## ⏱️ Time Estimate

**Total Time:** ~3-5 minutes

**Breakdown:**
- Cleanup: ~1min
- Import fixes: ~30s
- Spacing: ~30s-1min
- Design token check: ~1-2min
- Quick test: ~2min
- PR check: ~30s

---

## 🎯 When to Use

### ✅ Perfect For:
- **Before every commit** - Ensure quality
- **Before creating PR** - PR readiness
- **Daily code quality** - Maintain standards
- **After major changes** - Comprehensive check

### ❌ Not For:
- Emergency hotfixes (use individual commands)
- Very large changesets (run on specific files)

---

## 📊 What Gets Checked

### Code Quality
- ✅ No unused code
- ✅ Imports standardized
- ✅ Spacing uses design tokens

### Design System
- ✅ Design token compliance
- ✅ No hardcoded values
- ✅ Consistent styling

### Functionality
- ✅ Pages still work
- ✅ No breaking changes
- ✅ Quick validation

### PR Readiness
- ✅ All checks pass
- ✅ Ready for review
- ✅ Standards met

---

## 🔄 Workflow Steps

### Step 1: Code Cleanup
Removes unused imports, commented code, unused variables.

### Step 2: Import Standardization
Fixes broken imports, standardizes order, converts to absolute paths.

### Step 3: Spacing Fixes
Converts hardcoded spacing to design tokens.

### Step 4: Design Token Audit
Verifies design token compliance across changes.

### Step 5: Quick Test
Runs quick smoke test to ensure nothing broke.

### Step 6: PR Readiness
Final check for PR readiness.

---

## 💡 Pro Tips

### Tip 1: Run Before Every Commit
Make it a habit:
```bash
# Before committing
/pre-commit-checklist [your-changes]
git add .
git commit -m "Your message"
```

### Tip 2: Use with Git Hooks
Consider adding to pre-commit hook (optional):
```bash
# .git/hooks/pre-commit
#!/bin/bash
# Run pre-commit-checklist on staged files
```

### Tip 3: Focus on Changed Files
Run on specific files you changed:
```bash
/pre-commit-checklist src/features/email-marketing/pages/FormsPage.tsx
```

### Tip 4: Combine with Testing
For critical changes, add full test:
```bash
/pre-commit-checklist [path]
/test-feature-pages [feature-name]
```

---

## ⚠️ Important Notes

### Before Running
- ✅ **Save your work** - Ensure all changes are saved
- ✅ **Stage changes** - Or specify path to changes
- ✅ **Review first** - Know what you're checking

### After Running
- ✅ **Review fixes** - Ensure they're correct
- ✅ **Test manually** - Verify functionality
- ✅ **Commit if ready** - All checks passed

### What It Doesn't Do
- ❌ **Full test suite** - Use `/test-pages` for that
- ❌ **Type checking** - Use `/fix-ts-errors` separately
- ❌ **Security audit** - Use `/security-audit` separately

---

## 🔗 Related Commands

### Individual Quality Checks
- `/cleanup-unused-code` - Just cleanup
- `/fix-import-paths` - Just imports
- `/design-token-check` - Just design tokens
- `/test-page-quick` - Just quick test

### Other Workflows
- `/standardize-page` - Complete page standardization
- `/daily-cleanup` - Quick daily cleanup
- `/pr-ready` - Just PR readiness check

---

## 📚 Examples

### Example 1: Before Commit
```bash
# Make your changes
# ... edit files ...

# Run pre-commit checklist
/pre-commit-checklist src/features/email-marketing/

# Review changes
git diff

# Commit if all good
git add .
git commit -m "Add new feature"
```

### Example 2: Before PR
```bash
# Complete your work
# ... your changes ...

# Run checklist
/pre-commit-checklist .

# If all pass, create PR
git push origin feature-branch
```

### Example 3: Daily Routine
```bash
# End of day
/pre-commit-checklist [your-work-path]

# Review and commit
git add .
git commit -m "Daily work"
```

---

## ✅ Success Checklist

After running this workflow, you should have:
- [ ] No unused code
- [ ] Imports standardized
- [ ] Spacing uses design tokens
- [ ] Design token compliance verified
- [ ] Quick test passes
- [ ] PR readiness confirmed
- [ ] Ready to commit/PR

---

## 🚨 Common Issues

### Issue: Design Token Violations
**Solution:** Review violations and fix manually, or run `/fix-spacing-layout` again.

### Issue: Test Failures
**Solution:** Fix breaking changes before committing.

### Issue: Import Errors
**Solution:** Run `/fix-import-paths` again or fix manually.

---

**Run this before every commit to maintain code quality!** ✅

