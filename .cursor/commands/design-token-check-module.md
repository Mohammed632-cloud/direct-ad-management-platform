---
name: design-token-check-module
description: Verify design token usage across an entire feature module
---

# 🎨 Design Token Module Check

Audit design token compliance across an **entire feature module** (all files).

## Usage

```
/design-token-check-module [module-name]
```

**Examples:**
- `/design-token-check-module data-import` - Audit entire data import feature
- `/design-token-check-module subscription-portal` - Audit subscription portal
- `/design-token-check-module customers` - Audit customers feature

## Execution Steps

### Step 1: Identify Module

Map the provided name to the feature folder:

| Input | Module Path |
|-------|-------------|
| `data-import` | `src/features/data-import/` |
| `subscription-portal` | `src/features/subscription-portal/` |
| `classified-ads` | `src/features/classified-ads/` |
| `customers` | `src/features/customers/` |
| `invoices` | `src/features/invoices/` |
| `orders` | `src/features/orders/` |
| `products` | `src/features/products/` |
| `reports` | `src/features/reports/` |
| `dashboard` | `src/features/dashboard/` |
| `project-management` | `src/features/project-management/` |
| `opportunity` | `src/features/opportunity/` |

### Step 2: Scan All Files

Find all `.tsx` files in the module using glob pattern:
```
src/features/[module]/**/*.tsx
```

### Step 3: Run All Compliance Checks

For **every file** in the module, check for ALL violations below.

---

## 🔍 VIOLATION CATEGORIES

### 🔴 CRITICAL - Hardcoded Colors

**Patterns to find:**
```regex
#[0-9a-fA-F]{3,6}
rgb\(|rgba\(
```

**Violations:**
```tsx
// ❌ Hardcoded hex colors
color: '#075985'
fill="#0c4a6e"
backgroundColor: '#f0f9ff'

// ❌ RGB values
backgroundColor: 'rgb(7, 89, 133)'
border: '1px solid rgb(229, 231, 235)'

// ✅ Correct - Tailwind classes
className="text-ocean-600"
className="bg-ocean-50"
className="border-gray-200"

// ✅ Correct - CSS variables (for chart libraries)
fill="var(--color-ocean-800)"
stroke="var(--color-gray-200)"
```

### 🔴 CRITICAL - Pure Black (#000000)

**FORBIDDEN in the entire application:**
```tsx
// ❌ NEVER use pure black
color: '#000000'
color: '#000'
color: 'rgb(0, 0, 0)'
className="text-black"
fill="#000000"

// ✅ Use ocean or gray tones instead
className="text-ocean-800"  // rgb(7, 89, 133)
className="text-gray-900"   // rgb(17, 24, 39)
fill="var(--color-ocean-800)"
```

### 🟠 HIGH - Inline Styles

**Pattern:** `style={{`

**Violations:**
```tsx
// ❌ Inline styles for layout/colors
<div style={{ padding: '16px' }}>
<div style={{ backgroundColor: 'white' }}>
<CardTitle style={{ color: 'var(--color-ocean-800)' }}>

// ✅ Use Tailwind classes
<div className="p-4">
<div className="bg-white">
<CardTitle className="text-ocean-800">

// ⚠️ EXCEPTION - Chart library props (acceptable)
<Bar fill="var(--color-ocean-600)" />
<XAxis tick={{ fill: 'var(--color-ocean-700)' }} />
```

### 🟡 MEDIUM - Hardcoded Spacing

**Patterns:**
```tsx
// ❌ Hardcoded px values
padding: '16px'
margin: '24px'
gap: '12px'
fontSize: '14px'
fontWeight: 500

// ✅ Tailwind classes
className="p-4"      // 16px
className="m-6"      // 24px
className="gap-3"    // 12px
className="text-sm"  // 14px
className="font-medium" // 500
```

### 🟢 LOW - Label Colors

**All form labels must use ocean-600:**
```tsx
// ❌ Missing color
<label>Name</label>
<Label>Email</Label>

// ❌ Wrong color
<Label className="text-gray-700">Name</Label>

// ✅ Correct
<Label className="text-ocean-600">Name</Label>
```

---

## 📐 TYPOGRAPHY CHECKS

### Page Titles (`<h1>`, `<h2>`, `<h3>`, `<h4>`)

| Element | Required Classes |
|---------|------------------|
| `<h1>` | `text-2xl font-semibold text-ocean-800` |
| `<h2>` | `text-xl font-semibold text-ocean-800` |
| `<h3>` | `font-semibold text-ocean-800` |
| `<h4>` | `font-medium text-ocean-800` |

**Check for:**
- Missing `text-ocean-800`
- Wrong shade (e.g., `text-ocean-900`, `text-gray-900`)
- No className at all

### Card Titles (`<CardTitle>`)

**Required:** `className` containing `text-ocean-800`

```tsx
// ❌ Missing
<CardTitle>Status</CardTitle>

// ❌ Wrong shade
<CardTitle className="text-ocean-900">Status</CardTitle>

// ❌ Using gray
<CardTitle className="text-gray-900">Status</CardTitle>

// ✅ Correct
<CardTitle className="text-ocean-800">Status</CardTitle>
<CardTitle className="text-lg text-ocean-800">Status</CardTitle>
```

### Font Sizes

**Use Tailwind typography classes:**

| Class | Size | Usage |
|-------|------|-------|
| `text-xs` | 12px | Helper text, metadata |
| `text-sm` | 14px | Standard UI text |
| `text-base` | 16px | Body text |
| `text-lg` | 18px | Large text, section headers |
| `text-xl` | 20px | Extra large |
| `text-2xl` | 24px | Headings |
| `text-3xl` | 30px | Large headings |

### Font Weights

| Class | Weight | Usage |
|-------|--------|-------|
| `font-normal` | 400 | Regular text |
| `font-medium` | 500 | Labels, emphasis |
| `font-semibold` | 600 | Headings, strong emphasis |
| `font-bold` | 700 | Bold text |

---

## 🎨 COLOR SYSTEM CHECKS

### Allowed Color Palettes

Only these color prefixes are allowed in the design system:

| Palette | Tailwind Prefix | Usage |
|---------|-----------------|-------|
| **Ocean** | `ocean-*` | Brand, primary actions, headings |
| **Gray** | `gray-*` | Neutral, borders, secondary text |
| **Success** | `success-*` | Positive states, confirmations |
| **Warning** | `warning-*` | Caution states, alerts |
| **Error** | `error-*` | Error states, destructive actions |
| **Blue** | `blue-*` | Info states |
| **Purple** | `purple-*` | Data visualization |
| **Amber** | `amber-*` | Warning emphasis |

### Non-Standard Colors (VIOLATIONS)

```tsx
// ❌ Non-design-system colors
className="bg-indigo-50"   // Use ocean or blue
className="text-slate-700" // Use gray
className="bg-green-600"   // Use success-600
className="bg-red-500"     // Use error-500
className="text-cyan-600"  // Use ocean-600
className="bg-emerald-50"  // Use success-50
className="text-rose-700"  // Use error-700

// ✅ Design system colors only
className="bg-ocean-50"
className="text-gray-700"
className="bg-success-600"
className="bg-error-500"
```

### Shade Usage Rules

| Shade | Background | Border | Text |
|-------|------------|--------|------|
| 50 | ✅ Cards, alerts | ❌ | ❌ |
| 100 | ✅ Hover states | ❌ | ❌ |
| 200 | ❌ | ✅ Default borders | ❌ |
| 300 | ❌ | ✅ Hover borders | ❌ |
| 500 | ✅ Buttons | ❌ | ❌ |
| 600 | ✅ Primary buttons | ✅ Active borders | ✅ Labels, links |
| 700 | ✅ Hover states | ❌ | ✅ Secondary text |
| 800 | ❌ | ❌ | ✅ Headings, titles |
| 900 | ❌ | ❌ | ✅ Body text (gray only) |

---

## 📏 SPACING CHECKS

### Spacing Scale

| Token | Value | Tailwind |
|-------|-------|----------|
| `--space-1` | 4px | `p-1`, `m-1`, `gap-1` |
| `--space-2` | 8px | `p-2`, `m-2`, `gap-2` |
| `--space-3` | 12px | `p-3`, `m-3`, `gap-3` |
| `--space-4` | 16px | `p-4`, `m-4`, `gap-4` |
| `--space-5` | 20px | `p-5`, `m-5`, `gap-5` |
| `--space-6` | 24px | `p-6`, `m-6`, `gap-6` |
| `--space-8` | 32px | `p-8`, `m-8`, `gap-8` |
| `--space-10` | 40px | `p-10`, `m-10`, `gap-10` |
| `--space-12` | 48px | `p-12`, `m-12`, `gap-12` |

### Form Field Heights

| Context | Height | Tailwind |
|---------|--------|----------|
| Regular forms | 40px | `h-10` |
| Modal forms | 36px | `h-9` |
| Compact forms | 32px | `h-8` |

---

## 🔘 COMPONENT CHECKS

### Buttons (`<Button>`)

```tsx
// ❌ Hardcoded colors overriding variants
<Button className="bg-blue-500">Submit</Button>
<Button className="bg-indigo-600">Action</Button>

// ✅ Use standard variants
<Button>Primary</Button>
<Button variant="outline">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost">Subtle</Button>

// ✅ Acceptable design system colors
<Button className="bg-success-600 hover:bg-success-700 text-white">Approve</Button>
<Button className="bg-error-600 hover:bg-error-700 text-white">Reject</Button>
```

### Cards (`<Card>`)

```tsx
// ❌ Wrong shade (use 50, not 100)
<Card className="bg-blue-100">

// ❌ Non-standard colors
<Card className="bg-indigo-50">
<Card className="bg-slate-50">

// ✅ Correct patterns
<Card>  // Default white
<Card className="bg-blue-50 border-blue-200">
<Card className="bg-success-50 border-success-200">
<Card className="bg-warning-50 border-warning-200">
<Card className="bg-error-50 border-error-200">
<Card className="bg-ocean-50 border-ocean-200">
```

### Alerts (`<Alert>`)

```tsx
// ✅ Correct Alert patterns
<Alert className="bg-blue-50 border-blue-200">
<Alert className="bg-success-50 border-success-200">
<Alert className="bg-warning-50 border-warning-200">
<Alert variant="destructive">  // Uses error colors
```

### Badges (`<Badge>`)

```tsx
// ✅ Correct Badge patterns
<Badge>Default</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Error</Badge>
<Badge className="bg-success-100 text-success-800 border-success-200">Success</Badge>
<Badge className="bg-warning-100 text-warning-800 border-warning-200">Warning</Badge>
```

---

## 📊 CHART-SPECIFIC CHECKS

### Chart Titles (REQUIRED)

```tsx
// ✅ ALL chart titles must use Ocean 800
<CardTitle className="text-ocean-800 text-lg font-semibold">
  Monthly Revenue
</CardTitle>
```

### Data Visualization Colors

**Use fluorescent 500-600 range:**
```tsx
// ✅ Correct chart colors
fill="var(--color-ocean-600)"    // Primary data
fill="var(--color-success-600)"  // Positive metrics
fill="var(--color-error-600)"    // Negative metrics
fill="var(--color-warning-600)"  // Caution metrics
fill="var(--color-purple-600)"   // Secondary data
```

### Semantic Color Usage (Charts)

| Meaning | Color | Example |
|---------|-------|---------|
| Positive/Good | Success 600 | Revenue growth, completed tasks |
| Negative/Bad | Error 600 | Losses, overdue items |
| Warning/Caution | Warning 600 | Approaching threshold |
| Neutral/Info | Ocean 600 | General data |

### No Colored Outlines

```tsx
// ❌ FORBIDDEN - Colored strokes/borders on chart elements
<Bar stroke="var(--color-ocean-800)" strokeWidth={1} />
<circle stroke="var(--color-success-700)" strokeWidth="2" />

// ✅ Correct - No stroke or white stroke only
<Bar fill="var(--color-ocean-600)" radius={[6, 6, 0, 0]} />
<circle fill="var(--color-success-600)" stroke="var(--color-white)" />
```

### Chart Space Efficiency

| Element | Constraint |
|---------|------------|
| Bar width | ≤ 60px maximum |
| Chart height | 250-450px (not 600px+) |
| Margins | 20-50px (not 80-120px) |
| Bar gaps | 4-8px |

```tsx
// ❌ Wasteful
<Bar maxBarSize={200} />
<BarChart height={800} margin={{ top: 80, right: 100 }} />

// ✅ Efficient
<Bar maxBarSize={60} />
<BarChart height={350} margin={{ top: 20, right: 30 }} />
```

### Chart Backgrounds

```tsx
// ❌ FORBIDDEN - Non-white backgrounds
<Card className="bg-gray-50">  // Inside chart container

// ✅ Correct - Pure white
<Card className="bg-white">
```

---

## Output Format

### Module Summary Header
```
═══════════════════════════════════════════════════════════
  🎨 MODULE AUDIT: data-import
═══════════════════════════════════════════════════════════

📁 Path: src/features/data-import/
📄 Files Scanned: 47
```

### Violation Summary
```
❌ Total Violations: 12
   🔴 Critical (hardcoded colors): 2
   🔴 Critical (pure black): 0
   🟠 High (inline styles): 5
   🟡 Medium (spacing/typography): 3
   🟢 Low (labels): 2

📋 Component Compliance:
   📄 Page Titles (h1-h4): 15/18 compliant (83%)
   🎴 Card Titles: 22/25 compliant (88%)
   🔘 Buttons: 45/45 compliant (100%) ✓
   📦 Cards: 30/32 compliant (94%)
   🏷️ Labels: 28/30 compliant (93%)
   📊 Charts: 8/8 compliant (100%) ✓
```

### File-by-File Breakdown
```
──────────────────────────────────────────────────────────
📁 pages/
──────────────────────────────────────────────────────────
✓ ImportWizardPage.tsx - Clean
✓ ApprovalQueuePage.tsx - Clean
⚠️ ImportSettingsPage.tsx - 2 issues

──────────────────────────────────────────────────────────
📁 components/wizard/
──────────────────────────────────────────────────────────
✓ ImportWizard.tsx - Clean
✓ StepIndicator.tsx - Clean
⚠️ DraftRecoveryPrompt.tsx - 1 issue

──────────────────────────────────────────────────────────
📁 components/wizard/steps/
──────────────────────────────────────────────────────────
✓ ImportTypeSelectionStep.tsx - Clean
⚠️ FileUploadStep.tsx - 1 issue
✓ FieldMappingStep.tsx - Clean
...
```

### Detailed Violations
```
──────────────────────────────────────────────────────────
📄 components/analytics/ImportAnalyticsDashboard.tsx
──────────────────────────────────────────────────────────

🔴 CRITICAL | Line 274: Hardcoded color
   Current:  fill="#8884d8"
   Fix:      fill="var(--color-ocean-600)"

🟠 HIGH | Line 256: Inline style on CardTitle
   Current:  <CardTitle style={{ color: 'var(--color-ocean-800)' }}>
   Fix:      <CardTitle className="text-ocean-800">

🟡 MEDIUM | Line 295: CardTitle missing text-ocean-800
   Current:  <CardTitle>Top Imports</CardTitle>
   Fix:      <CardTitle className="text-ocean-800">Top Imports</CardTitle>

🟢 LOW | Line 45: Label missing text-ocean-600
   Current:  <Label>Name</Label>
   Fix:      <Label className="text-ocean-600">Name</Label>
```

### Summary Footer
```
═══════════════════════════════════════════════════════════
  📊 MODULE COMPLIANCE SCORE: 87% (41/47 files clean)
═══════════════════════════════════════════════════════════

✅ Clean Files: 41
⚠️ Files with Issues: 6
❌ Total Violations: 12

🔧 Auto-fixable: 10 violations
📋 Manual Review: 2 violations

Next Steps:
1. Fix 🔴 Critical issues first (hardcoded colors, pure black)
2. Fix 🟠 High issues (inline styles)
3. Fix 🟡 Medium issues (component styling)
4. Fix 🟢 Low issues (labels)
5. Re-run /design-token-check-module [module-name]
6. Commit when score reaches 100%
```

---

## Quick Reference

### Page Titles
| Element | Classes |
|---------|---------|
| `<h1>` | `text-2xl font-semibold text-ocean-800` |
| `<h2>` | `text-xl font-semibold text-ocean-800` |
| `<h3>` | `font-semibold text-ocean-800` |
| `<h4>` | `font-medium text-ocean-800` |

### Card Titles
```tsx
<CardTitle className="text-ocean-800">Title</CardTitle>
```

### Form Labels
```tsx
<Label className="text-ocean-600">Label</Label>
```

### Button Variants
| Use Case | Code |
|----------|------|
| Primary | `<Button>` |
| Secondary | `<Button variant="outline">` |
| Danger | `<Button variant="destructive">` |
| Subtle | `<Button variant="ghost">` |

### Card Backgrounds
| State | Classes |
|-------|---------|
| Default | `<Card>` |
| Info | `bg-blue-50 border-blue-200` |
| Success | `bg-success-50 border-success-200` |
| Warning | `bg-warning-50 border-warning-200` |
| Error | `bg-error-50 border-error-200` |
| Selected | `border-ocean-600 bg-ocean-50` |

### Spacing Scale
| Tailwind | Value |
|----------|-------|
| `p-1`, `gap-1` | 4px |
| `p-2`, `gap-2` | 8px |
| `p-3`, `gap-3` | 12px |
| `p-4`, `gap-4` | 16px |
| `p-6`, `gap-6` | 24px |
| `p-8`, `gap-8` | 32px |

### Chart Colors
| Purpose | CSS Variable |
|---------|--------------|
| Title | `text-ocean-800` |
| Primary data | `var(--color-ocean-600)` |
| Positive | `var(--color-success-600)` |
| Negative | `var(--color-error-600)` |
| Warning | `var(--color-warning-600)` |
| Axis text | `var(--color-ocean-700)` |
| Grid | `var(--color-gray-200)` |

---

## Severity Levels

| Level | Icon | Description | Action |
|-------|------|-------------|--------|
| 🔴 Critical | Hardcoded colors, black (#000) | Fix immediately |
| 🟠 High | Inline styles on containers | Fix before commit |
| 🟡 Medium | Component styling issues | Fix in current PR |
| 🟢 Low | Label colors, minor issues | Fix when possible |

---

## Available Modules

| Module | Path | Description |
|--------|------|-------------|
| `data-import` | `src/features/data-import/` | Import wizard, approval queue |
| `subscription-portal` | `src/features/subscription-portal/` | Customer subscription management |
| `classified-ads` | `src/features/classified-ads/` | Classified advertising |
| `project-management` | `src/features/project-management/` | Project tracking |
| `customers` | `src/features/customers/` | Customer management |
| `invoices` | `src/features/invoices/` | Invoice management |
| `orders` | `src/features/orders/` | Order management |
| `products` | `src/features/products/` | Product catalog |
| `reports` | `src/features/reports/` | Reporting & analytics |
| `dashboard` | `src/features/dashboard/` | Main dashboard |
| `opportunity` | `src/features/opportunity/` | Opportunity reports |

---

**Use `/design-token-check-page` to audit a single page and its components instead.**
