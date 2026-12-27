/**
 * Every skill shown on the site. A skill appears only if a drawing uses it:
 * the skills map is built from the drawings, and this file only says which
 * group a skill belongs to and in what order the groups appear.
 */
export const skillGroups: { name: string; skills: string[] }[] = [
  { name: 'Languages and frameworks', skills: ['Node.js', 'Python', 'NestJS'] },
  { name: 'Data', skills: ['PostgreSQL', 'Prisma', 'Row-level security', 'Multi-tenancy'] },
  { name: 'Queues and reliability', skills: ['RabbitMQ', 'Bull queues', 'Scheduled jobs', 'Transactional outbox', 'Idempotency', 'Socket.IO'] },
  { name: 'AI', skills: ['LLM', 'ReAct agents', 'RAG as a tool', 'Tool calling', 'Self-correction', 'Structured output', 'Embeddings', 'Speech to text'] },
  { name: 'Shipping and process', skills: ['Docker', 'AI coding agents', 'Testing', 'Specs and ADRs', 'Code review'] },
];
