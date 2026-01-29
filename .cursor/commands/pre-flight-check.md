---
name: pre-flight-check
description: Run mandatory checks before writing any code
---

# 🚨 MANDATORY PRE-FLIGHT CHECK

Before writing ANY code, verify the following:

## 1. Design Tokens Only ✅
- NO hardcoded colors (#hex, rgb(), named colors like 'blue')
- NO hardcoded spacing (px values)
- NO hardcoded font sizes (px values)
- All values must use CSS custom properties from design system

## 2. Check Existing Components ✅
- Search in `src/shared/components/ui/` for similar components
- Can we reuse or extend an existing component?
- Review `AVAILABLE_COMPONENTS_CATALOG.md` if it exists

## 3. Form Labels Color ✅
- ALL form labels MUST use `var(--label-color)`
- This equals `var(--color-ocean-600)` - NEVER use the hex value directly

## 4. No CSS Files in Features ✅
- Feature folders should NOT contain .css files
- All styling through design system components or CSS custom properties
- Check `src/shared/design-system/` for styling patterns

## 5. Reference Documentation ✅
- Open `DESIGN_TOKENS_REFERENCE.md` for token values (PRIMARY REFERENCE)
- Check `ENHANCED_MODULAR_ARCHITECTURE.md` for complete architecture (PRIMARY - 2,380 lines)
  - Or `PROJECT_ARCHITECTURE.md` for quick overview (229 lines)
- Check `AVAILABLE_COMPONENTS_CATALOG.md` for existing components
- Review `src/shared/design-system/guides/component-creation.md` for component patterns
- See `DOCUMENTATION_INDEX.md` for all primary reference documents

---

## Report Format

Provide a checklist report:
- ✅ PASS or ❌ FAIL for each item
- Specific violations with file locations and line numbers
- Recommended fixes using proper design tokens
- Links to relevant documentation

**After this check, proceed with implementation only if all checks pass.**

