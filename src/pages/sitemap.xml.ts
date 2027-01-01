import { getPosts, tagPath } from '../lib/posts';
import { SITE, TYPES } from '../lib/site';

export async function GET() {
  const posts = await getPosts();
  const paths = [
    '/',
    '/about/',
    '/archive/',
    ...Object.values(TYPES).map(({ path }) => path),
    ...new Set(posts.flatMap((post) => post.tags.map(tagPath))),
    ...posts.map((post) => post.path),
    '/download/Cervantes2.0-Report.pdf',
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `<url><loc>${encodeURI(decodeURI(SITE.url + path))}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
