# ajmaradiaga.github.io

My personal blog, https://ajmaradiaga.com. Built with [Astro](https://astro.build) and published to GitHub Pages by GitHub Actions on every push to `main`.

## Running it

```bash
npm install
npm run dev                     # preview, including drafts
npm run build && npm run check  # what CI runs
```

## Writing

The filename sets the URL, so don't rename a file once it's published.

| Type | File | URL |
|---|---|---|
| Article | `src/content/articles/YYYY-MM-DD-Some-Slug.md` | `/Some-Slug/` |
| Quote, link, note | `src/content/shorts/YYYY-MM-DD-some-slug.md` | `/YYYY/MM/DD/some-slug/` |

Articles need a `title`. Shorts need a `type` and a `date`, with a time if you post several in a day:

```markdown
---
type: quote            # body: the quoted passage
author: Jane Doe
source: Article title  # optional
url: https://…         # optional
comment: Why I liked it # optional, plain text
date: 2026-12-31T12:00:00Z
tags: [ai]             # optional, any type
---
```

- `link` needs `title` and `url`, and can have `via: { name: …, url: … }`. The body is your commentary.
- `note` needs nothing else. `title` is optional.
- `draft: true` hides any post outside `npm run dev`.

The bookmarklet at `/share/` starts a quote or link post from the page you're reading. Images go in `public/images/` and are referenced as `/images/name.png`.

## For AI tools

These are generated from the posts on every build, so there's nothing to update when you publish:

- Structured data (JSON-LD) on the homepage and every post: `src/lib/structured-data.ts`
- A Markdown version of every post, at the post's URL plus `index.md`
- `/llms.txt`, an index of those Markdown versions

Edit `src/lib/site.ts` if your job or profiles change. `public/robots.txt` is written by hand: it blocks crawlers that collect training data and allows the rest, including AI search. Check its list once or twice a year.
