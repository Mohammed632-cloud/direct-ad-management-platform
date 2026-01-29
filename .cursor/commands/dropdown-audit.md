# Dropdown Audit & Fix Command

## Command: @dropdown-audit

**Purpose:** Audit and automatically fix dropdown/select component issues in selected files, directories, or modules.

---

## Usage

### Audit Single File
```
@dropdown-audit path/to/ComponentWithDropdown.tsx
```

### Audit Directory/Module
```
@dropdown-audit src/features/opportunity/
```

### Audit Multiple Files
```
@dropdown-audit src/features/opportunity/components/OpportunityFilterBar.tsx src/features/billing-reports/components/BillingReportFilters.tsx
```

### Audit All Filter Bars
```
@dropdown-audit --pattern "*FilterBar.tsx"
```

---

## What It Does

### Phase 1: Detection
Scans for dropdown/select components:
- `SimpleMultiSelect`
- `SimpleSelect`
- `FloatingLabelSelect`
- `FloatingSelect`
- `PowerMultiselect`
- Radix UI `Select` components
- Custom dropdown implementations

### Phase 2: Issue Detection
Checks for **13 common issues**:

#### Width & Scrolling Issues
1. ❌ Trigger width too narrow (< 140px for filters, < 180px for forms)
2. ❌ Dropdown width too narrow (< 240px)
3. ❌ No max-width (can grow excessively)
4. ❌ Horizontal scrolling possible
5. ❌ Fixed max-height too restrictive

#### Z-Index & Positioning Issues
6. ❌ Z-index too low (< 9999)
7. ❌ Using `absolute` instead of `fixed` positioning
8. ❌ Not using portal rendering
9. ❌ Parent has stacking context issues (transform, filter, opacity)

#### Text & Layout Issues
10. ❌ Text wrapping (missing `whitespace-nowrap`)
11. ❌ Hardcoded colors/spacing (not using design tokens)
12. ❌ Missing ARIA attributes

#### Performance Issues
13. ❌ No search/filter for 10+ options
14. ❌ No virtualization for 100+ options

### Phase 3: Automatic Fixes

**What Gets Fixed Automatically:**

#### Width Issues ✅ Auto-Fixed
```tsx
// BEFORE
<button className="min-w-[100px]">

// AFTER
<button className="min-w-[140px]">  // Filter variant

// BEFORE
<div style={{ width: 180, minWidth: 160 }}>

// AFTER  
<div style={{ 
  minWidth: 240, 
  maxWidth: 400,
  width: 'auto'
}}>
```

#### Scrolling Prevention ✅ Auto-Fixed
```tsx
// BEFORE
<span className="truncate">{text}</span>

// AFTER
<span className="whitespace-nowrap">{text}</span>

// BEFORE
<div className="max-h-80">

// AFTER
<div style={{ maxHeight: calculateMaxHeight() }}>
```

#### Z-Index Issues ✅ Auto-Fixed
```tsx
// BEFORE
<div className="absolute z-50">

// AFTER
<div className="fixed z-[9999]">

// BEFORE
style={{ zIndex: 50 }}

// AFTER
style={{ zIndex: 9999 }}
```

#### Portal Implementation ✅ Auto-Fixed
```tsx
// BEFORE (no portal)
<div className="dropdown">

// AFTER
{createPortal(
  <div className="dropdown fixed z-[9999]">,
  document.body
)}
```

#### Text Wrapping ✅ Auto-Fixed
```tsx
// BEFORE
<span className="truncate">

// AFTER
<span className="whitespace-nowrap">

// BEFORE
<option>Long text</option>

// AFTER
<option className="whitespace-nowrap">Long text</option>
```

#### Design Tokens ✅ Auto-Fixed
```tsx
// BEFORE
style={{ color: '#075985' }}

// AFTER
style={{ color: 'var(--color-ocean-600)' }}

// BEFORE
className="border-gray-300"

// AFTER
style={{ borderColor: 'var(--color-gray-300)' }}
```

### Phase 4: Manual Review Items

**What Requires Manual Review:**

1. **Complex positioning logic** - Custom calculations
2. **Parent stacking contexts** - Need to check ancestor elements
3. **Search/filter implementation** - Architecture decision
4. **Virtualization** - Performance optimization for large lists
5. **ARIA attributes** - Context-specific requirements
6. **Keyboard navigation** - Custom key handlers

---

## Output Report

### Summary Report
```
🔍 DROPDOWN AUDIT REPORT
=======================

📁 Files Scanned: 5
🔽 Dropdowns Found: 12

🐛 ISSUES DETECTED: 24
  ❌ Width Issues: 8
  ❌ Z-Index Issues: 4
  ❌ Scrolling Issues: 6
  ❌ Text Wrapping: 4
  ❌ Design Tokens: 2

✅ AUTO-FIXED: 18
  ✅ Width corrections: 6
  ✅ Z-index updates: 4
  ✅ Scrolling fixes: 4
  ✅ Text wrapping fixes: 4

⚠️  MANUAL REVIEW NEEDED: 6
  ⚠️  Parent stacking contexts: 2
  ⚠️  Search implementation: 2
  ⚠️  ARIA attributes: 2
```

### Detailed Report
```
📄 src/features/opportunity/components/OpportunityFilterBar.tsx
  Line 112: SimpleMultiSelect - Product filter
    ❌ Trigger width: 100px → Fixed to 140px ✅
    ❌ Dropdown width: 180px → Fixed to 240px ✅
    ❌ Missing whitespace-nowrap → Fixed ✅
    ⚠️  12 options without search - Consider adding filter
    
  Line 145: SimpleMultiSelect - Business Unit filter
    ❌ Z-index: 50 → Fixed to 9999 ✅
    ❌ Position: absolute → Fixed to fixed ✅
    ⚠️  Parent div has opacity: 0.95 - Creates stacking context
```

---

## Command Options

### Dry Run (No Changes)
```
@dropdown-audit --dry-run src/features/opportunity/
```
Shows what would be fixed without making changes.

### Fix Specific Issues Only
```
@dropdown-audit --fix=width,zindex src/features/
```

Available fix types:
- `width` - Width and sizing issues
- `zindex` - Z-index and positioning
- `scrolling` - Scrolling prevention
- `wrapping` - Text wrapping fixes
- `tokens` - Design token replacements
- `all` - All auto-fixable issues (default)

### Report Only (No Fixes)
```
@dropdown-audit --report-only src/features/
```
Generates detailed report without making changes.

### Include/Exclude Patterns
```
@dropdown-audit --include="*FilterBar.tsx" src/features/
@dropdown-audit --exclude="*.test.tsx" src/features/
```

### Output Format
```
@dropdown-audit --format=json src/features/ > audit-report.json
@dropdown-audit --format=markdown src/features/ > AUDIT_REPORT.md
@dropdown-audit --format=console src/features/  # Default
```

---

## Examples

### Example 1: Audit Opportunity Reports Module
```
@dropdown-audit src/features/opportunity/
```

**Output:**
```
🔍 Auditing: src/features/opportunity/
📁 Files: 8 TypeScript files
🔽 Dropdowns: 15 found

✅ Fixed 12 issues automatically
⚠️  3 issues need manual review

📊 See detailed report below...
```

### Example 2: Audit and Fix Only Width Issues
```
@dropdown-audit --fix=width src/features/billing-reports/
```

### Example 3: Dry Run on Filter Bars
```
@dropdown-audit --dry-run --pattern="*FilterBar.tsx" src/features/
```

### Example 4: Full Audit with JSON Report
```
@dropdown-audit --format=json src/features/ > dropdown-audit-results.json
```

---

## Integration with Standards

This command enforces rules from:
- `DROPDOWN_DESIGN_STANDARDS.md` - Complete standards reference
- `DESIGN_TOKENS_REFERENCE.md` - Design token validation

All fixes comply with:
- ✅ Width requirements (140px trigger, 240px dropdown minimum)
- ✅ No scrolling (horizontal or vertical)
- ✅ Z-index standards (9999+)
- ✅ Fixed positioning with portals
- ✅ No text wrapping
- ✅ Design token usage

---

## Running the Audit

### In Cursor
1. Open command palette (Ctrl/Cmd + Shift + P)
2. Type `@dropdown-audit`
3. Provide file/directory path
4. Review report
5. Accept auto-fixes or review manually

### Via Terminal (Alternative)
```bash
npm run dropdown-audit src/features/opportunity/
npm run dropdown-audit:fix src/features/billing-reports/
npm run dropdown-audit:report src/features/
```

---

## What Gets Created

After running audit with fixes:

### 1. Modified Files
Original files with auto-fixes applied

### 2. Backup Files
`.backup` files created before modifications
```
OpportunityFilterBar.tsx.backup
```

### 3. Audit Report
```
DROPDOWN_AUDIT_REPORT_[timestamp].md
```

### 4. Manual Review Checklist
```
DROPDOWN_MANUAL_REVIEW_[timestamp].md
```

---

## Safety Features

### Backup Before Modify
All files are backed up before changes:
```
Original: ComponentName.tsx
Backup:   ComponentName.tsx.backup-[timestamp]
```

### Validation After Fix
Runs TypeScript and linter checks:
```
✅ TypeScript compilation: PASSED
✅ ESLint validation: PASSED
⚠️  2 warnings (existing issues)
```

### Rollback Option
```
@dropdown-audit --rollback [timestamp]
```
Restores from backup files.

---

## Best Practices

### When to Use

**✅ Good Times to Audit:**
- After updating dropdown standards
- Before major releases
- When users report dropdown issues
- Monthly maintenance audits
- After adding new features with dropdowns

**⚠️ Be Careful When:**
- In production branches (use feature branch)
- Files with pending changes (commit first)
- Complex custom dropdowns (may need manual fixes)

### Recommended Workflow

1. **Commit current changes**
   ```bash
   git add .
   git commit -m "WIP: Before dropdown audit"
   ```

2. **Run audit in dry-run mode**
   ```
   @dropdown-audit --dry-run src/features/opportunity/
   ```

3. **Review what will be fixed**
   - Check the preview
   - Verify auto-fixes are appropriate

4. **Run actual audit**
   ```
   @dropdown-audit src/features/opportunity/
   ```

5. **Review changes**
   ```bash
   git diff
   ```

6. **Test the changes**
   - Run the app
   - Test affected dropdowns
   - Check for visual regressions

7. **Address manual review items**
   - Check `DROPDOWN_MANUAL_REVIEW_*.md`
   - Fix items that couldn't be auto-fixed

8. **Commit fixes**
   ```bash
   git add .
   git commit -m "fix: dropdown audit fixes for opportunity module"
   ```

---

## Troubleshooting

### Issue: Too Many Changes
**Solution:** Use `--fix` option to target specific issues
```
@dropdown-audit --fix=zindex src/features/
```

### Issue: False Positives
**Solution:** Add exclusions
```
@dropdown-audit --exclude="*Custom*.tsx" src/features/
```

### Issue: Need to Undo Changes
**Solution:** Use rollback
```
@dropdown-audit --rollback [timestamp]
```
Or use git:
```bash
git checkout -- .
```

### Issue: TypeScript Errors After Fix
**Solution:** Some fixes may expose existing issues
1. Check the error messages
2. Fix related issues
3. Ensure imports are correct

---

## Advanced Usage

### Custom Configuration
Create `.dropdownauditrc.json`:
```json
{
  "minTriggerWidth": {
    "filter": 140,
    "form": 180
  },
  "minDropdownWidth": 240,
  "maxDropdownWidth": 400,
  "minZIndex": 9999,
  "autoFix": {
    "width": true,
    "zindex": true,
    "scrolling": true,
    "wrapping": true,
    "tokens": true
  },
  "exclude": [
    "**/*.test.tsx",
    "**/*.stories.tsx",
    "**/node_modules/**"
  ]
}
```

### CI/CD Integration
Add to your pipeline:
```yaml
# .github/workflows/dropdown-audit.yml
name: Dropdown Audit
on: [pull_request]
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm run dropdown-audit:check
      # Fails if issues found
```

---

## Related Commands

- `@component-review` - General component review
- `@design-token-check` - Design token validation
- `@accessibility-audit` - Accessibility audit
- `@pre-flight-check` - Pre-deployment check

---

## Support

For issues or questions:
1. Check `DROPDOWN_DESIGN_STANDARDS.md` for standards
2. Review `DROPDOWN_TROUBLESHOOTING_GUIDE.md`
3. Ask in team channel with audit report

---

**Status:** ✅ Ready to Use  
**Last Updated:** November 3, 2025  
**Version:** 1.0.0


















