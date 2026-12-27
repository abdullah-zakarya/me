/**
 * Everything that names a person, a project or a contact lives here,
 * so a change of name or address is a change to one line.
 */
export const site = {
  name: 'Abdullah Zakaria',
  role: 'backend and AI engineer',
  title: 'Abdullah Zakaria · Backend and AI engineer',
  description:
    'Backend and AI engineer. NestJS and Python systems on PostgreSQL and Redis, LLM pipelines with measured cost, and the servers they run on. Every project is shown as a hand-drawn diagram that plays.',
  email: 'career@abdullahzakaria.com',
  cv: '/Abdullah_Zakaria_CV.pdf',
  links: {
    github: { label: 'github.com/abdullah-zakarya', href: 'https://github.com/abdullah-zakarya' },
    linkedin: { label: 'linkedin.com/in/zakaria-abdullah', href: 'https://www.linkedin.com/in/zakaria-abdullah/' },
    leetcode: { label: 'leetcode.com/u/abdullah-zakaria', href: 'https://leetcode.com/u/abdullah-zakaria' },
  },
} as const;

/** How each project is named in public. The online institute's client is never named. */
export const projects = {
  hijab: { name: 'Islamic Hijab', kicker: 'client project · islamichijab.com · live' },
  institute: { name: 'Online institute platform', kicker: 'client project · backend and deployment' },
  sabbura: { name: 'Sabbura', kicker: 'my own product · v1.0.0' },
  afaaq: { name: 'Afaaq', kicker: 'co-founder · built and tested, not launched yet' },
  process: { name: 'How I work', kicker: 'on Sabbura and Afaaq' },
} as const;

export type ProjectKey = keyof typeof projects;
