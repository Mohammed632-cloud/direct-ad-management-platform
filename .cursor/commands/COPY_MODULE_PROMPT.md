---
name: copy-module-prompt
description: Ready-to-use comprehensive prompt for copying any module - just replace [FEATURE]
---

# 🎯 COPY MODULE - READY-TO-USE PROMPT

## 📝 Universal Copy Prompt Template

**Instructions:** Copy the prompt below, replace `[FEATURE]`, `[SOURCE_BRANCH]`, and `[TARGET_BRANCH]` with your values, then paste into a new chat.

---

```
I need to copy the "[FEATURE]" module from branch "[SOURCE_BRANCH]" to branch "[TARGET_BRANCH]".

Please copy ALL related files including:

═══════════════════════════════════════════════════════════
FRONTEND FILES TO COPY:
═══════════════════════════════════════════════════════════

1. Feature Directory:
   git checkout [SOURCE_BRANCH] -- src/features/[FEATURE]
   
   This includes:
   ✓ All React components (src/features/[FEATURE]/components/)
   ✓ All pages (src/features/[FEATURE]/pages/)
   ✓ All hooks (src/features/[FEATURE]/hooks/)
   ✓ All providers (src/features/[FEATURE]/providers/)
   ✓ All services (src/features/[FEATURE]/services/)
   ✓ GraphQL queries/mutations (src/features/[FEATURE]/graphql/)
   ✓ Types (src/features/[FEATURE]/types/)
   ✓ Utils (src/features/[FEATURE]/utils/)
   ✓ Tests (src/features/[FEATURE]/testing/)
   ✓ Documentation (README.md, etc.)

2. Feature Routes:
   git checkout [SOURCE_BRANCH] -- src/routing/routes/feature-routes/[FEATURE]Routes.tsx

3. Services (if separate):
   git checkout [SOURCE_BRANCH] -- src/services/[FEATURE]*

4. Navigation:
   git checkout [SOURCE_BRANCH] -- src/shared/components/layout/navbar/navigation-data/[FEATURE]Nav.ts

═══════════════════════════════════════════════════════════
BACKEND FILES TO COPY:
═══════════════════════════════════════════════════════════

1. GraphQL Schema:
   git checkout [SOURCE_BRANCH] -- backend/graphql/[FEATURE].graphql

2. GraphQL Resolver:
   git checkout [SOURCE_BRANCH] -- backend/graphql/[FEATURE].resolver.ts

3. Prisma Schema (if exists):
   git checkout [SOURCE_BRANCH] -- backend/prisma/[FEATURE]-schema.prisma
   git checkout [SOURCE_BRANCH] -- backend/prisma/[FEATURE].config.ts
   git checkout [SOURCE_BRANCH] -- backend/config/[FEATURE]Database.ts

4. Backend Services (if exists):
   git checkout [SOURCE_BRANCH] -- backend/services/[FEATURE]

5. Seed Files (if exists):
   git checkout [SOURCE_BRANCH] -- prisma/seed-[FEATURE].ts

═══════════════════════════════════════════════════════════
FILES TO UPDATE MANUALLY:
═══════════════════════════════════════════════════════════

1. src/routing/routes/mainRoutes.tsx
   - Add import for [FEATURE]Routes or components
   - Add route definitions for /[FEATURE] paths
   
2. backend/graphql/schema.ts
   - Add: import { [feature]Resolver } from './[FEATURE].resolver.js'
   - Add to typeDefs: loadGraphQLFile('[FEATURE].graphql')
   - Add to resolvers: [feature]Resolver

3. src/shared/components/layout/navbar/navigation-data/index.ts
   - Add: export { [feature]NavItems } from './[FEATURE]Nav'

4. src/shared/components/layout/Navbar.tsx
   - Add [FEATURE] menu items to dropdown/navigation

5. src/shared/hooks/usePageContext.ts
   - Add page context entries for all /[FEATURE] routes

6. package.json
   - Add Prisma scripts (if Prisma schema exists):
     "prisma:generate:[feature]": "prisma generate --config=backend/prisma/[FEATURE].config.ts"
     "prisma:migrate:[feature]": "prisma migrate dev --config=backend/prisma/[FEATURE].config.ts"
     "prisma:push:[feature]": "prisma db push --config=backend/prisma/[FEATURE].config.ts"
     "prisma:studio:[feature]": "prisma studio --config=backend/prisma/[FEATURE].config.ts"
   
   - Add seed script (if seed file exists):
     "db:seed:[feature]": "tsx prisma/seed-[FEATURE].ts"
   
   - Add test scripts:
     "test:[feature]": "vitest src/features/[FEATURE]"

7. .env
   - Add environment variables:
     [FEATURE]_DATABASE_URL="postgresql://..."
     VITE_[FEATURE]_API_URL="http://..."

═══════════════════════════════════════════════════════════
POST-COPY VERIFICATION:
═══════════════════════════════════════════════════════════

After copying, run:

1. npm install
2. npm run prisma:generate:[feature] (if Prisma schema was copied)
3. npm run type-check (verify no TypeScript errors)
4. npm run lint (verify no linting errors)
5. npm run build (verify builds successfully)
6. npm run dev (test routes work at /[FEATURE])

═══════════════════════════════════════════════════════════
COMMIT MESSAGE:
═══════════════════════════════════════════════════════════

Use this commit message:

"Copy [FEATURE] module from [SOURCE_BRANCH]

Includes:
- Frontend: React components, pages, hooks, services
- Routes: Feature routes and navigation
- Backend: GraphQL schema and resolvers
- Database: Prisma schema and configuration (if applicable)
- Configuration: Package scripts and environment setup

Files copied: [X] files
Manual updates: mainRoutes.tsx, schema.ts, navbar, usePageContext.ts, package.json
"
```

---

## 💡 USAGE EXAMPLES

### Example 1: Copy "products" module

```
I need to copy the "products" module from branch "main" to branch "feature/products-standalone".

Please copy ALL related files including:

[Use the template above, replacing:]
- [FEATURE] → products
- [SOURCE_BRANCH] → main
- [TARGET_BRANCH] → feature/products-standalone
```

### Example 2: Copy "analytics" module

```
I need to copy the "analytics" module from branch "develop" to branch "feature/analytics-migration".

[Follow the complete template with analytics replacements]
```

### Example 3: Copy "inventory" module

```
Copy the "inventory" module from "staging" to "feature/inventory-refactor".

[Follow the complete template]
```

---

## 🚨 IMPORTANT NOTES

1. **Always search first** - Use search commands to find all related files before copying
2. **Check both naming conventions** - Look for both camelCase and kebab-case versions
3. **Verify dependencies** - Ensure shared components/utils exist in target branch
4. **Test incrementally** - Verify after each major update
5. **Keep backups** - Commit frequently during manual updates

---

## 📱 Ultra-Short Version (For Simple Modules)

```
Copy [FEATURE] from [SOURCE_BRANCH] to [TARGET_BRANCH]:

FILES:
- src/features/[FEATURE]/
- src/routing/routes/feature-routes/[FEATURE]Routes.tsx
- backend/graphql/[FEATURE].{graphql,resolver.ts}
- backend/prisma/[FEATURE]-schema.prisma (if exists)
- backend/prisma/[FEATURE].config.ts (if exists)

UPDATE:
- mainRoutes.tsx (add routes)
- schema.ts (add resolver)
- package.json (add scripts)
- usePageContext.ts (add contexts)

VERIFY:
npm install && npm run type-check && npm run dev
```

---

**Pro Tip:** For complex modules, use the full template. For simple modules, use the ultra-short version.

**Last Updated:** 2026-01-21
**Status:** ✅ Production Ready
