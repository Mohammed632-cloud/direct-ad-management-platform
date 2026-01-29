---
name: fix-metric-cards
description: Fix metric cards in a module according to METRIC_CARDS_DESIGN_STANDARD.md
---

# 📊 Fix Metric Cards - Module-Level Metric Card Fixes

Audit and fix metric cards across an entire module to comply with the official design standard. This command searches all files in the specified module for metric card issues.

## Usage

```
/fix-metric-cards [path-to-module]
```

**Examples:**
- `/fix-metric-cards src/features/analytics/`
- `/fix-metric-cards src/features/subscription-management/`
- `/fix-metric-cards src/features/project-management/`

**Note:** This is a **module-level** command. It searches all files in the specified module directory for metric card implementations.

---

## 📋 Audit Checklist

### **PRIMARY REFERENCE:**
- `METRIC_CARDS_DESIGN_STANDARD.md` - Official metric card standards (MUST FOLLOW)
- `DESIGN_TOKENS_REFERENCE.md` - Design token reference
- `src/shared/components/ui/MetricCard.tsx` - Standard component

---

## 🔍 Step 1: Search Module for Metric Cards

Search the entire module directory for metric card patterns:
- Components named `MetricCard`, `MetricCards`, `DashboardMetrics`, etc.
- Grid layouts with 3-8 cards displaying metrics/KPIs
- Cards showing: title, large number value, optional subtitle
- Look for stat cards, KPI cards, dashboard cards
- Search all `.tsx`, `.ts`, `.jsx`, `.js` files in the module

**Module Search Strategy:**
1. List all files in the module directory recursively
2. Filter for React component files (`.tsx`, `.jsx`)
3. Search each file for metric card patterns
4. Collect all violations across the module

---

## ❌ Step 2: Check for Violations

### **CRITICAL VIOLATIONS:**

#### **1. Wrong Number of Cards (MUST BE 3-8)**
```tsx
❌ BAD - Too few or too many cards:
gridTemplateColumns: 'repeat(2, 1fr)'   // Only 2 cards (minimum is 3)
gridTemplateColumns: 'repeat(9, 1fr)'   // 9 cards (maximum is 8)

✅ GOOD - Between 3-8 cards:
gridTemplateColumns: 'repeat(3, 1fr)'   // 3 cards - OK
gridTemplateColumns: 'repeat(4, 1fr)'   // 4 cards - OK
gridTemplateColumns: 'repeat(5, 1fr)'   // 5 cards - OK
gridTemplateColumns: 'repeat(6, 1fr)'   // 6 cards - OK
gridTemplateColumns: 'repeat(7, 1fr)'   // 7 cards - OK
gridTemplateColumns: 'repeat(8, 1fr)'   // 8 cards - OK
```

#### **2. Icon Usage (FORBIDDEN)**
```tsx
❌ BAD - Main metric icons next to title:
<MetricCard icon={Package} title="Total Batches" />
<Mail className="h-8 w-8" />
<div><Icon /><p>Title</p></div>

✅ GOOD - No icon prop, only tooltip info icon:
<MetricCard title="Total Batches" tooltipDescription="..." />
// Info icon appears automatically in top-right
```

#### **3. Value Color (MUST BE FLUORESCENT 600-SHADE)**
```tsx
❌ BAD - Black, dark, or light colors:
color: 'var(--color-gray-900)'      // Too dark, not fluorescent
color: 'var(--color-ocean-800)'      // Too dark
color: '#000000'                      // Black - FORBIDDEN
color: 'var(--color-ocean-300)'      // Too light, not readable

✅ GOOD - Fluorescent 600-shades:
color: 'var(--color-ocean-600)'      // Fluorescent blue
color: 'var(--color-success-600)'    // Fluorescent green
color: 'var(--color-purple-600)'     // Fluorescent purple
color: 'var(--color-warning-600)'    // Fluorescent amber
```

#### **4. Title/Label Color (MUST BE BLACK/DARK GRAY)**
```tsx
❌ BAD - Ocean blue or light colors:
color: 'var(--label-color)'          // Ocean-600, too blue
color: 'var(--color-ocean-600)'      // Too blue
color: 'var(--color-gray-600)'       // Too light

✅ GOOD - Black/dark gray for readability:
color: 'var(--color-gray-900)'       // Dark gray/black
```

#### **5. Subtitle Presence (REQUIRED)**
```tsx
❌ BAD - No subtitle:
<MetricCard title="Revenue" value={1000} />

✅ GOOD - Includes descriptive subtitle:
<MetricCard 
  title="Monthly Revenue" 
  value={1000} 
  subtitle="from add-ons"
/>
```

#### **6. Number Alignment (MUST ALIGN ON SAME ROW)**
```tsx
❌ BAD - No alignment structure:
<p className="text-2xl">{value}</p>

✅ GOOD - Flex alignment for consistent row height:
<div style={{
  fontSize: 'var(--text-2xl)',
  fontWeight: 'var(--font-bold)',
  lineHeight: '1',
  minHeight: '36px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}}>
  {value}
</div>
```

#### **7. Grid Layout (MUST BE 3-8 COLUMNS WITH EVEN SIZING)**
```tsx
❌ BAD - Wrong grid setup:
gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))'  // Creates uneven widths
gridTemplateColumns: 'repeat(2, 1fr)'                        // Too few (min is 3)
gridTemplateColumns: 'repeat(9, 1fr)'                        // Too many (max is 8)
gap: 'var(--space-4)'                                        // Wrong spacing
gap: '16px'                                                  // Hardcoded (use token)
width: '200px'                                               // Fixed widths - FORBIDDEN

✅ GOOD - Flexible 3-8 columns with even sizing:
gridTemplateColumns: 'repeat(3, 1fr)'   // 3 cards - Wide (~33.33% each)
gridTemplateColumns: 'repeat(4, 1fr)'   // 4 cards - Spacious (~25% each)
gridTemplateColumns: 'repeat(5, 1fr)'   // 5 cards - Balanced (~20% each)
gridTemplateColumns: 'repeat(6, 1fr)'   // 6 cards - Compact (~16.67% each)
gridTemplateColumns: 'repeat(7, 1fr)'   // 7 cards - Dense (~14.29% each)
gridTemplateColumns: 'repeat(8, 1fr)'   // 8 cards - Maximum (~12.5% each)
gap: 'var(--space-3)'                   // Standard 12px uniform spacing

/* Cards automatically resize to fit evenly - no awkward gaps */
```

#### **8. Even Spacing Across Page (REQUIRED)**
```tsx
❌ BAD - Cards not evenly spaced (using center justification):
justifyItems: 'center'  // Centers cards but doesn't stretch them evenly
justifyItems: 'start'   // Left-aligns cards, uneven spacing

✅ GOOD - Cards stretch evenly across full width:
justifyItems: 'stretch'  // Cards fill grid cells evenly, creating uniform spacing
alignItems: 'stretch'    // Optional: ensures vertical stretch if needed

/* Cards will automatically resize to fill their grid cells evenly */
```

#### **9. Center Alignment (REQUIRED)**
```tsx
❌ BAD - Left-aligned or no alignment:
<div>
  <p>Title</p>
  <p>Value</p>
</div>

✅ GOOD - Center-aligned content:
<div className="flex flex-col items-center text-center">
  <p style={{ textAlign: 'center' }}>Title</p>
  <div style={{ textAlign: 'center' }}>Value</div>
</div>
```

### **OTHER VIOLATIONS:**

#### **10. Uneven Card Widths or Awkward Gaps**
```tsx
❌ BAD - Cards don't resize evenly:
gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'  // Creates uneven widths
width: '250px'                                                // Fixed width cards
minWidth: '200px'                                             // Constrains sizing

✅ GOOD - Cards resize evenly with uniform spacing:
gridTemplateColumns: 'repeat(5, 1fr)'   // Equal width, scales proportionally
gap: 'var(--space-3)'                   // Uniform 12px spacing
// No width constraints - cards adjust to fit container perfectly
```

#### **11. Using Custom Card Component Instead of Shared**
```tsx
❌ BAD - Custom implementations:
<Card><CardContent>...</CardContent></Card>
// Custom MetricCard in feature folder

✅ GOOD - Use shared component:
import { MetricCard } from '@/shared/components/ui/MetricCard'
```

#### **12. Hardcoded Values**
```tsx
❌ BAD:
fontSize: '24px'
padding: '16px'
color: '#2563eb'
gap: '12px'

✅ GOOD:
fontSize: 'var(--text-2xl)'
padding: 'var(--space-4)'
color: 'var(--color-blue-600)'
gap: 'var(--space-3)'
```

#### **13. Wrong Font Size**
```tsx
❌ BAD - Too large or too small:
fontSize: 'var(--text-3xl)'  // 30px - too large
fontSize: 'var(--text-xl)'   // 20px - too small

✅ GOOD - Standard size:
fontSize: 'var(--text-2xl)'  // 24px
```

---

## ✅ Step 3: Apply Fixes

For each file in the module containing metric cards:

1. **Read the file** containing metric cards
2. **Identify all metric card implementations**
3. **Check against all violations above**
4. **Replace with correct implementation** using `MetricCard` component
5. **Verify grid layout** uses proper columns and spacing
6. **Test the changes** (if possible)

### **Standard Fix Template:**

```tsx
// BEFORE (Typical violations):
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">  /* Responsive grid - WRONG */
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">Total Batches</p>
          <p className="text-2xl font-bold text-ocean-800">{batches.length}</p>
        </div>
        <Package className="h-8 w-8 text-ocean-500" />
      </div>
    </CardContent>
  </Card>
  {/* More cards... */}
</div>

// AFTER (Compliant implementation):
<div 
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',  // 3-8 cards: cards resize evenly
    gap: 'var(--space-3)',                  // Standard uniform spacing
    justifyItems: 'stretch',                // Cards fill grid cells evenly
    marginBottom: 'var(--space-6)'
  }}
>
  <MetricCard
    title="Total Batches"
    value={batches.length}
    format="number"
    color="blue"
    subtitle="created"
    tooltipDescription="Total number of batches created"
  />
  
  <MetricCard
    title="Total Labels"
    value={totalLabels}
    format="number"
    color="green"
    subtitle="across all batches"
    tooltipDescription="Total number of labels generated"
  />
  
  <MetricCard
    title="Active Templates"
    value={templates.length}
    format="number"
    color="green"
    subtitle="available"
    tooltipDescription="Number of available templates"
  />
  
  <MetricCard
    title="Success Rate"
    value={successRate}
    format="percentage"
    color="purple"
    subtitle="this month"
    tooltipDescription="Percentage of successful generations"
  />
</div>
```

### **Import Statement:**
```tsx
import { MetricCard } from '@/shared/components/ui/MetricCard'
```

---

## 📊 Step 4: Report Format

Provide a detailed report for the entire module:

### **Summary:**
```
📊 Metric Card Module Audit Report
━━━━━━━━━━━━━━━━━━━━━━━━
Module: src/features/analytics/
Files Scanned: 15
Files with Metric Cards: 4
Total Metric Cards Found: 12
Total Violations: 28
Status: ❌ NON-COMPLIANT
```

### **Files with Violations:**

```
📁 src/features/analytics/pages/DashboardPage.tsx
  Metric Cards: 6
  Violations: 12
  
  🔴 CRITICAL - Line 245-260
    Issue: Using main metric icons (Package, Mail, Settings)
    Current: <Package className="h-8 w-8" />
    Fix: Remove icon prop, use only tooltipDescription
  
  🔴 CRITICAL - Line 248
    Issue: Value color is black
    Current: color: 'var(--color-gray-900)'
    Fix: color: 'var(--color-ocean-600)'
  
  🟡 IMPORTANT - Line 242
    Issue: No subtitle provided
    Fix: Add subtitle="description here"
  
  🟡 IMPORTANT - Line 240
    Issue: Grid allows wrapping and creates uneven card widths
    Current: gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))'
    Fix: gridTemplateColumns: 'repeat(5, 1fr)'  // Cards resize evenly, no gaps

📁 src/features/analytics/components/RevenueMetrics.tsx
  Metric Cards: 4
  Violations: 8
  ...

📁 src/features/analytics/pages/ReportsPage.tsx
  Metric Cards: 2
  Violations: 6
  ...
```

### **Action Items:**
```
1. ✅ Import MetricCard from shared components in all 4 files
2. ✅ Replace all 12 custom metric cards with MetricCard component
3. ✅ Remove all icon props across module
4. ✅ Update value colors to fluorescent 600-shades
5. ✅ Add subtitles to all cards
6. ✅ Fix grid layouts to use repeat(3-8, 1fr)
7. ✅ Ensure center alignment in all cards
```

---

## 🎯 Success Criteria

A compliant metric card implementation must have:

- [ ] ✅ **Between 3-8 cards per row** (flexible based on content needs)
- [ ] ✅ **Cards resize evenly** - Using `1fr` units, no awkward gaps
- [ ] ✅ **Uniform spacing** - Always `var(--space-3)` (12px) between all cards
- [ ] ✅ **NO main metric icons** (only info icon for tooltips)
- [ ] ✅ **Title uses** `var(--color-gray-900)` (black/dark gray)
- [ ] ✅ **Value uses** fluorescent 600-shade color
- [ ] ✅ **Subtitle present** below value with `var(--color-gray-600)`
- [ ] ✅ **Center-aligned** content
- [ ] ✅ **Grid layout** uses `repeat(3-8, 1fr)` for even sizing
- [ ] ✅ **Gap** uses `var(--space-3)` (12px) - no hardcoded spacing
- [ ] ✅ **Even spacing** uses `justifyItems: 'stretch'` to fill grid cells evenly
- [ ] ✅ **Uses shared** `MetricCard` component from `@/shared/components/ui`
- [ ] ✅ **Value container** has `minHeight: 36px` and flex alignment
- [ ] ✅ **No hardcoded** colors, spacing, or font sizes
- [ ] ✅ **Tooltip** provided via `tooltipDescription` prop
- [ ] ✅ **No wrapping** - All cards stay on one row

---

## 🚀 Execution Steps

When this command is invoked:

1. **LIST** all files in the specified module directory recursively
2. **FILTER** for React component files (`.tsx`, `.jsx`)
3. **SEARCH** each file for metric card patterns
4. **COLLECT** all violations across the module
5. **AUDIT** against the checklist above
6. **IDENTIFY** all violations with file paths and line numbers
7. **GENERATE** detailed module-wide report with specific fixes
8. **ASK** user if they want automatic fixes applied
9. **APPLY** fixes if confirmed (replace code in all affected files)
10. **VERIFY** no linter errors introduced
11. **SUMMARIZE** changes made across the module

---

## 📚 Additional References

- **Design Standard:** `METRIC_CARDS_DESIGN_STANDARD.md` (AUTHORITATIVE)
- **Design Tokens:** `DESIGN_TOKENS_REFERENCE.md`
- **Shared Component:** `src/shared/components/ui/MetricCard.tsx`
- **Examples:** `src/features/subscription-management/pages/AddOnManagementPage.tsx`
- **Architecture:** `ENHANCED_MODULAR_ARCHITECTURE.md`
- **Rules:** `.cursorrules` (Metric card section)

---

**This is a MODULE-LEVEL command. It searches all files in the specified module directory.**
**Always follow METRIC_CARDS_DESIGN_STANDARD.md as the authoritative source.**
**Fix violations immediately with exact code replacements.**
**Provide actionable, implementable solutions.**


