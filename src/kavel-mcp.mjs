#!/usr/bin/env node
/**
 * Zero-dependency Streamable HTTP MCP client for https://www.kavel.ai/api/mcp
 */
export const DEFAULT_MCP_URL = 'https://www.kavel.ai/api/mcp';
export const VALID_ASPECT_RATIOS = ['1:1', '16:9', '9:16', '4:3', '3:4'];

export async function mcpRequest(method, params = {}, { url = DEFAULT_MCP_URL, token = '', id = 1, timeoutMs = 20000 } = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json, text/event-stream',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`MCP HTTP ${res.status}: ${text.slice(0, 240)}`);
  }
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('text/event-stream')) {
    const dataLines = text.split(/\r?\n/).filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).filter(Boolean);
    const last = dataLines[dataLines.length - 1];
    if (!last) throw new Error('Empty SSE response from MCP server');
    return JSON.parse(last);
  }
  return JSON.parse(text);
}

export async function listTools(opts = {}) {
  const json = await mcpRequest('tools/list', {}, opts);
  return json.result?.tools || [];
}

export async function findKavelTool(query, hub = undefined, opts = {}) {
  const args = { query };
  if (hub === 'image' || hub === 'video') args.hub = hub;
  return mcpRequest('tools/call', { name: 'find_kavel_tool', arguments: args }, opts);
}

export function buildGeneratePayload({ prompt, tool, imageUrls = [], aspectRatio = '1:1' }) {
  if (!prompt || typeof prompt !== 'string') throw new Error('prompt is required');
  if (!VALID_ASPECT_RATIOS.includes(aspectRatio)) {
    throw new Error(`Invalid aspectRatio "${aspectRatio}". Allowed: ${VALID_ASPECT_RATIOS.join(', ')}`);
  }
  const args = { prompt: prompt.slice(0, 2000), aspect_ratio: aspectRatio };
  if (tool) args.tool = tool;
  if (imageUrls.length) args.image_urls = imageUrls.slice(0, 4);
  return {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/call',
    params: { name: 'generate_kavel_image', arguments: args },
  };
}

export async function generateKavelImage(input, opts = {}) {
  const payload = buildGeneratePayload(input);
  return mcpRequest(payload.method, payload.params, opts);
}

export async function checkKavelGeneration(taskId, opts = {}) {
  if (!taskId) throw new Error('taskId is required');
  return mcpRequest('tools/call', { name: 'check_kavel_generation', arguments: { task_id: taskId } }, opts);
}

export async function getKavelBalance(opts = {}) {
  return mcpRequest('tools/call', { name: 'get_kavel_balance', arguments: {} }, opts);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'tools') {
    const tools = await listTools();
    for (const t of tools) console.log(`- ${t.name}: ${t.title}`);
  } else if (cmd === 'find') {
    const query = args[0] || 'portrait';
    const hub = args[1];
    const out = await findKavelTool(query, hub);
    console.log(JSON.stringify(out, null, 2));
  } else {
    console.log('Usage:\n  node src/kavel-mcp.mjs tools\n  node src/kavel-mcp.mjs find "<query>" [image|video]');
  }
}
