import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(resolve(root, 'manifest.json'), 'utf8'));
const archive = resolve(process.argv[2] || resolve(root, 'dist', `gpt-delagger-v${manifest.version}.zip`));
const expected = [
  'content.js',
  'icons/icon128.png',
  'icons/icon16.png',
  'icons/icon32.png',
  'icons/icon48.png',
  'manifest.json',
  'popup/popup.css',
  'popup/popup.html',
  'popup/popup.js'
];

assert.deepEqual(manifest.permissions, ['storage'], 'package must retain storage-only permission');
assert.deepEqual(manifest.content_scripts[0].matches.sort(), [
  'https://chat.openai.com/*',
  'https://chatgpt.com/*'
], 'host scope must stay limited to ChatGPT');
assert.equal(manifest.homepage_url, 'https://throwingogo-hub.github.io/chatgpt-delagger/');

const listed = spawnSync('unzip', ['-Z1', archive], { encoding: 'utf8' });
assert.equal(listed.status, 0, listed.stderr || `cannot inspect ${archive}`);
const entries = listed.stdout.split(/\r?\n/).filter(Boolean).filter(name => !name.endsWith('/')).sort();
assert.deepEqual(entries, expected, 'release ZIP must contain runtime files only');

const tested = spawnSync('unzip', ['-tqq', archive], { encoding: 'utf8' });
assert.equal(tested.status, 0, tested.stderr || 'ZIP integrity check failed');

const checksumPath = `${archive}.sha256`;
const checksum = readFileSync(checksumPath, 'utf8').trim();
assert.match(checksum, new RegExp(`^[a-f0-9]{64}  ${basename(archive).replaceAll('.', '\\.')}$`));

console.log(`package checks passed: ${entries.length} runtime files`);
