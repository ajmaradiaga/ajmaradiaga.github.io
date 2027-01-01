export const SITE = {
  name: 'Antonio Maradiaga',
  description: "Developer Advocate at SAP, specializing in enterprise integration and event-driven architectures. SAP Press Author. Currently focused on the intersection of AI and integration, exploring how agentic systems, LLMs and intelligent automation are shaping enterprises. Always learning, always exploring.",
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
