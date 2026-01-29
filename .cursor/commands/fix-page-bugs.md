---
name: fix-page-bugs
description: Automatically detect, analyze, and fix page loading errors using Playwright
---

# 🐛 Automated Page Bug Fixer

Automatically detects, analyzes, and fixes page loading errors using Playwright browser automation. This command will:

1. ✅ Launch Playwright and navigate to the page
2. ✅ Detect if the page loads correctly
3. ✅ Capture console errors if the page fails
4. ✅ Analyze errors and identify root causes
5. ✅ Automatically fix the code
6. ✅ Retest the page
7. ✅ Repeat until fixed or max iterations reached

---

## 🚀 Usage

### Basic Usage

```
/fix-page-bugs /path/to/page
```

Example:
```
/fix-page-bugs /chargebrite/customers
```

### Advanced Usage

```
/fix-page-bugs /path/to/page --max-iterations=5 --base-url=http://localhost:5173
```

### Options

- `--max-iterations=N` - Maximum number of fix attempts (default: 5)
- `--base-url=URL` - Base URL for testing (default: http://localhost:5173)
- `--headless` - Run browser in headless mode (default: false, shows browser)
- `--timeout=MS` - Page load timeout in milliseconds (default: 30000)
- `--verbose` - Show detailed debugging output

---

## 🔄 How It Works

### Step 1: Page Load Test
- Launches Playwright browser
- Navigates to the specified page
- Waits for page to load (or timeout)
- Checks for successful load indicators

### Step 2: Error Detection
If page fails to load:
- Captures all console errors
- Captures network errors
- Takes screenshot for debugging
- Extracts error stack traces

### Step 3: Error Analysis
- Parses error messages and stack traces
- Identifies file and line number
- Determines error type (TypeError, ReferenceError, etc.)
- Analyzes root cause

### Step 4: Automatic Fix
- Reads the problematic file
- Applies fix based on error type:
  - **Missing imports** → Add import statements
  - **Undefined variables** → Add null checks or default values
  - **Type errors** → Fix type mismatches
  - **Syntax errors** → Fix syntax issues
  - **Missing components** → Create placeholder or fix import
- Saves the fixed file

### Step 5: Retest
- Waits for dev server to reload (if needed)
- Navigates to page again
- Checks if errors are resolved
- Repeats from Step 2 if errors remain

### Step 6: Success Report
- Shows summary of fixes applied
- Lists all files modified
- Provides verification steps

---

## 📋 Example Output

```
🔍 Testing page: /chargebrite/customers

✅ Page loaded successfully!
No errors detected.

---

🔍 Testing page: /products/123

❌ Page failed to load
📊 Captured 2 console errors:

1. TypeError: Cannot read property 'map' of undefined
   File: src/features/products/components/ProductList.tsx:45
   Stack: ProductList.render -> ProductList.map

2. ReferenceError: productService is not defined
   File: src/features/products/pages/ProductPage.tsx:12

🔧 Analyzing errors...

✅ Fix 1: Added null check for products array
   Modified: src/features/products/components/ProductList.tsx
   Change: Added optional chaining and default value

✅ Fix 2: Added missing import for productService
   Modified: src/features/products/pages/ProductPage.tsx
   Change: Added import statement

🔄 Retesting page...

✅ Page loaded successfully!
All errors resolved.

📊 Summary:
- Files modified: 2
- Errors fixed: 2
- Iterations: 1
- Status: ✅ SUCCESS
```

---

## 🎯 Supported Error Types

### 1. Import Errors
- Missing imports
- Incorrect import paths
- Circular dependencies
- Type-only imports

### 2. Runtime Errors
- `Cannot read property 'X' of undefined`
- `X is not defined`
- `X is not a function`
- `Maximum update depth exceeded`

### 3. Type Errors
- Type mismatches
- Missing type definitions
- Incorrect prop types

### 4. Syntax Errors
- Missing brackets/parentheses
- Incorrect JSX syntax
- Invalid TypeScript syntax

### 5. Component Errors
- Missing components
- Incorrect component usage
- Hook violations

---

## ⚙️ Configuration

The script uses these defaults (can be overridden):

```typescript
{
  baseURL: 'http://localhost:5173',
  maxIterations: 5,
  timeout: 30000,
  headless: false,
  waitForReload: 2000, // Wait time after file changes
}
```

---

## 🛡️ Safety Features

### Backup System
- Creates backup before modifying files
- Stores backups in `.backups/` directory
- Can restore from backup if needed

### Rollback Protection
- Only modifies files that are clearly causing errors
- Validates TypeScript syntax after changes
- Checks for syntax errors before retesting

### Max Iterations
- Prevents infinite loops
- Stops after max attempts
- Reports what couldn't be fixed

### File Validation
- Checks file exists before editing
- Validates file syntax after editing
- Ensures imports are correct

---

## 📝 Best Practices

### 1. Start Dev Server First
```bash
npm run dev
```

### 2. Test One Page at a Time
Focus on fixing one page completely before moving to the next.

### 3. Review Changes
After the agent finishes, review the changes it made to ensure they're correct.

### 4. Commit After Success
Once a page is fixed, commit the changes so you can rollback if needed.

### 5. Use Verbose Mode for Debugging
```bash
/fix-page-bugs /path/to/page --verbose
```

---

## 🚨 Limitations

### What It CAN Fix
- ✅ Missing imports
- ✅ Undefined variable access
- ✅ Basic type errors
- ✅ Simple syntax errors
- ✅ Missing null checks

### What It CANNOT Fix
- ❌ Complex business logic errors
- ❌ Database connection issues
- ❌ API endpoint problems
- ❌ Authentication/authorization issues
- ❌ Design/layout problems
- ❌ Performance issues

### When to Use Manual Fixing
- Errors require domain knowledge
- Multiple interdependent files need changes
- Error is in third-party library
- Fix requires architectural changes

---

## 🔗 Related Commands

- `/test-pages` - Test all pages for errors
- `/test-page-quick` - Quick smoke test
- `/debug-failing-page` - Deep debugging for one page
- `/fix-and-verify` - Manual fix-and-verify loop

---

## 💡 Tips

1. **Watch the Browser**: Keep browser visible (don't use `--headless`) to see what's happening
2. **Check Dev Server**: Ensure your dev server is running and hot-reloading
3. **Review Logs**: Check terminal output for detailed error analysis
4. **Incremental Fixes**: The agent fixes one error at a time, so be patient
5. **Manual Override**: If agent gets stuck, stop it and fix manually

---

## 🎓 Example Scenarios

### Scenario 1: Missing Import
```
Error: productService is not defined
→ Agent adds: import { productService } from '@/services/products'
```

### Scenario 2: Undefined Property Access
```
Error: Cannot read property 'name' of undefined
→ Agent adds: product?.name ?? 'Unknown'
```

### Scenario 3: Missing Component
```
Error: 'ProductCard' is not defined
→ Agent checks imports and adds missing import or creates placeholder
```

### Scenario 4: Hook Violation
```
Error: Hooks can only be called inside function components
→ Agent moves hook to top level of component
```

---

**Ready to automatically fix your page bugs!** 🚀







