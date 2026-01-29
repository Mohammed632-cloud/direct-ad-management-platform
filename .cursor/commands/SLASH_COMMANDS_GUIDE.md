# Slash Commands Guide - Page Testing

## 🎯 Available Slash Commands

You can now use these custom slash commands in Cursor AI chat! Just type `/` followed by the command name.

---

## 📋 Commands Overview

### 1. `/test-pages` - Full Application Test
**What it does:** Comprehensively tests all pages in your application

**When to use:**
- Before deploying to production
- Weekly health checks
- After major refactoring
- When unsure what's broken

**Usage:**
```
/test-pages
```

**What you'll get:**
- Complete list of all tested pages
- ✅ Pages working correctly
- ❌ Pages with errors
- ⭕ Not yet implemented pages
- ⚠️ Pages with warnings
- Detailed error information
- Fix recommendations

**Time:** ~5-10 minutes (tests everything)

---

### 2. `/test-feature-pages` - Feature-Specific Test
**What it does:** Tests all pages for a specific feature

**When to use:**
- After working on a feature
- Focused testing on one area
- Faster than full app test
- Before feature PR/merge

**Usage:**
```
/test-feature-pages
```

Then specify which feature:
- Products
- Chargebrite
- Classified Ads
- Events
- Sponsorships
- Portal

**What you'll get:**
- All routes for that feature
- Pass/fail for each page
- Feature-specific issues
- Navigation testing
- Improvement suggestions

**Time:** ~2-3 minutes per feature

---

### 3. `/test-page-quick` - Quick Smoke Test
**What it does:** Fast test of only critical pages

**When to use:**
- Daily development check
- Quick sanity check
- Before committing code
- Start of day routine
- After npm install

**Usage:**
```
/test-page-quick
```

**Tests these critical pages:**
- ✅ Dashboard
- ✅ Products
- ✅ Chargebrite Customers
- ✅ Chargebrite Subscriptions
- ✅ Classified Ads
- ✅ Events

**What you'll get:**
- Fast pass/fail summary
- Critical issues only
- Quick fix recommendations

**Time:** ~2 minutes (fast!)

---

### 4. `/debug-failing-page` - Deep Dive Debugging
**What it does:** Intensive debugging for one specific page

**When to use:**
- A page is broken and you need help
- Can't figure out what's wrong
- Need detailed error analysis
- Want step-by-step fix guide

**Usage:**
```
/debug-failing-page
```

Then specify the failing page URL or route.

**What you'll get:**
- Snapshot of current state
- Screenshot of visual issues
- All console errors
- Network request analysis
- Root cause identification
- Step-by-step fix guide
- Code examples
- Related files to check

**Time:** ~5 minutes (thorough investigation)

---

### 5. `/fix-page-bugs` - Automated Bug Fixer ⭐ NEW
**What it does:** Automatically detects, analyzes, and fixes page loading errors using Playwright

**When to use:**
- When a page won't load
- After seeing console errors
- After code changes break a page
- To quickly fix common errors

**Usage:**
```
/fix-page-bugs /path/to/page
```

**What you'll get:**
- Automatic error detection
- Code fixes applied automatically
- Retesting until fixed
- Summary of all changes
- Backup of original files

**Time:** ~1-5 minutes per page (depends on errors)

**Example:**
```
/fix-page-bugs /chargebrite/customers
```

**Options:**
- `--max-iterations=5` - Maximum fix attempts
- `--base-url=URL` - Custom base URL
- `--headless` - Run browser in background
- `--verbose` - Detailed output

**Fixes:**
- ✅ Missing imports
- ✅ Undefined variables
- ✅ Null property access
- ✅ Basic syntax errors

**See:** `.cursor/commands/fix-page-bugs.md` for full documentation

---

### 6. `/test-workflow` - End-to-End Workflow Test
**What it does:** Tests complete user journeys step by step

**When to use:**
- Testing user flows
- Checkout processes
- Multi-step forms
- Feature integration testing
- Before release

**Usage:**
```
/test-workflow
```

Then specify which workflow:
- Product Creation
- Event Checkout
- Subscription Management
- Classified Ad Creation
- Custom workflow

**What you'll get:**
- Step-by-step validation
- Form testing
- Navigation flow check
- UX issue identification
- Breakdown of where it fails
- Workflow improvement suggestions

**Time:** ~3-5 minutes per workflow

---

## 🚀 Quick Start Examples

### Example 1: Morning Routine
```
/test-page-quick
```
Fast check that everything still works before starting development.

### Example 2: After Feature Work
```
/test-feature-pages
[Specify: Classified Ads]
```
Verify your feature changes didn't break anything.

### Example 3: Before Deployment
```
/test-pages
```
Comprehensive test to ensure production readiness.

### Example 4: Debugging Issue
```
/debug-failing-page
[Specify: /chargebrite/customers]
```
Get help fixing a specific broken page.

### Example 5: Testing User Journey
```
/test-workflow
[Specify: Product Creation]
```
Verify the entire product creation flow works end-to-end.

---

## 💡 Pro Tips

### Tip 1: Start with Quick, Then Go Deep
```bash
# First: Quick smoke test
/test-page-quick

# If issues found: Deep dive
/debug-failing-page
```

### Tip 2: Test After Every npm install
```bash
# After updating dependencies
npm install

# Quick test to ensure nothing broke
/test-page-quick
```

### Tip 3: Feature Development Workflow
```bash
# While working on feature
git checkout -b feature/new-feature

# After making changes
/test-feature-pages
[Your feature name]

# If all pass, commit
git add .
git commit -m "Add new feature"
```

### Tip 4: Weekly Health Check
```bash
# Monday morning routine
/test-pages

# Review results
# Fix critical issues first
# Track "not implemented" pages for planning
```

### Tip 5: Before Pull Request
```bash
# Comprehensive check
/test-pages

# Test specific workflow
/test-workflow
[Related to your changes]

# Only create PR if all pass
```

---

## 🎨 Command Comparison

| Command | Speed | Coverage | Detail | Best For |
|---------|-------|----------|--------|----------|
| `/test-pages` | 🐢 Slow | 🌍 Full App | 📊 Medium | Pre-deployment, Weekly checks |
| `/test-feature-pages` | ⚡ Medium | 🎯 One Feature | 📊 Medium | After feature work |
| `/test-page-quick` | 🚀 Fast | ⭐ Critical Only | 📋 Basic | Daily checks, Quick validation |
| `/debug-failing-page` | 🐢 Slow | 🔍 One Page | 🔬 Deep | Bug fixing, Troubleshooting |
| `/test-workflow` | ⚡ Medium | 🔄 User Flow | 📊 Medium | UX validation, Integration |

---

## 📊 Output Format

All commands provide structured output:

### Success Output
```
✅ PASSED PAGES (82)
────────────────────────────────────────
✓ / (Dashboard)
✓ /products (Products)
✓ /chargebrite/customers (Customers)
...
```

### Error Output
```
❌ FAILED PAGES (5)
────────────────────────────────────────
✗ /classified-ads/checkout/123
  Error: Component failed to render
  Console: TypeError: Cannot read property 'id' of undefined
  
  Fix: Check if ad data is loaded before rendering checkout
  File: src/features/classified-ads/pages/CheckoutPage.tsx
```

### Not Implemented
```
⭕ NOT IMPLEMENTED (5)
────────────────────────────────────────
◯ /classified-ads/ads/create
  Note: Create Ad component not yet created
  Priority: High (blocking user workflow)
```

### Warnings
```
⚠️ WARNINGS (3)
────────────────────────────────────────
⚠ /products/wizard
  Warning: Slow loading time (4.2s)
  Suggestion: Consider code splitting or lazy loading
```

---

## 🔧 Troubleshooting

### Issue: "Cannot connect to application"

**Solution:**
```bash
# Make sure dev server is running
npm run dev
```

Then try the command again.

### Issue: "Command not found"

**Solution:**
1. Check that `.cursor/settings.json` has the `cursor.customCommands` section
2. Restart Cursor IDE
3. Try typing `/` to see if commands appear

### Issue: "All pages failing"

**Solution:**
This usually means:
- Dev server isn't running
- Wrong port (check if using 5173 or another port)
- Authentication issues

Try:
```
/test-page-quick
```

If that fails, start dev server and try again.

### Issue: "Too many false positives"

**Solution:**
Some pages might require authentication or specific data. Use:
```
/debug-failing-page
```

To investigate individual issues and determine if they're real errors or test data issues.

---

## 🎓 Learning Path

### Week 1: Basic Usage
- Use `/test-page-quick` daily
- Get familiar with the output format
- Learn to identify real issues vs test data issues

### Week 2: Feature Testing
- Use `/test-feature-pages` after working on features
- Compare before/after results
- Learn what "good" looks like for your features

### Week 3: Comprehensive Testing
- Use `/test-pages` for full audits
- Start tracking trends (more/less failures over time)
- Prioritize fixing critical issues

### Week 4: Advanced Usage
- Use `/debug-failing-page` for troubleshooting
- Use `/test-workflow` for UX validation
- Integrate into your development workflow

---

## 📈 Best Practices

### ✅ DO
- Run `/test-page-quick` every morning
- Use `/test-feature-pages` before committing
- Run `/test-pages` before deployment
- Use `/debug-failing-page` when stuck
- Track "not implemented" pages for planning

### ❌ DON'T
- Skip testing before PRs
- Ignore warnings (they accumulate)
- Test without dev server running
- Deploy with known failures
- Forget to investigate root causes

---

## 🔗 Related Documentation

- **Full Testing Guide**: `.cursor/commands/test-all-pages.md`
- **Interactive Testing**: `.cursor/commands/INTERACTIVE_PAGE_TESTING.md`
- **Quick Start**: `.cursor/commands/PAGE_TESTING_QUICK_START.md`
- **All Commands**: `.cursor/commands/README.md`

---

## 🎯 Command Decision Tree

```
Need to test?
├── Quick check? → /test-page-quick
├── One feature? → /test-feature-pages
├── Everything? → /test-pages
├── One page broken? → /debug-failing-page
└── Test user flow? → /test-workflow
```

---

## 🌟 Success Stories

### Before Deployment
```
Developer: /test-pages
Result: Found 3 critical errors before they hit production
Outcome: ✅ Saved embarrassment and user impact
```

### After Refactoring
```
Developer: /test-feature-pages
[Chargebrite]
Result: All pages still work after refactor
Outcome: ✅ Confident to merge PR
```

### Daily Development
```
Developer: /test-page-quick
Result: Dashboard broke after npm update
Outcome: ✅ Fixed before starting feature work
```

---

**Start testing now!** Just type `/` in Cursor chat and select a command. 🚀

