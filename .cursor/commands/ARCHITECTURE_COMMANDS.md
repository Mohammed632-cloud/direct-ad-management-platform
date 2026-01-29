# 🏗️ Architecture & Code Quality Slash Commands

Quick reference for architectural audits, component analysis, and code quality checks.

---

## 📊 Component & Architecture Audits

### `/audit-component-duplication` ⭐ NEW!
**Purpose:** Deep analysis of component organization and duplication detection

**When to use:**
- ✅ Before creating new components
- ✅ Weekly/monthly maintenance
- ✅ After adding new features
- ✅ Before major refactoring
- ✅ When bundle size grows
- ✅ Code review preparation

**What it does:**
1. **Scans all features** for duplicate components
2. **Compares against shared** component library
3. **Identifies violations** of architectural rules
4. **Classifies components** (move to shared, delete, keep, refactor)
5. **Provides migration plan** with step-by-step instructions
6. **Calculates ROI** of refactoring efforts

**Example output:**
```
📊 Component Duplication Audit

Analyzed: 187 components
Found: 23 duplicates (12% duplication rate)
Violations: 8 architecture issues

🔴 CRITICAL: Delete & Replace
  - CustomButton (12 usages) → Use shared Button
  - DateSelector (8 usages) → Use BetterDatePicker
  
🟡 HIGH: Move to Shared
  - SearchBar (in 3 features) → Extract to shared
  
✅ GOOD: Correctly Architected
  - CustomerForm ✓
  - InvoicePreview ✓
  
Estimated effort: 40 hours
Code savings: 15,000 lines
```

**Time:** 10-15 minutes

---

### `/find-duplicate-code` ⭐ NEW!
**Purpose:** Fast page-level duplicate code detection within a single file

**When to use:**
- ✅ Before committing changes
- ✅ After adding new code to a file
- ✅ Quick cleanup on current page
- ✅ Finding extraction opportunities
- ✅ DRY principle enforcement

**What it does:**
1. **Scans current file** for exact and similar duplicates
2. **Detects patterns** like repeated JSX, logic, handlers
3. **Categorizes findings** (extract function/hook/component/constant)
4. **Prioritizes by effort** (quick wins vs scheduled work)
5. **Provides refactoring steps** with code examples

**Example output:**
```
📊 Duplicate Code Analysis

File: CampaignsPage.tsx
Duplicates Found: 4
Lines Affected: 67
Potential Savings: 52 lines

🔴 HIGH: StatCard repeated 6 times (42 lines)
   → Extract to StatCard component

🟡 MEDIUM: Status badge logic duplicated
   → Extract to getStatusBadgeProps()

⚡ Quick Wins:
  - Create MAX_ITEMS constant (1 min)
  - Extract formatDate utility (2 min)
```

**Time:** 2-3 minutes

**Compared to `/audit-component-duplication`:**
| Aspect | `/find-duplicate-code` | `/audit-component-duplication` |
|--------|------------------------|-------------------------------|
| **Scope** | Single file | Entire codebase |
| **Speed** | ⚡ Fast (2-3 min) | 🐢 Slower (10-15 min) |
| **Finds** | Copy-paste, patterns | Cross-feature duplicates |
| **Use** | Daily cleanup | Weekly/monthly audit |

---

### `/audit-component`
**Purpose:** Comprehensive audit of current file/component

**When to use:**
- ✅ After creating new component
- ✅ Before PR submission
- ✅ When component feels wrong
- ✅ Design token compliance check

**What it checks:**
1. Design tokens compliance
2. Architecture rules
3. TypeScript quality
4. Accessibility
5. Performance
6. Code quality

**Time:** 2-3 minutes

---

### `/component-review`
**Purpose:** Check if component already exists before creating

**When to use:**
- ✅ Before creating ANY new component
- ✅ Planning new features
- ✅ Architecture review

**What it does:**
- Searches `AVAILABLE_COMPONENTS_CATALOG.md`
- Checks `src/shared/components/ui/`
- Looks for similar components
- Recommends existing alternatives

**Time:** 1-2 minutes

---

## 🎨 Design System Audits

### `/design-token-check`
**Purpose:** Verify design token usage (no hardcoded values)

**What it checks:**
- ❌ Hardcoded colors (#hex, rgb)
- ❌ Hardcoded spacing (px values)
- ❌ Hardcoded fonts (px, weights)
- ✅ Proper var(--token) usage

**Time:** 2-3 minutes

---

### `/audit-charts`
**Purpose:** Validate chart design standards compliance

**What it checks:**
- Chart title colors (Ocean 800)
- Data colors (Fluorescent 500-600)
- Tooltips presence
- Background colors
- No black usage
- Design token compliance

**Time:** 3-5 minutes

---

### `/dropdown-audit`
**Purpose:** Check dropdown design standards

**What it checks:**
- No text wrapping
- Proper minimum widths
- Ellipsis overflow
- Design token usage

**Time:** 2-3 minutes

---

### `/audit-badge-colors`
**Purpose:** Validate badge/chip color usage

**What it checks:**
- Semantic color usage
- Consistency across features
- Accessibility (contrast)

**Time:** 2 minutes

---

## 📐 Layout & Structure

### `/make-page-full-width`
**Purpose:** Convert page to full-width layout

**When to use:**
- Page needs more horizontal space
- Dashboard-style layouts
- Data-heavy pages

**Time:** 1 minute

---

### `/accessibility-audit`
**Purpose:** Check WCAG compliance and accessibility

**What it checks:**
- ARIA labels
- Keyboard navigation
- Color contrast
- Focus indicators
- Screen reader compatibility

**Time:** 5 minutes

---

## 🔧 Development Helpers

### `/pre-flight-check`
**Purpose:** Complete pre-deployment checklist

**When to use:**
- Before production deploy
- Before major PR
- Weekly health check

**Checks:**
- All audits pass
- No console errors
- Tests pass
- Bundle size OK
- Performance metrics

**Time:** 10-15 minutes

---

### `/pr-ready`
**Purpose:** Verify code is ready for pull request

**When to use:**
- Before creating PR
- After completing feature

**Checks:**
- Linter passes
- Tests pass
- No TODO comments
- Design tokens used
- Documentation updated

**Time:** 3-5 minutes

---

## 🔍 Analysis Commands

### `/breaking-changes`
**Purpose:** Identify breaking changes before deploy

**Time:** 5 minutes

---

### `/performance-check`
**Purpose:** Analyze performance metrics

**What it checks:**
- Bundle size
- Load times
- Memory usage
- Render performance

**Time:** 3-5 minutes

---

### `/security-audit`
**Purpose:** Security vulnerability scan

**What it checks:**
- XSS vulnerabilities
- CSRF protection
- Input sanitization
- Authentication issues

**Time:** 5-10 minutes

---

## 🏗️ Refactoring Commands

### `/refactor-cleanup`
**Purpose:** Identify code that needs cleanup

**What it finds:**
- Unused imports
- Unused variables
- Dead code
- Duplicate code
- Magic numbers

**Time:** 5 minutes

---

## 📊 Quick Decision Tree

```
┌─ What do you need? ───────────────────────────────────────┐
│                                                            │
│  Duplicates in current file?  → /find-duplicate-code     │
│  Duplicates across modules?   → /audit-component-duplication │
│  Audit current file?          → /audit-component          │
│  Before creating component?   → /component-review         │
│  Check design tokens?         → /design-token-check       │
│  Validate charts?             → /audit-charts             │
│  Check accessibility?         → /accessibility-audit      │
│  Ready for PR?                → /pr-ready                 │
│  Ready for deploy?            → /pre-flight-check         │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## 🗓️ Recommended Schedule

| When | Command | Why |
|------|---------|-----|
| **Daily** | `/audit-component` | Check files you're working on |
| **Daily** | `/find-duplicate-code` | Quick DRY check on current file |
| **Before Creating** | `/component-review` | Avoid duplicates |
| **Weekly** | `/audit-component-duplication` | Find cross-feature duplicates |
| **Before PR** | `/pr-ready` | Ensure code quality |
| **Before Deploy** | `/pre-flight-check` | Production readiness |
| **Monthly** | `/security-audit` | Security health check |

---

## 🎯 Pro Workflow

### Scenario 1: Creating New Component
```
1. /component-review          (Check if it exists)
2. Create component
3. /audit-component          (Verify compliance)
4. /pr-ready                 (Before PR)
```

### Scenario 2: Weekly Maintenance
```
1. /find-duplicate-code          (Quick: current file cleanup)
2. /audit-component-duplication  (Deep: cross-feature duplicates)
3. Refactor identified issues
4. /design-token-check           (Verify tokens)
4. /performance-check            (Check impact)
```

### Scenario 3: Before Deployment
```
1. /pre-flight-check         (Full checklist)
2. /security-audit           (Security scan)
3. /performance-check        (Performance OK)
4. Deploy! 🚀
```

---

## 💡 Command Chaining

You can chain commands for comprehensive audits:

```
1. /find-duplicate-code         → Quick: page-level duplicates
2. /audit-component-duplication → Deep: cross-feature duplicates  
3. Refactor duplicates
4. /audit-component             → Verify fixes
5. /design-token-check          → Confirm compliance
5. /pr-ready                    → Final check
```

---

## 📈 Success Metrics

Track these over time:

```yaml
Component Health:
  Duplication Rate: <5%
  Architecture Violations: 0
  Design Token Compliance: >95%

Code Quality:
  TypeScript Errors: 0
  Linter Warnings: <10
  Test Coverage: >80%

Performance:
  Bundle Size: <500KB per feature
  Load Time: <3s
  Memory Usage: <50MB
```

---

## 🔗 Related Documentation

- **Component Catalog:** `AVAILABLE_COMPONENTS_CATALOG.md`
- **Architecture Guide:** `ENHANCED_MODULAR_ARCHITECTURE.md`
- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`
- **Design Standards:** `CHART_DESIGN_STANDARDS.md`
- **All Commands:** `.cursor/commands/`

---

## 🆘 Getting Help

Each command provides:
- ✅ Detailed findings
- ✅ Specific line numbers
- ✅ Fix recommendations
- ✅ Code examples
- ✅ Migration steps

If stuck, the command output will guide you!

---

**Keep your architecture clean! 🏗️✨**

