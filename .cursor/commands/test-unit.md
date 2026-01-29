# Run Unit Tests

Run Vitest unit tests for the codebase.

## Usage

Use this command to run unit tests (not E2E tests).

## Options

- **All tests**: Run all unit tests
- **Specific module**: Run tests for a specific feature module
- **Watch mode**: Run in watch mode for development

## Commands

### Run All Unit Tests
```bash
npm run test:run
```

### Run in Watch Mode
```bash
npm run test:watch
```

### Run with Coverage
```bash
npm run test:coverage:vitest
```

### Run Email Marketing Tests
```bash
npm run test:email-marketing
```

### Run a Specific Test File
```bash
npx vitest run [path-to-test-file]
```

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:email-marketing` | Email marketing tests only |
| `npm run test:unit` | All unit tests (excludes e2e) |



