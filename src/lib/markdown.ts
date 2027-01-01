import type { CollectionEntry } from 'astro:content';
import { isoDay, type Post } from './posts';
import { SITE } from './site';

export const markdownPath = (post: Post) => `${post.path}index.md`;

/** A post as standalone Markdown, for tools that would rather not parse HTML. */
export function toMarkdown(post: Post) {
  const body = (post.entry.body ?? '').trim();
  let text = body;
  if (post.type !== 'article') {
    const { data } = post.entry as CollectionEntry<'shorts'>;
    if (data.type === 'quote') {
      const source = data.url ? `[${data.source ?? 'source'}](${data.url})` : data.source;
      text = body.replace(/^/gm, '> ') + `\n\n— ${data.author}${source ? `, ${source}` : ''}`;
      if (data.comment) text += `\n\n${data.comment}`;
    } else if (data.type === 'link') {
      const via = data.via ? ` (via [${data.via.name}](${data.via.url}))` : '';
      text = `Link: [${data.title}](${data.url})${via}\n\n${body}`;
    }
  }
  text = text
    .replace(/\]\(\/(?!\/)/g, `](${SITE.url}/`)
    .replace(/(src|href)="\/(?!\/)/g, `$1="${SITE.url}/`);

  const details = [`By ${SITE.name}`, isoDay(post.date), `${SITE.url}${post.path}`];
  if (post.tags.length) details.push(`Tags: ${post.tags.join(', ')}`);
  return `# ${post.label}\n\n${details.map((line) => `- ${line}`).join('\n')}\n\n${text}\n`;
}
