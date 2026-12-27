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
