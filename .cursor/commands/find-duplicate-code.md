---
name: find-duplicate-code
description: Find duplicate code patterns within the current page/file and suggest refactoring opportunities
---

# 🔍 Find Duplicate Code (Page-Level Analysis)

Performs focused analysis on the current page/file to identify code duplication, repeated patterns, and extraction opportunities.

---

## 🎯 Quick Summary

**Scope:** Single file/page analysis  
**Speed:** Fast (~5-10 seconds)  
**Purpose:** Find copy-paste code, repeated patterns, extraction candidates  
**Action:** Refactor within file or extract to shared

---

## Phase 1: Identify Duplicate Code Patterns 🔎

### 1.1 Exact Code Duplication
Search for identical or near-identical code blocks:

```
Patterns to detect:
- Repeated JSX blocks (3+ lines identical)
- Duplicate function implementations
- Repeated conditional logic
- Copy-pasted event handlers
- Identical API call patterns
- Repeated className strings (5+ occurrences)
```

### 1.2 Similar Logic Patterns
Detect code that does similar things differently:

```
Examples:
- Multiple `map()` with same structure but different data keys
- Similar validation logic repeated for different fields
- Duplicate state + useEffect patterns
- Similar filter/sort operations
- Repeated error handling blocks
```

### 1.3 Structural Duplication
Identify repeated component structures:

```
Look for:
- Similar Card/Section layouts
- Repeated Form field patterns
- Duplicate Table column definitions
- Similar Modal/Dialog structures
- Repeated loading/error/empty state handling
```

---

## Phase 2: Analyze Each Duplicate 📋

For each duplicate found, provide:

### Duplicate Profile
```yaml
ID: DUP-001
Type: [EXACT | SIMILAR | STRUCTURAL]
Severity: [HIGH | MEDIUM | LOW]
Lines Affected: [line numbers]
Occurrences: [count]
Estimated Lines Saved: [number]
```

### Code Comparison
```yaml
Instance 1:
  Lines: 45-52
  Preview: [first 3 lines of code]

Instance 2:
  Lines: 78-85
  Preview: [first 3 lines of code]

Differences:
  - Variable names: [list differences]
  - Parameters: [list differences]
  - Minor variations: [list differences]
```

### Recommended Action
```yaml
Action: [EXTRACT_FUNCTION | EXTRACT_HOOK | EXTRACT_COMPONENT | CREATE_CONSTANT | USE_MAP]
Effort: [TRIVIAL | EASY | MODERATE | COMPLEX]
Risk: 🟢 LOW | 🟡 MEDIUM | 🔴 HIGH
Benefits:
  - Lines reduced: [number]
  - Maintainability: [improved/same]
  - Testability: [improved/same]
```

---

## Phase 3: Categorize Findings 🏷️

### Category A: Extract to Function/Utility 🔧
**Criteria:**
- Pure logic (no React hooks or JSX)
- Used 2+ times with same pattern
- Can be parameterized easily

**Examples:**
```typescript
// BEFORE: Duplicate validation logic
const isValidEmail = value.includes('@') && value.includes('.');
// ... later in same file ...
const emailValid = value.includes('@') && value.includes('.');

// AFTER: Extract to function
const isValidEmail = (value: string) => value.includes('@') && value.includes('.');
```

### Category B: Extract to Custom Hook 🪝
**Criteria:**
- Contains useState, useEffect, or other hooks
- Repeated state management pattern
- Side effect logic that's duplicated

**Examples:**
```typescript
// BEFORE: Repeated fetch + state pattern
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
useEffect(() => { fetchData().then(setData).finally(() => setLoading(false)); }, []);

// AFTER: Extract to hook
const { data, loading } = useFetchData(fetchData);
```

### Category C: Extract to Sub-Component 🧩
**Criteria:**
- Repeated JSX structure (5+ lines)
- Similar layout patterns
- Can accept props for variations

**Examples:**
```tsx
// BEFORE: Repeated card structure
<Card className="p-4">
  <CardHeader><CardTitle>{title1}</CardTitle></CardHeader>
  <CardContent>{content1}</CardContent>
</Card>
// ... repeated multiple times ...

// AFTER: Extract to component
<InfoCard title={title1} content={content1} />
```

### Category D: Use Mapping/Iteration 🔄
**Criteria:**
- Multiple similar elements that could be array
- Repeated JSX with different data
- Configuration that could be data-driven

**Examples:**
```tsx
// BEFORE: Repeated similar JSX
<Button onClick={handleSave}>Save</Button>
<Button onClick={handleCancel}>Cancel</Button>
<Button onClick={handleDelete}>Delete</Button>

// AFTER: Map over config
{buttons.map(({ label, onClick }) => (
  <Button key={label} onClick={onClick}>{label}</Button>
))}
```

### Category E: Create Constants 📝
**Criteria:**
- Magic numbers repeated
- Same strings used multiple times
- Configuration values duplicated

**Examples:**
```typescript
// BEFORE: Magic numbers
if (items.length > 10) { ... }
// ... later ...
const showPagination = total > 10;

// AFTER: Named constant
const MAX_ITEMS_WITHOUT_PAGINATION = 10;
```

### Category F: Consolidate Styles 🎨
**Criteria:**
- Same className strings repeated 3+ times
- Duplicate Tailwind patterns
- Similar styling objects

**Examples:**
```tsx
// BEFORE: Repeated className
<div className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg">
// ... repeated 5 times ...

// AFTER: Extract to variable or component
const cardStyles = "flex items-center gap-2 p-4 bg-gray-50 rounded-lg";
// OR create a styled component
```

---

## Phase 4: Priority Matrix 📊

Rank findings by impact and effort:

```
┌─────────────────┬─────────────────┬─────────────────┐
│   HIGH IMPACT   │   HIGH IMPACT   │   MEDIUM IMPACT │
│   LOW EFFORT    │   HIGH EFFORT   │   LOW EFFORT    │
│   ⭐ DO FIRST   │   📋 PLAN IT    │   ✅ QUICK WIN  │
├─────────────────┼─────────────────┼─────────────────┤
│  Extract util   │  Major refactor │  Add constants  │
│  Simple hook    │  New component  │  Style cleanup  │
│  Use .map()     │  Architecture   │  Small fixes    │
└─────────────────┴─────────────────┴─────────────────┘
```

---

## Phase 5: Generate Refactoring Plan 🛠️

### Quick Wins (Do Now) ⚡
```markdown
These can be done in < 5 minutes each:

1. **[DUP-001]** Extract `formatCurrency` function
   - Lines 45, 78, 112 → single utility
   - Effort: 2 minutes
   
2. **[DUP-003]** Create `ITEMS_PER_PAGE` constant
   - Magic number `10` used 4 times
   - Effort: 1 minute
```

### Short Tasks (Do This Session) 📝
```markdown
These take 10-30 minutes:

1. **[DUP-002]** Extract `useFormValidation` hook
   - Lines 23-35, 67-79
   - Effort: 15 minutes
   - Reduces 26 lines

2. **[DUP-004]** Create `StatCard` component
   - Repeated 4 times in dashboard
   - Effort: 20 minutes
   - Reduces 60 lines
```

### Planned Refactoring (Schedule Later) 📅
```markdown
These need dedicated time:

1. **[DUP-005]** Restructure table configurations
   - Affects multiple components
   - Effort: 1-2 hours
   - Consider moving to shared
```

---

## Phase 6: Detailed Refactoring Instructions 📖

For each refactoring, provide step-by-step:

### Template: Extract Function
```markdown
## Refactoring: [Function Name]

**Current State:**
- Duplicate code at lines: [list]
- Occurrences: [count]
- Total duplicate lines: [number]

**Step 1: Create the function**
```typescript
// Add at top of file or in utils/
const functionName = (param1: Type1, param2: Type2): ReturnType => {
  // Extracted logic here
};
```

**Step 2: Replace occurrences**
```typescript
// Replace at line X:
// OLD: [old code]
// NEW: functionName(arg1, arg2)
```

**Step 3: Test**
- [ ] All replaced occurrences work correctly
- [ ] No TypeScript errors
- [ ] Functionality unchanged
```

### Template: Extract Hook
```markdown
## Refactoring: [Hook Name]

**Current State:**
- Pattern repeated at lines: [list]
- Contains: useState, useEffect, etc.

**Step 1: Create the hook**
```typescript
// Create in same file or hooks/ directory
const useHookName = (params) => {
  const [state, setState] = useState(initial);
  
  useEffect(() => {
    // Extracted effect logic
  }, [dependencies]);
  
  return { state, setState, /* other returns */ };
};
```

**Step 2: Replace pattern**
```typescript
// Replace at each occurrence:
// OLD: 
//   const [state, setState] = useState(...);
//   useEffect(() => { ... }, [...]);
// NEW:
const { state, setState } = useHookName(params);
```

**Step 3: Test**
- [ ] Hook works correctly
- [ ] All state updates function
- [ ] Effects trigger properly
```

### Template: Extract Component
```markdown
## Refactoring: [Component Name]

**Current State:**
- Repeated JSX at lines: [list]
- Structure is [describe]

**Step 1: Identify props**
```typescript
interface ComponentNameProps {
  prop1: Type1;
  prop2: Type2;
  // ... derived from differences between occurrences
}
```

**Step 2: Create the component**
```tsx
const ComponentName = ({ prop1, prop2 }: ComponentNameProps) => (
  // Extracted JSX with props
);
```

**Step 3: Replace JSX**
```tsx
// Replace at each occurrence:
// OLD: [old JSX block]
// NEW: <ComponentName prop1={value1} prop2={value2} />
```

**Step 4: Test**
- [ ] Component renders correctly
- [ ] All props passed correctly
- [ ] Styling preserved
```

---

## Report Format 📄

### Summary Section
```markdown
# 🔍 Duplicate Code Analysis

**File:** `[filename]`
**Lines Analyzed:** [total]
**Scan Date:** [date/time]

## 📊 Summary

| Metric | Value |
|--------|-------|
| Duplicates Found | [count] |
| Total Duplicate Lines | [lines] |
| Potential Lines Saved | [lines] |
| Estimated Cleanup Time | [time] |

## 🎯 Severity Breakdown

- 🔴 **HIGH:** [count] - Extract immediately
- 🟡 **MEDIUM:** [count] - Extract when touching code
- 🟢 **LOW:** [count] - Nice to have
```

### Findings Section
```markdown
## 🔎 Detailed Findings

### DUP-001: [Descriptive Name] 🔴 HIGH

**Type:** EXACT | SIMILAR | STRUCTURAL
**Occurrences:** [count] at lines [list]
**Lines Affected:** [number]

**Code Preview:**
```typescript
// Lines 45-48
[code snippet]

// Lines 89-92 (duplicate)
[code snippet]
```

**Recommendation:** Extract to `[name]` function/hook/component
**Effort:** [TRIVIAL | EASY | MODERATE]
**Instructions:** [see refactoring template above]

---
```

### Action Plan Section
```markdown
## 🛠️ Action Plan

### ⚡ Quick Wins (< 5 min each)
1. [ ] [DUP-003] Create `MAX_ITEMS` constant
2. [ ] [DUP-007] Extract `formatDate` utility

### 📝 Short Tasks (10-30 min)
1. [ ] [DUP-001] Extract `useTableSort` hook
2. [ ] [DUP-004] Create `MetricCard` component

### 📅 Scheduled (1+ hours)
1. [ ] [DUP-002] Refactor form validation pattern

## 📈 Impact

After completing all refactorings:
- **Lines Removed:** ~[number]
- **Code Reduction:** [percentage]%
- **Maintainability:** Significantly improved
- **Testing:** Easier to unit test extracted code
```

---

## Common Patterns to Watch For 👀

### 1. Form Field Patterns
```tsx
// Often duplicated:
<div className="form-field">
  <Label>Field Name</Label>
  <Input value={value} onChange={handleChange} />
  {error && <span className="error">{error}</span>}
</div>
```

### 2. Loading/Error/Empty States
```tsx
// Often repeated:
if (loading) return <Spinner />;
if (error) return <ErrorMessage />;
if (!data.length) return <EmptyState />;
```

### 3. API Call Patterns
```typescript
// Often duplicated:
try {
  setLoading(true);
  const result = await apiCall();
  setData(result);
} catch (err) {
  setError(err.message);
} finally {
  setLoading(false);
}
```

### 4. Event Handlers
```typescript
// Often copy-pasted:
const handleFieldChange = (e) => {
  setFormData(prev => ({ ...prev, [field]: e.target.value }));
};
```

### 5. Conditional Rendering
```tsx
// Often repeated with slight variations:
{condition && (
  <div className="...">
    {/* similar structure */}
  </div>
)}
```

---

## Best Practices for Extraction 💡

### When to Extract to Same File
- Used only within this file
- Tightly coupled to file's logic
- Not suitable for reuse elsewhere

### When to Extract to Feature's utils/hooks
- Used across multiple components in same feature
- Contains feature-specific business logic
- Not generic enough for shared

### When to Extract to src/shared
- Generic utility (no business logic)
- Could be used by other features
- Pure function or generic hook
- Check `AVAILABLE_COMPONENTS_CATALOG.md` first!

---

## Integration with Other Commands 🔗

After running `/find-duplicate-code`:

1. **For cross-feature duplicates:** Run `/audit-component-duplication`
2. **For architecture review:** Run `/refactor-cleanup`
3. **For component candidates:** Run `/component-review`
4. **For design token issues:** Run `/design-token-check`

---

## Example Output

```markdown
# 🔍 Duplicate Code Analysis

**File:** `src/features/email-marketing/pages/CampaignsPage.tsx`
**Lines Analyzed:** 485
**Scan Date:** January 4, 2026

## 📊 Summary

| Metric | Value |
|--------|-------|
| Duplicates Found | 4 |
| Total Duplicate Lines | 67 |
| Potential Lines Saved | 52 |
| Estimated Cleanup Time | 25 minutes |

## 🎯 Severity Breakdown

- 🔴 **HIGH:** 1 - Extract immediately
- 🟡 **MEDIUM:** 2 - Extract when touching code  
- 🟢 **LOW:** 1 - Nice to have

---

## 🔎 Detailed Findings

### DUP-001: Stat Card Rendering 🔴 HIGH

**Type:** STRUCTURAL
**Occurrences:** 6 at lines 89, 103, 117, 131, 145, 159
**Lines Affected:** 42

**Code Preview:**
```tsx
// Lines 89-95
<Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleStatClick('all')}>
  <CardContent className="p-4">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">Total Campaigns</p>
        <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
      </div>
      <div className="p-3 rounded-full bg-ocean-100">
        <Mail className="h-6 w-6 text-ocean-600" />
      </div>
    </div>
  </CardContent>
</Card>
```

**Recommendation:** Extract to `StatCard` component
**Effort:** EASY (15 minutes)

---

### DUP-002: Campaign Status Badge Logic 🟡 MEDIUM

**Type:** SIMILAR
**Occurrences:** 2 at lines 234, 312
**Lines Affected:** 12

**Recommendation:** Extract to `getStatusBadgeProps` function
**Effort:** TRIVIAL (3 minutes)

---

## 🛠️ Action Plan

### ⚡ Quick Wins (< 5 min each)
1. [ ] [DUP-002] Extract `getStatusBadgeProps` utility

### 📝 Short Tasks (10-30 min)
1. [ ] [DUP-001] Create `StatCard` component (saves 42 lines)

## 📈 Impact

After completing all refactorings:
- **Lines Removed:** ~52
- **Code Reduction:** 10.7%
- **Maintainability:** Significantly improved
```

---

**Run this command on any page/file to get a focused duplication analysis with actionable refactoring steps.**





