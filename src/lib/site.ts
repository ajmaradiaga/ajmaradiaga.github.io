export const SITE = {
  name: 'Antonio Maradiaga',
  description: "Developer Advocate at SAP. SAP Press Author. Currently interested in the intersection of AI and integration.",
  url: 'https://ajmaradiaga.com',
  photo: '/images/antonio.jpg',
  photoSmall: '/images/antonio-small.jpg',
};

export const TYPES = {
  article: { path: '/articles/', plural: 'Articles' },
  quote: { path: '/quotes/', plural: 'Quotes' },
  link: { path: '/links/', plural: 'Links' },
  note: { path: '/notes/', plural: 'Notes' },
} as const;

export type PostType = keyof typeof TYPES;
