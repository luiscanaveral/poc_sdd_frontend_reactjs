<!--
Sync Impact Report
- Version change: none -> 1.0.0 (initial constitution)
- Modified principles: none
- Added sections: Core Principles, Additional Constraints, Development Workflow,
  Governance
- Removed sections: none
- Follow-up TODOs: confirm the project's original ratification date.
-->

# TODO List POC Constitution

## Core Principles

### I. Contract-First Integration

The OpenAPI specification is the source of truth for the frontend-backend contract. API
types MUST be generated from `openapi/swagger.json` (or the explicitly configured live
specification), and handwritten DTOs or `any` types MUST NOT duplicate that contract.
Changes to request or response shapes MUST update the specification and regenerate the
typed client before dependent application code is changed. This keeps integration errors
visible at compile time and prevents frontend-backend drift.

### II. Type-Safe Implementation

Application code MUST compile under the repository's strict TypeScript configuration.
The API client and service layer MUST preserve the generated request and response types;
components and hooks MUST consume typed interfaces rather than unsafe casts. A change is
not complete when `npm run typecheck` fails. This protects the POC from avoidable runtime
failures while keeping its implementation lightweight.

### III. User-Visible Reliability

Every asynchronous user operation MUST define observable loading, success, and failure
behavior appropriate to the interaction. API failures MUST be surfaced in the UI without
silently discarding errors, and destructive operations MUST provide an intentional user
interaction. The behavior MUST remain usable when the backend is unavailable, because a
POC is also a demonstration of the integration boundary.

### IV. Verifiable Quality Gates

Changes MUST pass `npm run typecheck` and `npm run build` before they are considered
ready for review. Generated artifacts MUST be reproducible through `npm run openapi:gen`,
and formatting MUST remain compatible with the repository's Prettier configuration.
When a change alters an API contract or a user workflow, the change MUST include an
appropriate verification of that contract or workflow. These gates provide a repeatable
minimum quality bar without imposing tooling beyond the POC's scope.

### V. Simplicity and Scope Discipline

The implementation MUST remain proportional to a proof of concept: use the existing
React, TypeScript, Vite, and typed-fetch stack unless a documented need justifies an
addition. New abstractions, dependencies, and configuration MUST solve a concrete
problem in the current scope, and speculative features MUST NOT be introduced. Small,
focused changes are preferred because they make the POC easier to evaluate, maintain,
and evolve.

## Additional Constraints

The frontend MUST use React with TypeScript and Vite as established by the repository.
Runtime configuration MUST come from `VITE_*` environment variables; secrets MUST NOT
be committed to the repository. Development API calls MUST use the configured Vite proxy
when applicable, and production behavior MUST use the configured API base URL.

The REST resource contract MUST follow the generated OpenAPI paths and schemas. Any
replacement of the placeholder specification with a backend-published specification
MUST be followed by client regeneration and the quality gates defined below.

## Development Workflow

Each change MUST identify its affected UI, API contract, and verification surface before
implementation. Reviewers MUST check contract alignment, strict typing, user-visible
error handling, and scope discipline. Before integration, the author MUST run:

- `npm run typecheck`
- `npm run build`
- `npm run format` when source or contract formatting changes

Changes that cannot satisfy a quality gate MUST document the failure and its impact in
the review rather than treating the gate as passed.

## Governance

This constitution defines the project's non-negotiable engineering standards and
supersedes conflicting local practices. Amendments MUST be proposed as a change to this
file, include a Sync Impact Report, explain the rationale, and identify any migration or
follow-up work. An amendment becomes effective when it is reviewed and accepted by the
project maintainers.

The constitution uses semantic versioning. A MAJOR version denotes an incompatible
removal or redefinition of a principle. A MINOR version denotes a new principle or a
material expansion of governance. A PATCH version denotes a clarification, correction,
or other non-semantic refinement. The version, ratification date, and last-amended date
MUST be updated consistently with the amendment.

Every feature plan and implementation review MUST check compliance with the principles,
constraints, and quality gates that apply to the change. Exceptions MUST be explicit,
time-bounded where practical, and recorded with their rationale. The constitution MUST
be reviewed whenever the technology stack, API integration model, or quality workflow
changes materially.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-08-14
