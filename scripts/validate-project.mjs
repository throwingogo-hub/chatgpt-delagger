import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const manifest = JSON.parse(read('manifest.json'));
const content = read('content.js');
const popup = read('popup/popup.js');
const landing = read('docs/index.html');
const privacy = read('docs/privacy.html');
const robots = read('docs/robots.txt');
const sitemap = read('docs/sitemap.xml');
const store = read('store/STORE_LISTING.md');

assert.equal(manifest.manifest_version, 3);
assert.deepEqual(manifest.permissions, ['storage']);
assert.equal(manifest.homepage_url, 'https://throwingogo-hub.github.io/chatgpt-delagger/');
const networkCall = /\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(|\.sendBeacon\s*\(/;
assert.doesNotMatch(content, networkCall, 'content script must remain network-free');
assert.doesNotMatch(popup, networkCall, 'popup must remain network-free');
assert.match(landing, /og:image[^>]+social-preview\.png/);
assert.match(landing, /rel="canonical" href="https:\/\/throwingogo-hub\.github\.io\/chatgpt-delagger\/"/);
assert.match(landing, /"@type": "SoftwareApplication"/);
assert.match(landing, /twitter:image[^>]+social-preview\.png/);
assert.match(landing, /Chrome Web Store:<\/strong> listing prepared, not published yet/);
assert.match(privacy, /does not record, retain, transmit, sell, or share conversation content/i);
assert.match(privacy, /rel="canonical" href="https:\/\/throwingogo-hub\.github\.io\/chatgpt-delagger\/privacy\.html"/);
assert.match(robots, /Sitemap: https:\/\/throwingogo-hub\.github\.io\/chatgpt-delagger\/sitemap\.xml/);
assert.match(sitemap, /<loc>https:\/\/throwingogo-hub\.github\.io\/chatgpt-delagger\/<\/loc>/);
assert.match(sitemap, /<loc>https:\/\/throwingogo-hub\.github\.io\/chatgpt-delagger\/privacy\.html<\/loc>/);
assert.match(store, /single purpose is to reduce browser rendering work/i);
assert.match(store, /storage[\s\S]+feature toggles/i);

function pngSize(path) {
  const data = readFileSync(resolve(root, path));
  assert.deepEqual([...data.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], `${path} must be PNG`);
  return [data.readUInt32BE(16), data.readUInt32BE(20), data.length];
}

const assets = new Map([
  ['docs/images/social-preview.png', [1280, 640, 1_000_000]],
  ['docs/images/icon128.png', [128, 128, 1_000_000]],
  ['docs/images/popup-control-panel.png', [336, 620, 1_000_000]],
  ['store/assets/screenshot-1-controls.png', [1280, 800, 5_000_000]],
  ['store/assets/screenshot-2-trimming.png', [1280, 800, 5_000_000]],
  ['store/assets/screenshot-3-privacy.png', [1280, 800, 5_000_000]],
  ['store/assets/small-promo-tile.png', [440, 280, 1_000_000]],
  ['store/assets/marquee-promo-tile.png', [1400, 560, 5_000_000]]
]);

for (const [path, [width, height, maxBytes]] of assets) {
  const [actualWidth, actualHeight, bytes] = pngSize(path);
  assert.deepEqual([actualWidth, actualHeight], [width, height], `${path} dimensions`);
  assert.ok(bytes < maxBytes, `${path} must be smaller than ${maxBytes} bytes`);
  assert.ok(statSync(resolve(root, path)).isFile());
}

console.log(`project checks passed: ${assets.size} launch assets validated`);
