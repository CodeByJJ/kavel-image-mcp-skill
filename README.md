# Kavel Image MCP Server Setup & Agent Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card. This repository provides the MCP setup guide, zero-dependency Streamable HTTP MCP client, Agent Skill manifest, and interactive aspect-ratio payload studio for Kavel's remote MCP server (https://www.kavel.ai/api/mcp) and image studio (https://www.kavel.ai/image).

> **Account & Pricing Disclosure:** Discovering image and video effects with `find_kavel_tool` is free and requires no account. Generating or editing images through `generate_kavel_image` uses **credits on a linked Kavel account** (via OAuth 2.0). New accounts receive free starter credits, and paid plans start at **$9.90/month** — see current plans at https://www.kavel.ai/pricing.

## MCP Setup Guide

### 1. Claude Code (Direct Streamable HTTP URL)

```bash
claude mcp add --transport http kavel https://www.kavel.ai/api/mcp
```

### 2. Cursor, Windsurf, or Generic MCP JSON Config

Add Kavel's remote Streamable HTTP MCP endpoint to your MCP client configuration:

```json
{
  "mcpServers": {
    "kavel": {
      "type": "http",
      "url": "https://www.kavel.ai/api/mcp"
    }
  }
}
```

### 3. CLI & Companion Skill

```bash
node src/kavel-mcp.mjs tools
node src/kavel-mcp.mjs find "pet portrait" image
claude plugin marketplace add CodeByJJ/kavel-image-mcp-skill
gemini extensions install https://github.com/CodeByJJ/kavel-image-mcp-skill
```

## Verified MCP Tools

| Tool | Auth & Billing | Purpose |
|---|---|---|
| `find_kavel_tool` | None (`noauth`, free) | Search photo and video effects by user intent and optional `hub` (`image` / `video`). |
| `generate_kavel_image` | OAuth 2.0 (uses Kavel account credits) | Generate an image from a prompt or edit up to 4 attached/linked photos with aspect ratios `1:1`, `16:9`, `9:16`, `4:3`, `3:4`. |
| `check_kavel_generation` | OAuth 2.0 | Poll a pending `task_id` returned by `generate_kavel_image`. |
| `get_kavel_balance` | OAuth 2.0 | Read remaining credit balance on the linked Kavel account. |

## Run Tests

```bash
npm test
```

## Operator & References

- **Operator:** Kavel (independent sole proprietorship — operator details, supported models, and billing policies at https://www.kavel.ai/about; contact support@kavel.ai)
- **Live MCP Setup Page:** https://codebyjj.github.io/kavel-image-mcp-skill/
- https://www.kavel.ai/image — text-to-image and photo editing studio
- https://www.kavel.ai/video — AI video studio with synchronized sound
- https://www.kavel.ai/ai-video-templates — one-click occasion video templates
- https://www.kavel.ai/free — browser-side free video and GIF utilities
- https://www.kavel.ai/api/mcp — remote Streamable HTTP MCP server
- https://www.kavel.ai/llms.txt — machine-readable site overview
- https://www.kavel.ai/pricing — credit rules and paid plans (starting at $9.90/month)

## License

MIT
