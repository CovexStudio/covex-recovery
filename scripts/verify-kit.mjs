// Read bytes only. Do not execute code from a downloaded kit.
import { createHash } from 'node:crypto';
import { readFile, lstat } from 'node:fs/promises';
import { resolve } from 'node:path';

const versions = ['20261219', '20261219-r2', '20261220', '20261221', '20261226', '20261227', '20261227-r2', '20261230', '20261230-r2', '20261230-r3'];
const args = process.argv.slice(2);
let version = versions.at(-1);
if (args[0] === '--release') {
  args.shift();
  version = args.shift();
  if (!versions.includes(version)) throw Error('Supported kit releases are '+versions.join(', ')+'.');
}
const release = resolve(import.meta.dirname, '../releases',version);
const files = ['covex-recovery-'+version+'.zip', 'README.txt', 'project-recovery.html', 'partial-recovery.html'];
const lines = (await readFile(resolve(release, 'SHA256SUMS'),'utf8')).trimEnd().split(/\r?\n/);
if (lines.length !== files.length || !lines.every((line, i) =>
  /^[0-9a-f]{64}  /.test(line) && line.slice(66) === files[i])) {
  throw Error('Invalid release manifest. Check the trusted repository revision.');
}
const [archive, directory, ...extra] = args;
if (extra.length || args.some(path => !path.trim())) {
  throw Error('Use node scripts/verify-kit.mjs [--release version] [archive.zip] [extracted-folder]');
}
async function verify(file, i) {
  const stat = await lstat(file);
  if (!stat.isFile() || stat.size > 2_000_000) throw Error('Expected a regular release file for '+files[i]);
  if (createHash('sha256').update(await readFile(file)).digest('hex') !== lines[i].slice(0,64)) {
    throw Error('Checksum mismatch for '+files[i]+'. Stop and check your download.');
  }
  console.log(files[i]+' OK');
}
await verify(archive ?? resolve(release, files[0]), 0);
if (directory !== undefined) {
  for (const i of [1,2,3]) await verify(resolve(directory,files[i]),i);
  if ((await readFile(resolve(directory,'SHA256SUMS'),'utf8')) !== lines.slice(1).join('\n')+'\n') {
    throw Error('The enclosed checksums differ from the trusted copy.');
  }
} else {
  console.log('Only the ZIP was checked. To check the extracted files too, pass the ZIP and the extracted directory.');
}
