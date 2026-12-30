// Compare the published links with the default ZIP that passes the offline
// verifier. Never open a downloaded HTML file or contact a remote service.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');
const read = file => readFileSync(resolve(root, file), 'utf8');
const output = execFileSync(process.execPath, ['scripts/verify-kit.mjs'], { cwd: root, encoding: 'utf8' });
const result = /^(covex-recovery-(\d{8}(?:-r\d+)?)\.zip) OK$/m.exec(output);
assert.ok(result, 'The default verifier must identify the verified archive.');
const [, archive, version] = result;
const folder = 'releases/' + version + '/';
const html = read('index.html');
const readme = read('README.md');
const guide = read('docs/offline-kit.md').split('## Previous releases')[0];
const downloads = [...html.matchAll(/<a\b[^>]*\bdownload\b[^>]*>/gi)].map(([tag]) =>
  tag.match(/\bhref=["']([^"']+)["']/i)?.[1]);

test('The recovery page downloads the verified Logic, Co-sign and Build ZIPs and matching manifests', () => {
  assert.deepEqual(downloads.filter(path => !path?.startsWith('releases/cold-')), [
    folder + archive, folder + 'SHA256SUMS',
    'build/v1/covex-build-recovery-v1.zip', 'build/v1/SHA256SUMS',
  ]);
});

test('The page and both guides identify the same release in plain language', () => {
  const [stamp, revision] = version.split('-r');
  const date = new Date(Date.UTC(+stamp.slice(0, 4), +stamp.slice(4, 6) - 1, +stamp.slice(6)));
  const label = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })
    + (revision ? ' revision ' + revision : '');
  const section = html.match(/<section\b[^>]*>([\s\S]*?)<\/section>/i)?.[1] || '';
  for (const [file, text] of [['index.html', section], ['README.md', readme], ['docs/offline-kit.md', guide]]) {
    assert.ok(text.includes(label), file + ' should identify ' + label);
  }
});

test('The guide and README link directly to the verified release', () => {
  const links = [...readme.matchAll(/\]\((releases\/[^)]+\.zip\?raw=true)\)/g)].map(match => match[1]);
  assert.ok(links.length && links.every(link => link === folder + archive + '?raw=true'));
  assert.ok(guide.includes('](../' + folder + archive + '?raw=true)'));
  assert.ok(guide.includes('](../' + folder + 'SHA256SUMS)'));
  assert.ok(guide.includes(read(folder + 'SHA256SUMS').slice(0, 64)));
});

test('Co-sign documentation stays on the observation format accepted by this archive', () => {
  const target = guide.match(/\[the file exchange guide\]\(([^)]+)\)/)?.[1];
  assert.equal(target, 'https://github.com/CovexStudio/Covex/blob/fbfc07f69189a9ce8cfddf40807499d5153f6b88/docs/partial-recovery.md');
  assert.ok(guide.includes('covex.unspent.v1'));
  assert.ok(guide.includes('blockDaaScore'));
});

test('The downloads page points to the audited verification and archive instructions', () => {
  const pinned = 'https://github.com/CovexStudio/covex-recovery/blob/5d4c2de5e1c3cb5e4a096433f6ed85ae0bd6ae6c/docs/offline-kit.md';
  const instructions = read('docs/offline-kit.md');
  for (const fragment of ['verify-before-opening', 'previous-releases']) {
    assert.ok(html.includes('href="' + pinned + '#' + fragment + '"'));
    assert.ok(instructions.toLowerCase().includes('## ' + fragment.replaceAll('-', ' ')));
  }
});

test('The standalone signer keeps its separate checksum pair', () => {
  const folder = 'releases/cold-20261220-r2/';
  assert.deepEqual(downloads.filter(path => path?.startsWith('releases/cold-')), [folder + 'SHA256SUMS']);
  assert.ok(readme.includes('](' + folder + 'SHA256SUMS)'));
  assert.match(read(folder + 'SHA256SUMS'), /  covex-cold-recovery\.html$/m);
  assert.match(read(folder + 'SHA256SUMS'), /  family-project\.js$/m);
});
