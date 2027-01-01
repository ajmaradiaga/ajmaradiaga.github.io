export const SITE = {
  name: 'Antonio Maradiaga',
  description: "Developer Advocate at SAP. SAP Press Author. Currently interested in the intersection of AI and integration.",
  url: 'https://ajmaradiaga.com',
  photo: '/images/antonio.jpg',
  photoSmall: '/images/antonio-small.jpg',
  jobTitle: 'Developer Advocate',
  employer: 'SAP',
  profiles: [
    'https://github.com/ajmaradiaga',
    'https://www.linkedin.com/in/ajmaradiaga',
    'https://fedi.ajmaradiaga.com/@antonio',
    'https://www.twitter.com/ajmrdg',
  ],
};

export const TYPES = {
  article: { path: '/articles/', plural: 'Articles' },
  quote: { path: '/quotes/', plural: 'Quotes' },
  link: { path: '/links/', plural: 'Links' },
  note: { path: '/notes/', plural: 'Notes' },
} as const;

export type PostType = keyof typeof TYPES;
