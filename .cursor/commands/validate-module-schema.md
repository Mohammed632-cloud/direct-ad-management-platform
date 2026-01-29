# Validate Module Schema Command

**Command:** `/validate-module-schema <module-name>`

**Purpose:** Validate that a module's Prisma schema, GraphQL schema, resolvers, and TypeScript types are all properly aligned and consistent.

## How This Command Works

When you use this slash command, I (the AI assistant) will:

1. **Run the validation script** using `npm run validate:schema <module-name>`
2. **Parse the results** and explain any issues found
3. **Offer to apply auto-fixes** for fixable issues
4. **Generate reports** if requested
5. **Help you understand** what needs to be fixed manually

This is an **AI-assisted interface** to the actual validation tool that runs on your system.

---

## What This Command Does

### 1. **Database Schema Validation**
- ✅ Verifies all Prisma models have proper `@@map()` directives (if using custom table names)
- ✅ Checks that all database field names match Prisma model field names
- ✅ Validates foreign key relationships are properly defined
- ✅ Ensures indexes are defined for commonly queried fields

### 2. **GraphQL Schema Alignment**
- ✅ Compares GraphQL type definitions with Prisma models
- ✅ Identifies field name mismatches (e.g., `Name` in DB vs `PlanName` in GraphQL)
- ✅ Detects missing fields (fields in DB but not in GraphQL)
- ✅ Finds phantom fields (fields in GraphQL but not in DB)
- ✅ Validates nullability matches between DB and GraphQL

### 3. **Field Resolver Coverage**
- ✅ Checks if field resolvers exist for field name mismatches
- ✅ Verifies computed fields have resolvers
- ✅ Ensures field resolvers return correct types

### 4. **Query Resolver Validation**
- ✅ Scans resolver code for database field references
- ✅ Validates `orderBy`, `where`, and `select` clauses use correct field names
- ✅ Checks raw SQL queries use correct table names (with `@@map` values)
- ✅ Ensures type conversions are in place (Decimal → Float, etc.)

### 5. **TypeScript Type Consistency**
- ✅ Compares TypeScript entity interfaces with Prisma models
- ✅ Validates frontend GraphQL query fragments match schema
- ✅ Checks hook type definitions align with GraphQL responses

### 6. **Relationship Validation**
- ✅ Ensures all foreign keys have corresponding relations defined
- ✅ Validates cascade behaviors are appropriate
- ✅ Checks that relation includes in queries reference correct fields

---

## Usage Examples

```bash
# Validate subscription module
/validate-module-schema subscription

# Validate project module
/validate-module-schema project

# Validate all modules
/validate-module-schema --all
```

---

## Output Format

### Success Output
```
✅ VALIDATION PASSED: subscription-management

Database Schema:
  ✅ 8 models validated
  ✅ All models have proper @@map directives
  ✅ Foreign keys properly defined

GraphQL Schema:
  ✅ All Prisma fields represented in GraphQL
  ✅ Nullability matches database schema
  ✅ Field resolvers in place for 4 field mappings

Resolvers:
  ✅ All queries use correct field names
  ✅ Raw SQL queries use mapped table names
  ✅ Type conversions in place for Decimal fields

TypeScript Types:
  ✅ Entity interfaces match Prisma models
  ✅ GraphQL fragments match schema

No issues found! 🎉
```

### Error Output
```
❌ VALIDATION FAILED: subscription-management

Found 5 issues:

🔴 CRITICAL: Field Name Mismatch
  Location: backend/graphql/subscriptions.resolver.ts:118
  Issue: Query uses field 'BasePrice' but database has 'Amount'
  Fix: Change to 'Amount' or add field resolver
  
🔴 CRITICAL: Missing Field Resolver
  Location: backend/graphql/subscriptions.graphql:8
  Issue: GraphQL field 'PlanName' doesn't match DB field 'Name'
  Fix: Add field resolver: PlanName: (parent) => parent.Name
  
⚠️  WARNING: Nullability Mismatch
  Location: backend/graphql/subscriptions.graphql:27
  Issue: GraphQL 'AutoRenew: Boolean!' but DB allows null
  Fix: Change to 'AutoRenew: Boolean'
  
⚠️  WARNING: Missing Database Field in GraphQL
  Location: backend/graphql/subscriptions.graphql
  Issue: Database has 'Currency' field but GraphQL doesn't expose it
  Suggestion: Add 'Currency: String' to GraphQL schema
  
🔵 INFO: Raw SQL Query
  Location: backend/graphql/subscriptions.resolver.ts:256
  Issue: Using 'Subscriptions' but model maps to 'APP_Subscriptions'
  Fix: Change FROM Subscriptions to FROM APP_Subscriptions

Run with --fix flag to auto-fix some issues.
```

---

## What Should Be Checked

### High Priority (Critical Issues)
1. **Field Name Mismatches** - Will cause runtime errors
   - Resolver queries using wrong field names
   - GraphQL fragments querying non-existent fields
   - Raw SQL using unmapped table names

2. **Nullability Issues** - Will cause "Cannot return null" errors
   - GraphQL marks field as required but DB allows null
   - No default values for required fields

3. **Missing Field Resolvers** - Data won't be returned correctly
   - GraphQL field name differs from DB but no resolver exists
   - Computed fields without resolvers

### Medium Priority (Warnings)
4. **Missing Fields** - Data loss, incomplete API
   - DB fields not exposed in GraphQL
   - GraphQL schema missing optional fields

5. **Type Mismatches** - Potential data conversion issues
   - Decimal fields without Float conversion
   - DateTime fields without string conversion
   - Int vs String mismatches

6. **Phantom Fields** - Confusing API, always returns null
   - GraphQL fields that don't exist in database
   - Should be removed or marked as computed

### Low Priority (Info)
7. **Performance Issues**
   - Missing indexes on frequently queried fields
   - N+1 query potential (missing includes)
   - Large text fields without pagination

8. **Best Practices**
   - Inconsistent naming conventions
   - Missing documentation comments
   - Unused models or fields

---

## Auto-Fix Capabilities

The command can automatically fix certain issues with `--fix` flag:

```bash
/validate-module-schema subscription --fix
```

**Auto-fixable Issues:**
- ✅ Add missing `@@map()` directives to Prisma schema
- ✅ Update GraphQL nullability to match database
- ✅ Add missing fields to GraphQL schema
- ✅ Generate field resolver stubs for field name mismatches
- ✅ Update TypeScript interfaces to match Prisma models
- ✅ Fix table names in raw SQL queries

**Manual Fix Required:**
- ❌ Resolver logic changes (requires understanding business logic)
- ❌ Removing phantom fields (might break client code)
- ❌ Database schema changes (requires migration)

---

## Implementation Strategy

### Step 1: Parse Prisma Schema
```typescript
// Extract model definitions, field types, nullability, @@map directives
interface PrismaModel {
  name: string;
  tableName: string; // from @@map or same as name
  fields: PrismaField[];
  relations: PrismaRelation[];
}
```

### Step 2: Parse GraphQL Schema
```typescript
// Extract type definitions, field types, nullability
interface GraphQLType {
  name: string;
  fields: GraphQLField[];
  resolverPath?: string;
}
```

### Step 3: Analyze Resolvers
```typescript
// Use AST parsing to find:
// - Database query field references
// - Raw SQL queries
// - Field resolver definitions
// - Type conversions
```

### Step 4: Compare & Report
```typescript
interface ValidationIssue {
  severity: 'critical' | 'warning' | 'info';
  category: string;
  location: string;
  issue: string;
  fix: string;
  autoFixable: boolean;
}
```

### Step 5: Auto-Fix (Optional)
```typescript
// Apply safe automatic fixes:
// - Update GraphQL schema
// - Generate field resolver stubs
// - Update TypeScript types
```

---

## Configuration File

Modules can have a `.schema-validation.json` config:

```json
{
  "prismaModels": ["Subscriptions", "SubscriptionPlans", "SubscriptionPayments"],
  "graphqlSchemas": ["backend/graphql/subscriptions.graphql"],
  "resolvers": ["backend/graphql/subscriptions.resolver.ts"],
  "typescriptTypes": [
    "src/features/subscription-management/types/entities/",
    "src/features/subscription-management/graphql/"
  ],
  "ignoreFields": ["__typename", "_internal"],
  "strictMode": true,
  "autoFix": {
    "nullability": true,
    "fieldResolvers": true,
    "missingFields": false
  }
}
```

---

## Benefits

### 1. **Catch Issues Early**
- Find schema mismatches before runtime
- Prevent "Cannot return null" errors
- Detect field name mismatches during development

### 2. **Documentation**
- Generate comprehensive mapping documents
- Create field reference tables
- Show which fields need resolvers

### 3. **Onboarding**
- New developers understand schema alignment
- Clear documentation of field mappings
- Examples of proper resolver patterns

### 4. **Refactoring Safety**
- Validate changes don't break alignment
- Ensure migrations update all layers
- Catch regressions in schema changes

### 5. **Code Quality**
- Enforce consistent patterns
- Identify unused fields
- Suggest performance improvements

---

## Integration Points

### CI/CD Pipeline
```yaml
# .github/workflows/validate-schemas.yml
- name: Validate Module Schemas
  run: |
    npm run validate:schemas
    # Fails CI if critical issues found
```

### Pre-commit Hook
```bash
# .husky/pre-commit
npm run validate:schemas --staged
```

### VS Code Extension
```typescript
// Real-time validation as you type
// Highlight field mismatches in editor
// Quick-fix suggestions
```

---

## Example Validation Script

```typescript
// scripts/validate-module-schema.ts

import { PrismaSchemaParser } from './parsers/prisma';
import { GraphQLSchemaParser } from './parsers/graphql';
import { ResolverAnalyzer } from './analyzers/resolver';
import { TypeScriptAnalyzer } from './analyzers/typescript';
import { SchemaValidator } from './validators/schema';

async function validateModule(moduleName: string) {
  console.log(`🔍 Validating ${moduleName} module...\n`);
  
  // 1. Parse all schema sources
  const prismaModels = await PrismaSchemaParser.parse(moduleName);
  const graphqlTypes = await GraphQLSchemaParser.parse(moduleName);
  const resolverCode = await ResolverAnalyzer.analyze(moduleName);
  const typeScriptTypes = await TypeScriptAnalyzer.analyze(moduleName);
  
  // 2. Run validation
  const validator = new SchemaValidator({
    prismaModels,
    graphqlTypes,
    resolverCode,
    typeScriptTypes
  });
  
  const issues = await validator.validate();
  
  // 3. Report results
  if (issues.length === 0) {
    console.log('✅ VALIDATION PASSED\n');
    console.log('No issues found! 🎉');
    process.exit(0);
  } else {
    console.log('❌ VALIDATION FAILED\n');
    console.log(`Found ${issues.length} issues:\n`);
    
    issues.forEach(issue => {
      const icon = issue.severity === 'critical' ? '🔴' : 
                   issue.severity === 'warning' ? '⚠️' : '🔵';
      console.log(`${icon} ${issue.severity.toUpperCase()}: ${issue.category}`);
      console.log(`  Location: ${issue.location}`);
      console.log(`  Issue: ${issue.issue}`);
      console.log(`  Fix: ${issue.fix}\n`);
    });
    
    const criticalCount = issues.filter(i => i.severity === 'critical').length;
    process.exit(criticalCount > 0 ? 1 : 0);
  }
}

// CLI interface
const moduleName = process.argv[2];
validateModule(moduleName);
```

---

## Is This a Good Idea?

### ✅ **YES, Absolutely!**

**Reasons:**
1. **Prevents Runtime Errors** - Catches issues before they reach production
2. **Saves Debugging Time** - No more hunting for field name mismatches
3. **Documentation** - Self-documenting field mappings
4. **Onboarding** - Helps new developers understand architecture
5. **Refactoring Safety** - Ensures changes are complete across all layers
6. **CI/CD Integration** - Automate validation in build pipeline
7. **Code Quality** - Enforces consistency and best practices

**This would have caught all the subscription issues we just fixed!**

---

## Next Steps

1. **Create the validation script** in `scripts/validate-module-schema.ts`
2. **Add parsers** for Prisma, GraphQL, and TypeScript
3. **Build validation logic** to compare schemas
4. **Create slash command** at `.cursor/commands/validate-module-schema.md`
5. **Add to package.json** as `npm run validate:schema`
6. **Integrate with CI/CD** to run on every commit

Would you like me to implement this validation system now?

