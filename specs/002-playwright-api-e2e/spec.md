# Feature Specification: Playwright API E2E Test Suite

**Feature Branch**: `002-playwright-api-e2e`

**Created**: 2026-08-14

**Status**: Draft

**Input**: User description: "add an e2e folder with Playwright test suite for API calls"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Run API Regression Suite (Priority: P1)

As a maintainer, I want a repeatable end-to-end test suite for the TODO API so that I
can verify the deployed backend behavior before accepting frontend changes.

**Why this priority**: The suite's primary value is detecting regressions at the real API
boundary, independently of implementation-level tests.

**Independent Test**: Start a compatible backend, run the documented E2E command, and
verify that the suite discovers and executes the API tests with a clear pass or fail
result.

**Acceptance Scenarios**:

1. **Given** a reachable compatible backend, **When** the maintainer runs the E2E suite,
   **Then** the API tests execute and report a successful result when all expected
   behaviors match the contract.
2. **Given** an API response that violates an expected status, schema, or business
   behavior, **When** the suite runs, **Then** the suite fails and identifies the failing
   operation and assertion.

---

### User Story 2 - Verify TODO API Operations (Priority: P1)

As a maintainer, I want coverage for the TODO resource lifecycle so that the core API
operations are verified through real HTTP calls.

**Why this priority**: Listing, creating, retrieving, updating, and deleting TODOs are
the core contract behaviors consumed by the frontend.

**Independent Test**: Run the lifecycle tests against an isolated test environment and
verify that each operation asserts its response status and relevant response data.

**Acceptance Scenarios**:

1. **Given** an available TODO API, **When** the suite lists TODOs, **Then** it verifies a
   successful response and a collection-shaped result.
2. **Given** valid TODO input, **When** the suite creates a TODO, **Then** it verifies the
   successful creation response and the returned resource identity and fields.
3. **Given** an existing TODO, **When** the suite retrieves and updates it, **Then** it
   verifies the returned resource and confirms the updated values are persisted.
4. **Given** an existing TODO created by the test, **When** the suite deletes it, **Then**
   it verifies the deletion response and does not leave test data behind.

---

### User Story 3 - Diagnose Environment Failures (Priority: P2)

As a maintainer, I want the suite to expose its target environment and preserve useful
failure evidence so that I can distinguish an API regression from a setup problem.

**Why this priority**: E2E tests are only useful when failures are actionable and do not
require inspecting test internals to discover the target or failed request.

**Independent Test**: Run the suite with a configured non-default base URL and against an
unavailable backend, then verify that the selected target is visible and the failure
output identifies the connectivity problem.

**Acceptance Scenarios**:

1. **Given** a configured API base URL, **When** the suite starts, **Then** all API calls
   use that target and the test output identifies the selected environment.
2. **Given** the API is unavailable, **When** the suite runs, **Then** it fails clearly as
   an environment/connectivity issue and provides diagnostic output without reporting a
   false pass.
3. **Given** a failed assertion, **When** the run completes, **Then** the suite retains
   the configured report or evidence needed to identify the failed test and operation.

### Edge Cases

- The API returns an empty TODO collection.
- A create request is rejected because the title is missing or invalid.
- An update targets a TODO that no longer exists.
- A delete operation returns an unexpected body or status.
- The configured base URL has a trailing slash or points to an unavailable host.
- A test run is interrupted after creating data and cleanup must be attempted safely.
- Multiple test runs execute against the same environment without relying on fixed IDs.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The project MUST contain an `e2e` test area dedicated to end-to-end API
  verification.
- **FR-002**: The project MUST provide a documented command that runs the API E2E suite
  using Playwright.
- **FR-003**: The suite MUST support selecting the API base URL through environment
  configuration, with the project's local backend target as the default.
- **FR-004**: The suite MUST cover listing TODOs and assert the successful response status
  and collection result shape.
- **FR-005**: The suite MUST cover creating a TODO and assert the successful response,
  generated identity, title, and optional description behavior.
- **FR-006**: The suite MUST cover retrieving a TODO by identifier and assert the returned
  resource matches the created data.
- **FR-007**: The suite MUST cover updating a TODO and assert that changed fields are
  returned and persisted by a subsequent retrieval.
- **FR-008**: The suite MUST cover deleting a TODO and assert the documented successful
  deletion response.
- **FR-009**: Tests MUST avoid fixed resource identifiers and MUST clean up resources they
  create whenever the environment supports the operation.
- **FR-010**: Each API test MUST fail when the response status, required response data, or
  relevant contract behavior is incorrect.
- **FR-011**: The suite MUST expose the target environment in its run configuration or
  output and MUST distinguish connectivity failures from assertion failures.
- **FR-012**: The suite MUST produce a readable failure report containing the failed test
  and operation, with supporting evidence when available.
- **FR-013**: The E2E setup MUST remain separate from application source code and MUST NOT
  replace the existing typecheck or production build quality gates.

### Key Entities *(include if feature involves data)*

- **Test TODO**: A uniquely identifiable TODO resource created and managed by a test
  lifecycle.
- **API Test Run**: An execution against one configured backend target, including its
  result, environment, and diagnostic evidence.
- **Operation Assertion**: The expected status, response data, and contract behavior for
  one TODO API operation.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A single documented command executes the complete API E2E suite against a
  configured backend.
- **SC-002**: The suite verifies 100% of the TODO lifecycle operations currently exposed
  to the frontend: list, create, retrieve, update, and delete.
- **SC-003**: The suite fails in 100% of validation runs where an expected operation status
  or required response field is intentionally changed to an invalid value.
- **SC-004**: A maintainer can identify the failed operation and whether the cause is an
  assertion or unavailable environment within 2 minutes of a failed run.
- **SC-005**: Successful test runs leave zero test-created TODO resources behind in an
  environment that supports the documented delete operation.

## Assumptions

- The backend exposes the TODO REST operations documented in the repository's OpenAPI
  contract and can be reached from the test runner.
- The default local backend target is `http://localhost:5000`; environment configuration
  may override it for other test environments.
- The test environment is disposable or permits creation and deletion of test TODOs.
- Authentication is not required for the current POC API. If authentication is introduced,
  the test setup will require a separate specification for test credentials and isolation.
- Browser UI flows are out of scope; this feature verifies API behavior through Playwright's
  HTTP testing capability.
