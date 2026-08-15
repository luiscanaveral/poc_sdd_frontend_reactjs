# TODO List POC

A proof-of-concept **TODO List** frontend built with plain React + TypeScript (bundled by Vite) that consumes a backend TODO REST API described by an **OpenAPI** specification. TypeScript types and a fully type-safe fetch client are **auto-generated** from the OpenAPI contract, keeping the frontend and backend in sync — no hand-written DTOs, no `any`.

- ✅ Plain React 19 + TypeScript, no meta-frameworks
- ✅ Constants via `.env` (API base URL on `localhost:5000`, request timeout)
- ✅ OpenAPI-driven codegen: `openapi-typescript` + `openapi-fetch`
- ✅ Vite dev proxy → no CORS during development
- ✅ Type-checked (`tsc --noEmit`) and production buildable (`vite build`)

## Tech stack

| Layer             | Package                 |
| ----------------- | ----------------------- |
| Build / dev       | Vite 8                  |
| UI                | React 19 + react-dom 19 |
| Language          | TypeScript 5            |
| OpenAPI types     | `openapi-typescript` 7  |
| Typed HTTP client | `openapi-fetch` 0.17    |
| Formatting        | Prettier 3              |

## Prerequisites

- Node.js >= 20.19 (or >= 22.12) — developed against Node 24.11
- npm 11+
- A backend serving the TODO API on `http://localhost:5000` (see _Backend / API contract_). The bundled `openapi/swagger.json` is a placeholder you can replace with your Scalar-generated spec.

## Setup

```bash
git clone <repo-url>
cd poc_ssd_frontend_reactjs
npm install
npm run openapi:gen   # generate src/api/generated/index.ts from the OpenAPI spec
npm run dev           # http://localhost:5173
```

## Environment variables (`.env`)

The app reads these variables (Vite inlines any `VITE_*` key at build time):

| Variable              | Default                 | Description               |
| --------------------- | ----------------------- | ------------------------- |
| `VITE_API_BASE_URL`   | `http://localhost:5000` | Backend API base URL      |
| `VITE_API_TIMEOUT_MS` | `5000`                  | Per-request timeout in ms |

Env files:

- `.env` / `.env.example` — committed defaults (`VITE_API_BASE_URL=http://localhost:5000`).
- `.env.development` — dev override: an **empty** `VITE_API_BASE_URL` makes requests relative (`/api/todos`) so the Vite **proxy** handles them (avoids CORS). Committed (non-sensitive).
- `.env.local` — your personal overrides (gitignored, highest precedence).

## Development

```bash
npm run dev
```

Vite dev server: http://localhost:5173. The Vite dev server proxies `/api/*` → `http://localhost:5000` (see `vite.config.ts`), so during development the browser makes **same-origin** requests — no CORS configuration is required on the backend.

To call the backend directly (skip the proxy), create `.env.local`:

```
VITE_API_BASE_URL=http://localhost:5000
```

## OpenAPI code generation

The contract lives in `openapi/swagger.json` (OpenAPI 3.0.3). Regenerate the typed client at any time:

```bash
npm run openapi:gen
```

This writes `src/api/generated/index.ts` (gitignored — it is a generated artifact).

The hand-written API layer consumes the generated types:

- `src/api/client.ts` — `openapi-fetch` client, configured with `VITE_API_BASE_URL`, typed against the generated `paths`.
- `src/api/todos.ts` — type-safe service exposing `fetchTodos`, `createTodo`, `getTodo`, `updateTodo`, `deleteTodo`. Request bodies and response shapes are inferred straight from the spec, so every call is compile-time checked with no `any`.

Example usage (see `src/hooks/useTodos.ts`):

```ts
import { fetchTodos, createTodo } from './api/todos';

const todos = await fetchTodos(); // typed as Todo[]
const created = await createTodo({ title: 'New' }); // typed request body
```

## Backend / API contract

`openapi/swagger.json` defines the expected TODO REST API. **Todo** model:

```jsonc
{
  "id": "123e4567-e89b-12d3-a456-426614174000", // uuid
  "title": "Buy groceries",
  "description": "Milk, eggs, and bread",
  "isCompleted": false,
  "createdAt": "2026-08-12T10:00:00Z", // ISO 8601 date-time (UTC)
}
```

| Method | Path              | Description                                             |
| ------ | ----------------- | ------------------------------------------------------- |
| GET    | `/api/todos`      | List all items                                          |
| POST   | `/api/todos`      | Create (body: `title`, `description?`)                  |
| GET    | `/api/todos/{id}` | Get one                                                 |
| PUT    | `/api/todos/{id}` | Update (body: `title?`, `description?`, `isCompleted?`) |
| DELETE | `/api/todos/{id}` | Delete (204)                                            |

> The bundled spec is a **placeholder** for the POC. Your backend publishes its own OpenAPI doc via **Scalar**. To align the frontend with the real backend, replace `openapi/swagger.json` (or point the `openapi:gen` script at your live spec URL) and re-run `npm run openapi:gen`.

## Build & typecheck

```bash
npm run build        # production build -> dist/
npm run preview      # preview the production build locally
npm run typecheck    # tsc --noEmit - recommended in CI
npm run format       # prettier
```

## API E2E tests

The project includes a Playwright suite under `e2e/` that exercises the TODO API directly
through HTTP requests. Start a compatible backend first, then run:

```bash
npm run test:e2e
```

The suite defaults to `http://localhost:5000`. Override the target for another environment:

```bash
E2E_API_BASE_URL=http://localhost:5080 npm run test:e2e
```

Use `npm run test:e2e:report` for the HTML report. Failed or retried runs retain Playwright
evidence in `playwright-report/`; test-created TODOs are cleaned up automatically.

## Project structure

```
.
├── .gitignore
├── .env                     # default constants (gitignored at runtime; template)
├── .env.example             # reference template (committed)
├── .env.development         # dev override: relative base URL for the Vite proxy
├── .prettierrc.json
├── .prettierignore
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts           # dev server + /api proxy
├── index.html
├── openapi/
│   └── swagger.json         # OpenAPI 3.0 contract (source of truth)
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── App.css
    ├── index.css
    ├── vite-env.d.ts        # import.meta.env augmentations
    ├── api/
    │   ├── client.ts        # openapi-fetch client (typed)
    │   ├── todos.ts         # typed service layer
    │   └── generated/       # ← auto-generated (gitignored)
    ├── types/
    │   └── index.ts
    ├── hooks/
    │   └── useTodos.ts
    └── components/
        ├── TodoForm.tsx
        ├── TodoItem.tsx
        └── TodoList.tsx
```

## Scripts

| Script        | Description                                  |
| ------------- | -------------------------------------------- |
| `dev`         | Vite dev server (http://localhost:5173)      |
| `build`       | Production build → `dist/`                   |
| `preview`     | Preview the production build                 |
| `typecheck`   | `tsc --noEmit`                               |
| `openapi:gen` | Regenerate types from `openapi/swagger.json` |
| `format`      | `prettier --write`                           |

## Notes

- **Port 5000 on macOS** is sometimes occupied by AirPlay/AirTunes. If so, run your backend on another port and update `VITE_API_BASE_URL` (in `.env` / `.env.local`) and the `server.proxy` target in `vite.config.ts`.
- ESLint is intentionally not wired up to keep the dependency set minimal; add it later via `npm init @eslint/config@latest` if desired.
