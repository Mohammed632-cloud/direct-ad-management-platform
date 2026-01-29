---
name: check-test-coverage
description: Analyze unit test and E2E test coverage for a module
---

# 🧪 Check Test Coverage

Analyze unit test (Vitest) and E2E test (Playwright) coverage for a specific module or the entire codebase.

## Usage

```
/check-test-coverage [module-name]
```

**Examples:**
- `/check-test-coverage subscription-management`
- `/check-test-coverage classified-ads`
- `/check-test-coverage email-marketing`
- `/check-test-coverage` (analyzes all modules)

If no module is provided, shows a summary of test coverage across all features.

---

## Analysis Steps

When this command is invoked, perform the following analysis:

### Step 1: Identify Source Files

Scan the module directory for:
- `src/features/[module-name]/components/**/*.tsx` → Component files
- `src/features/[module-name]/services/**/*.ts` → Service files
- `src/features/[module-name]/hooks/**/*.ts` → Hook files
- `src/features/[module-name]/utils/**/*.ts` → Utility files
- `src/features/[module-name]/pages/**/*.tsx` → Page files

**Exclude:**
- `*.test.ts`, `*.test.tsx`
- `*.spec.ts`, `*.spec.tsx`
- `*.d.ts`
- `index.ts` (barrel exports)
- `types/*.ts`
- `testing/**/*`
- `mocks/**/*`
- `__tests__/**/*`

---

### Step 2: Find Unit Tests (Vitest)

Locate unit test files:
- `src/features/[module-name]/**/__tests__/*.test.{ts,tsx}`
- `src/features/[module-name]/**/*.test.{ts,tsx}`

**Check:**
- Which source files have corresponding test files
- Which source files are missing tests
- Test file naming convention adherence

---

### Step 3: Find E2E Tests (Playwright)

Locate E2E test files:
- `src/features/[module-name]/testing/e2e/tests/*.spec.ts`
- `src/features/[module-name]/testing/e2e/tests/*.test.ts`

**Check:**
- Which pages/flows have E2E tests
- Page coverage for the module
- Test scenario coverage

---

### Step 4: Run Commands to Get Coverage Data

#### Unit Test Coverage (Vitest)
```bash
npx vitest run src/features/[module-name] --coverage --reporter=json --outputFile=coverage/[module]-coverage.json
```

Or use quick analysis:
```bash
npx vitest run src/features/[module-name] --passWithNoTests
```

#### E2E Test Check (Playwright)
```bash
playwright test src/features/[module-name]/testing/e2e/tests/ --list
```

---

## Report Format

### 📊 Test Coverage Report: [MODULE-NAME]

#### Summary

| Metric | Value | Status |
|--------|-------|--------|
| **Source Files** | X files | - |
| **Unit Test Files** | X files | ✅/⚠️/❌ |
| **E2E Test Files** | X files | ✅/⚠️/❌ |
| **Unit Test Coverage** | X% | ✅/⚠️/❌ |
| **Files With Tests** | X/Y (Z%) | ✅/⚠️/❌ |

---

#### 🔬 Unit Test Analysis

**Test Files Found:**
```
src/features/[module]/components/__tests__/Component1.test.tsx
src/features/[module]/services/__tests__/Service1.test.ts
src/features/[module]/hooks/__tests__/useHook1.test.ts
```

**Files Missing Tests:** ❌
| File | Type | Priority |
|------|------|----------|
| `ComponentX.tsx` | Component | 🔴 High |
| `serviceY.ts` | Service | 🔴 High |
| `useHookZ.ts` | Hook | 🟡 Medium |

**Coverage by Type:**
| Type | With Tests | Without Tests | Coverage |
|------|-----------|---------------|----------|
| Components | X | Y | Z% |
| Services | X | Y | Z% |
| Hooks | X | Y | Z% |
| Utils | X | Y | Z% |
| Pages | X | Y | Z% |

---

#### 🌐 E2E Test Analysis

**Test Files Found:**
```
src/features/[module]/testing/e2e/tests/
├── 01-navigation.spec.ts
├── 02-page-interactions.spec.ts
├── 03-form-submission.spec.ts
└── ...
```

**Test Scenarios Covered:**
- ✅ Navigation tests
- ✅ Page loading tests
- ✅ Form interactions
- ⚠️ Error handling (partial)
- ❌ Accessibility tests (missing)

**Pages with E2E Coverage:**
| Page | Has E2E | Test File |
|------|---------|-----------|
| `ListPage.tsx` | ✅ | `list-page.spec.ts` |
| `DetailPage.tsx` | ⚠️ Partial | `detail-page.spec.ts` |
| `FormPage.tsx` | ❌ Missing | - |

---

#### 🎯 Coverage Score

```
UNIT TEST COVERAGE:  ████████░░░░░░░░░░░░  40%
E2E TEST COVERAGE:   ██████░░░░░░░░░░░░░░  30%
OVERALL SCORE:       ███████░░░░░░░░░░░░░  35%
```

**Coverage Thresholds:**
- ✅ **Good** (80%+): Production-ready coverage
- ⚠️ **Needs Work** (50-79%): Acceptable but should improve
- ❌ **Critical** (<50%): Needs immediate attention

---

#### 🔧 Recommendations

**High Priority (🔴):**
1. Add unit tests for core services
2. Add E2E tests for main user flows
3. Test error handling scenarios

**Medium Priority (🟡):**
1. Add tests for utility functions
2. Improve hook test coverage
3. Add edge case tests

**Low Priority (🟢):**
1. Add accessibility tests
2. Add performance tests
3. Add visual regression tests

---

#### 📋 Quick Actions

**Generate Missing Tests:**
```bash
/generate-tests [module-name]
```

**Run Unit Tests:**
```bash
npm run test:run -- src/features/[module-name]
```

**Run E2E Tests:**
```bash
npm run test:e2e:[module-name]
```

**Run Coverage Report:**
```bash
npm run test:coverage:vitest -- --filter=src/features/[module-name]
```

---

## Available Modules

The following modules have testing infrastructure:

| Module | Unit Tests | E2E Tests | npm script |
|--------|-----------|-----------|------------|
| `subscription-management` | ✅ | ✅ | `npm run test:e2e:subscriptions` |
| `classified-ads` | ✅ | ✅ | `npm run test:e2e:classified-ads` |
| `events` | ✅ | ✅ | `npm run test:e2e:events` |
| `email-marketing` | ✅ | ✅ | `npm run test:e2e:email-marketing` |
| `project-management` | ⚠️ | ❌ | - |
| `schedules` | ⚠️ | ❌ | - |
| `call-center` | ⚠️ | ❌ | - |

---

## Test Directory Structure

Expected testing structure for a module:

```
src/features/[module-name]/
├── components/
│   ├── Component1.tsx
│   └── __tests__/
│       └── Component1.test.tsx      # Unit test
├── services/
│   ├── service1.ts
│   └── __tests__/
│       └── service1.test.ts         # Unit test
├── hooks/
│   ├── useHook1.ts
│   └── __tests__/
│       └── useHook1.test.ts         # Unit test
├── pages/
│   ├── ListPage.tsx
│   └── __tests__/
│       └── ListPage.test.tsx        # Unit test
└── testing/
    ├── test-utils.tsx               # Module-specific test utilities
    ├── mocks/                       # Mock data and services
    └── e2e/
        ├── fixtures/                # E2E test fixtures
        ├── setup/                   # E2E setup/teardown
        └── tests/                   # E2E test specs
            ├── 01-navigation.spec.ts
            ├── 02-interactions.spec.ts
            └── ...
```

---

## Test Configuration Files

**Unit Tests (Vitest):**
- Config: `vitest.config.ts`
- Setup: `src/test/setup.ts`
- Shared utils: `src/shared/testing/component-test-utils.tsx`

**E2E Tests (Playwright):**
- Config: `playwright.config.ts`
- Reports: `playwright-report/`
- Results: `test-results.json`

---

## Related Commands

- `/generate-tests [module]` - Auto-generate test files
- `/test-module [module]` - Run unit tests for module
- `/test-feature-pages` - Test all pages in a feature
- `/audit-architecture [module]` - Full module audit (includes testing check)

---

## Implementation Notes

When executing this command:

1. **File System Analysis**: Scan the module directory using `list_dir` and `grep` to find source and test files

2. **Test File Matching**: For each source file, check if a corresponding test file exists:
   - `Component.tsx` → `Component.test.tsx` or `__tests__/Component.test.tsx`
   - `service.ts` → `service.test.ts` or `__tests__/service.test.ts`

3. **E2E Coverage**: Check `testing/e2e/tests/` directory for spec files

4. **Coverage Calculation**:
   - Unit Coverage = (Files with tests / Total testable files) × 100
   - E2E Coverage = (Pages with E2E tests / Total pages) × 100
   - Overall = (Unit Coverage × 0.6) + (E2E Coverage × 0.4)

5. **Priority Assignment**:
   - 🔴 High: Core services, main pages, critical flows
   - 🟡 Medium: Hooks, utilities, secondary pages
   - 🟢 Low: Helper components, edge cases

---

## Example Output

```
🧪 Test Coverage Report: subscription-management

📊 Summary
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Source Files:        156
Unit Test Files:     47 (30%)
E2E Test Files:      8

Coverage Score:      45% ⚠️ NEEDS WORK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔬 Unit Tests
├── Components:     25/82 (30%) ⚠️
├── Services:       15/45 (33%) ⚠️
├── Hooks:          5/18 (28%) ❌
└── Pages:          2/11 (18%) ❌

🌐 E2E Tests
├── Navigation:     ✅ Covered
├── Plan List:      ✅ Covered
├── Subscription List: ✅ Covered
├── Admin Pages:    ✅ Covered
├── Add-on Interactions: ✅ Covered
├── Lifecycle:      ✅ Covered
├── Customer Mgmt:  ✅ Covered
└── Billing:        ✅ Covered

🎯 Priority Actions:
1. [HIGH] Add tests for core subscription services
2. [HIGH] Add tests for billing components
3. [MED] Add hook tests for useSubscriptionData
4. [MED] Add page tests for SettingsPage

Run: /generate-tests subscription-management
```

---

**This command provides a comprehensive view of test coverage to help prioritize testing efforts.**




