# estiben_3-3

A production-ready Node.js template for building backend services with TypeScript, strict linting, runtime environment validation, structured logging, and testing.

This template is focused on:

- Fast local iteration with `tsx`
- Type-safe configuration with `zod`
- Structured logs with `pino`
- Strict quality gates with ESLint + Prettier + TypeScript checks
- Unit testing and coverage with Vitest

## Tech Stack

- Node.js (recommended: latest LTS)
- TypeScript
- ESM (`"type": "module"`)
- Vitest
- ESLint (flat config)
- Prettier
- Husky + lint-staged
- Pino logger
- Zod validation

## Project Structure

```text
.
├─ src/
│  ├─ config/
│  │  ├─ env.ts
│  │  └─ logger.ts
│  ├─ __tests__/
│  │  └─ index.test.ts
│  └─ index.ts
├─ dist/
├─ coverage/
├─ example.env
├─ eslint.config.mjs
├─ lint-staged.config.js
├─ tsconfig.json
├─ tsconfig.build.json
└─ vitests.config.ts
```

## Requirements

- Node.js 22+
- npm 10+

The project enforces this in `package.json` via:

```json
"engines": {
	"node": ">=22.0.0"
}
```

## Installation

```bash
npm install
```

Create your environment file:

```bash
cp example.env .env
```

On Windows PowerShell:

```powershell
Copy-Item example.env .env
```

## Scripts

### Development

- `npm run dev`: Watch mode with `.env` loaded
- `npm run dev:once`: Run once with `.env` loaded
- `npm run run:script -- path/to/script.ts`: Execute any TS script via `tsx`

### Build and Run

- `npm run build`: Compile TypeScript to `dist/`
- `npm run start`: Run compiled output (`dist/index.js`)
- `npm run start:local`: Run compiled output with `.env`

### Quality

- `npm run typecheck`: TypeScript checks without emit
- `npm run lint`: ESLint with auto-fix
- `npm run lint:check`: ESLint check only
- `npm run format`: Prettier write
- `npm run format:check`: Prettier check only
- `npm run validate`: Typecheck + lint check + format check

### Testing

- `npm run test`: Run tests once
- `npm run test:watch`: Watch mode
- `npm run test:cov`: Run tests with coverage report

## Dependencies

### Runtime dependencies

- `pino`: JSON structured logging
- `zod`: Runtime schema validation for environment/config

### Development dependencies

- `tsx`: Fast TS execution for dev/scripts
- `vitest` + `@vitest/coverage-v8`: Testing and coverage
- `eslint`, `@eslint/js`, `typescript-eslint`, `globals`: Linting stack
- `@eslint/json`, `@eslint/markdown`: JSON/Markdown lint support
- `eslint-config-prettier`: Disable formatting-conflicting ESLint rules
- `prettier`: Code formatter
- `husky`: Git hooks
- `lint-staged`: Run checks on staged files only
- `pino-pretty`: Human-friendly local logs
- `@types/node`: Node.js type definitions

### TypeScript 7 note

This template includes:

- `@typescript/native` aliased to `typescript@^7.0.2`
- `typescript` aliased to `@typescript/typescript6@^6.0.3`

Why this matters:

- Tooling in this template currently executes `tsc` from the `typescript` package entry.
- The project also includes TypeScript 7 via `@typescript/native` for compatibility/experimentation.

If you want all CLI workflows to use TypeScript 7 directly, update the `typescript` dependency in `package.json` to `^7.x` and run a full validation cycle.

## Configuration

### Environment variables

Defined and validated in `src/config/env.ts`:

- `NODE_ENV`: `development | production | test` (default: `development`)
- `PORT`: positive integer (default: `3000`)
- `LOG_LEVEL`: `debug | info | warn | error` (default: `info`)
- `SERVICE_NAME`: service identifier in logs (default: `my-service`)

If validation fails, the app prints all variable errors and exits with status code 1.

### Logging

Configured in `src/config/logger.ts`:

- Base fields included in all logs (`service`, `env`)
- Pretty output in development
- Redaction for sensitive keys like `password`, `token`, and `authorization`
- `createLogger(context, bindings)` for contextual child loggers

### TypeScript config

`tsconfig.json` provides strict defaults:

- `strict: true`
- `module` and `moduleResolution`: `nodenext`
- `target`: `esnext`
- Extra safety rules like `noImplicitReturns`, `exactOptionalPropertyTypes`, and `noUncheckedIndexedAccess`

`tsconfig.build.json` extends base config and excludes test files from build output.

### ESLint + Prettier

ESLint flat config (`eslint.config.mjs`) includes:

- JS + TS recommended rule sets
- Type-aware linting for TS (`projectService: true`)
- JSON and Markdown linting support
- Prettier compatibility via `eslint-config-prettier`

### Tests and coverage

Vitest config (`vitests.config.ts`):

- Node environment
- Test discovery in `src/**/__tests__/**/*.test.ts`
- Coverage provider: V8
- Minimum thresholds: 80% for lines, functions, branches, statements

## How To Implement This Template In A New Project

Follow this sequence to bootstrap a real service quickly.

### 1. Create your module boundaries

Inside `src/`, create directories by domain, for example:

```text
src/
├─ modules/
│  ├─ users/
│  │  ├─ users.service.ts
│  │  ├─ users.repository.ts
│  │  └─ users.types.ts
│  └─ health/
│     └─ health.service.ts
├─ config/
└─ index.ts
```

### 2. Extend env schema first

When adding external dependencies (DB, cache, APIs), add required environment keys in `src/config/env.ts` before writing integration code.

Example:

```ts
DATABASE_URL: z.string().url(),
REDIS_URL: z.string().url(),
```

This ensures invalid config fails fast at startup.

### 3. Use contextual loggers per module

Create one logger per module:

```ts
const logger = createLogger('users-service', { module: 'users' });
```

Include business identifiers in logs (userId, requestId) as structured fields.

### 4. Keep business logic testable

- Isolate pure functions where possible
- Pass external clients (DB/HTTP) as constructor params or function args
- Mock dependencies in tests

Template test location pattern:

```text
src/modules/users/__tests__/users.service.test.ts
```

### 5. Enforce quality gates in CI

At minimum run:

```bash
npm run validate
npm run test:cov
```

Use these commands as required CI checks before merge.

### 6. Add startup lifecycle in `src/index.ts`

Recommended flow:

1. Load and validate environment
2. Initialize shared clients (DB, queues, API clients)
3. Start server/worker
4. Log startup metadata (env, service, version)
5. Handle shutdown signals gracefully

## Suggested First Customization Checklist

- Rename `SERVICE_NAME` in `.env`
- Replace demo logs in `src/index.ts` with real bootstrap code
- Add your first module under `src/modules/`
- Add tests for that module
- Run `npm run validate` and `npm run test:cov`

## Example Local Workflow

```bash
npm install
cp example.env .env
npm run dev
```

In another terminal:

```bash
npm run test:watch
```

Before commit:

```bash
npm run validate && npm run test
```

## License

ISC
