import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    // During development the backend runs on http://localhost:5000 (see .env and
    // .env.development). With an empty VITE_API_BASE_URL the client issues
    // relative requests (/api/todos) which Vite proxies to the backend, so the
    // browser never makes a cross-origin request => no CORS issues while coding.
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    port: 5173,
  },
  build: {
    target: "es2022",
  },
});
