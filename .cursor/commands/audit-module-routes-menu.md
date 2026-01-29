# Audit Module Routes & Menu Items

Find all pages in a module that are missing routes or menu items in the navigation.

## What This Does

This command analyzes a feature module to:
- 🔍 Find all page components in the module
- 🛣️ Check if routes exist in `mainRoutes.tsx`
- 📋 Check if menu items exist in `Navbar.tsx`
- 📊 Generate a detailed report of missing routes and menu items
- 💡 Suggest fixes and improvements

## How to Use

### Method 1: Using the Slash Command

Simply type:
```
/audit-module-routes-menu
```

Then specify the module name when prompted.

### Method 2: Using the Script Directly

Run the Node.js script:
```bash
node scripts/audit-module-routes-menu.js <module-name>
```

Example:
```bash
node scripts/audit-module-routes-menu.js project-management
```

### Step 1: Specify the Module

Enter the module/feature name:
- `project-management`
- `classified-ads`
- `subscription-management`
- `event-checkout`
- `call-center`
- `opportunity`

### Step 2: Review Results

The command will:
1. Scan the module's `pages/` directory for all page components
2. Extract expected route paths from component names
3. Check `src/routing/routes/mainRoutes.tsx` for matching routes
4. Check `src/shared/components/layout/Navbar.tsx` for matching menu items
5. Generate a comprehensive report
6. Save detailed JSON report to `audit-results-{module}-{timestamp}.json`

## What It Checks

### Page Discovery
- ✅ Finds all `.tsx` files in `src/features/{module}/pages/`
- ✅ Identifies page components (files ending in `Page.tsx` or containing `Page`)
- ✅ Extracts component names and expected paths

### Route Verification
- ✅ Checks if route exists in `mainRoutes.tsx`
- ✅ Verifies route path matches expected pattern
- ✅ Checks if route uses lazy loading correctly
- ✅ Verifies component import matches page file

### Menu Item Verification
- ✅ Checks if menu item exists in `Navbar.tsx`
- ✅ Verifies menu item path matches route
- ✅ Checks if menu item has proper icon and description
- ✅ Verifies menu item is in correct dropdown section

## Example Output

```
🔍 Module Routes & Menu Audit Tool

📦 Module: project-management
🔍 Scanning pages directory...

Found 25 page components:
  ✅ DashboardPage.tsx
  ✅ ProjectsPage.tsx
  ✅ TasksPage.tsx
  ❌ AutomationListPage.tsx (missing route)
  ❌ IntegrationsPage.tsx (missing route)
  ✅ AnalyticsDashboardPage.tsx
  ...

════════════════════════════════════════════════════════════════════════════════

📊 Route Analysis:

✅ Routes Found: 20/25
❌ Missing Routes: 5/25

Missing Routes:
  • AutomationListPage.tsx
    Expected path: /project-management/automation
    File: src/features/project-management/pages/automation/AutomationListPage.tsx
    
  • IntegrationsPage.tsx
    Expected path: /project-management/integrations
    File: src/features/project-management/pages/integrations/IntegrationsPage.tsx
    
  • ResourceAllocationPage.tsx
    Expected path: /project-management/resource-allocation
    File: src/features/project-management/pages/ResourceAllocationPage.tsx

════════════════════════════════════════════════════════════════════════════════

📋 Menu Item Analysis:

✅ Menu Items Found: 18/20
❌ Missing Menu Items: 2/20

Missing Menu Items:
  • /project-management/automation
    Route exists but no menu item
    Suggested label: "Automations"
    Suggested icon: Zap
    
  • /project-management/integrations
    Route exists but no menu item
    Suggested label: "Integrations"
    Suggested icon: Plug

════════════════════════════════════════════════════════════════════════════════

💡 Recommendations:

1. Add missing routes to mainRoutes.tsx:
   - AutomationListPage → /project-management/automation
   - IntegrationsPage → /project-management/integrations
   - ResourceAllocationPage → /project-management/resource-allocation

2. Add missing menu items to Navbar.tsx:
   - Add "Automations" menu item with path /project-management/automation
   - Add "Integrations" menu item with path /project-management/integrations

3. Verify all routes use React.lazy() for code splitting

════════════════════════════════════════════════════════════════════════════════

📈 Summary:

Module:              project-management
Total Pages:         25
Routes Found:        20 (80%)
Routes Missing:      5 (20%)
Menu Items Found:    18 (90%)
Menu Items Missing:  2 (10%)
```

## Requirements

- Module must exist in `src/features/{module}/`
- Pages should be in `src/features/{module}/pages/`
- Routes file: `src/routing/routes/mainRoutes.tsx`
- Navbar file: `src/shared/components/layout/Navbar.tsx`

## How It Works

### Page Discovery Algorithm

1. **Scan Directory**: Recursively scan `src/features/{module}/pages/`
2. **Identify Pages**: Find all `.tsx` files that:
   - End with `Page.tsx` (e.g., `DashboardPage.tsx`)
   - Or contain `Page` in filename (e.g., `AutomationListPage.tsx`)
   - Or export a component with `Page` in name
3. **Extract Metadata**: Get component name, file path, and expected route path

### Route Matching Algorithm

1. **Parse Routes File**: Read `mainRoutes.tsx` and extract:
   - Route paths (e.g., `/project-management/automation`)
   - Component imports (e.g., `PMAutomationListPage`)
   - Lazy loading patterns
2. **Match Pages to Routes**: 
   - Match by component name (e.g., `AutomationListPage` → `PMAutomationListPage`)
   - Match by expected path pattern
   - Match by file structure (subdirectories → nested routes)

### Menu Item Matching Algorithm

1. **Parse Navbar File**: Read `Navbar.tsx` and extract:
   - Menu item paths
   - Menu item labels
   - Dropdown sections
2. **Match Routes to Menu Items**:
   - Exact path matching
   - Check if route has corresponding menu item
   - Verify menu item is in correct dropdown

## Common Patterns

### Page Naming Conventions

- `{Feature}Page.tsx` → `/module/{feature}`
- `{Feature}ListPage.tsx` → `/module/{feature}`
- `{Feature}DetailPage.tsx` → `/module/{feature}/:id`
- `Create{Feature}Page.tsx` → `/module/{feature}/new` or `/module/{feature}/create`
- `Edit{Feature}Page.tsx` → `/module/{feature}/:id/edit`

### Route Naming Conventions

- Component: `AutomationListPage` → Route: `PMAutomationListPage`
- Path: `/project-management/automation`
- Key: `project-management-automation`

### Menu Item Naming

- Label: Human-readable name (e.g., "Automations")
- Path: Must match route path exactly
- Icon: Appropriate lucide-react icon
- Description: Brief description of the page

## Tips

### Before Running

```bash
# Make sure module exists
ls src/features/{module}/pages/
```

### Understanding Results

- **✅ Found** - Route/menu item exists and is properly configured
- **❌ Missing** - Route/menu item doesn't exist and should be added
- **⚠️ Mismatch** - Route exists but path doesn't match expected pattern
- **🔍 Needs Review** - Route exists but configuration may need adjustment

### Common Issues

**Pages without routes:**
- Component exists but no route defined
- Route path doesn't match expected pattern
- Component name doesn't match route import

**Routes without menu items:**
- Route exists but not accessible via navigation
- Menu item path doesn't match route path
- Menu item in wrong dropdown section

**Menu items without routes:**
- Menu item points to non-existent route
- Route path changed but menu item not updated

## Output Files

Results can be saved to:
```
audit-results-{module}-{timestamp}.json
```

Contains:
- All discovered pages
- Route status for each page
- Menu item status for each route
- Suggested fixes
- File paths and line numbers

## Related Commands

- `test-module-routes` - Test routes after adding them
- `pre-flight-check` - Check codebase before changes
- `fix-and-verify` - Fix issues found during audit

## Workflow Example

1. Run this command to audit a module
2. Review missing routes and menu items
3. Add missing routes to `mainRoutes.tsx`
4. Add missing menu items to `Navbar.tsx`
5. Run `test-module-routes` to verify routes work
6. Re-run this command to confirm fixes

---

**Author:** Cursor AI  
**Category:** Development Tools  
**Tags:** audit, routes, navigation, menu, development

