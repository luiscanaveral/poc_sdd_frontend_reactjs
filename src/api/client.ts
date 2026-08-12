import createClient from "openapi-fetch";
import type { paths } from "./generated";

/**
 * Typed HTTP client backed by the OpenAPI contract (`openapi/swagger.json`).
 *
 * The shape of every request (path, body, params) and every response is
 * inferred by `openapi-fetch` from the `paths` type that `openapi-typescript`
 * generated into `src/api/generated/index.ts` (run `npm run openapi:gen`).
 *
 * The base URL is sourced from the VITE_API_BASE_URL env variable (see `.env`).
 */
export const client = createClient<paths>({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
});

export default client;
