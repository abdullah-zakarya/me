import type { EngineerProfileData, NavigationItem } from '../../specs/001-engineering-portfolio/contracts/profile';

export const engineerProfile: EngineerProfileData = {
  fullName: 'Abdullah Ahmed Ali',
  roleTitle: 'Backend Software Engineer | Distributed Systems & High-Concurrency Architectures',
  location: 'Giza, Egypt (Remote Ready)',
  remoteReady: true,
  bioSummary:
    'Architecting concurrency-safe server-side logic, transactional outbox pipelines, and event-driven ingestion topologies. Focused on eliminating race conditions, optimizing high-throughput message streams, and engineering resilient failure domains.',
  cvDownloadUrl: '/Abdullah_Ahmed_Ali_CV.pdf',
  cvFilename: 'Abdullah_Ahmed_Ali_CV.pdf',
  telemetry: {
    status: 'OPERATIONAL',
    uptime: '99.98%',
    region: 'Global Edge (Cloudflare)',
    architectureFocus: 'ACID Transactions, Event-Driven Topologies, Concurrency Safety',
    primaryStack: ['TypeScript', 'Python', 'Node.js', 'SQL', 'PostgreSQL', 'RabbitMQ', 'Redis'],
  },
  contactLinks: [
    {
      id: 'email',
      label: 'Email',
      value: 'career@abdullahzakaria.com',
      href: 'mailto:career@abdullahzakaria.com',
      external: false,
      iconName: 'Mail',
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '+20 105 567 2372',
      href: 'tel:+201055672372',
      external: false,
      iconName: 'Phone',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'abdullah-zakarya',
      href: 'https://github.com/abdullah-zakarya',
      external: true,
      iconName: 'Github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'abdullah-ahmed-ali-dev',
      href: 'https://linkedin.com/in/abdullah-ahmed-ali-dev',
      external: true,
      iconName: 'Linkedin',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      value: 'abdullah-zakarya',
      href: 'https://leetcode.com/u/abdullah-zakarya',
      external: true,
      iconName: 'Code2',
    },
  ],
};

export const navigationItems: NavigationItem[] = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Simulators', href: '#simulators' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
  { label: 'Download CV', href: '/Abdullah_Ahmed_Ali_CV.pdf', isPrimaryAction: true },
];
