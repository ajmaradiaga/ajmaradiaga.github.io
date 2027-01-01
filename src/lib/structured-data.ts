// Schema.org descriptions of the site, for search engines and AI tools.
import type { CollectionEntry } from 'astro:content';
import { truncate, type Post } from './posts';
import { SITE } from './site';

const person = {
  '@type': 'Person',
  '@id': `${SITE.url}/#antonio`,
  name: SITE.name,
  url: `${SITE.url}/`,
  image: SITE.url + SITE.photo,
  jobTitle: SITE.jobTitle,
  worksFor: { '@type': 'Organization', name: SITE.employer },
  sameAs: SITE.profiles,
};

export const siteData = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    person,
    {
      '@type': 'Blog',
      '@id': `${SITE.url}/#blog`,
      name: SITE.name,
      description: SITE.description,
      url: `${SITE.url}/`,
      inLanguage: 'en',
      author: { '@id': person['@id'] },
    },
  ],
});

export function postData(post: Post) {
  const url = SITE.url + post.path;
  const { data } = post.entry as CollectionEntry<'shorts'>;
  // What a quote or link post is about, so its words aren't credited to me.
  const citation =
    post.type === 'quote' && data.type === 'quote'
      ? { '@type': 'CreativeWork', name: data.source, url: data.url, author: { '@type': 'Person', name: data.author } }
      : post.type === 'link' && data.type === 'link'
        ? { '@type': 'CreativeWork', name: data.title, url: data.url }
        : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url,
    url,
    mainEntityOfPage: url,
    headline: post.label,
    description: truncate(post.summary, 200) || undefined,
    datePublished: post.date.toISOString(),
    inLanguage: 'en',
    keywords: post.tags.length ? post.tags : undefined,
    author: person,
    isPartOf: { '@id': `${SITE.url}/#blog` },
    citation,
  };
}

/** JSON that can't close the script tag it sits in. */
export const toScript = (data: object) => JSON.stringify(data).replaceAll('<', '\\u003c');
