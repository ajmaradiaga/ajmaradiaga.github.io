// The Markdown version of every post, next to its HTML page.
import type { APIContext } from 'astro';
import { toMarkdown } from '../../lib/markdown';
import { getPosts, type Post } from '../../lib/posts';

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { path: post.path.slice(1, -1) }, props: { post } }));
}

export const GET = ({ props }: APIContext<{ post: Post }>) =>
  new Response(toMarkdown(props.post), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
