# Audit Badge Colors

Comprehensive audit of badge/chip colors across all tables to ensure consistent pastel styling.

## What This Command Does

Scans all table implementations to verify:
- ✅ Badges use approved pastel colors (bg-*-100 text-*-800)
- ❌ No black colors (bg-black, text-black)
- ❌ No non-pastel grays (bg-gray-900, text-gray-900)
- ❌ No solid colors (bg-*-500, bg-*-600, etc.)

## Approved Pastel Patterns

### Status Colors
- **Active/Success**: `bg-green-100 text-green-800`
- **Inactive/Error**: `bg-red-100 text-red-800`
- **Warning**: `bg-yellow-100 text-yellow-800`
- **Info**: `bg-blue-100 text-blue-800`
- **Neutral**: `bg-gray-100 text-gray-800` (ONLY pastel gray acceptable)

### Product Type Colors
- **Digital**: `bg-blue-100 text-blue-800`
- **Print**: `bg-green-100 text-green-800`
- **Service**: `bg-purple-100 text-purple-800`
- **Subscription**: `bg-orange-100 text-orange-800`
- **Event**: `bg-pink-100 text-pink-800`
- **Editorial**: `bg-indigo-100 text-indigo-800`

### Category Colors
- **Primary**: `bg-blue-100 text-blue-800`
- **Purple**: `bg-purple-100 text-purple-800`
- **Pink**: `bg-pink-100 text-pink-800`
- **Indigo**: `bg-indigo-100 text-indigo-800`
- **Orange**: `bg-orange-100 text-orange-800`
- **Cyan**: `bg-cyan-100 text-cyan-800`
- **Teal**: `bg-teal-100 text-teal-800`

## Usage

### Run Audit
```bash
npm run audit:badge-colors
```

### Preview Fixes (Dry Run)
```bash
npm run fix:badge-colors -- --dry-run
```

### Apply Automatic Fixes
```bash
npm run fix:badge-colors
```

### Apply Fixes Without Backups
```bash
npm run fix:badge-colors -- --no-backup
```

## Output

The audit generates a detailed report showing:
1. **Summary**: Total files scanned, badges found, issues detected
2. **Issues by File**: Specific locations of color violations
3. **Severity Levels**:
   - ❌ **Error**: Black or gray-900 usage (must fix)
   - ⚠️ **Warning**: Non-pastel colors (should fix)
4. **Recommendations**: How to fix each type of issue

## Automatic Fixes

The fix script can automatically:
- Replace `bg-black` → `bg-gray-100`
- Replace `text-black` → `text-gray-800`
- Replace `bg-gray-900` → `bg-gray-100`
- Replace `text-gray-900` → `text-gray-800`
- Replace solid colors → pastel variants (e.g., `bg-blue-600` → `bg-blue-100`)
- Convert inline styles to design tokens

## Manual Review Required

Some cases require manual review:
- Complex conditional styling
- Dynamic className generation
- Badge components with custom variants
- Inline styles with CSS variables

## Integration with CI/CD

Add to your CI pipeline:
```json
{
  "scripts": {
    "test": "npm run audit:badge-colors && ..."
  }
}
```

## Related Documentation

- `DESIGN_TOKENS_REFERENCE.md` - Complete token reference
- `src/shared/design-system/components/tables.md` - Table badge standards
- `src/shared/components/ui/badge.tsx` - Badge component

## Examples

### ❌ Incorrect Usage
```tsx
// BAD - Black background
<span className="bg-black text-white px-2 py-1 rounded-full">
  Active
</span>

// BAD - Non-pastel gray
<span className="bg-gray-900 text-white px-2 py-1 rounded-full">
  Status
</span>

// BAD - Solid color
<span className="bg-blue-600 text-white px-2 py-1 rounded-full">
  Type
</span>
```

### ✅ Correct Usage
```tsx
// GOOD - Pastel green
<span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
  Active
</span>

// GOOD - Pastel gray (neutral)
<span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
  Status
</span>

// GOOD - Pastel blue
<span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
  Type
</span>
```

## Troubleshooting

### Script not found
```bash
npm install --save-dev glob
```

### Permission denied
```bash
chmod +x scripts/audit-badge-colors.js
chmod +x scripts/fix-badge-colors.js
```

### False positives
The audit may flag some non-badge elements. Review the context to ensure it's actually a badge/chip before fixing.

## Maintenance

Run this audit:
- ✅ Before committing table changes
- ✅ During code review
- ✅ As part of design system updates
- ✅ When adding new badge patterns


















