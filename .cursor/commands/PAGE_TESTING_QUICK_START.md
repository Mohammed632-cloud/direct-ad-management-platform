# Page Testing - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Start Your Dev Server

```bash
npm run dev
```

Wait for: `Local: http://localhost:5173/`

### Step 2: Run Automated Test

```bash
npm run test:pages
```

### Step 3: View Results

```bash
start page-test-report.html
```

That's it! 🎉

---

## 📊 What You'll Get

### Console Output
```
╔═════════════════════════════════════════════════════════════════╗
║          AUTOMATED APPLICATION PAGE TESTING                    ║
╚═════════════════════════════════════════════════════════════════╝

📍 Extracting routes from codebase...
✓ Found 87 routes to test

Summary:
  Total Pages:        95
  ✓ Passed:          82
  ✗ Failed:          5
  ⚠ Warnings:        3
  ◯ Not Implemented: 5
```

### HTML Report (Beautiful & Interactive)
- 📊 Visual summary dashboard
- 🔴 Failed pages with error details
- ⚪ Not implemented pages list
- ⚠️ Warnings and suggestions
- ✅ All passed pages
- 🔍 Filterable by status

### JSON Report (For Automation)
- Machine-readable format
- CI/CD integration ready
- Historical tracking possible
- Custom analysis support

---

## 💡 Common Use Cases

### Daily Development Check
```bash
# Quick health check
npm run test:pages

# If issues found, use interactive mode:
# Just ask Cursor AI: "Debug the failing pages from my test report"
```

### Before Committing Code
```bash
# Full verbose test
npm run test:pages:verbose

# Review what you broke/fixed
open page-test-report.html
```

### CI/CD Integration
```yaml
# .github/workflows/test.yml
- name: Test Pages
  run: |
    npm run dev &
    npm run test:pages
```

---

## 🎯 Quick Commands Cheat Sheet

```bash
# Basic test (recommended)
npm run test:pages

# Show all details
npm run test:pages:verbose

# Custom URL (staging, production)
npm run test:pages -- --url=https://staging.example.com

# HTML report only
npm run test:pages:html

# JSON report only  
npm run test:pages:json

# Combine options
npm run test:pages -- --url=http://localhost:3000 --verbose --format=both
```

---

## 🔧 Troubleshooting

### ❌ Problem: "Cannot connect"
**Fix:** 
```bash
npm run dev  # Make sure server is running
```

### ❌ Problem: "No routes found"
**Fix:** Check your route files exist:
- `src/shared/hooks/usePageContext.ts`
- `src/routing/routes/mainRoutes.tsx`

### ❌ Problem: "Too many false positives"
**Fix:** Use interactive mode with Cursor AI:
```
"Test my pages interactively and handle authentication"
```

---

## 📖 Learn More

- **Full Documentation**: `.cursor/commands/test-all-pages.md`
- **Interactive Testing**: `.cursor/commands/INTERACTIVE_PAGE_TESTING.md`
- **All Commands**: `.cursor/commands/README.md`

---

## 🤖 Try Interactive Testing Now

Instead of running the script, you can ask Cursor AI:

> "Test all pages in my application and create a report"

Cursor AI will:
1. ✅ Navigate to your app
2. ✅ Click through all routes
3. ✅ Capture errors and screenshots
4. ✅ Generate detailed report
5. ✅ Suggest fixes

**Try it!** Just ask in natural language.

---

## 📈 Best Practices

### ✅ DO
- Run tests before committing
- Review HTML report weekly
- Track "Not Implemented" pages
- Fix critical failures first
- Use verbose mode when debugging

### ❌ DON'T
- Skip testing before PRs
- Ignore warnings (they accumulate)
- Test without dev server running
- Commit broken pages
- Forget to review the report

---

## 🎓 Examples

### Example 1: "What's broken?"
```bash
npm run test:pages
# Look at "FAILED PAGES" section
```

### Example 2: "What's not implemented?"
```bash
npm run test:pages
# Look at "NOT IMPLEMENTED" section
# Prioritize by importance
```

### Example 3: "Did my changes break anything?"
```bash
# Before changes
npm run test:pages
cp page-test-report.json before.json

# After changes
npm run test:pages
cp page-test-report.json after.json

# Compare
diff before.json after.json
```

### Example 4: "Test specific feature"
Ask Cursor AI:
```
"Test all the Chargebrite pages and tell me which ones are broken"
```

---

## 🌟 Pro Tips

1. **Bookmark the HTML report** - Easy to review regularly
2. **Add to pre-commit hook** - Catch issues early
3. **Use with TypeScript checks** - Comprehensive quality
4. **Track progress over time** - Save historical reports
5. **Combine with other tools** - Design tokens, badges, etc.

---

## 🎉 You're Ready!

Now you can:
- ✅ Find broken pages automatically
- ✅ Identify missing implementations
- ✅ Track progress over time
- ✅ Ensure quality before deployment
- ✅ Debug issues interactively

**Start testing now:**
```bash
npm run test:pages
```

**Questions?** Ask Cursor AI:
```
"Help me understand my page test results"
```

