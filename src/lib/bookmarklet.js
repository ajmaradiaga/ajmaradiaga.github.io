const text = String(getSelection()).trim();
const now = new Date().toISOString().slice(0, 19) + 'Z';
const meta = (name) => document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.content?.trim();
const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
const title = meta('og:title') || document.title || location.hostname;
const slug =
  title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50).replace(/^-+|-+$/g, '') || 'post';
const str = JSON.stringify;
const head = text
  ? ['type: quote', `author: ${str(meta('author') || 'AUTHOR')}`, `source: ${str(title)}`]
  : ['type: link', `title: ${str(title)}`];
const file = ['---', ...head, `url: ${str(url)}`, `date: ${now}`, 'tags: []', '---', text || 'Your comment here.', ''].join('\n');
open(
  'https://github.com/ajmaradiaga/ajmaradiaga.github.io/new/main?filename=' +
    encodeURIComponent(`src/content/shorts/${now.slice(0, 10)}-${slug}.md`) +
    '&value=' + encodeURIComponent(file),
);
