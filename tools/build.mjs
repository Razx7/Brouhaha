// Assemble src/ en un seul fichier : node tools/build.mjs
import {readFileSync as r,readdirSync,writeFileSync} from 'node:fs';
const d=new URL('../src/',import.meta.url),b=f=>r(new URL(f,d)).toString('base64');
const js=readdirSync(d).filter(f=>f.endsWith('.js')).sort().map(f=>r(new URL(f,d),'utf8')).join('\n');
let h=r(new URL('shell.html',d),'utf8');
h=h.replace('/*F500*/',()=>b('jersey-15-latin-400-normal.woff2')).replace('/*F700*/',()=>b('jersey-20-latin-400-normal.woff2')).replace('/*JS*/',()=>js);
writeFileSync(new URL('../index.html',import.meta.url),h);console.log('index.html',(h.length/1024|0)+' Ko');
