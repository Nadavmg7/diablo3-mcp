/**
 * HTTP client wrapper for the Blizzard API.
 *
 * - Injects OAuth 2.0 Bearer token in the Authorization header
 * - Constructs regional base URLs (strict allowlist — the region is
 *   user/LLM-controlled input and is used in the hostname, so it must never
 *   be interpolated unchecked or the access token could be sent elsewhere)
 * - Adds locale query parameter
 * - Returns parsed JSON or throws descriptive errors
 */

import { getAccessToken } from "./auth.js";

/** Regions served by https://{region}.api.blizzard.com */
const ALLOWED_REGIONS = ["us", "eu", "kr", "tw"] as const;
type Region = (typeof ALLOWED_REGIONS)[number];

/** Locale format, e.g. en_US, de_DE, zh_TW */
const LOCALE_PATTERN = /^[a-z]{2}_[A-Z]{2}$/;

/** Abort requests that hang longer than this */
const REQUEST_TIMEOUT_MS = 15_000;

const DEFAULT_REGION = process.env.BNET_REGION ?? "eu";
const DEFAULT_LOCALE = process.env.BNET_LOCALE ?? "en_US";

function validateRegion(region: string): Region {
  const r = region.trim().toLowerCase();
  if (!(ALLOWED_REGIONS as readonly string[]).includes(r)) {
    throw new Error(
      `Invalid region "${region}". Allowed regions: ${ALLOWED_REGIONS.join(", ")}`
    );
  }
  return r as Region;
}

function validateLocale(locale: string): string {
  if (!LOCALE_PATTERN.test(locale)) {
    throw new Error(`Invalid locale "${locale}". Expected format like en_US.`);
  }
  return locale;
}

/**
 * Build the base URL for a given (validated) region.
 * Community/profile APIs use: https://{region}.api.blizzard.com
 */
function baseUrl(region: Region): string {
  return `https://${region}.api.blizzard.com`;
}

/**
 * Perform an authenticated GET request to the Blizzard API.
 *
 * @param path    - API path (e.g. `/d3/profile/Player-1234/`)
 * @param region  - Region code (us, eu, kr, tw). Defaults to BNET_REGION or "eu".
 * @param locale  - Locale string (e.g. en_US). Defaults to BNET_LOCALE or "en_US".
 * @returns Parsed JSON response
 */
export async function blizzardGet<T>(
  path: string,
  region?: string,
  locale?: string
): Promise<T> {
  const r = validateRegion(region ?? DEFAULT_REGION);
  const l = validateLocale(locale ?? DEFAULT_LOCALE);

  const base = new URL(baseUrl(r));
  const url = new URL(path, base);

  // Defense in depth: never send the token anywhere except the expected
  // Blizzard host, and only to Diablo 3 endpoints (blocks "../" traversal).
  if (
    url.protocol !== "https:" ||
    url.host !== base.host ||
    !url.pathname.startsWith("/d3/")
  ) {
    throw new Error("Refusing to send request to an unexpected URL.");
  }

  url.searchParams.set("locale", l);

  const token = await getAccessToken();

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    const text = (await response.text()).slice(0, 500);
    throw new Error(
      `Blizzard API error: ${response.status} ${response.statusText} — ${text} (URL: ${url.toString()})`
    );
  }

  return (await response.json()) as T;
}

export { DEFAULT_REGION, DEFAULT_LOCALE };
