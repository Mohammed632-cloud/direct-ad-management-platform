# 🚀 Quick Start: Automated Page Bug Fixer

## What It Does

Automatically fixes page loading errors by:
1. Testing the page with Playwright
2. Capturing console errors
3. Analyzing and fixing the code
4. Retesting until fixed

---

## ⚡ Quick Usage

### Basic Command

```bash
npm run fix:page-bugs /path/to/page
```

### Examples

```bash
# Fix a specific page
npm run fix:page-bugs /chargebrite/customers

# Fix with custom options
npm run fix:page-bugs /products/123 --max-iterations=10

# Run in headless mode
npm run fix:page-bugs /dashboard --headless
```

### Via Cursor Slash Command

In Cursor chat, type:
```
/fix-page-bugs /path/to/page
```

---

## 📋 Prerequisites

1. **Dev server running**
   ```bash
   npm run dev
   ```

2. **Playwright installed** (should already be installed)
   ```bash
   npx playwright install
   ```

---

## 🎯 Common Use Cases

### Case 1: Page Won't Load
```bash
npm run fix:page-bugs /chargebrite/subscriptions
```

### Case 2: Console Errors
```bash
npm run fix:page-bugs /products --verbose
```

### Case 3: After Code Changes
```bash
npm run fix:page-bugs /dashboard --max-iterations=3
```

---

## 🔧 Options

| Option | Description | Default |
|-------|-------------|---------|
| `--max-iterations=N` | Max fix attempts | 5 |
| `--base-url=URL` | Base URL | http://localhost:5173 |
| `--headless` | Hide browser | false |
| `--timeout=MS` | Page timeout | 30000 |
| `--verbose` | Detailed output | false |

---

## ✅ What Gets Fixed

- ✅ Missing imports
- ✅ Undefined variables
- ✅ Null/undefined property access
- ✅ Basic syntax errors

## ❌ What Doesn't Get Fixed

- ❌ Business logic errors
- ❌ Database issues
- ❌ API problems
- ❌ Complex architectural issues

---

## 📊 Example Output

```
╔═══════════════════════════════════════════════════════════════╗
║         AUTOMATED PAGE BUG FIXER                              ║
╚═══════════════════════════════════════════════════════════════╝

Page: /chargebrite/customers
Base URL: http://localhost:5173
Max Iterations: 5

============================================================
Iteration 1/5
============================================================

🔍 Navigating to: http://localhost:5173/chargebrite/customers
❌ Page failed to load
📊 Captured 2 console error(s)

1. CONSOLE: customerService is not defined
   File: http://localhost:5173/src/features/chargebrite/pages/CustomersPage.tsx
   Line: 12

2. CONSOLE: Cannot read property 'map' of undefined
   File: http://localhost:5173/src/features/chargebrite/components/CustomerList.tsx
   Line: 45

🔧 Analyzing errors...

📝 Analyzing: src/features/chargebrite/pages/CustomersPage.tsx
   Error type: missing_import
   Strategy: add_import
   ✅ Fixed!
      - Added import for customerService

📝 Analyzing: src/features/chargebrite/components/CustomerList.tsx
   Error type: null_access
   Strategy: add_null_check
   ✅ Fixed!
      - Added optional chaining for map on line 45

⏳ Waiting 2000ms for dev server to reload...

============================================================
Iteration 2/5
============================================================

🔍 Navigating to: http://localhost:5173/chargebrite/customers
✅ Page loaded successfully!
⏱️  Load time: 1234ms

============================================================
📊 SUMMARY
============================================================

✅ SUCCESS: Page is now loading correctly!

Files modified: 2
Iterations: 2
Status: ✅ SUCCESS

Modified files:
  - src/features/chargebrite/pages/CustomersPage.tsx
  - src/features/chargebrite/components/CustomerList.tsx
```

---

## 🛡️ Safety Features

- **Backups**: All files are backed up before modification
- **Validation**: Syntax checked after each fix
- **Max Iterations**: Prevents infinite loops
- **Rollback**: Backups stored in `.backups/` directory

---

## 💡 Tips

1. **Watch the browser** - Keep it visible to see what's happening
2. **Review changes** - Check the modified files after fixing
3. **Commit often** - Save your progress
4. **Use verbose mode** - For detailed debugging info

---

## 🆘 Troubleshooting

### "Cannot connect to server"
→ Make sure dev server is running: `npm run dev`

### "No fixes could be applied"
→ Error might be too complex for auto-fix. Fix manually.

### "File not found"
→ Error might be in a third-party library or build artifact.

---

## 📚 More Info

See full documentation: `.cursor/commands/fix-page-bugs.md`







