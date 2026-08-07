/**
 * MCP tools for Diablo 3 game reference data.
 *
 * Tools:
 *  - get_act_index       — List all acts
 *  - get_act             — Single act details (quests)
 *  - get_artisan         — Artisan data (training tiers & recipes)
 *  - get_recipe          — Specific recipe details
 *  - get_item_type_index — List all item types
 *  - get_item_type       — Items within a specific type
 */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { blizzardGet } from "../api.js";

export function registerGameDataTools(server: McpServer): void {
  // ── get_act_index ───────────────────────────────────────────────────
  server.tool(
    "get_act_index",
    "Get a list of all acts in Diablo 3.",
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
        const data = await blizzardGet("/d3/data/act", region, locale);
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
              text: `Error fetching act index: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_act ─────────────────────────────────────────────────────────
  server.tool(
    "get_act",
    "Get details for a specific act, including its quests.",
    {
      actId: z.number().describe("Act ID (1-5)"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ actId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/data/act/${actId}`,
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
              text: `Error fetching act: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_artisan ─────────────────────────────────────────────────────
  server.tool(
    "get_artisan",
    "Get artisan data including training tiers and recipes. Valid slugs: blacksmith, jeweler, mystic.",
    {
      artisanSlug: z
        .string()
        .describe('Artisan slug: "blacksmith", "jeweler", or "mystic"'),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ artisanSlug, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/data/artisan/${encodeURIComponent(artisanSlug)}`,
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
              text: `Error fetching artisan: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_recipe ──────────────────────────────────────────────────────
  server.tool(
    "get_recipe",
    "Get details for a specific artisan recipe.",
    {
      artisanSlug: z
        .string()
        .describe('Artisan slug: "blacksmith", "jeweler", or "mystic"'),
      recipeSlug: z.string().describe("Recipe slug identifier"),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ artisanSlug, recipeSlug, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/data/artisan/${encodeURIComponent(artisanSlug)}/recipe/${encodeURIComponent(recipeSlug)}`,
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
              text: `Error fetching recipe: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_item_type_index ─────────────────────────────────────────────
  server.tool(
    "get_item_type_index",
    "Get a list of all item types in the game (e.g. Sword, Helm, Ring).",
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
          "/d3/data/item-type",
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
              text: `Error fetching item type index: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );

  // ── get_item_type ───────────────────────────────────────────────────
  server.tool(
    "get_item_type",
    "Get all items within a specific item type (e.g. all swords).",
    {
      itemTypeSlug: z
        .string()
        .describe('Item type slug (e.g. "sword2h", "helm", "ring")'),
      region: z
        .string()
        .optional()
        .describe('Region code: us, eu, kr, tw (default: eu)'),
      locale: z
        .string()
        .optional()
        .describe('Locale string (default: en_US)'),
    },
    async ({ itemTypeSlug, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/data/item-type/${encodeURIComponent(itemTypeSlug)}`,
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
              text: `Error fetching item type: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );
}
