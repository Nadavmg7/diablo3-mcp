# Diablo 3 MCP Server

An [MCP (Model Context Protocol)](https://modelcontextprotocol.io) server that wraps the Blizzard Battle.net Diablo 3 API. It lets AI agents query player profiles, hero data, game data, items, seasonal leaderboards, and more.

## Prerequisites

- **Node.js** ≥ 18
- A **Battle.net Developer Portal** account with a registered client → [develop.battle.net](https://develop.battle.net/)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure credentials**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and fill in your `BNET_CLIENT_ID` and `BNET_CLIENT_SECRET`.

3. **Build**
   ```bash
   npm run build
   ```

## Usage

### Register in your AI client

Add the following to your MCP client configuration (e.g. Claude Desktop `claude_desktop_config.json`, Cursor, or another MCP-compatible client):

```json
{
  "mcpServers": {
    "diablo3": {
      "command": "node",
      "args": ["/absolute/path/to/diablo3-mcp/dist/index.js"],
      "env": {
        "BNET_CLIENT_ID": "your_client_id",
        "BNET_CLIENT_SECRET": "your_client_secret",
        "BNET_REGION": "eu",
        "BNET_LOCALE": "en_US"
      }
    }
  }
}
```

### Run directly (for testing)

```bash
npm start
```

The server communicates via Stdio — send JSON-RPC messages on stdin and read responses from stdout.

## Available Tools (17)

### Profile & Hero

| Tool | Description |
|------|-------------|
| `get_career_profile` | Account overview: heroes list, artisans, progression, kills |
| `get_hero` | Full hero details: class, level, stats, skills, items summary |
| `get_hero_items` | Detailed equipped items for a hero |
| `get_hero_follower_items` | Follower equipment (Templar, Scoundrel, Enchantress) |

### Game Data (Reference)

| Tool | Description |
|------|-------------|
| `get_act_index` | List all acts |
| `get_act` | Details for a specific act (quests) |
| `get_artisan` | Artisan data (Blacksmith, Jeweler, Mystic) |
| `get_recipe` | Specific recipe details |
| `get_item_type_index` | List all item types |
| `get_item_type` | Items within a specific type |

### Items

| Tool | Description |
|------|-------------|
| `get_item` | Full item details by slug+ID |

### Seasons & Leaderboards

| Tool | Description |
|------|-------------|
| `get_season_index` | List all seasons with current season ID |
| `get_season` | Season details + available leaderboard IDs |
| `get_season_leaderboard` | Ranked entries for a season leaderboard |
| `get_era_index` | List all eras |
| `get_era` | Era details + available leaderboard IDs |
| `get_era_leaderboard` | Ranked entries for an era leaderboard |

## Common Parameters

All tools accept these optional parameters:

| Parameter | Default | Description |
|-----------|---------|-------------|
| `region` | `eu` | Region code: `us`, `eu`, `kr`, `tw` |
| `locale` | `en_US` | Locale string for localized text |

## Example Queries

Once connected, you can ask your AI agent things like:

- *"Show me the career profile for Player-1234 on EU"*
- *"What items does hero 12345678 have equipped?"*
- *"What's the current Diablo 3 season?"*
- *"Show me the top barbarian rift leaderboard for season 30"*
- *"What recipes does the Blacksmith have?"*

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `BNET_CLIENT_ID` | ✅ | — | Battle.net OAuth client ID |
| `BNET_CLIENT_SECRET` | ✅ | — | Battle.net OAuth client secret |
| `BNET_REGION` | ❌ | `eu` | Default API region |
| `BNET_LOCALE` | ❌ | `en_US` | Default locale |

## License

MIT
