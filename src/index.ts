#!/usr/bin/env node

/**
 * Diablo 3 MCP Server
 *
 * An MCP server that wraps the Blizzard Battle.net Diablo 3 API,
 * exposing tools for querying player profiles, hero data, game data,
 * items, seasons, and leaderboards.
 *
 * Transport: Stdio (for local AI agent integration)
 *
 * IMPORTANT: Never use console.log — it corrupts the Stdio transport.
 * Use console.error for all logging.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerAllTools } from "./tools/index.js";

async function main(): Promise<void> {
  const server = new McpServer({
    name: "diablo3-mcp",
    version: "1.0.0",
  });

  // Register all Diablo 3 tools
  registerAllTools(server);

  // Connect via Stdio transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error("[diablo3-mcp] Server started and connected via Stdio");
}

main().catch((err) => {
  console.error("[diablo3-mcp] Fatal error:", err);
  process.exit(1);
});
