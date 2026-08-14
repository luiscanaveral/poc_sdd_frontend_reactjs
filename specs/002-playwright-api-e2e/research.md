# Research: Playwright API E2E Test Suite

## Decision: Use Playwright's HTTP request context

**Rationale**: The requested coverage is for API calls, not browser rendering. Playwright's
request context provides isolated HTTP calls, familiar assertions and reporters, and keeps
the suite focused on the backend contract without starting the Vite UI server.

**Alternatives considered**: Browser-page tests were rejected because they add UI and browser
startup overhead without increasing API coverage. A standalone HTTP library was rejected
because the requested suite explicitly uses Playwright and would require separate reporting
and test-runner setup.

## Decision: Configure the target with `E2E_API_BASE_URL`

**Rationale**: A test-only variable avoids coupling the Node test runner to Vite's build-time
`VITE_*` environment behavior. The default remains `http://localhost:5000`, while CI and
other environments can supply a different backend target.

**Alternatives considered**: Reusing `VITE_API_BASE_URL` was rejected because it represents
frontend runtime configuration and may be empty in development to enable the Vite proxy.
Hardcoding the URL was rejected because it prevents CI and environment-specific execution.

## Decision: Isolate resources through unique data and teardown cleanup

**Rationale**: Each lifecycle test creates its own TODO and records its identifier for
cleanup. This avoids fixed IDs, reduces interference between runs, and satisfies the
constitution's scope and reliability requirements.

**Alternatives considered**: Sharing one global TODO was rejected because tests become order
dependent. Using a pre-seeded fixed ID was rejected because it is fragile across environments.

## Decision: Use built-in HTML and list reporters with retained failure evidence

**Rationale**: The built-in reporters minimize configuration while providing both concise
terminal feedback and a browsable report. Trace or equivalent evidence is retained on first
retry/failure so connectivity and assertion failures can be diagnosed.

**Alternatives considered**: A custom reporting service was rejected as disproportionate to
the POC. Always-on tracing was rejected because it creates unnecessary artifacts and runtime
overhead for passing runs.

## Decision: Keep the lifecycle suite serial within its test file

**Rationale**: The CRUD scenario is most readable as one ordered lifecycle around a uniquely
created resource, while Playwright can still run independent future spec files in parallel.
Cleanup is guaranteed in teardown even when an intermediate assertion fails.

**Alternatives considered**: Fully parallel CRUD tests were rejected for the initial suite
because they add data cleanup races without providing meaningful coverage for this small POC.
