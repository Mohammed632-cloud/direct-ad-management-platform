# Automated Page Testing Command

## Overview

The `test:pages` command provides automated testing for all pages in your application, identifying broken pages, missing implementations, console errors, and navigation issues.

## Features

- ✅ **Automatic Route Discovery** - Extracts all routes from your routing configuration
- ✅ **Comprehensive Testing** - Tests static and dynamic routes (with parameters)
- ✅ **Error Detection** - Identifies pages that fail to load or throw errors
- ✅ **Missing Page Detection** - Finds routes that point to non-existent components
- ✅ **Console Error Tracking** - Captures JavaScript errors and warnings
- ✅ **Beautiful Reports** - Generates both JSON and HTML reports
- ✅ **CI/CD Ready** - Exit codes for automated pipelines

## Usage

### Basic Usage

```bash
# Run page tests (uses default Vite dev server at localhost:5173)
npm run test:pages
```

### Advanced Usage

```bash
# Test against custom URL
npm run test:pages -- --url=http://localhost:3000

# Verbose output (shows all passing pages)
npm run test:pages -- --verbose

# Generate only HTML report
npm run test:pages -- --format=html

# Generate only JSON report
npm run test:pages -- --format=json

# Combine options
npm run test:pages -- --url=http://localhost:5173 --verbose --format=both
```

### Interactive Browser Testing

For real-time browser automation and testing:

```bash
# Use the Cursor AI browser automation
# This will crawl through your app with a real browser
npm run test:pages:interactive
```

## Output

### Console Output

The script provides color-coded terminal output:

```
╔═════════════════════════════════════════════════════════════════╗
║          AUTOMATED APPLICATION PAGE TESTING                    ║
╚═════════════════════════════════════════════════════════════════╝

Configuration:
  Base URL: http://localhost:5173
  Verbose: false
  Output Format: both

📍 Extracting routes from codebase...
✓ Found 87 routes to test

📋 Total test scenarios: 95

Summary:
  Total Pages:        95
  ✓ Passed:          82
  ✗ Failed:          5
  ⚠ Warnings:        3
  ◯ Not Implemented: 5

FAILED PAGES (5):
--------------------------------------------------------------------------------

✗ /classified-ads/checkout/123
  Error: Component failed to render
  Console Errors:
    - TypeError: Cannot read property 'id' of undefined

◯ NOT IMPLEMENTED (5):
--------------------------------------------------------------------------------
◯ /classified-ads/ads/create
  Note: Create Ad component not yet implemented
```

### HTML Report

An interactive HTML report is generated at `page-test-report.html`:

- **Visual Summary Dashboard** - Cards showing totals for each status
- **Filterable Results** - Click to filter by status (passed, failed, warnings, etc.)
- **Detailed Error Information** - Console errors, stack traces, and debugging info
- **Print-Friendly** - Can be printed or saved as PDF for documentation

### JSON Report

A machine-readable JSON report is generated at `page-test-report.json`:

```json
{
  "timestamp": "2024-11-05T10:30:00.000Z",
  "baseUrl": "http://localhost:5173",
  "summary": {
    "total": 95,
    "passed": 82,
    "failed": 5,
    "warnings": 3,
    "notImplemented": 5
  },
  "results": [
    {
      "path": "/classified-ads/checkout/123",
      "status": "error",
      "error": "Component failed to render",
      "consoleErrors": ["TypeError: Cannot read property 'id' of undefined"],
      "timestamp": "2024-11-05T10:30:05.000Z"
    }
  ],
  "routes": [...]
}
```

## Test Statuses

### ✅ Success (Passed)
Page loaded successfully without errors.

### ❌ Failed (Error)
Page encountered critical errors:
- Component failed to render
- Network request failed
- JavaScript exception thrown
- Page returned 404/500 status

### ⚠️ Warning
Page loaded but has issues:
- Console warnings present
- Deprecated API usage
- Missing optional data
- Slow loading time (>3s)

### ⭕ Not Implemented
Route exists in configuration but component doesn't exist or is placeholder.

## What Gets Tested

### Route Discovery
- Reads `src/shared/hooks/usePageContext.ts` for route definitions
- Parses `src/routing/routes/mainRoutes.tsx` for additional routes
- Includes feature-specific routes from:
  - Chargebrite (subscription management)
  - Classified Ads
  - Products
  - Events
  - Sponsorships
  - Portal

### Parameterized Routes
Automatically generates test scenarios for dynamic routes:
- `/products/:productId` → Tests with `1`, `test-product`
- `/customers/:customerId` → Tests with `1`, `test-customer`
- `/subscriptions/:subscriptionId` → Tests with `1`, `test-subscription`

### Error Detection
- **Component Errors** - React component rendering failures
- **Network Errors** - Failed API calls
- **Console Errors** - JavaScript exceptions
- **404 Errors** - Missing route handlers
- **Lazy Loading Failures** - Code splitting issues

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Page Testing
on: [push, pull_request]

jobs:
  test-pages:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      
      - name: Install dependencies
        run: npm ci
      
      - name: Start dev server
        run: npm run dev &
        
      - name: Wait for server
        run: npx wait-on http://localhost:5173
      
      - name: Run page tests
        run: npm run test:pages
      
      - name: Upload HTML report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: page-test-report
          path: page-test-report.html
```

### Exit Codes
- `0` - All tests passed (or only warnings)
- `1` - One or more pages failed
- `2` - Script execution error

## Troubleshooting

### Issue: "Cannot connect to server"

**Solution:**
```bash
# Start your dev server first
npm run dev

# Then in another terminal
npm run test:pages
```

### Issue: "No routes found"

**Solution:**
Check that your route definitions are in the expected locations:
- `src/shared/hooks/usePageContext.ts`
- `src/routing/routes/mainRoutes.tsx`

### Issue: "Too many false positives"

**Solution:**
The script may need adjustment for your authentication flow. Use the interactive mode:
```bash
npm run test:pages:interactive
```

## Best Practices

### 1. Run Before Commits
Add to your pre-commit hook:
```json
{
  "scripts": {
    "pre-commit": "npm run test:pages && git add page-test-report.*"
  }
}
```

### 2. Review Reports Regularly
- Check HTML report weekly for accumulating warnings
- Track "Not Implemented" pages and prioritize development
- Monitor failed pages trend over time

### 3. Integrate with CI/CD
- Run on every PR to catch regressions
- Store historical reports as artifacts
- Set up notifications for failed tests

### 4. Use with Other Tools
Combine with other quality checks:
```bash
npm run type-check && \
npm run test:pages && \
npm run check-design-tokens
```

## Related Commands

- `npm run dev` - Start development server
- `npm run type-check` - TypeScript validation
- `npm run check-design-tokens` - Design system compliance
- `npm run audit:badge-colors` - Badge color validation

## Support

For issues or questions:
1. Check the HTML report for detailed error information
2. Use `--verbose` flag for more console output
3. Try the interactive mode for real-time debugging
4. Consult `DOCUMENTATION_INDEX.md` for architecture details

## Examples

### Daily Development Workflow
```bash
# Morning routine - check app health
npm run test:pages --verbose

# Review the HTML report
open page-test-report.html
```

### Before Deployment
```bash
# Comprehensive check against staging
npm run test:pages -- --url=https://staging.example.com --format=both

# Review results
open page-test-report.html
```

### Finding All Broken Pages
```bash
# Generate report
npm run test:pages

# Filter for failures only
cat page-test-report.json | jq '.results[] | select(.status == "error")'
```














