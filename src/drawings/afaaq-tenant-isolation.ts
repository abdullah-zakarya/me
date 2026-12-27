import type { Drawing } from '../sketch/types';

/** Afaaq: tenant isolation with PostgreSQL row-level security. */
export const afaaqTenantIsolation: Drawing = {
  id: 'tenant-isolation',
  project: 'afaaq',
  title: 'Many academies share one database, and the database keeps them apart',
  intro:
    'Afaaq is a white-label platform for academies. I own the backend and infrastructure: I designed it and built it with AI coding agents under my plans and review. Each academy sees only its own rows, even if a developer forgets a filter.',
  nodes: [
    { id: 'a', fig: 'academy', args: ['A', 'sky'], label: 'Academy A', sub: 'asks for all students', skills: ['Multi-tenancy'], wide: [-320, -90], narrow: [-125, -255] },
    { id: 'ctx', fig: 'card', args: ['A', 'sky'], label: 'Request context', sub: 'holds the tenant', skills: ['NestJS', 'Multi-tenancy'], wide: [-160, -90], narrow: [0, -255] },
    { id: 'door', fig: 'door', label: 'One door', sub: 'to the database', skills: ['Prisma', 'NestJS'], wide: [0, -90], narrow: [125, -255] },
    { id: 'rls', fig: 'shield', label: 'Row-level security', sub: 'PostgreSQL', skills: ['PostgreSQL', 'Row-level security'], wide: [160, -90], narrow: [125, 0] },
    { id: 'db', fig: 'elephant', label: 'One database', sub: 'all academies', skills: ['PostgreSQL', 'Multi-tenancy'], wide: [320, -90], narrow: [125, 255] },
    { id: 'rogue', fig: 'code', label: 'Code with no tenant', skills: [], wide: [-160, 150], narrow: [-125, 0] },
    { id: 'stop', fig: 'stop', label: 'Stopped', sub: 'before any SQL', skills: ['Prisma'], wide: [160, 150], narrow: [0, 0] },
  ],
  edges: [
    { from: 'a', to: 'ctx' }, { from: 'ctx', to: 'door' }, { from: 'door', to: 'rls' }, { from: 'rls', to: 'db' },
    { from: 'rogue', to: 'door' }, { from: 'door', to: 'stop' },
  ],
  steps: [
    { at: 'db', move: [], say: 'All academies share one database. Their rows sit side by side in the same tables.' },
    { at: 'ctx', move: [0], say: 'A request arrives from Academy A. Its tenant is kept in the request context, never taken from what the browser sends.' },
    { at: 'door', move: [1], say: 'Every query goes through one door. It sets the tenant and runs the query in a single transaction.' },
    { at: 'db', move: [2, 3], say: "Row-level security lets only Academy A's rows through. Other academies' rows are invisible to this query." },
    { at: 'stop', move: [4, 5], say: 'Code that has no tenant is stopped at the door, before any SQL is sent.' },
  ],
  notes: [
    { big: '2 roles', text: 'in the database. The app role cannot switch security off' },
    { big: '250', text: 'API operations in a contract-first OpenAPI specification' },
    { big: '66 tables', text: 'built and tested for the first five product parts' },
  ],
};
