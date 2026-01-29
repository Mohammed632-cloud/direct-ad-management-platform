# Test Module Routes (Enhanced) - Static + Runtime Testing

**Combines BOTH static and runtime testing to catch ALL route issues**

## What This Does

This enhanced command provides comprehensive route testing with **TWO layers of verification**:

### 🔍 Static Testing (Fast)
- ✅ Routes are configured correctly
- ✅ Component files exist
- ✅ Import paths are valid
- ✅ Lazy loading syntax correct

### 🌐 Runtime Testing (Thorough)
- ✅ Pages actually load in browser
- ✅ No component crashes
- ✅ No console errors
- ✅ No error boundaries triggered
- ✅ Pages have content
- ✅ Wizard steps navigate successfully

## Why You Need Both

**Static testing** verifies configuration → ✅ Recipe looks good  
**Runtime testing** verifies execution → ✅ Food tastes good

### What Static Testing Misses (that Runtime Catches)
- ❌ Component crashes when accessing undefined properties
- ❌ Missing npm dependencies
- ❌ API calls that fail or timeout
- ❌ State management errors
- ❌ Export name mismatches
- ❌ Lazy loading failures

**Example:** Your checkout wizard route exists and all files are present, but Step 4 crashes when it tries to call a data service. Static testing says ✅ but runtime says ❌

## Quick Start

### 1. Start Dev Server
```bash
npm run dev
```

### 2. Run Complete Test (Both Static + Runtime)
```bash
npm run test:module-routes classified-ads
```

### Output Example
```
╔══════════════════════════════════════════════════════════════════════════════╗
║               ENHANCED MODULE ROUTE TESTING                                  ║
║                   Static + Runtime Analysis                                  ║
╚══════════════════════════════════════════════════════════════════════════════╝

Module:  classified-ads
Mode:    Static + Runtime

╔══════════════════════════════════════════════════════════════════════════════╗
║                        STATIC ANALYSIS                                       ║
╚══════════════════════════════════════════════════════════════════════════════╝

📂 Extracting routes for module: classified-ads

✓ Found 55 routes for module "classified-ads"

✓ Found 47 lazy-loaded components

📋 Verifying component files...

Static Analysis Summary:
  Routes Found:      55
  Components Found:  47
  ✓ Components Exist: 47
  
────────────────────────────────────────────────────────────────────────────────

╔══════════════════════════════════════════════════════════════════════════════╗
║                        RUNTIME TESTING                                       ║
╚══════════════════════════════════════════════════════════════════════════════╝

🔍 Checking if dev server is running at http://localhost:3000...
✓ Server is running

🚀 Launching browser...

Testing 55 routes...

────────────────────────────────────────────────────────────────────────────────

[1/55] /classified-ads                                        ✓ PASS
[2/55] /classified-ads/ads                                    ✓ PASS
[3/55] /classified-ads/create                                 ✓ PASS
[4/55] /classified-ads/checkout-pages/new                     ✗ FAIL
  → React error boundary triggered
  ⚠ Cannot read property 'getPricingPlans' of undefined
[5/55] /classified-ads/orders                                 ✓ PASS
...

────────────────────────────────────────────────────────────────────────────────

FAILED ROUTES (1):

✗ /classified-ads/checkout-pages/new
  → React error boundary triggered
  Console Errors:
    • Cannot read property 'getPricingPlans' of undefined
    • Failed to load pricing data

────────────────────────────────────────────────────────────────────────────────

FINAL SUMMARY

Static Analysis:
  ✓ Routes configured: 55
  ✓ Components found:  47/47

Runtime Testing:
  ✓ Passed:  54/55 (98.2%)
  ✗ Failed:   1

💾 Saving report to: test-results-classified-ads-2025-11-05T12-30-45-123Z.json

⚠ TESTING FAILED
```

## Usage Options

### Complete Testing (Recommended)
```bash
# Test everything - static + runtime
npm run test:module-routes classified-ads

# With verbose output
npm run test:module-routes classified-ads --verbose
```

### Static Testing Only (Fast)
```bash
# Just verify configuration
npm run test:module-routes:static classified-ads

# Useful for quick checks during development
```

### Runtime Testing Only
```bash
# Skip static, just test actual loading
npm run test:module-routes:runtime classified-ads

# Useful when you know static is good
```

## Supported Modules

Test any module by its route prefix:
- `classified-ads` - Classified advertising system
- `subscription-management` - Subscriptions & billing
- `chargebrite` - Chargebrite features  
- `event-checkout` - Event checkout flow
- `call-center` - Call center features
- `opportunity` - Opportunity management
- `portal` - Customer portal
- `project-management` - Project management

## What Gets Tested

### Static Analysis
1. **Route Configuration**
   - Finds all routes with matching prefix
   - Validates route structure
   - Checks for dynamic parameters

2. **Component Files**
   - Extracts lazy-loaded components
   - Verifies files exist on disk
   - Checks import paths

3. **Lazy Loading Syntax**
   - Validates React.lazy() usage
   - Checks import statements

### Runtime Testing
1. **Page Loading**
   - Navigates to each route
   - Waits for content to render
   - Measures load time

2. **Error Detection**
   - React error boundaries
   - Console errors
   - Page errors (uncaught exceptions)
   - HTTP errors (404, 500)

3. **Content Verification**
   - Checks page isn't blank
   - Verifies content rendered
   - Validates React hydration

4. **Dynamic Routes**
   - Tests with sample parameters
   - Example: `:id` becomes `test-id`

## Output Files

### JSON Report
```json
{
  "module": "classified-ads",
  "timestamp": "2025-11-05T12:30:45.123Z",
  "static": {
    "routes": [...],
    "components": [...],
    "passed": 102,
    "failed": 0
  },
  "runtime": {
    "results": [
      {
        "path": "/classified-ads/checkout-pages/new",
        "status": "fail",
        "errors": ["React error boundary triggered"],
        "consoleErrors": ["Cannot read property..."],
        "loadTime": 2341
      }
    ],
    "passed": 54,
    "failed": 1,
    "warnings": 0
  }
}
```

**Saved to:** `test-results-{module}-{timestamp}.json`

## Requirements

### For Static Testing
- ✅ Node.js (already have it)
- ✅ Access to source files

### For Runtime Testing
- ✅ Dev server running (`npm run dev`)
- ✅ Puppeteer installed

**Install Puppeteer:**
```bash
npm install --save-dev puppeteer
```

## Common Issues & Solutions

### "Puppeteer not installed"
```bash
npm install --save-dev puppeteer
```

### "Dev server not responding"
```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Run tests
npm run test:module-routes classified-ads
```

### "Navigation timeout"
- Page is loading slowly
- Check browser console manually
- Increase timeout in script (default: 10s)

### "Too many failures"
- Check if authentication is required
- Verify mock data services are working
- Use `--verbose` flag to see all errors

## Debugging Failed Routes

### Step 1: Identify the Problem
```bash
# Run with verbose output
npm run test:module-routes classified-ads --verbose
```

### Step 2: Check the Report
```bash
# View JSON report
cat test-results-classified-ads-*.json | jq '.runtime.results[] | select(.status == "fail")'
```

### Step 3: Test Manually
1. Open browser to failing route
2. Open DevTools console
3. Look for red errors
4. Check Network tab for failed requests

### Step 4: Use Debugging Guides
- See `WIZARD_DEBUGGING_GUIDE.md` for wizard issues
- See `WHAT_STATIC_TESTING_MISSED.md` for understanding gaps

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Module Route Testing
on: [push, pull_request]

jobs:
  test-routes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Puppeteer
        run: npm install --save-dev puppeteer
      
      - name: Start dev server
        run: npm run dev &
      
      - name: Wait for server
        run: npx wait-on http://localhost:3000
      
      - name: Test classified-ads routes
        run: npm run test:module-routes classified-ads
      
      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: route-test-results
          path: test-results-*.json
```

## Best Practices

### 1. Run Before Every Commit
```bash
# Add to pre-commit hook
npm run test:module-routes:static classified-ads
```

### 2. Full Test Before PR
```bash
# Complete verification before opening PR
npm run test:module-routes classified-ads --verbose
```

### 3. Monitor Trends
```bash
# Save historical reports
mkdir -p test-history
cp test-results-*.json test-history/
```

### 4. Fix Issues Immediately
- Static failures = Configuration bugs (easy to fix)
- Runtime failures = Component bugs (need investigation)

## Comparison with Old Command

| Feature | Old `/test-module-routes` | New Enhanced Version |
|---------|---------------------------|----------------------|
| Static Testing | ✅ Yes | ✅ Yes |
| Runtime Testing | ❌ No | ✅ Yes |
| Component Verification | ✅ Basic | ✅ Comprehensive |
| Error Detection | ❌ No | ✅ Yes |
| Console Error Tracking | ❌ No | ✅ Yes |
| Dynamic Route Testing | ❌ Limited | ✅ Full |
| Detailed Reporting | ⚠️ Basic | ✅ Comprehensive |
| CI/CD Ready | ⚠️ Partial | ✅ Complete |

## Related Commands

- `npm run test:pages` - Test ALL pages (not module-specific)
- `npm run dev` - Start development server
- `npm run check-design-tokens` - Verify design system usage

## Examples

### Daily Development
```bash
# Quick check (static only)
npm run test:module-routes:static classified-ads

# Found an issue? Run full test
npm run test:module-routes classified-ads --verbose
```

### Before Deployment
```bash
# Comprehensive test
npm run test:module-routes classified-ads

# If passed, you're good to deploy!
```

### Debugging a Specific Issue
```bash
# User reported: "checkout wizard doesn't load"

# Step 1: Run test
npm run test:module-routes classified-ads

# Step 2: Check report
cat test-results-*.json | jq '.runtime.results[] | select(.path | contains("checkout"))'

# Step 3: See detailed errors
npm run test:module-routes classified-ads --verbose

# Step 4: Follow WIZARD_DEBUGGING_GUIDE.md
```

---

## Key Takeaways

✅ **Always run BOTH static and runtime tests**  
✅ **Static testing is fast but incomplete**  
✅ **Runtime testing catches real bugs**  
✅ **Use `--verbose` when debugging**  
✅ **Check JSON reports for details**  
✅ **Integrate into CI/CD pipeline**  

---

**Category:** Testing  
**Tags:** testing, routes, static, runtime, automation, puppeteer, qa, comprehensive













