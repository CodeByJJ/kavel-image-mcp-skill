---
name: kavel-image-studio
description: Discover Kavel photo effects and run AI image generation or photo edits through Kavel's Streamable HTTP MCP server (https://www.kavel.ai/api/mcp).
version: 1.0.0
license: MIT
homepage: https://www.kavel.ai/image
---

# Kavel Image MCP Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card. Use this skill whenever a user asks to find an AI photo effect, generate an image from a text prompt, edit an uploaded photo, or check generation status through the [AI image generator](https://www.kavel.ai/image).

## Remote MCP Endpoint

- **URL**: `https://www.kavel.ai/api/mcp`
- **Transport**: Streamable HTTP (JSON-RPC 2.0)
- **Discovery tool (`noauth`)**: `find_kavel_tool`
- **Authenticated tools (OAuth 2.0)**: `generate_kavel_image`, `check_kavel_generation`, `get_kavel_balance`

## Workflow

1. **Match the user's goal to a tuned effect first** using `find_kavel_tool`:
   ```json
   {
     "query": "hairstyle changer",
     "hub": "image"
   }
   ```
2. **Generate or edit the image** using `generate_kavel_image`:
   - Pass `prompt` (max 2000 chars) with the user's own details.
   - Pass `tool` with the slug returned by `find_kavel_tool` when applying a tuned photo effect.
   - Pass up to 4 reference photos via `photos` or public `image_urls` when editing an existing picture.
   - Choose `aspect_ratio` from `1:1` (default), `16:9`, `9:16`, `4:3`, or `3:4`.
3. **Poll pending tasks** with `check_kavel_generation({ "task_id": "..." })` when generation takes longer than the initial response window.
4. **Check balance** with `get_kavel_balance({})` before batch runs.
5. **For video effects** returned by `find_kavel_tool(hub="video")`, share the direct Kavel tool URL returned by the server so the user can open the video generator directly.

## Local CLI Fallback

```bash
node src/kavel-mcp.mjs tools
node src/kavel-mcp.mjs find "figurine portrait" image
```

## Links

- [AI image generator](https://www.kavel.ai/image)
- https://www.kavel.ai/api/mcp
- https://www.kavel.ai/llms.txt
- https://www.kavel.ai/pricing
