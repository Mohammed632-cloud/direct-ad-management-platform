---
name: audit-component-duplication
description: Comprehensive audit to detect duplicate components and enforce architectural guidelines
---

# 🔍 Component Duplication & Architecture Audit

Performs deep analysis of component organization, identifies duplicates, and validates against architectural best practices.

## Phase 1: Duplicate Component Detection 🔎

### Search Patterns

**1. Semantic Duplicates** - Components with similar names/purposes:
```
Search for: Button, Modal, Form, Input, Select, Card, Table, List, Grid
Locations: 
- src/features/*/components/
- Compare against src/shared/components/ui/
```

**2. Functional Duplicates** - Similar functionality, different names:
```
Analyze:
- Components that render similar JSX structures
- Components with similar prop interfaces
- Components that use similar hooks/logic
```

**3. Pattern Duplicates** - Repeated patterns that should be extracted:
```
Look for:
- Multiple date pickers
- Multiple search inputs  
- Multiple filter bars
- Multiple data tables
- Multiple form wrappers
```

---

## Phase 2: Component Classification 📋

For **each component** found in `src/features/*/components/`, classify as:

### Category A: Should Move to Shared ⬆️
**Criteria:**
- ✅ Used by 2+ features
- ✅ No feature-specific business logic
- ✅ Pure UI/presentation component
- ✅ Could be used by other features

**Examples to flag:**
- Custom buttons, inputs, selects
- Generic modals/dialogs
- Reusable cards, badges, chips
- Common loading states
- Shared form components

### Category B: Duplicate of Shared Component ❌
**Criteria:**
- ❌ Reimplements existing shared component
- ❌ Similar functionality to AVAILABLE_COMPONENTS_CATALOG.md
- ❌ Should be deleted and replaced

**Examples to flag:**
- Feature-specific Button when shared Button exists
- Custom DatePicker when BetterDatePicker exists
- Feature Table when CompactDataTable exists

### Category C: Correctly Placed ✅
**Criteria:**
- ✅ Contains feature-specific business logic
- ✅ Uses domain models (Customer, Invoice, Product, etc.)
- ✅ Composes shared primitives correctly
- ✅ Not reusable outside this feature

**Examples that should stay:**
- CustomerForm, InvoicePreview, SubscriptionCard
- AdPerformanceChart, CheckoutSummary
- Feature-specific dashboard layouts

### Category D: Needs Refactoring 🔄
**Criteria:**
- ⚠️ Mixes UI and business logic
- ⚠️ Should be split into shared UI + feature wrapper
- ⚠️ Has reusable parts embedded in feature logic

**Examples to flag:**
- Large components doing too much
- Components with extractable UI patterns
- Business logic in presentation components

---

## Phase 3: Architecture Compliance Check 🏗️

### Rule 1: No Cross-Feature Dependencies
```bash
# Search for imports from other features
Pattern: import .* from ['"]@/features/(?!current-feature)
Action: Flag as CRITICAL violation
```

### Rule 2: No CSS Files in Features
```bash
# Search for CSS files in feature folders
Pattern: src/features/*/**/*.css
Action: Flag as CRITICAL violation
```

### Rule 3: Design Tokens Only
```bash
# Search for hardcoded values
Patterns:
- color: #[0-9a-fA-F]{3,6}
- color: rgb(
- padding: \d+px
- margin: \d+px
- fontSize: \d+px
Action: Flag as HIGH priority violation
```

### Rule 4: Proper Imports
```bash
# Verify shared component imports
Pattern: import .* from ['"]@/shared/components/ui/
Action: Validate against AVAILABLE_COMPONENTS_CATALOG.md
```

---

## Phase 4: Detailed Analysis 📊

For each component found, provide:

### Component Profile
```yaml
Name: [ComponentName]
Location: src/features/[feature]/components/[ComponentName].tsx
Lines of Code: [number]
Classification: [A/B/C/D]
Complexity Score: [1-10]
```

### Duplication Analysis
```yaml
Duplicates Found: [count]
Similar Components:
  - Name: [name]
    Location: [path]
    Similarity: [percentage]
    Reason: [why they're similar]
```

### Shared Component Check
```yaml
Existing Shared Alternative: [Yes/No]
Component: [shared component name if exists]
From Catalog: [Yes/No]
Should Use Instead: [Yes/No]
Replacement Path: [import path]
```

### Architecture Compliance
```yaml
✅ No cross-feature dependencies
✅ No CSS files
✅ Uses design tokens
✅ Proper imports
❌ Violations: [list if any]
```

### Recommendation
```yaml
Action: [MOVE_TO_SHARED | DELETE_AND_REPLACE | KEEP | REFACTOR]
Priority: [CRITICAL | HIGH | MEDIUM | LOW]
Effort: [HOURS/DAYS estimate]
Impact: [Features affected]
Migration Steps:
  1. [Step by step instructions]
  2. [...]
```

---

## Phase 5: Summary Report 📈

### Executive Summary
```
Total Components Analyzed: [number]
Feature Components: [number]
Shared Components: [number]

Category A (Move to Shared): [count]
Category B (Duplicates to Remove): [count]
Category C (Correctly Placed): [count]
Category D (Needs Refactoring): [count]

Architecture Violations: [count]
  - Critical: [count]
  - High: [count]
  - Medium: [count]
  - Low: [count]
```

### Duplication Hotspots
```
Top Duplicate Patterns:
1. [Pattern name] - Found in [X] features
2. [Pattern name] - Found in [X] features
3. [Pattern name] - Found in [X] features
```

### Priority Action Items
```
🔴 CRITICAL (Do First):
- [Action] - [Component] - [Reason]

🟡 HIGH (Do Next):
- [Action] - [Component] - [Reason]

🟢 MEDIUM (Do Later):
- [Action] - [Component] - [Reason]
```

### Estimated Refactoring Effort
```
Move to Shared: [X hours]
Delete Duplicates: [X hours]
Refactor Components: [X hours]
Total: [X hours / X days]
```

### Benefits After Refactoring
```
Code Reduction: [X lines] (-Y%)
Bundle Size: -[X KB]
Maintenance: [X fewer] duplicate components
Consistency: [Y more] components using design system
```

---

## Phase 6: Actionable Migration Plan 🛠️

For **each component that needs action**, provide:

### Migration Template
```markdown
## [Component Name]

**Current:** `src/features/[feature]/components/[Component].tsx`
**Action:** [MOVE | DELETE | REFACTOR]

### Step-by-Step Migration:

#### 1. Pre-Migration
- [ ] Create feature branch: `refactor/move-[component]-to-shared`
- [ ] Identify all import locations
- [ ] Write migration tests
- [ ] Backup current implementation

#### 2. Move Component (if Category A)
- [ ] Create: `src/shared/components/ui/[Component].tsx`
- [ ] Add to: `AVAILABLE_COMPONENTS_CATALOG.md`
- [ ] Export from: `src/shared/components/ui/index.ts`
- [ ] Add design tokens (no hardcoded values)
- [ ] Add TypeScript interfaces
- [ ] Add JSDoc documentation

#### 3. Replace Usage (if Category B)
- [ ] Find: `import { [Component] } from '../components/[Component]'`
- [ ] Replace: `import { [SharedComponent] } from '@/shared/components/ui/[SharedComponent]'`
- [ ] Update props if needed
- [ ] Test functionality

#### 4. Refactor (if Category D)
- [ ] Extract UI primitives to shared
- [ ] Keep business logic in feature
- [ ] Compose shared + feature logic
- [ ] Test integration

#### 5. Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Visual regression tests
- [ ] Manual QA in all affected features

#### 6. Cleanup
- [ ] Delete old component file
- [ ] Remove unused imports
- [ ] Update documentation
- [ ] Run linter
- [ ] Create PR with migration notes

#### 7. Post-Migration
- [ ] Code review
- [ ] Merge to main
- [ ] Update component catalog
- [ ] Notify team
- [ ] Monitor for issues
```

---

## Configuration ⚙️

### Features to Analyze
```yaml
analyze:
  - subscription-management
  - classified-ads
  - event-checkout
  - project-management
  - call-brief
  - [add more]
```

### Exclusions
```yaml
exclude:
  - "**/__tests__/**"
  - "**/*.test.tsx"
  - "**/*.spec.tsx"
  - "**/demos/**"
  - "**/examples/**"
```

### Similarity Threshold
```yaml
duplication:
  name_similarity: 0.75    # 75% similar names
  code_similarity: 0.60     # 60% similar code
  structure_similarity: 0.70 # 70% similar JSX structure
```

---

## Success Metrics 📊

Track improvement over time:

```yaml
Before Audit:
  Duplicate Components: [X]
  Architecture Violations: [Y]
  Design Token Compliance: [Z%]

After Refactoring:
  Duplicate Components: [X - reduction]
  Architecture Violations: [Y - reduction]
  Design Token Compliance: [Z% + increase]

ROI:
  Code Reduction: [X lines]
  Maintenance Time Saved: [Y hours/month]
  Consistency Improvement: [Z%]
  Bundle Size Reduction: [KB]
```

---

## Example Output

```markdown
# Component Duplication Audit Results

## 📊 Summary
- Analyzed: 187 components across 5 features
- Duplicates Found: 23 components
- Architecture Violations: 8
- Action Items: 31

## 🔴 CRITICAL: Components to Delete (Duplicates)

### 1. CustomButton
**Location:** `src/features/subscription-management/components/CustomButton.tsx`
**Issue:** Duplicates `src/shared/components/ui/button`
**Lines:** 45
**Usages:** 12 locations

**Replacement:**
```typescript
// Remove this:
import { CustomButton } from '../components/CustomButton'

// Use this instead:
import { Button } from '@/shared/components/ui/button'
```

**Migration Steps:**
1. Replace all 12 usages with shared Button
2. Map CustomButton props to Button props
3. Delete CustomButton.tsx
4. Estimated effort: 2 hours

---

### 2. DateSelector
**Location:** `src/features/classified-ads/components/DateSelector.tsx`
**Issue:** Duplicates `src/shared/components/ui/BetterDatePicker`
**Lines:** 120
**Usages:** 8 locations

**Replacement:**
```typescript
// Remove this:
import { DateSelector } from '../components/DateSelector'

// Use this instead:
import { BetterDatePicker } from '@/shared/components/ui/BetterDatePicker'
```

**Migration Steps:**
1. Replace all 8 usages with BetterDatePicker
2. Update prop names: `value` → `date`, `onChange` → `onDateChange`
3. Delete DateSelector.tsx
4. Estimated effort: 1.5 hours

---

## 🟡 HIGH: Components to Move to Shared

### 3. SearchBar
**Location:** `src/features/subscription-management/components/SearchBar.tsx`
**Also Found In:**
- `src/features/classified-ads/components/SearchBar.tsx`
- `src/features/event-checkout/components/SearchBar.tsx`

**Issue:** Same component in 3 features (285 lines duplicated)
**Action:** Extract to shared

**Migration:**
1. Move to: `src/shared/components/ui/SearchBar.tsx`
2. Add to AVAILABLE_COMPONENTS_CATALOG.md
3. Update 3 features to import from shared
4. Estimated effort: 3 hours
5. Code savings: 285 lines

---

## ✅ GOOD: Correctly Architected Components

### Examples:
1. ✅ `CustomerForm` - Feature-specific, uses domain logic
2. ✅ `InvoicePreview` - Feature-specific, composes shared Card
3. ✅ `SubscriptionCard` - Feature-specific, uses shared primitives

---

## 📈 Refactoring Impact

**Before:**
- 187 total components
- 23 duplicates (12% duplication rate)
- 8 architecture violations
- ~15,000 lines of duplicate code

**After Refactoring:**
- 164 total components (-23)
- 0 duplicates (0% duplication rate)
- 0 architecture violations
- ~15,000 lines saved

**Estimated Effort:** 40 hours (1 week)
**ROI:** 375 lines saved per hour of refactoring
```

---

## Usage Instructions 📖

1. **Run Full Audit:**
   - Use this command on entire codebase
   - Review all findings
   - Prioritize by impact

2. **Focus on Feature:**
   - Run on single feature for detailed analysis
   - Good for incremental refactoring

3. **Regular Schedule:**
   - Run weekly/monthly to catch new duplicates
   - Track metrics over time
   - Prevent duplication before it spreads

4. **Pre-PR Check:**
   - Run before major feature PRs
   - Ensure new components follow guidelines
   - Catch violations early

---

## Best Practices Validation ✅

Your architecture follows these industry standards:

- ✅ **Domain-Driven Design** (Feature isolation)
- ✅ **Atomic Design** (Component hierarchy)
- ✅ **Component Composition** (Shared primitives)
- ✅ **Design System Tokens** (No hardcoded styles)
- ✅ **Clean Architecture** (Adapter pattern)
- ✅ **Bounded Contexts** (No cross-feature deps)

**Grade: A+ (Industry Best Practice)**

