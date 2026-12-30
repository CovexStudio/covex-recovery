// Run from a Git checkout. Exercise the exact index bytes that a second
// machine receives, without changing any personal checkout settings.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');
const kit = 'build/v1/covex-build-recovery-v1.zip';
// The standalone pair at the repository root predates the dated ZIP releases.
const reference = 'SHA256SUMS';
const run = (cwd, ...args) => execFileSync(process.execPath, args, {cwd, encoding:'utf8', stdio:'pipe'});

for (const mode of ['true', 'false', 'input']) {
  test('Published file hashes survive a checkout with core.autocrlf=' + mode, () => {
    const dir = mkdtempSync(join(tmpdir(), 'covex-readers-'));
    try {
      execFileSync('git', ['-c', 'core.autocrlf='+mode, 'checkout-index', '--prefix='+dir+sep, '--',
        reference, 'family-project.js', 'covex-cold-recovery.html', 'scripts/verify-build-reader.mjs',
        'build/v1/SHA256SUMS', kit], {cwd:root});
      const lines = readFileSync(join(dir, reference),'utf8').trimEnd().split('\n');
      assert.equal(lines.length, 2);
      for (const [i, name] of ['covex-cold-recovery.html','family-project.js'].entries()) {
        const hash = createHash('sha256').update(readFileSync(join(dir,name))).digest('hex');
        assert.equal(lines[i], hash+'  '+name);
      }
      assert.equal(run(dir, 'scripts/verify-build-reader.mjs').trim(), 'covex-build-recovery-v1.zip OK');
      const changed = readFileSync(join(dir, kit));
      changed[changed.length - 1] ^= 1;
      writeFileSync(join(dir, kit), changed);
      const rejected = spawnSync(process.execPath, ['scripts/verify-build-reader.mjs'], {cwd:dir, encoding:'utf8'});
      assert.equal(rejected.status, 1);
      assert.match(rejected.stderr, /differs from the release reference/);
    } finally { rmSync(dir, {recursive:true, force:true}); }
  });
}

test('A December 21 download has matching instructions before the default verification steps', () => {
  const opening = readFileSync(join(root, 'docs/offline-kit.md'), 'utf8').split('## Verify before opening')[0];
  assert.ok(opening.includes('](../releases/20261221/SHA256SUMS)'));
  assert.ok(opening.includes('node scripts/verify-kit.mjs --release 20261221 /path/to/covex-recovery-20261221.zip'));
  const zip = join(root, 'releases/20261221/covex-recovery-20261221.zip');
  assert.match(run(root, 'scripts/verify-kit.mjs','--release','20261221',zip), /20261221\.zip OK/);
  const mismatch = spawnSync(process.execPath, ['scripts/verify-kit.mjs',zip],{cwd:root,encoding:'utf8'});
  assert.equal(mismatch.status,1);
  assert.match(mismatch.stderr,/Checksum mismatch/);
});

test('The Build download leads to the verified standalone reader and matching reference', () => {
  const page = readFileSync(join(root, 'index.html'), 'utf8');
  const section = page.match(/<section [^>]+id="build-recovery"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section);
  assert.match(section,/Build recovery plan/);
  assert.match(section,/unsigned withdrawals/);
  assert.match(section,/separate checksum/);
  for (const name of [kit, 'build/v1/SHA256SUMS', 'build/v1/README.txt']) {
    assert.ok(section.includes('href="'+name+'"'));
    assert.ok(readFileSync(join(root, name)).length > 0);
  }
  assert.equal(run(root, 'scripts/verify-build-reader.mjs').trim(), 'covex-build-recovery-v1.zip OK');
});

test('The downloads page points older website users to the version check', () => {
  const page = readFileSync(join(root, 'index.html'), 'utf8');
  assert.ok(page.includes('href="https://github.com/CovexStudio/covex-recovery/blob/main/docs/offline-kit.md"'));
  assert.match(page, /December 21 ZIP/);
  assert.match(page, /<a class="compat" [^>]+>Check a December 21 ZIP from Studio<\/a>/);
  assert.match(page, /\.compat\s*\{[^}]*display:\s*flex;[^}]*min-height:\s*44px;/);
});

for (const [file, args] of [
  ['kit', ['']],
  ['kit', ['--release', '20261221', '   ']],
  ['kit', ['releases/20261230-r3/covex-recovery-20261230-r3.zip', '']],
  ['kit', ['one.zip', 'two', 'extra']],
  ['project', ['']],
  ['project', ['  ']],
  ['project', ['project-recovery.html', 'extra']],
]) {
  test('Reject bad arguments before verifying any ' + file + ' file ' + JSON.stringify(args), () => {
    const result = spawnSync(process.execPath, ['scripts/verify-' + file + '.mjs', ...args],
      {cwd:root,encoding:'utf8'});
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Use node scripts\/verify-/);
    assert.equal(result.stdout, '');
  });
}
