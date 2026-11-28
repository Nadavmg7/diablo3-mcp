/**
 * OAuth 2.0 client_credentials flow for Battle.net API.
 *
 * Caches the access token and auto-refreshes when it expires.
 * Reads BNET_CLIENT_ID and BNET_CLIENT_SECRET from environment variables.
 */

const TOKEN_URL = "https://oauth.battle.net/token";

/** Safety margin — refresh 5 minutes before actual expiry */
const EXPIRY_BUFFER_MS = 5 * 60 * 1000;

interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  sub: string;
}

let cachedToken: string | null = null;
let tokenExpiresAt = 0;

function getCredentials(): { clientId: string; clientSecret: string } {
  const clientId = process.env.BNET_CLIENT_ID;
  const clientSecret = process.env.BNET_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      "Missing Blizzard API credentials. Set BNET_CLIENT_ID and BNET_CLIENT_SECRET environment variables."
    );
  }

  return { clientId, clientSecret };
}

/**
 * Fetches a new access token from Battle.net using client_credentials grant.
 */
async function fetchToken(): Promise<string> {
  const { clientId, clientSecret } = getCredentials();

  const body = new URLSearchParams({ grant_type: "client_credentials" });

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const text = (await response.text()).slice(0, 500);
    throw new Error(
      `Failed to obtain access token: ${response.status} ${response.statusText} — ${text}`
    );
  }

  const data = (await response.json()) as TokenResponse;

  cachedToken = data.access_token;
  tokenExpiresAt = Date.now() + data.expires_in * 1000 - EXPIRY_BUFFER_MS;

  console.error(
    `[auth] Obtained access token, expires in ${data.expires_in}s`
  );

  return cachedToken;
}

/**
 * Returns a valid access token, fetching or refreshing as needed.
 */
export async function getAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken;
  }
  return fetchToken();
}
