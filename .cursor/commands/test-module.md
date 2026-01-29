# Test Specific Module

Run unit tests for a specific feature module.

## Instructions

When the user invokes this command, ask which module they want to test, then run the appropriate test command.

## Available Modules with Tests

1. **email-marketing** - Email campaigns, contacts, templates
2. **subscription-management** - Subscription services
3. **classified-ads** - Classified ad features
4. **schedules** - Schedule management
5. **event-checkout** - Event checkout flow

## Command Template

```bash
npm run test:run -- src/features/[MODULE_NAME]
```

## Examples

### Test Email Marketing
```bash
npm run test:email-marketing
```

### Test Any Module
```bash
npx vitest run src/features/subscription-management
npx vitest run src/features/classified-ads
npx vitest run src/features/schedules
```

## Workflow

1. Ask user which module to test
2. Run: `npx vitest run src/features/[module-name]`
3. Report results
4. If failures, offer to investigate



