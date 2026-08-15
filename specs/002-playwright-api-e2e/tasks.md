---

description: "Task list for the Playwright API E2E test suite"
---

# Tasks: Playwright API E2E Test Suite

**Input**: Design documents from `/specs/002-playwright-api-e2e/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

**Organization**: Tasks are grouped by user story to enable independent implementation
and validation.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Add the test dependency and repository-level execution structure.

- [X] T001 [P] Add `@playwright/test` as a development dependency in `package.json` and `package-lock.json`
- [X] T002 [P] Create the E2E directory structure in `e2e/fixtures/`, `e2e/tests/`, and `e2e/utils/`
- [X] T003 [P] Ignore Playwright output directories `playwright-report/` and `test-results/` in `.gitignore`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared configuration, typing, request context, and deterministic test data
before any user story implementation.

**⚠️ CRITICAL**: User story work depends on this phase.

- [X] T004 Configure Playwright projects, timeout, `E2E_API_BASE_URL` default, list/HTML reporters, and failure tracing in `e2e/playwright.config.ts`
- [X] T005 Extend `tsconfig.json` so E2E TypeScript files are typechecked without changing the application `src/` boundary
- [X] T006 Create unique TODO payload and response assertion helpers in `e2e/utils/test-data.ts`
- [X] T007 Create the shared Playwright request fixture with base URL logging, created-resource tracking, and teardown cleanup in `e2e/fixtures/api.fixture.ts`
- [X] T008 Add `test:e2e` and `test:e2e:report` scripts to `package.json` for normal and HTML-report execution

**Checkpoint**: The Playwright runner can start against the configured backend and shared
fixtures are available to user story tests.

---

## Phase 3: User Story 1 - Run API Regression Suite (Priority: P1) 🎯 MVP

**Goal**: Provide one documented, repeatable command that discovers and executes API E2E tests
with a clear pass/fail result.

**Independent Test**: With a compatible backend running, execute `npm run test:e2e` and verify
that the suite discovers the API spec, performs a real request, and reports the result.

### Implementation for User Story 1

- [X] T009 [US1] Create the API suite smoke test that calls the TODO collection endpoint and asserts a successful collection response in `e2e/tests/suite-run.api.spec.ts`
- [X] T010 [US1] Document backend prerequisites, `E2E_API_BASE_URL`, `npm run test:e2e`, and expected pass/fail behavior in `README.md`

**Checkpoint**: User Story 1 is independently runnable and demonstrates the MVP test harness.

---

## Phase 4: User Story 2 - Verify TODO API Operations (Priority: P1)

**Goal**: Verify list, create, retrieve, update, and delete behavior using unique test data
and cleanup.

**Independent Test**: Run the lifecycle spec against an isolated backend and confirm each
operation asserts status and response data, then confirm no created TODO remains.

### Implementation for User Story 2

- [X] T011 [US2] Implement the TODO list assertion against `/api/todos` in `e2e/tests/todos.api.spec.ts`
- [X] T012 [US2] Implement create and retrieve assertions using the created resource ID in `e2e/tests/todos.api.spec.ts`
- [X] T013 [US2] Implement update and subsequent retrieval assertions for title, description, and completion state in `e2e/tests/todos.api.spec.ts`
- [X] T014 [US2] Implement delete and cleanup assertions, including the documented deletion status, in `e2e/tests/todos.api.spec.ts`
- [X] T015 [US2] Add invalid-input and missing-resource scenarios for create/update/get behavior in `e2e/tests/todos.api.spec.ts`

**Checkpoint**: User Story 2 covers 100% of the TODO lifecycle operations exposed by the
current OpenAPI contract and is independently executable.

---

## Phase 5: User Story 3 - Diagnose Environment Failures (Priority: P2)

**Goal**: Make target selection, connectivity failures, assertion failures, and evidence
actionable for maintainers.

**Independent Test**: Run with a non-default `E2E_API_BASE_URL`, then run against an unavailable
backend and inspect the terminal/HTML output for the selected target and failure cause.

### Implementation for User Story 3

- [X] T016 [US3] Add explicit base URL and operation context to request-fixture diagnostics in `e2e/fixtures/api.fixture.ts`
- [X] T017 [US3] Configure retry, trace-on-first-retry, and HTML/list report output for failed runs in `e2e/playwright.config.ts`
- [X] T018 [US3] Add environment override and failure-troubleshooting instructions to `specs/002-playwright-api-e2e/quickstart.md`

**Checkpoint**: User Story 3 distinguishes environment failures from assertions and retains
evidence sufficient to identify the failed operation.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Verify the complete feature without weakening existing project quality gates.

- [X] T019 [P] Run `npm run typecheck` and resolve E2E typing issues in `tsconfig.json`, `e2e/fixtures/api.fixture.ts`, `e2e/tests/suite-run.api.spec.ts`, and `e2e/tests/todos.api.spec.ts`
- [X] T020 [P] Run `npm run build` and confirm the E2E setup does not alter the production bundle in `package.json` and `vite.config.ts`
- [X] T021 Run the complete validation scenarios from `specs/002-playwright-api-e2e/quickstart.md` and record any environment limitation there

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001-T003 can proceed in parallel.
- **Foundational (Phase 2)**: Depends on T001 and T002; T004-T008 block user stories.
- **User Story 1 (Phase 3)**: Depends on Phase 2 and is the MVP increment.
- **User Story 2 (Phase 4)**: Depends on Phase 2; it can proceed in parallel with US1 after the shared fixture exists.
- **User Story 3 (Phase 5)**: Depends on Phase 2 and should follow the first runnable suite so its diagnostics are exercised against real failures.
- **Polish (Phase 6)**: Depends on the desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: Depends only on foundational setup.
- **US2 (P1)**: Depends only on foundational setup; shares fixture utilities with US1.
- **US3 (P2)**: Depends on foundational setup and benefits from US1/US2 test execution, but its configuration/diagnostic work is independently testable.

### Parallel Opportunities

- T001, T002, and T003 can run in parallel.
- T004 and T006 can be started in parallel after T001; T005 can proceed independently.
- After Phase 2, US1 and US2 can be assigned to separate implementers, subject to shared-file coordination in `package.json` and `e2e/tests/`.
- T019 and T020 can run in parallel after implementation; T021 follows both validation gates.

## Parallel Example: User Story 1

```text
Task: T009 [US1] Create the API suite smoke test in e2e/tests/suite-run.api.spec.ts
Task: T010 [US1] Document execution and prerequisites in README.md
```

## Parallel Example: User Story 2

```text
Task: T011 [US2] Implement list assertions in e2e/tests/todos.api.spec.ts
Task: T012 [US2] Implement create/retrieve assertions in e2e/tests/todos.api.spec.ts
```

T012-T015 modify the same spec file and should be applied sequentially unless coordinated
as one implementation batch.

## Implementation Strategy

### MVP First (US1 Only)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 (US1).
3. Run `npm run test:e2e` against a healthy backend.
4. Stop and validate that the harness reports both successful and failing requests clearly.

### Incremental Delivery

1. Add US2 CRUD coverage and validate cleanup.
2. Add US3 diagnostics and failure evidence.
3. Run the full quickstart plus `npm run typecheck` and `npm run build`.

## Notes

- Every task uses the required checklist format with a sequential ID and exact file path.
- `[P]` marks only tasks that can work on separate files without incomplete-task dependencies.
- No browser UI tests or authentication setup are included because they are outside the feature scope.
