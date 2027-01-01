import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ajmaradiaga.com',
  // Every existing URL ends in a slash (and comments are matched by path).
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'night-owl' } },
  },
});
