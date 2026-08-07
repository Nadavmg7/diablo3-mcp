/**
 * Barrel export — registers all tool groups on the MCP server.
 */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerProfileTools } from "./profile.js";
import { registerGameDataTools } from "./game-data.js";
import { registerItemTools } from "./items.js";
import { registerSeasonTools } from "./seasons.js";

export function registerAllTools(server: McpServer): void {
  registerProfileTools(server);
  registerGameDataTools(server);
  registerItemTools(server);
  registerSeasonTools(server);
}
