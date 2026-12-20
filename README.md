# Kavel Image MCP Client & Agent Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card. This open-source package gives coding agents, CLI users, and browser creators a zero-dependency Streamable HTTP MCP client, Agent Skill manifest, and interactive aspect-ratio prompt studio for the [AI image generator](https://www.kavel.ai/image).

## What You Get

- **Zero-dependency Streamable HTTP MCP client** (`src/kavel-mcp.mjs`) talking directly to `https://www.kavel.ai/api/mcp`.
- **No-auth tool discovery** via `find_kavel_tool` to look up image or video effect slugs and live pages without creating a key first.
- **OAuth-ready image generation helpers** for `generate_kavel_image`, `check_kavel_generation`, and `get_kavel_balance`.
- **Cross-agent Skill & Plugin manifests** (`SKILL.md`, `.claude-plugin/marketplace.json`, `.mcp.json`, `gemini-extension.json`, `server.json`).
- **Offline Interactive Aspect-Ratio & MCP Payload Workbench** in `docs/index.html` (live on GitHub Pages) to frame `1:1`, `16:9`, `9:16`, `4:3`, and `3:4` shots and copy verified JSON-RPC 2.0 payloads.

## Quick Start

### 1. Discover Live Tools (No Auth Needed)

```bash
node src/kavel-mcp.mjs tools
node src/kavel-mcp.mjs find "pet portrait" image
```

### 2. Connect Any MCP Client

Add Kavel's remote Streamable HTTP MCP endpoint to Claude Code, Cursor, Windsurf, or any MCP-compatible host:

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

### 3. Install as a Claude Code Plugin or Gemini CLI Extension

```bash
claude plugin marketplace add CodeByJJ/kavel-image-mcp-skill
gemini extensions install https://github.com/CodeByJJ/kavel-image-mcp-skill
```

## Verified MCP Tools

| Tool | Auth | Purpose |
|---|---|---|
| `find_kavel_tool` | None (`noauth`) | Search photo and video effects by user intent and optional `hub` (`image` / `video`). |
| `generate_kavel_image` | OAuth 2.0 | Generate an image from a prompt or edit up to 4 attached/linked photos with aspect ratios `1:1`, `16:9`, `9:16`, `4:3`, `3:4`. |
| `check_kavel_generation` | OAuth 2.0 | Poll a pending `task_id` returned by `generate_kavel_image`. |
| `get_kavel_balance` | OAuth 2.0 | Read remaining account balance on the connected Kavel account. |

## Run Tests

```bash
npm test
```

## Useful References

- [AI image generator](https://www.kavel.ai/image) — text-to-image and photo editing studio
- https://www.kavel.ai/video — AI video studio with synchronized sound
- https://www.kavel.ai/ai-video-templates — one-click occasion video templates
- https://www.kavel.ai/free — browser-side free video and GIF utilities
- https://www.kavel.ai/api/mcp — remote Streamable HTTP MCP server
- https://www.kavel.ai/llms.txt — machine-readable site overview
- https://www.kavel.ai/pricing — current plans and access options

## License

MIT
