import type { CollectionEntry } from 'astro:content';
import { getPosts, type Post } from '../lib/posts';
import { SITE } from '../lib/site';

// The Jekyll feed used these IDs. Readers use them to tell old posts from new
// ones, so they must never change, even though the site is now on https.
const LEGACY = 'http://www.ajmaradiaga.com';
// The oldest article in the Jekyll feed on the day of the move. Going further
// back would show years-old articles to subscribers as new.
const OLDEST = new Date('2024-02-27T00:00:00Z');
const LIMIT = 50;

const esc = (text: string) =>
  text
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function content(post: Post) {
  const body = post.entry.rendered?.html ?? '';
  let html = body;
  if (post.type !== 'article') {
    const { data } = post.entry as CollectionEntry<'shorts'>;
    if (data.type === 'quote') {
      const source = esc(data.source ?? 'source');
      const cite = data.url ? `, <a href="${esc(data.url)}">${source}</a>` : data.source ? `, ${source}` : '';
      html = `<blockquote>${body}</blockquote><p>— ${esc(data.author)}${cite}</p>`;
      if (data.comment) html += `<p>${esc(data.comment)}</p>`;
    } else if (data.type === 'link') {
      const via = data.via ? ` (via <a href="${esc(data.via.url)}">${esc(data.via.name)}</a>)` : '';
      html = `<p><a href="${esc(data.url)}">${esc(data.title)}</a>${via}</p>${body}`;
    }
  }
  return html
    .replace(/(src|href)="\/(?!\/)/g, `$1="${SITE.url}/`)
    .replace(/href="#/g, `href="${SITE.url}${post.path}#`);
}

function entry(post: Post) {
  const url = SITE.url + post.path;
  const id = post.type === 'article' ? LEGACY + post.path.slice(0, -1) : url;
  const date = post.date.toISOString();
  return `<entry>
<title type="html">${esc(esc(post.label))}</title>
<link href="${esc(url)}" rel="alternate" type="text/html"/>
<published>${date}</published>
<updated>${date}</updated>
<id>${esc(id)}</id>
<author><name>${SITE.name}</name></author>
${post.tags.map((tag) => `<category term="${esc(tag)}"/>`).join('')}
<content type="html">${esc(content(post))}</content>
</entry>`;
}

export async function GET() {
  const posts = (await getPosts()).filter((post) => post.date >= OLDEST).slice(0, LIMIT);
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${esc(SITE.name)}</title>
<subtitle>${esc(SITE.description)}</subtitle>
<link href="${SITE.url}/feed.xml" rel="self" type="application/atom+xml"/>
<link href="${SITE.url}/" rel="alternate" type="text/html"/>
<updated>${posts[0].date.toISOString()}</updated>
<id>${LEGACY}/feed.xml</id>
${posts.map(entry).join('\n')}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
