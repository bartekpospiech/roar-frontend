/// <reference types="vite/client" />
export {}

declare global {
  interface Window {
    RUNTIME_CONFIG?: {
      BASE_APP_CONTEXT_PATH?: string
      BASE_API_URL?: string
    }
  }
}

export interface ImportMeta {
  readonly env: ImportMetaEnv
}
