---
name: design-token-check-page
description: Verify design token usage for a specific page and its components
---

# 🎨 Design Token Page Check

Audit design token compliance for a **single page** and all components it imports.

## Usage

```
/design-token-check-page [page-name-or-path]
```

**Examples:**
- `/design-token-check-page Import Wizard` - Check the Import Wizard page
- `/design-token-check-page Customer Details` - Check Customer Details page
- `/design-token-check-page src/features/data-import/pages/ImportWizardPage.tsx` - Direct path

## Execution Steps

### Step 1: Locate the Page File

Based on user input, find the page file:

**If page name provided:**
1. Search for matching page in `src/features/*/pages/`
2. Match patterns like:
   - "Import Wizard" → `ImportWizardPage.tsx`
   - "Customer Details" → `CustomerDetailsPage.tsx`
   - "Approval Queue" → `ApprovalQueuePage.tsx`

**If file path provided:**
- Use the exact path provided

### Step 2: Trace Component Dependencies

1. Read the page file
2. Find all local imports (components from same feature)
3. Build a component tree to check

**Example for Import Wizard:**
```
ImportWizardPage.tsx
└── ImportWizard.tsx
    ├── StepIndicator.tsx
    ├── DraftRecoveryPrompt.tsx
    └── steps/
        ├── ImportTypeSelectionStep.tsx
        ├── FileUploadStep.tsx
        ├── FilePreviewStep.tsx
        ├── FieldMappingStep.tsx
        ├── PreflightValidationStep.tsx
        ├── ErrorReviewStep.tsx
        ├── DataCorrectionStep.tsx
        ├── ValidationSummaryStep.tsx
        └── SubmitForApprovalStep.tsx
```

### Step 3: Run All Compliance Checks

For each file in the component tree, run ALL checks below:

---

## 🔍 CRITICAL VIOLATION CHECKS

### 1. Hardcoded Colors (CRITICAL)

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
color: 'rgba(255, 255, 255, 0.9)'

// ✅ Correct - Use Tailwind classes
className="text-ocean-600"
className="bg-ocean-50"

// ✅ Correct - CSS variables (for chart libraries)
fill="var(--color-ocean-800)"
```

### 2. Inline Styles (HIGH)

**Pattern:** `style={{`

```tsx
// ❌ FORBIDDEN - Inline styles for layout/colors
<div style={{ padding: '16px', color: '#075985' }}>
<CardTitle style={{ color: 'var(--color-ocean-800)' }}>

// ✅ CORRECT - TailwindCSS classes
<div className="p-4 text-ocean-800">
<CardTitle className="text-ocean-800">

// ⚠️ EXCEPTION - Chart library props (acceptable)
<Bar fill="var(--color-ocean-600)" />
<XAxis tick={{ fill: 'var(--color-ocean-700)' }} />
```

### 3. Pure Black (#000000) - FORBIDDEN

**Never use pure black in the application:**
```tsx
// ❌ FORBIDDEN
color: '#000000'
color: '#000'
color: 'rgb(0, 0, 0)'
className="text-black"

// ✅ CORRECT - Use ocean or gray tones
className="text-ocean-800"  // rgb(7, 89, 133)
className="text-gray-900"   // rgb(17, 24, 39)
className="text-gray-700"   // rgb(55, 65, 81)
```

---

## 📐 TYPOGRAPHY CHECKS

### Page Titles (`<h1>`, `<h2>`, `<h3>`, `<h4>`)

| Element | Required Classes |
|---------|------------------|
| `<h1>` | `text-2xl font-semibold text-ocean-800` |
| `<h2>` | `text-xl font-semibold text-ocean-800` |
| `<h3>` | `font-semibold text-ocean-800` or `font-medium text-ocean-800` |
| `<h4>` | `font-medium text-ocean-800` |

**Violations:**
```tsx
// ❌ Missing text-ocean-800
<h2 className="text-xl font-semibold">Title</h2>

// ❌ Wrong shade (must be 800, not 900)
<h1 className="text-2xl font-semibold text-ocean-900">Title</h1>

// ❌ Using gray instead of ocean
<h2 className="text-xl font-semibold text-gray-900">Title</h2>

// ✅ Correct
<h2 className="text-xl font-semibold text-ocean-800">Title</h2>
```

### Card Titles (`<CardTitle>`)

**Required:** `text-ocean-800` class

```tsx
// ❌ Missing class
<CardTitle>Status</CardTitle>

// ❌ Wrong shade  
<CardTitle className="text-ocean-900">Status</CardTitle>

// ❌ Dynamic but missing color
<CardTitle className="text-lg">Status</CardTitle>

// ✅ Correct
<CardTitle className="text-ocean-800">Status</CardTitle>
<CardTitle className="text-lg text-ocean-800">Status</CardTitle>
```

### Form Labels

**Required:** `text-ocean-600` for all form labels

```tsx
// ❌ Missing color
<Label>Name</Label>
<label>Email</label>

// ❌ Wrong color
<Label className="text-gray-700">Name</Label>

// ✅ Correct
<Label className="text-ocean-600">Name</Label>
```

### Font Sizes (No Hardcoded px)

**Forbidden patterns:**
```tsx
// ❌ Hardcoded font sizes
fontSize: '14px'
fontSize: '16px'
font-size: 12px

// ✅ Use Tailwind classes
className="text-xs"   // 12px
className="text-sm"   // 14px
className="text-base" // 16px
className="text-lg"   // 18px
className="text-xl"   // 20px
className="text-2xl"  // 24px
```

### Font Weights

```tsx
// ❌ Hardcoded weights
fontWeight: 500
fontWeight: '600'

// ✅ Use Tailwind classes
className="font-normal"    // 400
className="font-medium"    // 500
className="font-semibold"  // 600
className="font-bold"      // 700
```

---

## 📏 SPACING CHECKS

### Padding/Margin (No Hardcoded px)

**Forbidden patterns:**
```tsx
// ❌ Hardcoded spacing
padding: '16px'
margin: '24px'
padding: '8px 16px'
gap: '12px'

// ✅ Use Tailwind spacing classes
className="p-4"      // 16px (var(--space-4))
className="m-6"      // 24px (var(--space-6))
className="px-4 py-2" // 16px horizontal, 8px vertical
className="gap-3"    // 12px (var(--space-3))
```

### Spacing Scale Reference

| Token | Value | Tailwind |
|-------|-------|----------|
| `--space-1` | 4px | `p-1`, `m-1`, `gap-1` |
| `--space-2` | 8px | `p-2`, `m-2`, `gap-2` |
| `--space-3` | 12px | `p-3`, `m-3`, `gap-3` |
| `--space-4` | 16px | `p-4`, `m-4`, `gap-4` |
| `--space-5` | 20px | `p-5`, `m-5`, `gap-5` |
| `--space-6` | 24px | `p-6`, `m-6`, `gap-6` |
| `--space-8` | 32px | `p-8`, `m-8`, `gap-8` |

---

## 🎨 COLOR CHECKS

### Brand Colors (Ocean Theme)

**Primary brand colors MUST use design system tokens:**

| Use Case | Tailwind Class | CSS Variable |
|----------|----------------|--------------|
| Labels | `text-ocean-600` | `var(--color-ocean-600)` |
| Titles/Headings | `text-ocean-800` | `var(--color-ocean-800)` |
| Borders (active) | `border-ocean-600` | `var(--color-ocean-600)` |
| Backgrounds (light) | `bg-ocean-50` | `var(--color-ocean-50)` |
| Borders (light) | `border-ocean-200` | `var(--color-ocean-200)` |

### Semantic Colors

| State | Background | Border | Text |
|-------|------------|--------|------|
| Success | `bg-success-50` | `border-success-200` | `text-success-700/800` |
| Warning | `bg-warning-50` | `border-warning-200` | `text-warning-700/800` |
| Error | `bg-error-50` | `border-error-200` | `text-error-700/800` |
| Info | `bg-blue-50` | `border-blue-200` | `text-blue-800` |

### Non-Standard Colors (VIOLATIONS)

```tsx
// ❌ Non-design-system colors
className="bg-indigo-50"   // Use ocean or blue instead
className="text-slate-700" // Use gray instead
className="bg-green-600"   // Use success-600 instead
className="bg-red-500"     // Use error-500 instead

// ✅ Design system colors only
className="bg-ocean-50"
className="text-gray-700"
className="bg-success-600"
className="bg-error-500"
```

---

## 🔘 COMPONENT CHECKS

### Buttons

**Should use variants, not hardcoded colors:**

```tsx
// ❌ Hardcoded colors overriding variants
<Button className="bg-blue-500">Submit</Button>
<Button className="bg-indigo-600">Action</Button>

// ✅ Use standard variants
<Button>Primary</Button>
<Button variant="outline">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="ghost">Subtle</Button>

// ✅ Acceptable design system colors for special cases
<Button className="bg-success-600 hover:bg-success-700 text-white">Approve</Button>
<Button className="bg-ocean-600 hover:bg-ocean-700 text-white">Custom Primary</Button>
```

### Cards

**Should use standard backgrounds (50 shades):**

```tsx
// ❌ Wrong shade
<Card className="bg-blue-100">
<Card className="bg-ocean-100">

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

### Alerts

```tsx
// ✅ Correct Alert patterns
<Alert className="bg-blue-50 border-blue-200">
<Alert className="bg-success-50 border-success-200">
<Alert className="bg-warning-50 border-warning-200">
<Alert variant="destructive">  // Uses error colors
```

### Badges

```tsx
// ✅ Correct Badge patterns
<Badge>Default</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Error</Badge>
<Badge className="bg-success-100 text-success-800 border-success-200">Success</Badge>
<Badge className="bg-ocean-100 text-ocean-800 border-ocean-200">Info</Badge>
```

---

## 📊 CHART-SPECIFIC CHECKS (if applicable)

### Chart Titles

**Must use Ocean 800:**
```tsx
// ❌ Wrong shade or color
<CardTitle className="text-gray-900">Revenue Chart</CardTitle>

// ✅ Correct
<CardTitle className="text-ocean-800">Revenue Chart</CardTitle>
```

### Chart Data Colors

**Use fluorescent 500-600 range colors:**
```tsx
// ✅ Correct data colors
fill="var(--color-ocean-600)"    // Fluorescent blue
fill="var(--color-success-600)"  // Fluorescent green
fill="var(--color-error-600)"    // Fluorescent red
fill="var(--color-warning-600)"  // Fluorescent amber
fill="var(--color-purple-600)"   // Fluorescent purple
```

### No Colored Outlines on Chart Elements

```tsx
// ❌ FORBIDDEN - Colored borders/strokes
<Bar stroke="var(--color-ocean-800)" strokeWidth={1} />
<circle stroke="var(--color-success-700)" />
style={{ border: '1px solid var(--color-ocean-700)' }}

// ✅ Correct - No stroke or white stroke
<Bar fill="var(--color-ocean-600)" />  // No stroke
<circle stroke="var(--color-white)" /> // White stroke OK
<circle stroke="rgba(255, 255, 255, 0.3)" /> // Semi-transparent white OK
```

### Chart Backgrounds

```tsx
// ❌ FORBIDDEN backgrounds
backgroundColor: 'var(--color-gray-50)'
className="bg-gray-50"  // Inside chart container

// ✅ Correct - Pure white
className="bg-white"
backgroundColor: 'var(--color-white)'
```

### Space Efficiency (Charts)

```tsx
// ❌ Wasteful chart sizing
<Bar maxBarSize={200} />  // Too wide
<BarChart height={800} /> // Too tall
margin={{ top: 80, right: 100, left: 120, bottom: 80 }}  // Excessive

// ✅ Efficient sizing
<Bar maxBarSize={60} />   // ≤60px width
<BarChart height={350} /> // 250-450px height
margin={{ top: 20, right: 30, left: 50, bottom: 30 }}  // Compact
```

---

## 📱 FORM FIELD CHECKS

### Field Heights

**Standard heights (verify in CSS/className):**
- Regular forms: `h-10` (40px)
- Modal forms: `h-9` (36px)  
- Compact forms: `h-8` (32px)

### Input/Select Styling

```tsx
// ✅ Correct form field patterns
<Input className="h-10" />  // Regular height
<Select>
  <SelectTrigger className="h-10">
```

---

## Output Format

### Page Tree Header
```
═══════════════════════════════════════════════════════════
  🎨 PAGE AUDIT: Import Wizard
═══════════════════════════════════════════════════════════

📄 Page: src/features/data-import/pages/ImportWizardPage.tsx
📦 Components Found: 12

Component Tree:
├── ImportWizardPage.tsx ✓
├── ImportWizard.tsx ✓
│   ├── StepIndicator.tsx ✓
│   ├── DraftRecoveryPrompt.tsx ✓
│   └── steps/
│       ├── ImportTypeSelectionStep.tsx ✓
│       ├── FileUploadStep.tsx ⚠️ 1 issue
│       ├── FieldMappingStep.tsx ✓
│       └── ... (more steps)
```

### Violations Per Component
```
──────────────────────────────────────────────────────────
📄 FileUploadStep.tsx
──────────────────────────────────────────────────────────

🔴 CRITICAL | Line 328: Hardcoded color
   Current:  fill="#8884d8"
   Fix:      fill="var(--color-ocean-600)"

🟠 HIGH | Line 256: Inline style
   Current:  <div style={{ padding: '16px' }}>
   Fix:      <div className="p-4">

🟡 MEDIUM | Line 295: CardTitle missing text-ocean-800
   Current:  <CardTitle>Top Imports</CardTitle>
   Fix:      <CardTitle className="text-ocean-800">Top Imports</CardTitle>

🟢 LOW | Line 45: Label missing text-ocean-600
   Current:  <Label>Name</Label>
   Fix:      <Label className="text-ocean-600">Name</Label>
```

### Summary
```
═══════════════════════════════════════════════════════════
  📊 PAGE COMPLIANCE SCORE: 92% (11/12 components clean)
═══════════════════════════════════════════════════════════

✅ Clean Components: 11
⚠️ Components with Issues: 1
❌ Total Violations: 4

📋 Violation Breakdown:
   🔴 Critical (hardcoded colors): 1
   🟠 High (inline styles): 1
   🟡 Medium (component styling): 1
   🟢 Low (labels): 1

📋 Component Compliance:
   📄 Page Titles (h1-h4): 8/8 ✓
   🎴 Card Titles: 5/6 ⚠️
   🔘 Buttons: 15/15 ✓
   📦 Cards: 12/12 ✓
   🏷️ Labels: 10/11 ⚠️
   📏 Spacing: 100% ✓
   🎨 Colors: 98% ⚠️
```

---

## Component Standards Quick Reference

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
<Label className="text-ocean-600">Label Text</Label>
```

### Buttons
| Use Case | Code |
|----------|------|
| Primary | `<Button>` |
| Secondary | `<Button variant="outline">` |
| Danger | `<Button variant="destructive">` |
| Success | `<Button className="bg-success-600 hover:bg-success-700 text-white">` |

### Cards
| State | Classes |
|-------|---------|
| Default | `<Card>` |
| Info | `bg-blue-50 border-blue-200` |
| Success | `bg-success-50 border-success-200` |
| Warning | `bg-warning-50 border-warning-200` |
| Error | `bg-error-50 border-error-200` |
| Selected | `border-ocean-600 bg-ocean-50` |

### Spacing Scale
| Tailwind | Value | Usage |
|----------|-------|-------|
| `p-1`, `gap-1` | 4px | Tight spacing |
| `p-2`, `gap-2` | 8px | Small spacing |
| `p-3`, `gap-3` | 12px | Form gaps |
| `p-4`, `gap-4` | 16px | Standard spacing |
| `p-6`, `gap-6` | 24px | Section spacing |
| `p-8`, `gap-8` | 32px | Large spacing |

### Chart Colors
| Purpose | Color |
|---------|-------|
| Title | `text-ocean-800` |
| Primary data | `var(--color-ocean-600)` |
| Positive | `var(--color-success-600)` |
| Negative | `var(--color-error-600)` |
| Warning | `var(--color-warning-600)` |
| Axis text | `var(--color-ocean-700)` |
| Grid lines | `var(--color-gray-200)` |

---

## Common Page Names

| Page Name | File Path |
|-----------|-----------|
| Import Wizard | `data-import/pages/ImportWizardPage.tsx` |
| Approval Queue | `data-import/pages/ApprovalQueuePage.tsx` |
| Import Settings | `data-import/pages/ImportSettingsPage.tsx` |
| Customer List | `customers/pages/CustomerListPage.tsx` |
| Customer Details | `customers/pages/CustomerDetailsPage.tsx` |
| Invoice List | `invoices/pages/InvoiceListPage.tsx` |
| Order Details | `orders/pages/OrderDetailsPage.tsx` |
| Dashboard | `dashboard/pages/DashboardPage.tsx` |
| Subscription Portal | `subscription-portal/pages/PortalPage.tsx` |

---

## Severity Levels

| Level | Icon | Description | Action |
|-------|------|-------------|--------|
| 🔴 Critical | Hardcoded colors, black (#000) | Fix immediately |
| 🟠 High | Inline styles on containers | Fix before commit |
| 🟡 Medium | Component styling issues | Fix in current PR |
| 🟢 Low | Label colors, minor issues | Fix when possible |

---

**Use `/design-token-check-module` to audit an entire feature module instead.**
