export const SITE = {
  name: 'Antonio Maradiaga',
  description: "Collection of things I'm interested in / working on",
  url: 'https://ajmaradiaga.com',
};

export const TYPES = {
  article: { path: '/articles/', plural: 'Articles' },
  quote: { path: '/quotes/', plural: 'Quotes' },
  link: { path: '/links/', plural: 'Links' },
  note: { path: '/notes/', plural: 'Notes' },
} as const;

export type PostType = keyof typeof TYPES;
