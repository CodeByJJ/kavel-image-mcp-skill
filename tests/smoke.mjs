import assert from 'node:assert/strict';
import { listTools, findKavelTool, buildGeneratePayload, VALID_ASPECT_RATIOS } from '../src/kavel-mcp.mjs';

// 1. Unit tests for payload builder
const payload = buildGeneratePayload({
  prompt: 'Editorial portrait in warm studio light',
  tool: 'hairstyle-changer',
  imageUrls: ['https://example.com/photo.jpg'],
  aspectRatio: '3:4',
});
assert.equal(payload.method, 'tools/call');
assert.equal(payload.params.name, 'generate_kavel_image');
assert.equal(payload.params.arguments.aspect_ratio, '3:4');
assert.equal(payload.params.arguments.image_urls.length, 1);
assert.throws(() => buildGeneratePayload({ prompt: 'test', aspectRatio: '21:9' }));
assert.equal(VALID_ASPECT_RATIOS.length, 5);
console.log('PASS unit payload builder');

// 2. Live MCP handshake against https://www.kavel.ai/api/mcp
const tools = await listTools();
const names = tools.map((t) => t.name);
assert.ok(names.includes('find_kavel_tool'), 'missing find_kavel_tool');
assert.ok(names.includes('generate_kavel_image'), 'missing generate_kavel_image');
assert.ok(names.includes('check_kavel_generation'), 'missing check_kavel_generation');
assert.ok(names.includes('get_kavel_balance'), 'missing get_kavel_balance');
console.log('PASS live tools/list:', names.join(', '));

// 3. Live noauth find_kavel_tool query
const found = await findKavelTool('hairstyle', 'image');
assert.ok(found.result, 'expected result object from find_kavel_tool');
console.log('PASS live find_kavel_tool (noauth)');
