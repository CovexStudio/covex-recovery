// No network access or execution of downloaded content.
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';

const args = process.argv.slice(2);
if (args.length > 1 || args.some(path => !path.trim())) {
  throw Error('Use node scripts/verify-project.mjs [project-recovery.html]');
}
const root=resolve(import.meta.dirname,'..');
const verified=async(path,digest,label)=>{
  const actual=createHash('sha256').update(await readFile(path)).digest('hex');
  if(actual!==digest)throw Error('Checksum mismatch for '+label+'. Keep the original kit and stop.');
  console.log(label,'OK');
};
const manifest=async file=>(await readFile(resolve(root,file),'utf8')).trim().split(/\r?\n/);
const checks=await manifest('SHA256SUMS');
for(const label of ['family-project.js','covex-cold-recovery.html']){
  const rows=checks.filter(line=>line.endsWith('  '+label));
  if(rows.length!==1||!/^([a-f0-9]{64})  /.test(rows[0]))throw Error('Check the trusted historical reference.');
  await verified(resolve(root,label),rows[0].slice(0,64),label);
}
const ref=await manifest('project-recovery.sha256');
if(ref.length!==1||!/^[a-f0-9]{64}  project-recovery\.html$/.test(ref[0]))throw Error('Check the trusted project reference.');
await verified(resolve(args[0] ?? 'project-recovery.html'),ref[0].slice(0,64),'project-recovery.html');
