/**
 * MCP tools for Diablo 3 seasons, eras, and leaderboards.
 *
 * Tools:
 *  - get_season_index       — List all seasons with current season ID
 *  - get_season             — Season details + available leaderboard IDs
 *  - get_season_leaderboard — Ranked entries for a season leaderboard
 *  - get_era_index          — List all eras
 *  - get_era                — Era details + available leaderboard IDs
 *  - get_era_leaderboard    — Ranked entries for an era leaderboard
 */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { blizzardGet } from "../api.js";

export function registerSeasonTools(server: McpServer): void {
  // ── get_season_index ────────────────────────────────────────────────
  server.tool(
    "get_season_index",
    "Get a list of all seasons and the current season ID.",
    {
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ region, locale }) => {
      try {
        const data = await blizzardGet(
          "/data/d3/season/",
          region,
          locale
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(data, null, 2) },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error fetching season index: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_season ──────────────────────────────────────────────────────
  server.tool(
    "get_season",
    "Get details for a specific season, including available leaderboard IDs.",
    {
      seasonId: z.number().describe("Season number"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ seasonId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/data/d3/season/${seasonId}`,
          region,
          locale
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(data, null, 2) },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error fetching season: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_season_leaderboard ──────────────────────────────────────────
  server.tool(
    "get_season_leaderboard",
    'Get ranked leaderboard entries for a specific season. Common leaderboard IDs include: "achievement-points", "rift-barbarian", "rift-crusader", "rift-demon-hunter", "rift-monk", "rift-necromancer", "rift-witch-doctor", "rift-wizard", "rift-team-2", "rift-team-3", "rift-team-4".',
    {
      seasonId: z.number().describe("Season number"),
      leaderboardId: z
        .string()
        .describe(
          'Leaderboard ID (e.g. "achievement-points", "rift-barbarian")'
        ),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ seasonId, leaderboardId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/data/d3/season/${seasonId}/leaderboard/${encodeURIComponent(leaderboardId)}`,
          region,
          locale
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(data, null, 2) },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error fetching season leaderboard: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_era_index ───────────────────────────────────────────────────
  server.tool(
    "get_era_index",
    "Get a list of all eras (non-seasonal periods).",
    {
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ region, locale }) => {
      try {
        const data = await blizzardGet(
          "/data/d3/era/",
          region,
          locale
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(data, null, 2) },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error fetching era index: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_era ─────────────────────────────────────────────────────────
  server.tool(
    "get_era",
    "Get details for a specific era, including available leaderboard IDs.",
    {
      eraId: z.number().describe("Era number"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ eraId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/data/d3/era/${eraId}`,
          region,
          locale
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(data, null, 2) },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error fetching era: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_era_leaderboard ─────────────────────────────────────────────
  server.tool(
    "get_era_leaderboard",
    "Get ranked leaderboard entries for a specific era.",
    {
      eraId: z.number().describe("Era number"),
      leaderboardId: z
        .string()
        .describe(
          'Leaderboard ID (e.g. "rift-barbarian", "rift-team-4")'
        ),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ eraId, leaderboardId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/data/d3/era/${eraId}/leaderboard/${encodeURIComponent(leaderboardId)}`,
          region,
          locale
        );
        return {
          content: [
            { type: "text", text: JSON.stringify(data, null, 2) },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error fetching era leaderboard: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );
}
