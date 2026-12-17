import fs from 'node:fs';
import crypto from 'node:crypto';
const parts=fs.readdirSync('walkthrough-parts').filter(n=>/^p[a-z]{2}$/.test(n)).sort();
if(parts.length!==24) throw new Error('Missing walkthrough parts');
const html=Buffer.concat(parts.map(n=>fs.readFileSync('walkthrough-parts/'+n)));
if(crypto.createHash('sha256').update(html).digest('hex')!=='b707120eecaf4651b15135a34f0f4922bac83f0acf455aa57c7a88defd1d875e')throw new Error('Walkthrough checksum failed');
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',html);console.log('Verified exact drawing-inclusive viewer: '+html.length+' bytes');
