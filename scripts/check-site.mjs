// Run after a build. Fails if a URL or feed ID from the old Jekyll site has
// gone missing, or if any internal link or image is broken.
import { readFileSync, readdirSync } from 'node:fs';

const DIST = new URL('../dist/', import.meta.url);
const baseline = JSON.parse(readFileSync(new URL('./jekyll-baseline.json', import.meta.url), 'utf8'));
// Compare against listed names, not the disk: macOS ignores case, GitHub Pages doesn't.
const files = new Set(
  readdirSync(DIST, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => `${f.parentPath}/${f.name}`.replaceAll('//', '/').slice(DIST.pathname.length - 1)),
);
const exists = (path) => files.has(path.endsWith('/') ? `${path}index.html` : path);
const read = (path) => readFileSync(new URL(`.${path}`, DIST), 'utf8');
const errors = [];

for (const path of baseline.paths) if (!exists(path)) errors.push(`Old URL missing: ${path}`);

const feed = read('/feed.xml');
const ids = [...feed.matchAll(/<id>([^<]+)<\/id>/g)].map((m) => m[1]);
if (ids[0] !== 'http://www.ajmaradiaga.com/feed.xml') errors.push(`Feed ID changed: ${ids[0]}`);
if (new Set(ids).size !== ids.length) errors.push('Feed has duplicate IDs');
// Old entries may drop off the end, but whatever is left must keep its ID.
const isArticle = (id) => id.startsWith('http://www.');
const known = ids.filter((id) => baseline.feedIds.includes(id));
if (known.join() !== baseline.feedIds.slice(0, known.length).join()) errors.push('Old feed entries changed');
if (ids.length < 51 && known.length !== baseline.feedIds.length) errors.push('Old feed entries missing');
for (const id of ids.filter(isArticle).slice(1)) {
  if (!exists(new URL(id).pathname + '/')) errors.push(`Feed ID has no page: ${id}`);
}

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = read(file);
  for (const [, raw] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), `https://ajmaradiaga.com${file.replace(/index\.html$/, '')}`);
    if (url.host !== 'ajmaradiaga.com' || !url.protocol.startsWith('http')) continue;
    if (!exists(decodeURI(url.pathname))) errors.push(`Broken link in ${file}: ${raw}`);
  }
}

// Every post needs a Markdown version, valid structured data and a line in llms.txt.
const llms = read('/llms.txt');
let posts = 0;
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = read(file);
  const markdown = html.match(/<link rel="alternate" type="text\/markdown" href="([^"]+)"/)?.[1];
  const data = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  if (data) {
    try {
      JSON.parse(data);
    } catch {
      errors.push(`Invalid structured data in ${file}`);
    }
  }
  if (!markdown) continue;
  posts++;
  if (!data) errors.push(`No structured data in ${file}`);
  if (!llms.includes(`(https://ajmaradiaga.com${markdown})`)) errors.push(`Not in llms.txt: ${markdown}`);
}
if (!posts) errors.push('No posts have a Markdown version');
for (const [, url] of llms.matchAll(/\]\(https:\/\/ajmaradiaga\.com([^)]*)\)/g)) {
  if (!exists(decodeURI(url))) errors.push(`Broken link in llms.txt: ${url}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${baseline.paths.length} old URLs, ${known.length} old feed entries and all internal links.`);
