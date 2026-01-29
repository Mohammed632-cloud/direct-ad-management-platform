# 📚 Documentation Index - Primary References

**Last Updated:** November 3, 2025

This is the authoritative index of all primary documentation. **Always reference these documents, not feature-specific or audit reports.**

---

## 🎯 Quick Reference Map

| Topic | Primary Document | Purpose |
|-------|-----------------|---------|
| **Design Tokens** | `DESIGN_TOKENS_REFERENCE.md` | Complete token reference |
| **Chart Design** | `CHART_DESIGN_STANDARDS.md` | Complete chart & data viz standards ⭐ |
| **Badge Colors** | `BADGE_COLOR_AUDIT_SUMMARY.md` | Badge/chip color standards & audit |
| **Architecture (Complete)** | `ENHANCED_MODULAR_ARCHITECTURE.md` | Complete architecture (2,380 lines) ⭐ |
| **Architecture (Overview)** | `PROJECT_ARCHITECTURE.md` | Quick overview (229 lines) |
| **Components Catalog** | `AVAILABLE_COMPONENTS_CATALOG.md` | All available shared components |
| **Design System** | `src/shared/design-system/README.md` | Design system overview |
| **Component Creation** | `src/shared/design-system/guides/component-creation.md` | How to create components |
| **Cursor Rules** | `.cursorrules` | AI development guidelines |
| **Cursor Commands** | `.cursor/commands/README.md` | All custom commands |

---

## 🎨 Design Tokens Documentation

### Primary Reference
**`DESIGN_TOKENS_REFERENCE.md`** - The authoritative source
- Complete color palette (Ocean theme)
- Spacing scale (space-1 through space-32)
- Typography tokens (text-xs through text-4xl)
- Animation/transition tokens
- Form field tokens
- Component-specific tokens

### Quick Reference
**`DESIGN_TOKEN_QUICK_REFERENCE.md`** - Condensed version
- Most commonly used tokens
- Quick lookup table
- Common patterns

### Additional Resources
- `src/shared/design-system/tokens/` - Token CSS files
  - `colors.css` - Color definitions
  - `spacing.css` - Spacing scale
  - `typography.css` - Typography tokens
  - `animations.css` - Animation tokens
  - `index.css` - Combined imports

### ❌ Do NOT Use
Audit reports (these are point-in-time snapshots, not references):
- `*_DESIGN_TOKEN_AUDIT.md`
- `*_DESIGN_TOKEN_FIX_SUMMARY.md`

---

## 🎨 Badge & Chip Color Standards

### Primary Reference
**`BADGE_COLOR_AUDIT_SUMMARY.md`** - Complete badge color standards & audit system
- Approved pastel color patterns (bg-*-100 text-*-800)
- Prohibited patterns (no black, no gray-900, no solid colors)
- Audit and fix scripts
- Usage examples and best practices
- Integration with development workflow

### Commands
- `npm run audit:badge-colors` - Run badge color audit
- `npm run fix:badge-colors` - Apply automatic fixes
- `npm run fix:badge-colors-preview` - Preview fixes (dry run)

### Related Files
- `.cursor/commands/audit-badge-colors.md` - Command documentation
- `scripts/audit-badge-colors.cjs` - Audit script
- `scripts/fix-badge-colors.cjs` - Fix script
- `src/shared/design-system/components/tables.md` - Table badge standards

---

## 📊 Chart & Data Visualization Standards

### Primary Reference
**`CHART_DESIGN_STANDARDS.md`** - The authoritative chart design guide ⭐
- **Complete standards** for all charts and data visualizations
- Color requirements (Ocean 800 titles, fluorescent 500-600 data)
- Tooltip standards (mandatory on all data points)
- Background requirements (white only, no solid fills)
- Forbidden elements (no black, no solid backgrounds)
- Responsive & accessibility standards
- Implementation checklist
- Audit process for existing charts

### Key Requirements Summary
1. **Titles**: Ocean 800 (`var(--color-ocean-800)`) - rgb(7, 89, 133)
2. **Data Colors**: Fluorescent 500-600 range for visual impact
3. **Tooltips**: Required on ALL data points
4. **Backgrounds**: Pure white only
5. **No Black**: Use ocean/gray tones instead
6. **Design Tokens**: Always use tokens, never hardcode

### Feature-Specific Chart Documentation
**Opportunity Reports** (feature-specific, use Chart Design Standards as primary):
- `src/features/opportunity/utils/CHART_UTILITIES_GUIDE.md` - Utility functions
- `src/features/opportunity/utils/CHART_IMPLEMENTATION_CHECKLIST.md` - Implementation checklist
- `src/features/opportunity/utils/CHART_QUICK_REFERENCE.md` - Quick reference
- `src/features/opportunity/constants/chartColors.ts` - Color constants

### ❌ Do NOT Use as Primary Reference
Feature-specific docs are supplementary only. Always start with `CHART_DESIGN_STANDARDS.md`:
- `*_CHART_AUDIT.md` - Audit reports (historical)
- `*_CHART_*_PROGRESS.md` - Progress tracking (historical)
- Feature-specific chart docs without checking primary standards first

---

## 🏗️ Architecture Documentation

### Primary Reference
**`ENHANCED_MODULAR_ARCHITECTURE.md`** - The authoritative complete architecture guide (2,380 lines)
- **Complete implementation guide** with advanced patterns
- Dependency injection system (12+ adapters)
- Feature registry and portability
- Security configurations & audit trails
- Performance monitoring & optimization
- Testing utilities & dev tools
- Migration scripts & tools
- Feature manifests & compatibility
- Everything needed for production architecture

### Quick Overview
**`PROJECT_ARCHITECTURE.md`** - Basic overview (229 lines)
- Good for quick intro and onboarding
- Basic project structure
- Feature organization fundamentals
- Shared resources overview
- Use for: Quick reference, team onboarding

### Which Architecture Doc to Use?
**`ARCHITECTURE_REFERENCE_GUIDE.md`** - Comparison guide
- Explains difference between ENHANCED vs PROJECT versions
- When to use which document
- Content comparison
- Learning path
- Decision tree

### Architecture Deep Dives
**`ARCHITECTURE_INDEX.md`** - Index to specialized docs
Links to:
- `ARCHITECTURE_OVERVIEW.md` - Big picture & principles
- `ARCHITECTURE_FEATURES.md` - Feature system
- `ARCHITECTURE_DEVELOPMENT.md` - Development workflow
- `ARCHITECTURE_BENEFITS.md` - Why this architecture
- `ARCHITECTURE_QUALITY.md` - Quality standards
- `ARCHITECTURE_USAGE.md` - Usage guidelines
- `ARCHITECTURE_COMPLIANCE_AUDIT.md` - Compliance checks

### Feature-Specific Architecture
- `src/features/[feature]/ARCHITECTURE.md` - Only for that feature
- `src/features/[feature]/README.md` - Feature documentation

### ❌ Do NOT Use
- `*_ARCHITECTURE_STRATEGY.md` - Feature-specific strategies
- `MODULAR_ARCHITECTURE_MIGRATION_*.md` - Historical migration docs

---

## 📦 Component Documentation

### Primary Component Catalog
**`AVAILABLE_COMPONENTS_CATALOG.md`** - Master list of all shared components
- ⚠️ CHECK THIS FIRST before creating any component!
- Organized by category
- Includes all shared UI components
- Links to component locations

### Approved Components Registry
**`src/shared/design-system/APPROVED_COMPONENTS_REGISTRY.md`**
- Officially approved components
- Component specifications
- Usage guidelines

### Shared Components Guide
**`SHARED_COMPONENTS_GUIDE.md`**
- How to use shared components
- When to create shared vs feature components
- Component standards

### Component Patterns & Standards
**`src/shared/design-system/components/*.md`**
- `forms.md` - Form patterns
- `tables.md` - Table patterns
- `multi-select.md` - Multi-select standard
- `tooltips.md` - Tooltip implementation
- `dropdowns.md` - Dropdown patterns
- `accordion-views.md` - Accordion patterns
- `filter-bars.md` - Filter bar patterns
- And more...

### ❌ Do NOT Use
- `COMPONENT_CLEANUP_*.md` - Historical cleanup docs
- Feature-specific component docs (only use for that feature)

---

## 🎨 Design System Documentation

### Overview
**`src/shared/design-system/README.md`** - Design system introduction
- Structure overview
- Core principles
- Token organization
- Component categories

### Implementation Guides
**`src/shared/design-system/guides/`**
- `component-creation.md` - How to create components
- `DROPDOWN_DESIGN_STANDARDS.md` - Dropdown & select standards ⚠️ NO text wrapping
- `css-architecture.md` - CSS/styling standards
- `accessibility.md` - Accessibility guidelines
- `testing.md` - Testing guidelines
- `migration.md` - Migration guides

### Token Files (CSS)
**`src/shared/design-system/tokens/`**
- `colors.css` - Color palette
- `spacing.css` - Spacing scale
- `typography.css` - Typography
- `animations.css` - Animations
- `borders.css` - Border styles
- `shadows.css` - Shadow styles
- `layout.css` - Layout tokens
- `index.css` - Combined imports

---

## 🔧 Development Guidelines

### Cursor AI Rules
**`.cursorrules`** - AI development guidelines
- Mandatory pre-flight checks
- Design token requirements
- Architecture compliance
- Code quality standards
- Development workflow

### Cursor Commands
**`.cursor/commands/README.md`** - All custom commands
- Complete command reference
- Workflow guides
- Quick reference

### Individual Commands
**`.cursor/commands/*.md`**
- `pre-flight-check.md`
- `design-token-check.md`
- `component-review.md`
- `audit-component.md`
- `accessibility-audit.md`
- `create-feature.md`
- `refactor-cleanup.md`
- `pr-ready.md`
- `debug-assistant.md`
- `test-generator.md`
- `performance-check.md`
- `security-audit.md`
- `api-integration.md`
- `breaking-changes.md`
- `doc-generator.md`

---

## 🚀 Feature Documentation

### Feature Structure
Each feature has its own documentation:
```
src/features/[feature-name]/
├── README.md                    # Feature overview & usage
├── ARCHITECTURE.md (optional)   # Feature-specific architecture
└── docs/                        # Additional feature docs
```

### Feature-Specific Guidelines
Only use feature docs when working within that specific feature!

---

## 📝 Project Documentation

### Project README
**`README.md`** - Project root README
- Project overview
- Setup instructions
- Development workflow
- Deployment

### Specialized Guides
- `CHARGEBRITE_README.md` - ChargeBrite integration
- `SHARED_COMPONENTS_GUIDE.md` - Shared component usage
- `COMPONENT_NAMING_GUIDE.md` - Naming conventions

---

## 🎯 Quick Lookup: What Document Do I Need?

### "I need to check available colors/spacing/fonts"
→ **`DESIGN_TOKENS_REFERENCE.md`**

### "I need badge/chip colors for tables"
→ **`BADGE_COLOR_AUDIT_SUMMARY.md`**

### "I need to understand the project structure"
→ **`ENHANCED_MODULAR_ARCHITECTURE.md`** (complete guide)
→ Or **`PROJECT_ARCHITECTURE.md`** (quick overview)

### "I need to check if a component exists"
→ **`AVAILABLE_COMPONENTS_CATALOG.md`**

### "I'm creating a new component"
→ **`src/shared/design-system/guides/component-creation.md`**

### "I'm creating a dropdown or select component"
→ **`src/shared/design-system/guides/DROPDOWN_DESIGN_STANDARDS.md`**

### "I need to know form patterns"
→ **`src/shared/design-system/components/forms.md`**

### "I need accessibility guidelines"
→ **`src/shared/design-system/guides/accessibility.md`**

### "I need to understand feature structure"
→ **`ENHANCED_MODULAR_ARCHITECTURE.md`** (Section: Enhanced Project Structure & Dependency Injection)
→ Or **`PROJECT_ARCHITECTURE.md`** (Section: Feature-Based Organization - basic version)

### "I'm working on a specific feature"
→ **`src/features/[feature]/README.md`**

### "I need to know cursor commands"
→ **`.cursor/commands/README.md`**

### "I need coding rules and guidelines"
→ **`.cursorrules`**

---

## 📂 Document Hierarchy

### Level 1: Primary References (Always Use These)
```
DESIGN_TOKENS_REFERENCE.md
ENHANCED_MODULAR_ARCHITECTURE.md         ← PRIMARY architecture (complete)
PROJECT_ARCHITECTURE.md                  ← Quick architecture overview
AVAILABLE_COMPONENTS_CATALOG.md
src/shared/design-system/README.md
.cursorrules
```

### Level 2: Implementation Guides
```
src/shared/design-system/guides/
src/shared/design-system/components/
SHARED_COMPONENTS_GUIDE.md
.cursor/commands/README.md
```

### Level 3: Feature-Specific Docs
```
src/features/[feature]/README.md
src/features/[feature]/ARCHITECTURE.md
src/features/[feature]/docs/
```

### Level 4: Historical/Point-in-Time Docs (Reference Only)
```
*_AUDIT.md
*_FIX_SUMMARY.md
*_MIGRATION_*.md
*_IMPLEMENTATION_SUMMARY.md
```

---

## 🚫 Documents to AVOID in Commands

These are historical snapshots or feature-specific:

### Audit Reports
- Any file ending in `_AUDIT.md`
- Any file ending in `_AUDIT_REPORT.md`
- Any file with `_FIX_SUMMARY.md`

### Migration Documents
- Any file with `_MIGRATION_*.md` (historical)

### Implementation Summaries
- Any file ending in `_IMPLEMENTATION_SUMMARY.md` (point-in-time)

### Feature-Specific (unless working in that feature)
- `src/features/*/ARCHITECTURE.md`
- `src/features/*/docs/*.md`

---

## ✅ Verification Checklist

When adding a new documentation reference to commands or code:

- [ ] Is this a PRIMARY reference document?
- [ ] Is this at project/shared level (not feature-specific)?
- [ ] Is this the LATEST version (not a historical doc)?
- [ ] Is this listed in DOCUMENTATION_INDEX.md?
- [ ] Is this a living document (not a snapshot/report)?

---

## 🔄 Keeping This Index Updated

When adding new primary documentation:

1. Add to this index under appropriate section
2. Update `.cursor/commands/*.md` to reference it
3. Update `.cursorrules` if it affects development rules
4. Update `README.md` if it affects project setup

---

## 📞 Need Help Finding a Document?

Use this decision tree:

```
What do you need?
├─ Styling/Colors/Spacing/Fonts?
│  └─ DESIGN_TOKENS_REFERENCE.md
├─ Project Structure/Architecture?
│  ├─ ENHANCED_MODULAR_ARCHITECTURE.md (complete - 2,380 lines)
│  └─ PROJECT_ARCHITECTURE.md (overview - 229 lines)
├─ Check if component exists?
│  └─ AVAILABLE_COMPONENTS_CATALOG.md
├─ How to create a component?
│  └─ src/shared/design-system/guides/component-creation.md
├─ Component patterns (forms, tables, etc.)?
│  └─ src/shared/design-system/components/[pattern].md
├─ Working on specific feature?
│  └─ src/features/[feature]/README.md
└─ Cursor commands?
   └─ .cursor/commands/README.md
```

---

**Remember: Always use PRIMARY references from this index, not audit reports or feature-specific docs (unless working within that feature)!**

