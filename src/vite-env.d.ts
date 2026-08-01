/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly DATABASE_URL: string;
  readonly VITE_NEON_AUTH_URL?: string;
  readonly VITE_NEON_JWKS_URL?: string;
  readonly VITE_NEON_API_URL?: string;
  readonly NODE_ENV?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}