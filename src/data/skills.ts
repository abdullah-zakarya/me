import type { SkillCategoryGroup, AcademicCredential } from '../../specs/001-engineering-portfolio/contracts/skills';

export const skillCategories: SkillCategoryGroup[] = [
  {
    id: 'languages',
    categoryName: 'Languages & Runtimes',
    icon: 'Terminal',
    skills: ['TypeScript', 'JavaScript (ESNext)', 'Python', 'SQL (PostgreSQL)', 'Node.js (v20+)', 'Bash Scripting'],
  },
  {
    id: 'architecture',
    categoryName: 'Backend Architecture & APIs',
    icon: 'Layers',
    skills: [
      'Clean Architecture',
      'Domain-Driven Design (DDD)',
      'Transactional Outbox Pattern',
      'GoF State & Strategy Patterns',
      'RESTful API Engineering',
      'NestJS & Express.js',
      'WebSockets (Socket.IO)',
      'Hierarchical Dual-RBAC',
    ],
  },
  {
    id: 'databases',
    categoryName: 'Databases & Concurrency Control',
    icon: 'Database',
    skills: [
      'PostgreSQL (ACID, Locks)',
      'Redis (Distributed Mutex, Pub/Sub)',
      'Prisma ORM',
      'MongoDB',
      'Atomic Compare-and-Swap (CAS)',
      'Composite Indexing',
      'Query Plan Optimization (EXPLAIN)',
      'Pipeline Batch Caching',
    ],
  },
  {
    id: 'queues',
    categoryName: 'Queues & Event Streams',
    icon: 'Cpu',
    skills: [
      'RabbitMQ (AMQP 0-9-1)',
      'Topic & Fanout Exchanges',
      'Dead-Letter Exchanges (DLX/DLQ)',
      'BullMQ / Redis Streams',
      'Worker Backpressure Tuning',
      'Stream Deduplication Caches',
    ],
  },
  {
    id: 'devops',
    categoryName: 'DevOps, Testing & Reliability',
    icon: 'ShieldCheck',
    skills: [
      'Docker & Docker Compose',
      'Linux / Ubuntu Administration',
      'GitHub Actions (CI/CD)',
      'Unit & Integration Testing (Jest)',
      'Nginx Reverse Proxying',
      'Swagger / OpenAPI Spec',
      'Sentry APM & Observability',
    ],
  },
  {
    id: 'ai-tooling',
    categoryName: 'AI Orchestration & Vision Pipelines',
    icon: 'Bot',
    skills: [
      'LLM API Orchestration (Gemini, Claude)',
      'Structured JSON Schema Extraction',
      'Multi-Model Fallback Topologies',
      'Florence-2 Grounding Integration',
      'Simple-LaMa Inpainting Workers',
      'Thread Pinning & Worker Isolation',
    ],
  },
];

export const academicCredential: AcademicCredential = {
  degree: 'Bachelor of Commerce',
  institution: 'Helwan University',
  location: 'Cairo, Egypt',
  focusAreas: [
    'Relational Financial Systems',
    'Auditing & Double-Entry Ledger Balancing',
    'Operations Research & Enterprise Workflows',
  ],
};
