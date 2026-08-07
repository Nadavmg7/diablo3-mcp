/**
 * MCP tool for Diablo 3 item lookup.
 *
 * Tools:
 *  - get_item — Full item details by slug+ID
 */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { blizzardGet } from "../api.js";

export function registerItemTools(server: McpServer): void {
  server.tool(
    "get_item",
    'Get detailed information for a specific item by its slug and ID. Example: "corrupted-ashbringer-Unique_Sword_2H_104_x1".',
    {
      itemSlugAndId: z
        .string()
        .describe(
          'Item slug and ID combined (e.g. "corrupted-ashbringer-Unique_Sword_2H_104_x1"). You can find these in hero item data.'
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
    async ({ itemSlugAndId, region, locale }) => {
      try {
        const data = await blizzardGet(
          `/d3/data/item/${encodeURIComponent(itemSlugAndId)}`,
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
              text: `Error fetching item: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
        };
      }
    }
  );
}
