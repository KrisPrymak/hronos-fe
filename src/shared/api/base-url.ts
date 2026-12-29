const configuredApi = import.meta.env.VITE_API_URL || "http://localhost:3001";

// The Vercel production frontend proxies its API through the same origin.
// Explicit alternative API URLs remain supported for local and test builds.
export const BaseUrl = {
  API:
    import.meta.env.PROD && configuredApi === "https://hronos-be.vercel.app"
      ? "/api"
      : configuredApi,
} as const;
