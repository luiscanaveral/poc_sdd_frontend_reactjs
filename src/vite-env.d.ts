/// <reference types="vite/client" />

/**
 * Project-specific environment variables (all must be prefixed with VITE_ so Vite can inline them).
 * Vite ships its own `ImportMetaEnv` typings via the `vite/client` reference above; this
 * interface declaration augments it with our custom variables.
 */
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_TIMEOUT_MS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
