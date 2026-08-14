# Data Model: Playwright API E2E Test Suite

## Test TODO

Represents a TODO resource created by an E2E test and removed during cleanup.

| Field | Type | Rules |
|---|---|---|
| `id` | UUID/string | Assigned by the API; never hardcoded by tests |
| `title` | string | Unique per test run; non-empty |
| `description` | string, optional | Deterministic test value when supplied |
| `isCompleted` | boolean | Verified after update when supported by the contract |
| `createdAt` | date-time | Returned by the API and validated for presence/format |

## API Test Run

Represents one execution against a configured backend.

| Field | Type | Rules |
|---|---|---|
| `baseUrl` | URL | From `E2E_API_BASE_URL`, defaulting to the local backend |
| `status` | enum | `passed` or `failed` |
| `failureType` | enum, optional | `assertion`, `connectivity`, or `contract` |
| `evidence` | report artifacts | Retained when the run fails or retries |

## Operation Assertion

Represents the expected behavior for one API call.

| Field | Type | Rules |
|---|---|---|
| `operation` | enum | `list`, `create`, `get`, `update`, or `delete` |
| `expectedStatus` | integer | Matches the OpenAPI contract |
| `responseShape` | contract-derived | Required fields and values are asserted |
| `resourceId` | UUID/string, optional | Required for item operations; comes from the create response |

## Relationships and Lifecycle

1. An API Test Run creates one or more Test TODO resources.
2. Operation Assertions use the created resource identity for get, update, and delete.
3. Teardown deletes created resources and records cleanup failures separately from the
   original assertion failure.
