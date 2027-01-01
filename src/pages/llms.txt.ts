// An index of the site for AI tools. See https://llmstxt.org.
import { markdownPath } from '../lib/markdown';
import { getPosts, isoDay, truncate, type Post } from '../lib/posts';
import { SITE, TYPES, type PostType } from '../lib/site';

const line = (post: Post) => {
  const label = post.label.replace(/[[\]]/g, '\\$&');
  const summary = truncate(post.summary, 160);
  return `- [${label}](${SITE.url}${markdownPath(post)}): ${isoDay(post.date)}${summary ? `. ${summary}` : ''}`;
};

export async function GET() {
  const posts = await getPosts();
  const sections = (Object.keys(TYPES) as PostType[])
    .map((type) => ({ type, items: posts.filter((post) => post.type === type) }))
    .filter(({ items }) => items.length)
    .map(({ type, items }) => `## ${TYPES[type].plural}\n\n${items.map(line).join('\n')}`);
  const text = `# ${SITE.name}

> ${SITE.description}

This is the personal blog of ${SITE.name}. Every post is listed below, newest first, and links to its Markdown version. Remove \`index.md\` from a link to get the web page, which is the address to cite. New posts are also in the [feed](${SITE.url}/feed.xml).

${sections.join('\n\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
