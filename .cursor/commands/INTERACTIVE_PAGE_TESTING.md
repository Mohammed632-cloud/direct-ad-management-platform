# Interactive Page Testing with Cursor AI

## Overview

This guide shows you how to use Cursor AI's browser automation capabilities to interactively test all pages in your application. This is perfect for finding broken pages, missing implementations, and navigation issues in real-time.

## Two Testing Modes

### 1. **Automated Script Mode** (Quick & Batch)
Use the npm command to quickly scan all pages:
```bash
npm run test:pages
```

### 2. **Interactive Browser Mode** (Real-time & Detailed)
Ask Cursor AI to test your application using browser automation. This mode provides:
- ✅ Real browser testing (not simulated)
- ✅ Visual inspection capabilities
- ✅ Interactive debugging
- ✅ Step-by-step navigation
- ✅ Screenshot capture
- ✅ Console error monitoring

## How to Use Interactive Mode

### Method 1: Simple Request

Just ask Cursor AI in natural language:

```
"Test all pages in my application for broken links and missing pages"
```

```
"Navigate through my app starting from the dashboard and check each page loads correctly"
```

```
"Go through all the routes in my routing config and tell me which ones don't work"
```

### Method 2: Specific Route Testing

Test specific features or sections:

```
"Test all the Chargebrite pages (customers, subscriptions, plans, etc)"
```

```
"Navigate to the Classified Ads section and click through all the menu items"
```

```
"Test the product creation wizard from start to finish"
```

### Method 3: Comprehensive Audit

For a complete application audit:

```
"Navigate to http://localhost:5173 and systematically test every page in the application. 
For each page:
1. Check if it loads without errors
2. Look for console errors
3. Test if buttons and links work
4. Take a screenshot if there are issues
5. Create a report of all broken or missing pages"
```

## What Cursor AI Will Do

When you ask for page testing, Cursor AI will:

1. **Navigate to your application**
   - Opens your dev server URL (usually localhost:5173)
   
2. **Extract routes**
   - Reads your routing configuration
   - Identifies all pages to test
   
3. **Test each page**
   - Navigates to each route
   - Captures page snapshot
   - Checks for errors
   - Monitors console output
   
4. **Generate report**
   - Lists all pages tested
   - Highlights failed pages
   - Shows missing/not implemented pages
   - Provides actionable recommendations

## Example Session

### 1. Start Your Dev Server

```bash
npm run dev
```

### 2. Ask Cursor AI

> **You:** "Test all my application pages and give me a report of any that are broken or not yet implemented"

### 3. Cursor AI Will:

- Navigate to http://localhost:5173
- Test the dashboard (/)
- Test products (/products)
- Test Chargebrite routes (/chargebrite/*)
- Test Classified Ads (/classified-ads/*)
- Test all other routes
- Generate a comprehensive report

### 4. Review Results

Cursor AI will provide output like:

```
📊 Page Testing Results

✅ PASSED (82 pages)
- / (Dashboard)
- /products
- /chargebrite/customers
- /chargebrite/subscriptions
... (full list if verbose)

❌ FAILED (5 pages)
- /classified-ads/checkout/123
  Error: Component failed to render
  Console: TypeError: Cannot read property 'id' of undefined

⭕ NOT IMPLEMENTED (5 pages)
- /classified-ads/ads/create
  Note: Create Ad component not yet created
- /portal/settings
  Note: Settings page placeholder only

⚠️ WARNINGS (3 pages)
- /products/wizard
  Warning: Slow loading time (4.2s)
- /events
  Warning: Deprecated API usage in console
```

## Advanced Testing Scenarios

### Test With Different User States

```
"Test all pages as if I'm logged in as an admin user"
```

### Test Specific Workflows

```
"Navigate through the entire event checkout flow and check for any broken steps"
```

### Visual Regression Testing

```
"Navigate to the dashboard and take screenshots of all the charts. 
Check if they're rendering correctly with the Ocean 800 titles."
```

### Performance Monitoring

```
"Test all major pages and tell me which ones take longer than 3 seconds to load"
```

## Integration with Automated Script

You can combine both modes:

### 1. Run automated script for quick overview
```bash
npm run test:pages
```

### 2. Use interactive mode for detailed investigation
```
"I see from the report that /classified-ads/checkout is failing. 
Navigate there and help me debug what's wrong."
```

## Pro Tips

### 1. Test Before Deploying
```
"Test all pages to make sure nothing is broken before I deploy"
```

### 2. Test After Major Changes
```
"I just refactored the products feature. 
Test all product-related pages to ensure nothing broke."
```

### 3. Continuous Monitoring
```
"Set up a weekly report of all broken pages in my application"
```

### 4. Test Mobile Responsiveness
```
"Resize the browser to mobile size and test if all pages still work"
```

## Troubleshooting

### Issue: "Cannot connect to localhost:5173"

**Solution:**
```bash
# Make sure dev server is running
npm run dev
```

### Issue: "Page loads but shows errors"

**Solution:**
```
"Take a screenshot of the page and show me what the error looks like"
```

### Issue: "Too many routes to test manually"

**Solution:**
Use the automated script:
```bash
npm run test:pages
```

Then use interactive mode only for failed pages.

## Best Practices

### 1. Regular Testing Schedule

**Daily**: Quick smoke test
```
"Test the 5 most important pages in my app"
```

**Weekly**: Comprehensive test
```bash
npm run test:pages
```

**Before PRs**: Feature-specific testing
```
"Test all pages related to the [feature name] I just worked on"
```

### 2. Prioritize by Importance

Test critical paths first:
1. Dashboard / Landing page
2. User authentication flow
3. Main feature pages
4. Checkout/payment flows
5. Admin/settings pages

### 3. Document Findings

After testing, create issues:
```
"Create a list of GitHub issues for all the broken pages you found"
```

### 4. Track Progress

```
"Compare today's test results with last week's. Are we fixing issues or creating new ones?"
```

## Real-World Examples

### Example 1: Pre-Release Checklist

```
Before deploying to production, test:
1. All user-facing pages
2. All admin pages
3. All checkout flows
4. Error pages (404, 500)
5. Generate a report I can attach to the release notes
```

### Example 2: Bug Investigation

```
Users are reporting errors on the subscription management page.
Navigate there and:
1. Check for console errors
2. Try clicking all buttons
3. Test with different subscription states
4. Take screenshots of any errors
```

### Example 3: New Feature Verification

```
I just implemented the new classified ads feature.
Test all these routes and make sure they work:
- /classified-ads
- /classified-ads/ads
- /classified-ads/publications
- /classified-ads/checkout
```

## Comparison: Automated vs Interactive

| Feature | Automated Script | Interactive Browser |
|---------|-----------------|-------------------|
| Speed | ⚡ Very Fast (seconds) | 🐢 Slower (manual) |
| Detail | 📊 Summary Report | 🔍 Deep Investigation |
| Debugging | ❌ Limited | ✅ Full Debugging |
| Screenshots | ❌ No | ✅ Yes |
| User Interaction | ❌ No | ✅ Yes (can click, type) |
| CI/CD Integration | ✅ Yes | ❌ No |
| Cost | 💰 Free | 💰 Uses AI credits |

**Recommendation**: Use automated script for regular checks, interactive mode for debugging.

## Next Steps

1. **Start with automated testing**
   ```bash
   npm run test:pages
   ```

2. **Review the HTML report**
   ```bash
   start page-test-report.html
   ```

3. **Use interactive mode for failed pages**
   ```
   "Test the pages that failed in my automated report"
   ```

4. **Set up regular testing**
   - Add to your daily workflow
   - Include in PR checklist
   - Integrate with CI/CD

## Related Documentation

- `.cursor/commands/test-all-pages.md` - Automated testing guide
- `.cursor/commands/README.md` - All available commands
- `DOCUMENTATION_INDEX.md` - Full documentation index
- `PROJECT_ARCHITECTURE.md` - Understand the routing structure

## Support

For help with page testing:
1. Check the HTML report for detailed error information
2. Use Cursor AI: "Help me debug the failing pages"
3. Review routing configuration in `src/routing/routes/mainRoutes.tsx`
4. Check component implementations in feature folders

---

**Remember**: The best testing strategy combines both automated scripts (for speed) and interactive browser testing (for detailed investigation). Use whichever mode fits your current needs!

