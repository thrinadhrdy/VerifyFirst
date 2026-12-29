/**
 * VerifyFirst — Centralized Backend API Configuration
 *
 * Keeps environment selection in a single place so local development and
 * production builds share the same endpoint definitions.
 */

export type ApiEnvironment = "development" | "production";

export const API_CONFIG: Record<ApiEnvironment, string> = {
  development: "http://127.0.0.1:8001",
  production: "https://verifyfirst-api.vercel.app",
};

/**
 * Active API environment.
 * Switch to "development" when testing against a local FastAPI instance.
 */
export const ACTIVE_API_ENV: ApiEnvironment = "production";

export const API_BASE_URL: string = API_CONFIG[ACTIVE_API_ENV];

export const API_ENDPOINTS = {
  analyzeUrl: `${API_BASE_URL}/api/v1/analyze`,
  analyzeFile: `${API_BASE_URL}/api/v1/analyze-file`,
  analyzeMessage: `${API_BASE_URL}/api/v1/analyze-message`,
} as const;

/**
 * Request timeout in milliseconds.
 * Sized to tolerate serverless cold starts and upstream threat-intel timeouts
 * without stalling browsing.
 */
export const REQUEST_TIMEOUT_MS = 10000;
