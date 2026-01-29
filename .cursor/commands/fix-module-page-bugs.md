# Fix Module Page Bugs

Automatically runs the Playwright-based `/fix-page-bugs` workflow against **every route in a feature module**.

---

## What This Does

- 🔍 Discovers all routes belonging to a module (using `scripts/test-all-pages.cjs`)
- 🧭 Expands parameterized routes with safe test IDs
- 🛠️ Runs `scripts/fix-page-bugs.ts` sequentially for each route
- 📋 Prints per-route status plus a module-wide summary
- ⚠️ Highlights any pages that still need manual attention

---

## Usage

```
/fix-module-pages <module> [options]
```

Examples:

```
/fix-module-pages subscription-management
/fix-module-pages chargebrite --headless --limit=10
/fix-module-pages subscription-portal --dry-run
```

---

## Supported Modules

| Module Input | Routes Covered |
|--------------|----------------|
| `subscription-management`, `chargebrite`, `subscription` | `/chargebrite/*`, `/subscription-management/*`, `/subscription-reports/*`, `/subscription-billing/*` |
| `subscription-portal`, `portal` | `/portal/*` |
| `classified-ads`, `classified`, `classifieds` | `/classified-ads/*` |

> ✅ More modules can be added by updating `MODULE_DEFINITIONS` inside `scripts/fix-module-page-bugs.ts`.

---

## Options

| Flag | Description | Default |
|------|-------------|---------|
| `--base-url=http://localhost:5173` | Override dev server URL | `http://localhost:5173` |
| `--max-iterations=5` | Max fix attempts per page | `5` |
| `--timeout=30000` | Page load timeout (ms) | `30000` |
| `--reload-wait=2000` | Wait after code change (ms) | `2000` |
| `--headless` | Run Playwright headless | Browser visible |
| `--limit=20` | Only process first N routes | Unlimited |
| `--dry-run` | List routes without fixing | Disabled |

---

## Prerequisites

1. `npm run dev` (Vite app) must be running  
2. Optional: `npm run graphql:server` if the module depends on GraphQL  
3. Playwright browsers installed (`npx playwright install` if needed)

---

## Example Output

```
╔═══════════════════════════════════════════════════════════════╗
║     MODULE-WIDE PAGE FIXER                                    ║
╚═══════════════════════════════════════════════════════════════╝

Module: Chargebrite Subscription Management
Description: Admin subscription dashboards, plans, invoices, and lifecycle tooling.
Base URL: http://localhost:5173

📍 Discovering routes...
📋 Routes discovered: 42

[1/42] Fixing /chargebrite/subscriptions
   ✅ Success (1 iteration)

[2/42] Fixing /chargebrite/invoices
   ⚠️  Still needs attention
      Last error: Cannot read properties of undefined (reading 'map')

============================================================
📊 Module Summary
============================================================
Routes attempted: 42
✅ Success: 39
⚠️  Requires review: 3
```

---

## Behind the Scenes

- Script: `scripts/fix-module-page-bugs.ts`
- Relies on: `scripts/fix-page-bugs.ts`, `scripts/test-all-pages.cjs`
- Creates backups in `.backups/` before modifying files

---

## Tips

1. Start with `--dry-run` to confirm the route list  
2. Use `--limit` for faster spot-checks during development  
3. Re-run the command after manual fixes to ensure the module is green  
4. Add new module matchers in `MODULE_DEFINITIONS` when new features ship  

Ready to clean up entire modules automatically! 🚀

