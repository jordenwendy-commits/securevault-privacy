import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = dir => readdirSync(dir).filter(name => name.endsWith('.html'));
const pages = html(root).map(file => join(root,file));
assert.equal(pages.length, 6);

for (const section of ['privacy', 'terms']) {
  const dir = join(root,section);
  const files = html(dir);
  assert.equal(files.length, 13, 'Check the supported legal languages');
  pages.push(...files.map(file => join(dir,file)));
}
for (const file of pages) {
  const content = readFileSync(file, 'utf8');
  const ids = [...content.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs in ' + file);
  for (const [,target] of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(target)) continue;
    const [path, hash] = target.split('#');
    const destination = path ? join(dirname(file),path) : file;
    assert(existsSync(destination), file + ' → ' + target);
    if (hash) assert(readFileSync(destination,'utf8').includes('id="' + hash + '"'), file + ' → ' + target);
  }
}
for (const [name,lang] of [['index.html','en'], ['index.zh-Hant.html','zh-Hant']]) {
  const home = readFileSync(join(root,name), 'utf8');
  const policy = readFileSync(join(root,'privacy',lang + '.html'), 'utf8');
  const paragraphs = [...policy.matchAll(/<p>.*?<\/p>/g)].map(m => m[0]).filter(p => !p.includes('../terms/'));
  assert(paragraphs.length > 10);
  for (const paragraph of paragraphs) assert(home.includes(paragraph), 'Outdated privacy policy in ' + name);
  assert.equal((home.match(/href="privacy\//g) || []).length,14);
}
console.log('Checked links, anchors and policy text across ' + pages.length + ' pages.');
