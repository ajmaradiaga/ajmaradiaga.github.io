import { getCollection, type CollectionEntry } from 'astro:content';
import type { PostType } from './site';

export interface Post {
  type: PostType;
  path: string;
  date: Date;
  tags: string[];
  /** Always set, so feeds and page titles have something to show. */
  label: string;
  /** Plain-text summary. */
  summary: string;
  entry: CollectionEntry<'articles'> | CollectionEntry<'shorts'>;
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function toText(html: string) {
  return html
    .replace(/<sup>.*?<\/sup>/gs, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, n) => String.fromCodePoint(parseInt(n, hex ? 16 : 10)))
    .replace(/&(\w+);/g, (match, name) => entities[name] ?? match)
    .replace(/\s+/g, ' ')
    .trim();
}

function firstParagraph(html: string) {
  for (const [, inner] of html.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs)) {
    // Skip image-only paragraphs and their captions.
    if (/<img\b/.test(inner)) continue;
    const text = toText(inner);
    if (text) return text;
  }
  return '';
}

export function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

function splitId(id: string) {
  const [, y, m, d, slug] = id.match(/^(\d{4})-(\d{1,2})-(\d{1,2})-(.+)$/)!;
  return { y, m: m.padStart(2, '0'), d: d.padStart(2, '0'), slug };
}

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
  const articles = await getCollection('articles', visible);
  const shorts = await getCollection('shorts', visible);

  const posts: Post[] = [
    ...articles.map((entry): Post => {
      const { y, m, d, slug } = splitId(entry.id);
      return {
        type: 'article',
        path: `/${slug}/`,
        date: entry.data.date ?? new Date(`${y}-${m}-${d}T00:00:00Z`),
        tags: entry.data.tags,
        label: entry.data.title,
        summary: firstParagraph(entry.rendered?.html ?? ''),
        entry,
      };
    }),
    ...shorts.map((entry): Post => {
      const { y, m, d, slug } = splitId(entry.id);
      const { data } = entry;
      const summary = firstParagraph(entry.rendered?.html ?? '');
      return {
        type: data.type,
        path: `/${y}/${m}/${d}/${slug}/`,
        date: data.date,
        tags: data.tags,
        label:
          data.type === 'quote' ? `Quoting ${data.author}` : (data.title ?? truncate(summary, 70)),
        summary,
        entry,
      };
    }),
  ];
  return posts.sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.path.localeCompare(b.path));
}

export const isoDay = (date: Date) => date.toISOString().slice(0, 10);

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const tagPath = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;
