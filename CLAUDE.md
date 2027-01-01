See README.md for how to run the site and the post formats.

- Never change a published URL. URLs come from filenames in `src/content/`, capitals included.
- Never change IDs in `src/pages/feed.xml.ts`. Article IDs use `http://www.` on purpose: changing them makes old posts look new to subscribers.
- `/feed.xml` contains every post type.
- Run `npm run build && npm run check` before committing. `scripts/jekyll-baseline.json` lists what must keep working; don't edit it to make the check pass.
- Don't invent quotes or posts. Mark any sample content `draft: true`.
- Keep the design minimal: one stylesheet, dark by default, colours as variables at the top of `src/styles/global.css`. Client-side JavaScript is only for the theme switch and the comments widget.
