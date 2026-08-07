/**
 * MCP tools for Diablo 3 player profiles and hero data.
 *
 * Tools:
 *  - get_career_profile  — Account overview (heroes, artisans, progression)
 *  - get_hero            — Single hero details (class, level, stats, skills)
 *  - get_hero_items      — Equipped items for a hero
 *  - get_hero_follower_items — Follower equipment (Templar, Scoundrel, Enchantress)
 */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { blizzardGet } from "../api.js";

export function registerProfileTools(server: McpServer): void {
  // ── get_career_profile ──────────────────────────────────────────────
  server.tool(
    "get_career_profile",
    "Get a player's career profile including heroes list, artisans, progression stats, and lifetime kills. The battleTag should use a hyphen (e.g. Player-1234).",
    {
      battleTag: z
        .string()
        .describe('BattleTag with hyphen separator (e.g. "Player-1234")'),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ battleTag, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/profile/${encodeURIComponent(battleTag)}/`,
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
              text: `Error fetching career profile: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_hero ────────────────────────────────────────────────────────
  server.tool(
    "get_hero",
    "Get detailed information for a specific hero including class, level, stats, skills, and equipped items summary.",
    {
      battleTag: z
        .string()
        .describe('BattleTag with hyphen separator (e.g. "Player-1234")'),
      heroId: z.number().describe("Hero ID (from career profile)"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ battleTag, heroId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/profile/${encodeURIComponent(battleTag)}/hero/${heroId}`,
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
              text: `Error fetching hero: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_hero_items ──────────────────────────────────────────────────
  server.tool(
    "get_hero_items",
    "Get the detailed equipped items for a specific hero.",
    {
      battleTag: z
        .string()
        .describe('BattleTag with hyphen separator (e.g. "Player-1234")'),
      heroId: z.number().describe("Hero ID (from career profile)"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ battleTag, heroId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/profile/${encodeURIComponent(battleTag)}/hero/${heroId}/items`,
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
              text: `Error fetching hero items: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_hero_follower_items ─────────────────────────────────────────
  server.tool(
    "get_hero_follower_items",
    "Get the equipment on a hero's followers (Templar, Scoundrel, Enchantress).",
    {
      battleTag: z
        .string()
        .describe('BattleTag with hyphen separator (e.g. "Player-1234")'),
      heroId: z.number().describe("Hero ID (from career profile)"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ battleTag, heroId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/profile/${encodeURIComponent(battleTag)}/hero/${heroId}/follower-items`,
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
              text: `Error fetching follower items: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );
}
