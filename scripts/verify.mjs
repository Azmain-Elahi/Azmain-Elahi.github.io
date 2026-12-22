import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
async function files(dir){const all=[];for(const item of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${item.name}`;if(item.isDirectory())all.push(...await files(p));else all.push(p);}return all;}
const all=await files('dist');
const pages=all.filter(f=>extname(f)==='.html');
const titles = new Set();
let links=0;
for(const page of pages){
  const html=await readFile(page,'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), `${page}: missing or duplicate title`);
  titles.add(title);
  assert(!/localhost|127\.0\.0\.1|tel:|\+880|\b01[3-9]\d{8}\b/i.test(html), `${page}: local URL or telephone contact`);
  assert(!/3\.35\s*\/\s*4|completed research project|certificate files to be added|supplied portfolio plan|what a fuller case study/i.test(html), `${page}: obsolete text`);
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,`${page}: exactly one main heading`);
  assert(html.includes('id="main"'),`${page}: skip-link destination`);
  assert(html.includes('<meta name="description"'),`${page}: page description`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,`${page}: duplicate IDs`);
  for (const [,id] of html.matchAll(/url\(#([^)]+)\)/g)) {
    assert(ids.includes(id), `${page}: missing SVG definition #${id}`);
  }
  assert.match(html, /<a class="monogram"[^>]*href="\/"/, `${page}: home link`);
  assert.equal(html.includes('src="/assets/ribbon.js"'), page === 'dist/index.html', `${page}: homepage motion script`);
  const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(match => match[1]);
  assert.equal(styles.at(-1), '/assets/emerald.css', `${page}: load the Emerald theme last`);
  assert.equal(styles.filter(path => path === '/assets/emerald-ribbon.css').length,
    page === 'dist/index.html' ? 1 : 0, `${page}: embedded artwork belongs only on the homepage`);
  if (page === 'dist/index.html') {
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '';
    assert(heading.includes('Azmain Elahi') && heading.includes('<svg'), 'Inline wordmark with text heading');
  }
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]*)"/g)){
    assert(url.length>0,`${page}: empty link`);
    if(/^(https?:|mailto:|data:)/.test(url))continue;
    const [path,hash]=url.split('#');
    const pathname=path.split('?')[0];
    let target=pathname?resolve('dist',`.${pathname}`):resolve(page);
    if(pathname?.endsWith('/'))target=resolve(target,'index.html');
    assert((await stat(target)).isFile(),`${page}: missing ${url}`);
    if(hash&&target.endsWith('.html')){
      const destination=await readFile(target,'utf8');
      assert(destination.includes(`id="${hash}"`),`${page}: missing anchor ${url}`);
    }
    links++;
  }
}
const bytes=all.reduce(async(sum,file)=>(await sum)+(await stat(file)).size,Promise.resolve(0));
console.log(`Verified ${pages.length} pages, ${links} local links/assets, unique IDs and section anchors.`);
console.log(`Total static output: ${((await bytes)/1024).toFixed(1)} KB.`);
if(process.argv.includes('--http')) {
  for(const [path,expected] of [['/',200],['/work/',200],['/work/lablink/',200],['/work/explainable-pcos/',200],['/research/peptide-design/',200],['/cv/',200],['/not-a-page/',404]]) {
    const response=await fetch(`http://127.0.0.1:4321${path}`);
    assert.equal(response.status,expected,`${path}: HTTP status`);
    assert(response.headers.get('content-type').includes('text/html'),`${path}: HTML response`);
  }
  console.log('HTTP smoke check: all direct routes and missing-page handling passed.');
}
