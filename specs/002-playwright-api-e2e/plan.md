# Implementation Plan: Playwright API E2E Test Suite

**Branch**: `002-playwright-api-e2e` | **Date**: 2026-08-14 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-playwright-api-e2e/spec.md`

## Summary

Add a dedicated Playwright API test suite under `e2e/` that exercises the TODO REST
lifecycle against a configurable backend. The suite will use Playwright's HTTP request
context rather than browser pages, create unique test resources, clean them up in teardown,
and emit readable reports for assertion and connectivity failures. The implementation adds
only the test dependency and scripts/configuration needed to run the suite alongside the
existing typecheck and build gates.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js >=20.19

**Primary Dependencies**: `@playwright/test`; existing npm scripts and OpenAPI contract

**Storage**: Backend-managed TODO resources; no test-local persistent storage

**Testing**: Playwright API request tests plus existing `npm run typecheck` and `npm run build`

**Target Platform**: Local development and CI runners with network access to the TODO API

**Project Type**: Frontend web application with an API E2E test harness

**Performance Goals**: Complete the CRUD suite within 2 minutes for a healthy local API

**Constraints**: Tests MUST use `E2E_API_BASE_URL` with `http://localhost:5000` as the
default, avoid fixed IDs, clean up created TODOs, and never replace application quality gates

**Scale/Scope**: One TODO resource lifecycle suite covering list, create, retrieve, update,
delete, invalid-input behavior, environment diagnostics, and failure reporting

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The plan passes the constitution gates:

- Contract-First Integration: API paths and payload expectations will be derived from the
  repository's OpenAPI contract; tests will not introduce handwritten application DTOs.
- Type-Safe Implementation: Test code will be TypeScript and must pass the repository's
  strict typecheck where included by the project configuration.
- User-Visible Reliability: The suite will verify API failure behavior and produce actionable
  diagnostics instead of treating unavailable services as passing tests.
- Verifiable Quality Gates: The plan adds E2E execution without replacing `typecheck`,
  `build`, `openapi:gen`, or formatting checks.
- Simplicity and Scope Discipline: A single request-based suite and shared fixture are
  sufficient; browser UI flows, authentication, and custom test infrastructure are out of
  scope.

No constitutional violations require a complexity exception.

## Project Structure

### Documentation (this feature)

```text
specs/002-playwright-api-e2e/
├── plan.md              # This file
├── research.md          # Phase 0 decisions
├── data-model.md        # Phase 1 test entities and lifecycle
├── quickstart.md        # Phase 1 validation guide
└── tasks.md             # Phase 2 implementation tasks
```

### Source Code (repository root)

```text
e2e/
├── fixtures/
│   └── api.fixture.ts       # Configured request context and lifecycle helpers
├── tests/
│   └── todos.api.spec.ts    # TODO API lifecycle and validation scenarios
├── utils/
│   └── test-data.ts         # Unique payload generation and response assertions
└── playwright.config.ts     # E2E projects, timeout, reporters, evidence settings

package.json                 # E2E dependency and npm scripts
README.md                    # Prerequisites and execution documentation
.gitignore                   # Playwright reports and test results
```

**Structure Decision**: Keep E2E tests at repository root in a dedicated `e2e/` directory.
Use a shared request fixture for base URL and cleanup behavior, a single API spec for the
TODO lifecycle, and small utilities for unique data and repeated assertions. This keeps
test infrastructure separate from `src/` while preserving a direct mapping to the API
contract.

## Complexity Tracking

No violations. The feature adds one test harness and one shared fixture within the existing
frontend project.
