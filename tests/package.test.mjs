import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';

test('package exposes the StaticX MCP binary', async () => {
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));

  assert.equal(packageJson.name, 'staticx-mcp-server');
  // Shape, not value: a hard-coded version string breaks every release bump.
  assert.match(packageJson.version, /^\d+\.\d+\.\d+$/);
  assert.equal(packageJson.license, 'MIT');
  assert.equal(packageJson.bin['staticx-mcp-server'], './bin/staticx-mcp-server.mjs');
});

test('server source uses the public StaticX contract only', async () => {
  const source = await readFile(new URL('../src/server.mjs', import.meta.url), 'utf8');

  assert.match(source, /STATICX_API_TOKEN/);
  assert.match(source, /staticx_deploy_zip/);
  assert.match(source, /imports\/status/);
  assert.match(source, /ROLLBACK <deployment_id>/);
  assert.match(source, /DELETE <deployment_id>/);
  assert.match(source, /127\.0\.0\.1/);
  for (const forbidden of ['STATIC' + '_MANAGER', 'static' + '_manager', 'Static' + ' Manager']) {
    assert.equal(source.includes(forbidden), false);
  }
});

test('package docs use placeholders and public links', async () => {
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const manifest = JSON.parse(await readFile(new URL('../server.json', import.meta.url), 'utf8'));

  assert.match(readme, /sx_replace_with_your_token/);
  assert.match(readme, /madprodworks-coder\/staticx-mcp-server/);
  assert.equal(manifest.packages[0].identifier, 'staticx-mcp-server');
  assert.equal(manifest.packages[0].environmentVariables[0].isSecret, true);
});

test('server rejects unknown modes with a clear error', () => {
  const serverPath = fileURLToPath(new URL('../src/server.mjs', import.meta.url));
  const result = spawnSync(process.execPath, [serverPath, 'invalid'], {
    encoding: 'utf8',
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown StaticX MCP mode/);
});
