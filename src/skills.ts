/**
 * The skills on the site. This is the list Abdullah ticked himself, and
 * nothing else may be added without him.
 *
 * Skills are sorted into sections, and each section into small groups, so a
 * reader can find one area at a glance.
 *
 * `drawn` names the short chip labels that drawings use for the skill. A
 * skill whose chip appears in a drawing on the page becomes a button that
 * jumps to that drawing. A skill with no drawing is shown without a link.
 * `icon` picks a hand-drawn mark when the skill has no chip of its own.
 */
export interface Skill { name: string; drawn?: string[]; icon?: string }
export interface SkillGroup { name: string; skills: Skill[] }
export interface SkillSection { name: string; note?: string; groups: SkillGroup[] }

const s = (name: string, drawn?: string | string[], icon?: string): Skill =>
  ({ name, drawn: drawn === undefined ? undefined : [drawn].flat(), icon });

export const skillSections: SkillSection[] = [
  { name: 'Backend', groups: [
    { name: 'Languages and frameworks', skills: [
      s('TypeScript', 'Node.js', 'TypeScript'), s('JavaScript'), s('Python', 'Python'), s('SQL'), s('NestJS', 'NestJS'), s('Express.js'),
    ] },
    { name: 'API design', skills: [
      s('REST API design'), s('OpenAPI / Swagger'), s('Contract-first API with generated clients'),
      s('Detecting drift between the API and its OpenAPI contract', undefined, 'Contract-first API with generated clients'),
      s('Idempotency keys', 'Idempotency'),
      s('Idempotent APIs with stored answers, tested with 10,000 repeated requests', undefined, 'Idempotency'), s('Webhooks'),
    ] },
    { name: 'Real time', skills: [
      s('WebSockets (Socket.IO)', 'Socket.IO'), s('Server-Sent Events'), s('Real-time collaboration over WebSockets', undefined, 'Socket.IO'),
      s('LiveKit server integration (rooms and scoped tokens)'),
    ] },
    { name: 'Architecture', skills: [
      s('Modular monolith architecture'), s('Ports and adapters'), s('Event-driven design'),
      s('Domain events, and work that runs only after the commit', undefined, 'Event-driven design'),
      s('Unit of Work and Repository patterns'), s('State machines for business rules'),
      s('Design patterns: State, Strategy, Factory, Registry, Builder'), s('Custom TypeScript decorators'),
      s('Monorepo with pnpm and Turborepo'), s('System design'),
    ] },
    { name: 'Reliability', skills: [
      s('Failure design: what stops and what carries on'), s('Fallback chain for an outside service'),
      s('Polling as a safety net for lost live updates', 'Polling fallback'),
    ] },
  ] },
  { name: 'Data', groups: [
    { name: 'Databases', skills: [
      s('PostgreSQL', 'PostgreSQL'), s('Prisma', 'Prisma'), s('MongoDB'), s('Query tuning and indexing'),
    ] },
    { name: 'Locks and concurrency', skills: [
      s('Transactions, locking and race conditions', undefined, 'Race tests'), s('Row locks, lock modes and lock order', 'Row locks'),
      s('Diagnosing and fixing deadlocks', 'Deadlocks'), s('Advisory locks', undefined, 'Row locks'), s('Optimistic locking with versions'),
      s('Redis distributed locks', undefined, 'Row locks'), s('Redis Lua scripts, distributed leases and fencing tokens', undefined, 'Redis'),
    ] },
    { name: 'Schema and migrations', skills: [
      s('Database migrations in production'), s('Schema change rolled out in phases', undefined, 'Database migrations in production'),
      s('Partial unique indexes, composite keys and checks'), s('Table partitioning'),
      s('Database triggers for history that cannot be changed'), s('Least-privilege database roles'),
    ] },
    { name: 'Search and caching', skills: [
      s('Trigram and full-text search'), s('pgvector', 'pgvector'), s('Vector index (HNSW)', undefined, 'pgvector'),
      s('Redis caching', 'Redis'), s('Redis cache with tag invalidation'),
    ] },
    { name: 'Queues and background work', skills: [
      s('RabbitMQ', 'RabbitMQ'), s('Bull / BullMQ', 'Bull queues'), s('Transactional outbox', 'Transactional outbox'),
      s('PostgreSQL as a job queue', 'PostgreSQL queue'), s('Scheduled jobs (cron)', 'Scheduled jobs'),
    ] },
  ] },
  { name: 'AI and LLM engineering', groups: [
    { name: 'Working with models', skills: [
      s('LLM APIs: Claude, Gemini, Groq, OpenRouter', 'LLM'), s('Prompt engineering'), s('Structured output with schema checks', 'Structured output'),
      s('Multimodal prompts (image and text)'), s('Model gateway across providers'), s('Circuit breaker and retries around LLM calls'),
    ] },
    { name: 'Agents', skills: [
      s('ReAct agent loop (think, act, observe)', 'ReAct agents'), s('Agents with tool calling', 'Tool calling'),
      s('Agentic RAG (retrieval as a tool)', 'RAG as a tool'), s('Tool design for agents', undefined, 'Tool calling'),
      s('Agent guards for cost and retries'), s('Human approval of AI output'),
    ] },
    { name: 'Retrieval and search', skills: [
      s('Embeddings and vector search', 'Embeddings'), s('Hybrid search (keyword and vector)'), s('Classic RAG pipeline'), s('Reranking'),
      s('Ranking with Reciprocal Rank Fusion', undefined, 'Reranking'), s('Topic chunking with embeddings'),
      s('Measuring and calibrating vector search'), s('Vector database (Chroma)'), s('LangChain'),
    ] },
    { name: 'Evaluation and cost', skills: [
      s('LLM evaluation and LLM-as-judge'), s('Held-out evaluation with LLM judges', undefined, 'LLM evaluation and LLM-as-judge'),
      s('Checking model claims against the source', 'Source checks'), s('Choosing models by quality and price'),
      s('Cost and token tracking per call'), s('Prompt caching'), s('Content-hash caching of results'),
    ] },
    { name: 'Speech, local models and output', skills: [
      s('Speech to text (Whisper)', 'Speech to text'), s('Text to speech'), s('Running local models on CPU'),
      s('LM Studio for local LLMs'), s('Deterministic SVG animation from data'),
    ] },
    { name: 'Building with AI coding agents', skills: [
      s('Building with AI coding agents (Claude Code)', 'AI coding agents'), s('Context engineering: what an agent reads and what it must not'),
      s('Writing custom agent skills'), s('Building small tools for agents', undefined, 'Tool calling'),
      s('Review of agent code by a second model'),
      s('Directing several AI models with written rules and approval gates', undefined, 'Specs and ADRs'),
    ] },
  ] },
  { name: 'Security and privacy', groups: [
    { name: 'Login and access', skills: [
      s('JWT with refresh rotation', 'Refresh rotation'), s('Stolen refresh token detection'), s('Google OAuth login'),
      s('Two-factor authentication'), s('Role-based access control'), s('Multi-tenant isolation', 'Multi-tenancy'),
      s('Row-level security for multi-tenancy', 'Row-level security'),
    ] },
    { name: 'Protecting data', skills: [
      s('Encryption with key versions, HMAC and hashed tokens'), s('Secrets management'), s('Rotating secrets without downtime'),
      s('Anonymisation and data retention'), s('Error tracking without personal data', undefined, 'Error tracking with Sentry'), s('Audit logging'),
    ] },
    { name: 'Safe input', skills: [
      s('Safe file uploads'), s('Presigned uploads to S3 storage', undefined, 'Object storage through the S3 API (R2)'),
      s('Spreadsheet formula injection defence'), s('Webhook signature checks'), s('Rate limiting', 'Rate limits'), s('OWASP top 10 knowledge'),
    ] },
  ] },
  { name: 'DevOps and delivery', groups: [
    { name: 'Build and deploy', skills: [
      s('Docker and Docker Compose', 'Docker'), s('GitHub Actions CI/CD', 'GitHub Actions'), s('esbuild bundling'),
      s('Nginx reverse proxy', 'Nginx'), s("TLS with Let's Encrypt"), s('Linux VPS administration'),
    ] },
    { name: 'Running it', skills: [
      s('PostgreSQL backups and restore'), s('Error tracking with Sentry'), s('Load testing (k6, Artillery)'),
      s('Storage migration (Cloudinary to disk)'),
    ] },
    { name: 'Storage, email and messages', skills: [
      s('Object storage through the S3 API (R2)'), s('S3-compatible storage with signed links (MinIO)', undefined, 'Object storage through the S3 API (R2)'),
      s('Cloudinary'), s('Email delivery (SES, SMTP)'), s('Amazon SNS'), s('Telegram API (MTProto)'),
    ] },
    { name: 'Files and media', skills: [
      s('PDF generation with headless Chromium'), s('PDF generation with Gotenberg', undefined, 'PDF generation with headless Chromium'),
      s('Building PDFs in the backend with pdf-lib', undefined, 'PDF generation with headless Chromium'),
      s('Video and audio processing (ffmpeg)'), s('Image processing (WebP conversion)'),
    ] },
  ] },
  { name: 'Testing and quality', groups: [
    { name: 'Kinds of tests', skills: [
      s('Jest unit tests', 'Testing'), s('Integration tests on real PostgreSQL and Redis', undefined, 'Testing'), s('pytest', undefined, 'Testing'),
      s('Playwright browser tests', undefined, 'Testing'), s('Test-driven development', undefined, 'Testing'),
    ] },
    { name: 'Hard cases', skills: [
      s('Testing race conditions', 'Race tests'), s('Fixing race conditions and flaky tests from logs', undefined, 'Race tests'),
      s('Mock services for testing a pipeline'), s('Strict type checking and linting in CI'),
    ] },
  ] },
  { name: 'Ways of working', groups: [
    { name: 'Planning and records', skills: [
      s('Spec-driven development', 'Specs and ADRs'), s('Architecture decision records', undefined, 'Specs and ADRs'),
      s('UML and architecture diagrams'), s('Technical documentation and handoffs'),
    ] },
    { name: 'With people', skills: [
      s('Git and pull-request workflow', 'Pull requests'), s('Agile / Scrum'), s('Working directly with clients'),
      s('Data structures and algorithms (LeetCode)'),
    ] },
  ] },
  { name: 'Learning now', note: 'I have used these in a project and I am still a beginner in them.', groups: [
    { name: 'Python web stack', skills: [s('FastAPI', 'FastAPI'), s('SQLAlchemy and Alembic')] },
  ] },
];

export const skillGroups: SkillGroup[] = skillSections.flatMap((x) => x.groups);

/** Every chip label a drawing may use. */
export const drawnNames = new Set(skillGroups.flatMap((g) => g.skills.flatMap((k) => k.drawn ?? [])));
