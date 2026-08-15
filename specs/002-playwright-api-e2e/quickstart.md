# Quickstart: Playwright API E2E Test Suite

## Prerequisites

- Node.js >=20.19 and npm 11+
- Dependencies installed with `npm install`
- A compatible TODO backend running and reachable from the test runner
- The backend exposing the paths documented in `openapi/swagger.json`

## Configure the target

The suite uses `E2E_API_BASE_URL` when provided. If it is omitted, it targets:

```text
http://localhost:5000
```

For another environment, set the variable for the command invocation, for example:

```bash
E2E_API_BASE_URL=http://localhost:5080 npm run test:e2e
```

The suite must not require the frontend dev server or browser UI to be running.

## Run the suite

After implementation, run the documented project command:

```bash
npm run test:e2e
```

Run the suite in a visible/debug mode when diagnosing a local failure using the Playwright
command exposed by the project scripts.

Use `npm run test:e2e:report` to generate the HTML report. The configured report includes
the selected API base URL in the test output, and retries retain trace evidence for failures.

If the backend is unavailable, the command must fail rather than report a pass. The terminal
output identifies the API target; use the HTML report to inspect the failed operation and
request evidence.

On macOS, port `5000` may be occupied by AirPlay/AirTunes. If requests receive an AirTunes
`403` response, run the backend on another port and set `E2E_API_BASE_URL` accordingly.

## Expected validation scenarios

1. With a healthy backend, the suite passes list, create, get, update, and delete checks.
2. With an overridden `E2E_API_BASE_URL`, the run targets that environment and reports the
   selected base URL.
3. With the backend stopped, the run fails as a connectivity/environment issue and does not
   report a false pass.
4. With an intentionally invalid expected status or response field, the run fails and its
   report identifies the affected operation.
5. After a successful run, no test-created TODO remains in the backend.

See [data-model.md](./data-model.md) for test resource and assertion lifecycle details.
