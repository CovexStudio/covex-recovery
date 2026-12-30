// Verify the bytes of a Build archive without executing its contents.
import {createHash} from 'node:crypto';
import {readFileSync,lstatSync} from 'node:fs';
import {resolve} from 'node:path';

const name='covex-build-recovery-v1.zip';
const dir=resolve(import.meta.dirname,'../build/v1');
const [file=resolve(dir,name),...extra]=process.argv.slice(2);
const expected=readFileSync(resolve(dir,'SHA256SUMS'),'ascii');
const stat=lstatSync(file);
if(extra.length||!stat.isFile()||stat.size<=0||stat.size>4194304)throw Error('Choose one regular ZIP file up to 4 MiB.');
const data=readFileSync(file);
const actual=createHash('sha256').update(data).digest('hex');
if(expected!==actual+'  '+name+'\n')throw Error('Build reader ZIP differs from the release reference.');
console.log(name+' OK');
