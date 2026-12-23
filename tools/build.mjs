// Builds the site: takes the readable files in src/ and writes smaller ones to the main folder,
// which is what GitHub Pages shows. Edit src/, never the main folder's html files or assets/.
//   npm install     (once)
//   npm run build   (after every change)
import {readdir,readFile,writeFile,mkdir,rm,copyFile} from 'node:fs/promises';
import {join,dirname,extname,relative} from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {transform} from 'esbuild';
import {minify} from 'html-minifier-terser';
const ROOT=join(dirname(fileURLToPath(import.meta.url)),'..'),SRC=join(ROOT,'src');
const walk=async d=>(await Promise.all((await readdir(d,{withFileTypes:true})).map(e=>e.isDirectory()?walk(join(d,e.name)):join(d,e.name)))).flat();
const files=(await walk(SRC)).map(f=>relative(SRC,f).replaceAll('\\','/')).sort();
if(!files.includes('index.html'))throw new Error('src/index.html is missing: nothing was changed');

/* start clean, so a file deleted from src/ is deleted from the site too */
await rm(join(ROOT,'assets'),{recursive:true,force:true});
for(const f of await readdir(ROOT))if(f.endsWith('.html')||f==='sw.js'||f==='manifest.webmanifest')await rm(join(ROOT,f));

const text=f=>readFile(join(SRC,f),'utf8'),out=new Map();
/* scripts and styles; config.js travels inside site.js, so every page asks for one file less */
for(const f of files){const e=extname(f);if(e!=='.js'&&e!=='.css'||f==='sw.js'||f==='assets/config.js')continue;
  const code=f==='assets/site.js'?await text('assets/config.js')+'\n'+await text(f):await text(f);
  out.set(f,(await transform(code,{loader:e.slice(1),minify:true,target:['chrome109','safari16','firefox115'],legalComments:'none',charset:'utf8'})).code)}
/* every link to a script or style carries a short code of its content, so phones never mix old and new files */
const ver=f=>f+'?v='+createHash('sha256').update(out.get(f)).digest('hex').slice(0,8);
const stamp=s=>s.replace(/assets\/[\w./-]+\.(?:js|css)(?=["'])/g,m=>out.has(m)?ver(m):m);
for(const f of files.filter(f=>f.endsWith('.html')))
  out.set(f,await minify(stamp((await text(f)).replace(/<script src="assets\/config\.js" defer><\/script>\s*/,'')),{collapseWhitespace:true,conservativeCollapse:true,removeComments:true,minifyCSS:true,decodeEntities:false}));
{const all=createHash('sha256');for(const [f,s] of out)all.update(f+s);
 out.set('sw.js',(await transform(stamp(await text('sw.js')).replace(/VERSION\s*=\s*'[^']*'/,"VERSION='tec-"+all.digest('hex').slice(0,10)+"'"),{loader:'js',minify:true})).code)}

let before=0,after=0;
for(const f of files){const to=join(ROOT,f),size=(await readFile(join(SRC,f))).length;before+=size;if(f==='assets/config.js')continue;await mkdir(dirname(to),{recursive:true});
  if(out.has(f)){await writeFile(to,out.get(f));after+=Buffer.byteLength(out.get(f))}else{await copyFile(join(SRC,f),to);after+=size}}
console.log(`Built ${files.length} files: ${Math.round(before/1024)} KB -> ${Math.round(after/1024)} KB`);
