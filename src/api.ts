/**
 * HTTP client wrapper for the Blizzard API.
 *
 * - Injects OAuth 2.0 Bearer token in the Authorization header
 * - Constructs regional base URLs
 * - Adds locale query parameter
 * - Returns parsed JSON or throws descriptive errors
 */

import { getAccessToken } from "./auth.js";

const DEFAULT_REGION = process.env.BNET_REGION ?? "eu";
const DEFAULT_LOCALE = process.env.BNET_LOCALE ?? "en_US";

/**
 * Build the base URL for a given region.
 * Community/profile APIs use: https://{region}.api.blizzard.com
 */
function baseUrl(region: string): string {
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
  const r = region ?? DEFAULT_REGION;
  const l = locale ?? DEFAULT_LOCALE;
  const token = await getAccessToken();

  const url = new URL(path, baseUrl(r));
  url.searchParams.set("locale", l);

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      `Blizzard API error: ${response.status} ${response.statusText} — ${text} (URL: ${url.toString()})`
    );
  }

  return (await response.json()) as T;
}

export { DEFAULT_REGION, DEFAULT_LOCALE };
