/**
 * AlgoRecall 2.0 — Production Smoke Test (Zero external dependencies)
 * Verifies:
 *   1. index.html has zero duplicate <script src> tags and zero duplicate DOM id="" attributes
 *   2. Every local asset referenced by index.html exists and serves HTTP 200
 *   3. Server health (/api/status), manifest.json, sw.js serve HTTP 200
 *   4. Sensitive files (/server.js, /package.json, /.env) are denied with HTTP 403
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PORT = 3457;
const BASE = `http://127.0.0.1:${PORT}`;

function stripHtmlComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

async function waitForServer(timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/api/status`);
      if (res.ok) return;
    } catch (_) {}
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error(`Server did not respond on ${BASE} within ${timeoutMs}ms`);
}

(async () => {
  console.log('\n=== AlgoRecall 2.0: Production Smoke Test ===\n');
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const cleanHtml = stripHtmlComments(html);

  // 1. Duplicate <script src> check
  const scriptSrcs = [...cleanHtml.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
  const localScripts = scriptSrcs.filter(s => !/^https?:\/\//.test(s));
  const seenScriptBases = new Map();
  for (const src of localScripts) {
    const base = src.split('?')[0];
    assert.ok(!seenScriptBases.has(base), `Duplicate <script> tag for ${base}: ${seenScriptBases.get(base)} & ${src}`);
    seenScriptBases.set(base, src);
  }
  console.log(`  ✓ Zero duplicate local <script> tags (${localScripts.length} unique scripts)`);

  // 2. Duplicate DOM id="" check (comments stripped)
  const idCounts = new Map();
  for (const m of cleanHtml.matchAll(/\bid="([^"]+)"/g)) {
    const id = m[1];
    idCounts.set(id, (idCounts.get(id) || 0) + 1);
  }
  const dupIds = [...idCounts.entries()].filter(([, c]) => c > 1);
  assert.strictEqual(dupIds.length, 0, `Duplicate HTML id(s) in index.html: ${dupIds.map(([k, v]) => `${k}(x${v})`).join(', ')}`);
  console.log(`  ✓ Zero duplicate HTML id attributes (${idCounts.size} unique IDs)`);

  // 2b. Verify css/styles.css brace balance so broken CSS can never ship
  const { checkBraceBalance } = require('../scripts/sync-css.js');
  const cssText = fs.readFileSync(path.join(ROOT, 'css', 'styles.css'), 'utf8');
  const bal = checkBraceBalance(cssText);
  assert.strictEqual(bal.depth, 0, `css/styles.css unbalanced braces (finalDepth=${bal.depth})`);
  assert.strictEqual(bal.minDepth, 0, `css/styles.css extra closing brace near line ${bal.firstNegativeLine}`);
  console.log('  ✓ css/styles.css brace balance verified (0 unclosed, 0 extra)');

  // 3. Gather all local assets referenced by index.html
  const hrefs = [...cleanHtml.matchAll(/<link[^>]+href="([^"]+)"/g)]
    .map(m => m[1])
    .filter(h => !/^https?:\/\//.test(h) && !h.startsWith('#'));
  const assetsToProbe = new Set([
    '/',
    '/api/status',
    '/manifest.json',
    '/sw.js',
    ...localScripts.map(s => '/' + s.replace(/^\/+/, '')),
    ...hrefs.map(h => '/' + h.replace(/^\/+/, ''))
  ]);

  // 4. Boot server.js and probe every asset + security denials
  const srv = spawn(process.execPath, [path.join(ROOT, 'server.js')], {
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1', NODE_ENV: 'production' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let failed = false;
  try {
    await waitForServer();
    for (const urlPath of assetsToProbe) {
      const res = await fetch(`${BASE}${urlPath}`);
      assert.strictEqual(res.status, 200, `Expected 200 for ${urlPath}, got ${res.status}`);
    }
    console.log(`  ✓ All ${assetsToProbe.size} HTML/JS/CSS/icon/SW/manifest routes served HTTP 200`);

    for (const denied of ['/server.js', '/package.json', '/.env', '/Dockerfile']) {
      const res = await fetch(`${BASE}${denied}`);
      assert.strictEqual(res.status, 403, `Expected 403 for ${denied}, got ${res.status}`);
    }
    console.log('  ✓ Sensitive server/config files denied with HTTP 403');
  } catch (err) {
    failed = true;
    console.error(`  ✗ Smoke test failed: ${err.message}`);
  } finally {
    srv.kill();
  }

  console.log('\n======================================================');
  if (failed) {
    console.error('Smoke test FAILED.');
    process.exit(1);
  }
  console.log('Results: Production Smoke Test PASSED.');
  console.log('======================================================\n');
})();
