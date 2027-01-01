import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// URLs come from filenames. Keep the filename exactly as written: Astro's
// default would lowercase it and break existing links.
const datedId = ({ entry }: { entry: string }) => {
  const id = entry.replace(/\.md$/, '');
  if (!/^\d{4}-\d{1,2}-\d{1,2}-[^/]+$/.test(id)) {
    throw new Error(`"${entry}" must be named YYYY-MM-DD-some-slug.md`);
  }
  return id;
};

const common = {
  tags: z.array(z.string()).default([]),
  // Drafts show in `npm run dev` only.
  draft: z.boolean().default(false),
};

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '*.md', generateId: datedId }),
  schema: z.object({ title: z.string(), date: z.coerce.date().optional(), ...common }),
});

const short = { date: z.coerce.date(), ...common };

const shorts = defineCollection({
  loader: glob({ base: './src/content/shorts', pattern: '*.md', generateId: datedId }),
  schema: z.discriminatedUnion('type', [
    // The body is the quoted passage.
    z.object({
      type: z.literal('quote'),
      author: z.string(),
      source: z.string().optional(),
      url: z.url().optional(),
      comment: z.string().optional(),
      ...short,
    }),
    // The body is your commentary.
    z.object({
      type: z.literal('link'),
      title: z.string(),
      url: z.url(),
      via: z.object({ name: z.string(), url: z.url() }).optional(),
      ...short,
    }),
    z.object({ type: z.literal('note'), title: z.string().optional(), ...short }),
  ]),
});

const pages = defineCollection({
  loader: glob({ base: './src/content', pattern: 'about.md' }),
  schema: z.object({ title: z.string() }),
});

export const collections = { articles, shorts, pages };
