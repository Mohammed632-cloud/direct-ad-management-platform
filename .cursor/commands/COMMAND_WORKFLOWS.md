# 🔄 Command Workflows - Pre-configured Command Sequences

## Overview

Command workflows combine multiple commands into single, reusable sequences for common tasks.

---

## 🚀 Available Workflows

### 1. `/standardize-page` - Complete Page Standardization
**Purpose:** Standardize a page with all common fixes

**Workflow:**
1. `/fix-import-paths [path]`
2. `/cleanup-unused-code [path]`
3. `/fix-spacing-layout [path]`
4. `/fix-filter-bar [path]`
5. `/implement-view-modes [path]`
6. `/fix-data-table [path]`
7. `/fix-form-fields [path]` (if forms exist)
8. `/test-page-quick` (verification)

**Usage:**
```
/standardize-page src/features/email-marketing/pages/FormsPage.tsx
```

**When to use:**
- New pages that need standardization
- Legacy pages being updated
- Before major refactoring

**Time:** ~5-10 minutes (depends on page complexity)

---

### 2. `/pre-commit-checklist` - Pre-Commit Quality Check
**Purpose:** Run all quality checks before committing

**Workflow:**
1. `/cleanup-unused-code [path]`
2. `/fix-import-paths [path]`
3. `/fix-spacing-layout [path]`
4. `/design-token-check [module]`
5. `/test-page-quick`
6. `/pr-ready`

**Usage:**
```
/pre-commit-checklist src/features/email-marketing/
```

**When to use:**
- Before every commit
- Before creating PR
- Daily code quality check

**Time:** ~3-5 minutes

---

### 3. `/new-feature-setup` - New Feature Initialization
**Purpose:** Set up a new feature with standard structure

**Workflow:**
1. `/create-feature [feature-name]`
2. `/fix-import-paths [feature-path]`
3. `/fix-spacing-layout [feature-path]`
4. `/test-feature-pages [feature-name]`

**Usage:**
```
/new-feature-setup email-campaigns
```

**When to use:**
- Starting a new feature
- Setting up feature structure
- Ensuring standards from start

**Time:** ~2-3 minutes

---

### 4. `/fix-broken-page` - Complete Page Fix
**Purpose:** Fix a broken page comprehensively

**Workflow:**
1. `/debug-failing-page [page-url]`
2. `/fix-page-bugs [page-path]`
3. `/fix-import-paths [page-path]`
4. `/cleanup-unused-code [page-path]`
5. `/test-page-quick` (verify fix)

**Usage:**
```
/fix-broken-page /email-marketing/forms
```

**When to use:**
- Page won't load
- Multiple errors
- Need comprehensive fix

**Time:** ~5-10 minutes

---

### 5. `/ui-component-standardization` - UI Component Fix
**Purpose:** Standardize all UI components on a page

**Workflow:**
1. `/fix-filter-bar [path]`
2. `/fix-data-table [path]`
3. `/fix-form-fields [path]`
4. `/standardize-status-badges [path]`
5. `/fix-metric-cards [path]` (if exists)

**Usage:**
```
/ui-component-standardization src/features/email-marketing/pages/DashboardPage.tsx
```

**When to use:**
- UI inconsistencies
- Design system compliance
- Component standardization

**Time:** ~3-5 minutes

---

### 6. `/daily-cleanup` - Daily Code Cleanup
**Purpose:** Quick daily cleanup routine

**Workflow:**
1. `/cleanup-unused-code [path]`
2. `/fix-import-paths [path]`
3. `/test-page-quick`

**Usage:**
```
/daily-cleanup src/features/email-marketing/
```

**When to use:**
- Start of day
- End of day
- Before starting new work

**Time:** ~2-3 minutes

---

### 7. `/module-audit` - Complete Module Audit
**Purpose:** Comprehensive module analysis and fixes

**Workflow:**
1. `/gap-analysis-module [module-name]`
2. `/audit-architecture` (module-specific)
3. `/fix-filter-bar-module [module-path]`
4. `/fix-data-table-module [module-path]`
5. `/test-feature-pages [module-name]`

**Usage:**
```
/module-audit email-marketing
```

**When to use:**
- Module review
- Before major changes
- Quarterly audits

**Time:** ~10-15 minutes

---

## 📋 Workflow Best Practices

### ✅ DO
- Use workflows for repetitive tasks
- Customize workflows for your needs
- Run verification steps (testing)
- Review changes before committing

### ❌ DON'T
- Skip verification steps
- Run workflows on production without testing
- Ignore error messages
- Use workflows as substitute for understanding

---

## 🔧 Creating Custom Workflows

### Step 1: Identify Common Sequence
Find commands you run together frequently.

### Step 2: Create Workflow Command
Create a new `.md` file in `.cursor/commands/`:

```markdown
---
name: my-custom-workflow
description: My custom workflow description
---

# My Custom Workflow

Workflow steps:
1. /command-1 [path]
2. /command-2 [path]
3. /command-3 [path]

Usage: /my-custom-workflow [path]
```

### Step 3: Document Workflow
- Add to this file
- Update command library
- Add examples

---

## 📊 Workflow Comparison

| Workflow | Commands | Time | Use Case |
|----------|----------|------|----------|
| `/daily-cleanup` | 3 | 2-3min | Daily routine |
| `/pre-commit-checklist` | 6 | 3-5min | Before commits |
| `/standardize-page` | 8 | 5-10min | New/legacy pages |
| `/fix-broken-page` | 5 | 5-10min | Broken pages |
| `/module-audit` | 5 | 10-15min | Module review |

---

## 🎯 When to Use Workflows vs Individual Commands

### Use Workflows When:
- ✅ Running the same sequence repeatedly
- ✅ Need consistent process
- ✅ Multiple related fixes needed
- ✅ Want to ensure no steps are missed

### Use Individual Commands When:
- ✅ Need specific fix only
- ✅ Want to review each step
- ✅ Custom sequence needed
- ✅ Learning/understanding commands

---

## 🔗 Related

- **Command Library:** `.cursor/commands/COMMAND_LIBRARY.md`
- **Command Aliases:** `.cursor/commands/COMMAND_ALIASES.md`
- **Improvements:** `.cursor/commands/COMMAND_LIBRARY_IMPROVEMENTS.md`

---

**Note:** Workflows are documentation-based. Each workflow step should be run manually or automated via scripts if needed.

