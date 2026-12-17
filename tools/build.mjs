// Writes a smaller copy of the site to dist/ (HTML, CSS and JS shrunk; everything else copied as is).
// The files in the main folder stay readable for editing. Run: npm install && npm run build
import {readdir,readFile,writeFile,mkdir,rm,copyFile,stat} from 'node:fs/promises';
import {join,dirname,extname} from 'node:path';
import {minify as minHtml} from 'html-minifier-terser';
import {minify as minJs} from 'terser';
import {transform} from 'lightningcss';
const SRC='.',OUT='dist';
const SKIP=new Set(['dist','node_modules','tools','.git','.github','api','package.json','package-lock.json','README.md','.gitignore']);
const jsOpts={compress:{passes:2},mangle:{toplevel:false},format:{comments:false}};
const files=[];
const walk=async d=>{for(const n of await readdir(d)){if(d===SRC&&SKIP.has(n))continue;if(n.startsWith('.'))continue;const p=join(d,n);(await stat(p)).isDirectory()?await walk(p):files.push(p)}};
await rm(OUT,{recursive:true,force:true});await walk(SRC);
let before=0,after=0;
for(const f of files){const out=join(OUT,f);await mkdir(dirname(out),{recursive:true});const ext=extname(f);const buf=await readFile(f);before+=buf.length;let res=buf;
  if(ext==='.html')res=Buffer.from(await minHtml(buf.toString(),{collapseWhitespace:true,conservativeCollapse:true,removeComments:true,minifyCSS:true,minifyJS:jsOpts,keepClosingSlash:true,decodeEntities:false,removeAttributeQuotes:false}));
  else if(ext==='.js')res=Buffer.from((await minJs(buf.toString(),jsOpts)).code);
  else if(ext==='.css')res=Buffer.from(transform({filename:f,code:buf,minify:true}).code);
  else{await copyFile(f,out);after+=buf.length;continue}
  await writeFile(out,res);after+=res.length}
console.log(`dist/: ${files.length} files, ${Math.round(before/1024)} KB -> ${Math.round(after/1024)} KB`);
