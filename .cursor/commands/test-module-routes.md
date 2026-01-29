# Test Module Routes

Automatically test all routes for a specified module by navigating to each page and capturing errors.

## What This Does

This command uses Puppeteer (headless browser) to:
- 🔍 Find all routes for the specified module
- 🧪 Test each route by loading it
- 📊 Capture console errors, JavaScript exceptions, and visual issues
- 📝 Generate a detailed test report
- 💾 Save results to JSON file

## How to Use

### Step 1: Specify the Module

When prompted, enter the module name (the path prefix in your routes):
- `classified-ads`
- `subscription-management`
- `event-checkout`
- `call-center`
- `opportunity`

### Step 2: Review Results

The command will:
1. Find all routes for that module
2. Test each one (shows ✅ PASS or ❌ FAIL)
3. Display summary with success rate
4. Show detailed errors for failing routes
5. Save full results to `test-results-{module}-{timestamp}.json`

## What It Tests

For each route, it checks:
- ✅ Page loads without errors
- ✅ No React error boundaries triggered
- ✅ No console errors
- ✅ No JavaScript exceptions
- ✅ Page has content (not blank)
- ✅ No module export errors
- ✅ No undefined property errors

## Example Output

```
🚀 Module Route Testing Tool

📦 Module: classified-ads
🔍 Finding routes...

Found 55 routes to test

════════════════════════════════════════════════════════════════════════════════

[1/55] Testing: /classified-ads                                        ✅ PASS
[2/55] Testing: /classified-ads/ads                                    ✅ PASS
[3/55] Testing: /classified-ads/create                                 ❌ FAIL
...

════════════════════════════════════════════════════════════════════════════════

📊 Test Results:

Module:          classified-ads
Total Routes:    55
✅ Success:       43
❌ Failed:        12
Success Rate:    78.2%

❌ Failed Routes:

  • /classified-ads/create
    ⚠️  Exception: Navigation timeout of 10000 ms exceeded

  • /classified-ads/checkout/ad-123
    ⚠️  Error Boundary triggered
    Console Errors:
      - Failed to initialize checkout
    Page Errors:
      - useCallback is not defined
```

## Requirements

- Dev server must be running on http://localhost:3000
- Puppeteer must be installed (`npm install puppeteer`)

## Tips

### Before Running
```bash
# Make sure dev server is running
npm run dev
```

### Common Modules to Test
- `classified-ads` - Classified advertising system
- `subscription-management` - Subscription management
- `chargebrite` - Chargebrite features
- `event-checkout` - Event checkout flow
- `portal` - Customer portal

### Understanding Results
- **✅ PASS** - Route loads successfully, no errors
- **❌ FAIL** - Route has errors or doesn't load
- **Navigation timeout** - Page is slow or hangs
- **Error Boundary** - React caught an error
- **Module export error** - Import/export mismatch
- **Undefined property** - Missing null checks

### Troubleshooting

**If script fails to start:**
```bash
npm install puppeteer
```

**If no routes found:**
- Check module name matches routes in `src/routing/routes/mainRoutes.tsx`
- Module name should match the path prefix (e.g., `/classified-ads` → `classified-ads`)

**If many routes fail:**
- Check if dev server is running
- Increase timeout in script if pages are slow
- Check browser console manually for more details

## Output Files

Results are saved to:
```
test-results-{module}-{timestamp}.json
```

Example:
```
test-results-classified-ads-2025-10-31T12-30-45-123Z.json
```

This file contains:
- All tested routes
- Success/failure status for each
- Detailed error information
- Console logs
- Page errors
- Timestamps

## Related Commands

- `pre-flight-check` - Check codebase before testing
- `fix-and-verify` - Fix errors found during testing
- `debug-assistant` - Debug specific failing routes

## Workflow Example

1. Run this command to test a module
2. Review which routes are failing
3. Use `debug-assistant` to investigate specific errors
4. Use `fix-and-verify` to fix and re-test
5. Re-run this command to verify fixes

---

**Author:** Cursor AI  
**Category:** Testing  
**Tags:** testing, routes, automation, puppeteer, qa








