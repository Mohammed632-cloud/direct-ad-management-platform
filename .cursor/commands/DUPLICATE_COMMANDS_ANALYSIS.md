# ⚠️ Duplicate Commands Analysis

## Overview

This document identifies duplicate commands that should be consolidated to reduce confusion and maintenance overhead.

---

## 🔍 Identified Duplicates

### 1. Dead Code Removal Commands

**Duplicates:**
- `/dead-code-removal`
- `/remove-dead-code`
- `/cleanup-unused-code` ⭐ (NEW - Most comprehensive)

**Analysis:**

| Command | Purpose | Status | Recommendation |
|---------|---------|--------|----------------|
| `/dead-code-removal` | Remove dead code | ⚠️ Duplicate | **Remove** - Use `/cleanup-unused-code` |
| `/remove-dead-code` | Remove dead code | ⚠️ Duplicate | **Remove** - Use `/cleanup-unused-code` |
| `/cleanup-unused-code` | Remove unused code + console.log | ✅ **KEEP** | **Primary command** |

**Why `/cleanup-unused-code` is better:**
- More comprehensive (handles console.log)
- Better naming (clearer purpose)
- Newer implementation (better patterns)
- Part of new command set

**Action Plan:**
1. ✅ Keep `/cleanup-unused-code`
2. ⏳ Deprecate `/dead-code-removal` (add deprecation notice)
3. ⏳ Deprecate `/remove-dead-code` (add deprecation notice)
4. ⏳ After 30 days, remove deprecated commands

---

## 📊 Similar Commands (Not Duplicates - Keep Separate)

### Code Quality Commands

These are **NOT duplicates** - they serve different purposes:

| Command | Purpose | When to Use |
|---------|---------|-------------|
| `/cleanup-unused-code` | Remove unused imports, commented code, console.log | Daily cleanup |
| `/refactor-cleanup` | Comprehensive refactoring with cleanup | Major refactoring |
| `/fix-import-paths` | Fix broken imports, standardize order | Import issues |
| `/fix-spacing-layout` | Fix spacing with design tokens | Layout issues |

**Recommendation:** Keep all - they complement each other.

---

### Testing Commands

These are **NOT duplicates** - different scopes:

| Command | Purpose | Scope |
|---------|---------|-------|
| `/test-page-quick` | Quick smoke test | Critical pages only |
| `/test-feature-pages` | Feature-specific test | One feature |
| `/test-pages` | Full application test | All pages |
| `/test-module` | Module test | One module |
| `/test-module-routes` | Module routes test | Routes only |

**Recommendation:** Keep all - different use cases.

---

### Fix Commands

These are **NOT duplicates** - different targets:

| Command | Purpose | Target |
|---------|---------|--------|
| `/fix-filter-bar` | Fix filter bars | Filter bars |
| `/fix-data-table` | Fix data tables | Data tables |
| `/fix-form-fields` | Fix form fields | Form fields |
| `/fix-header` | Fix headers | Headers |
| `/fix-metric-cards` | Fix metric cards | Metric cards |

**Recommendation:** Keep all - different components.

---

## 🎯 Consolidation Recommendations

### High Priority

1. **Remove `/dead-code-removal`** → Use `/cleanup-unused-code`
2. **Remove `/remove-dead-code`** → Use `/cleanup-unused-code`

**Impact:** Low (commands likely unused based on naming patterns)

**Steps:**
1. Add deprecation notices to old commands
2. Update documentation to point to new command
3. Monitor usage for 30 days
4. Remove if unused

---

### Medium Priority

**None identified** - Current commands serve distinct purposes.

---

### Low Priority

**Consider consolidating module-level commands:**

| Command | Module Version | Consideration |
|---------|----------------|---------------|
| `/fix-filter-bar` | `/fix-filter-bar-module` | Keep both - different scopes |
| `/fix-data-table` | `/fix-data-table-module` | Keep both - different scopes |
| `/fix-header` | `/fix-header-module` | Keep both - different scopes |

**Recommendation:** Keep both - module-level commands are useful for bulk operations.

---

## 📋 Deprecation Process

### Step 1: Add Deprecation Notice

Update deprecated command files:

```markdown
---
name: dead-code-removal
description: ⚠️ DEPRECATED - Use /cleanup-unused-code instead
deprecated: true
replacement: cleanup-unused-code
---

# ⚠️ This Command is Deprecated

**Use `/cleanup-unused-code` instead.**

This command has been replaced by `/cleanup-unused-code` which provides:
- Better unused code detection
- Console.log removal option
- Improved patterns

**Migration:**
```bash
# Old (deprecated)
/dead-code-removal [path]

# New (recommended)
/cleanup-unused-code [path]
```

[Original command content preserved for reference...]
```

### Step 2: Update Documentation

1. Update `COMMAND_LIBRARY.md` to mark as deprecated
2. Update `ALL_COMMANDS_CHEATSHEET.md` to remove or mark deprecated
3. Add migration guide

### Step 3: Monitor Usage

Track usage for 30 days:
- If usage > 0: Keep deprecation notice, add stronger warnings
- If usage = 0: Proceed to removal

### Step 4: Remove (After 30 Days)

1. Delete command file
2. Remove from settings.json (if registered)
3. Update all documentation
4. Announce removal in changelog

---

## 📊 Impact Analysis

### Commands to Remove

| Command | Estimated Usage | Impact | Risk |
|---------|----------------|--------|------|
| `/dead-code-removal` | Low (likely 0) | Low | Low |
| `/remove-dead-code` | Low (likely 0) | Low | Low |

**Total Impact:** Low - These commands are likely unused due to better alternatives.

---

## ✅ Action Items

### Immediate (This Week)

- [x] Identify duplicates
- [x] Document analysis
- [ ] Add deprecation notices to duplicate commands
- [ ] Update documentation

### Short Term (This Month)

- [ ] Monitor usage of deprecated commands
- [ ] Create migration guide
- [ ] Update all references

### Long Term (After 30 Days)

- [ ] Remove deprecated commands if unused
- [ ] Update command library
- [ ] Announce changes

---

## 📝 Notes

- **Naming Consistency:** Future commands should follow consistent naming patterns
- **Documentation:** All commands should have clear, distinct purposes
- **Usage Tracking:** Implement usage tracking to identify truly unused commands
- **User Feedback:** Consider user feedback before removing commands

---

**Last Updated:** 2024  
**Status:** Analysis complete, awaiting deprecation implementation

