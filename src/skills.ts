/**
 * The skills on the site. This is the list Abdullah ticked himself, and
 * nothing else may be added without him.
 *
 * `drawn` names the short chip labels that drawings use for the skill. A
 * skill whose chip appears in a drawing on the page becomes a button that
 * jumps to that drawing. A skill with no drawing is shown without a link.
 * `icon` picks a hand-drawn mark when the skill has no chip of its own.
 */
export interface Skill { name: string; drawn?: string[]; icon?: string }
const s = (name: string, drawn?: string | string[], icon?: string): Skill =>
  ({ name, drawn: drawn === undefined ? undefined : [drawn].flat(), icon });

export const skillGroups: { name: string; skills: Skill[] }[] = [
  { name: 'Languages', skills: [
    s('TypeScript', 'Node.js', 'TypeScript'), s('Python', 'Python'), s('SQL'), s('Bash scripting'), s('JavaScript'),
  ] },
  { name: 'Backend frameworks and APIs', skills: [
    s('NestJS', 'NestJS'), s('FastAPI', 'FastAPI'), s('REST API design'), s('OpenAPI / Swagger'),
    s('Contract-first API with generated clients'), s('WebSockets (Socket.IO)', 'Socket.IO'), s('Server-Sent Events'),
    s('Idempotency keys', 'Idempotency'), s('State machines for business rules'), s('Modular monolith architecture'),
    s('Express.js'), s('Webhooks'),
  ] },
  { name: 'Databases', skills: [
    s('PostgreSQL', 'PostgreSQL'), s('Prisma', 'Prisma'), s('SQLAlchemy and Alembic'), s('pgvector', 'pgvector'),
    s('Row-level security for multi-tenancy', 'Row-level security'), s('Redis caching', 'Redis'),
    s('Redis distributed locks', undefined, 'Row locks'), s('Transactions, locking and race conditions', 'Row locks'),
    s('Database migrations in production'), s('Query tuning and indexing'), s('MongoDB'),
  ] },
  { name: 'Queues and background work', skills: [
    s('RabbitMQ', 'RabbitMQ'), s('Bull / BullMQ', 'Bull queues'), s('Transactional outbox', 'Transactional outbox'),
    s('PostgreSQL as a job queue', 'PostgreSQL queue'), s('Scheduled jobs (cron)', 'Scheduled jobs'), s('Event-driven design'),
  ] },
  { name: 'AI and LLM engineering', skills: [
    s('LLM APIs: Claude, Gemini, Groq, OpenRouter', 'LLM'), s('ReAct agent loop (think, act, observe)', 'ReAct agents'),
    s('Agentic RAG (retrieval as a tool)', 'RAG as a tool'), s('Agents with tool calling', 'Tool calling'),
    s('Structured output with schema checks', 'Structured output'), s('Prompt engineering'), s('Multimodal prompts (image and text)'),
    s('Embeddings and vector search', 'Embeddings'), s('Hybrid search (keyword and vector)'), s('Topic chunking with embeddings'),
    s('LLM evaluation and LLM-as-judge'), s('Cost and token tracking per call'), s('Model gateway across providers'),
    s('Checking model claims against the source', 'Source checks'), s('Speech to text (Whisper)', 'Speech to text'), s('Text to speech'),
    s('Running local models on CPU'), s('Circuit breaker and retries around LLM calls'),
    s('Building with AI coding agents (Claude Code)', 'AI coding agents'), s('Classic RAG pipeline'), s('Reranking'),
    s('LangChain'), s('Ollama or other local LLM servers'), s('Vector databases (Pinecone, Qdrant, Chroma)'),
  ] },
  { name: 'Security and access', skills: [
    s('JWT with refresh rotation', 'Refresh rotation'), s('Role-based access control'), s('Google OAuth login'), s('Rate limiting', 'Rate limits'),
    s('Audit logging'), s('Multi-tenant isolation', 'Multi-tenancy'), s('Secrets management'), s('OWASP top 10 knowledge'),
    s('Two-factor authentication'),
  ] },
  { name: 'DevOps and infrastructure', skills: [
    s('Docker and Docker Compose', 'Docker'), s('GitHub Actions CI/CD', 'GitHub Actions'), s('Nginx reverse proxy', 'Nginx'),
    s("TLS with Let's Encrypt"), s('Linux VPS administration'), s('PostgreSQL backups and restore'),
    s('Storage migration (Cloudinary to disk)'), s('Error tracking with Sentry'), s('Object storage through the S3 API (R2)'),
    s('Email delivery (SES, SMTP)'), s('Load testing (k6, Artillery)'),
  ] },
  { name: 'Testing and quality', skills: [
    s('Jest unit tests', 'Testing'), s('Integration tests on real PostgreSQL and Redis', undefined, 'Testing'), s('pytest', undefined, 'Testing'),
    s('Playwright browser tests', undefined, 'Testing'), s('Strict type checking and linting in CI'), s('Test-driven development', undefined, 'Testing'),
  ] },
  { name: 'Integrations and media', skills: [
    s('Telegram API (MTProto)'), s('PDF generation with headless Chromium'), s('Video and audio processing (ffmpeg)'),
    s('Image processing (WebP conversion)'), s('Cloudinary'),
  ] },
  { name: 'Ways of working', skills: [
    s('Spec-driven development', 'Specs and ADRs'), s('Architecture decision records', undefined, 'Specs and ADRs'),
    s('UML and architecture diagrams'), s('Git and pull-request workflow', 'Pull requests'), s('Technical documentation and handoffs'),
    s('System design'), s('Data structures and algorithms (LeetCode)'), s('Agile / Scrum'), s('Working directly with clients'),
  ] },
  { name: 'Backend design', skills: [
    s('Ports and adapters'), s('Domain events, and work that runs only after the commit', undefined, 'Event-driven design'),
    s('Unit of Work and Repository patterns'), s('Failure design: what stops and what carries on'),
    s('Design patterns: State, Strategy, Factory, Registry, Builder'), s('Custom TypeScript decorators'),
    s('Fallback chain for an outside service'), s('Polling as a safety net for lost live updates', 'Polling fallback'),
    s('Monorepo with pnpm and Turborepo'), s('Idempotent APIs with stored answers, tested with 10,000 repeated requests', undefined, 'Idempotency'),
    s('Real-time collaboration over WebSockets', undefined, 'Socket.IO'), s('LiveKit server integration (rooms and scoped tokens)'),
    s('Detecting drift between the API and its OpenAPI contract', undefined, 'Contract-first API with generated clients'),
  ] },
  { name: 'PostgreSQL in depth', skills: [
    s('Row locks, lock modes and lock order', 'Row locks'), s('Diagnosing and fixing deadlocks', 'Deadlocks'), s('Advisory locks', undefined, 'Row locks'),
    s('Optimistic locking with versions'), s('Partial unique indexes, composite keys and checks'), s('Table partitioning'),
    s('Trigram and full-text search'), s('Vector index (HNSW)', undefined, 'pgvector'), s('Least-privilege database roles'),
    s('Schema change rolled out in phases', undefined, 'Database migrations in production'), s('Redis cache with tag invalidation'), s('Redis Lua scripts, distributed leases and fencing tokens', undefined, 'Redis'),
    s('Database triggers for history that cannot be changed'),
  ] },
  { name: 'AI engineering in depth', skills: [
    s('Tool design for agents', undefined, 'Tool calling'), s('Agent guards for cost and retries'), s('Measuring and calibrating vector search'),
    s('Ranking with Reciprocal Rank Fusion', undefined, 'Reranking'), s('Choosing models by quality and price'),
    s('Held-out evaluation with LLM judges', undefined, 'LLM evaluation and LLM-as-judge'), s('Prompt caching'), s('Content-hash caching of results'),
    s('Human approval of AI output'), s('Deterministic SVG animation from data'),
  ] },
  { name: 'Working with AI coding agents', skills: [
    s('Context engineering: what an agent reads and what it must not'), s('Writing custom agent skills'),
    s('Building small tools for agents', undefined, 'Tool calling'), s('Review of agent code by a second model'), s('Directing several AI models with written rules and approval gates', undefined, 'Specs and ADRs'),
  ] },
  { name: 'Security and privacy', skills: [
    s('Encryption with key versions, HMAC and hashed tokens'), s('Webhook signature checks'), s('Safe file uploads'),
    s('Presigned uploads to S3 storage', undefined, 'Object storage through the S3 API (R2)'), s('Spreadsheet formula injection defence'),
    s('Anonymisation and data retention'), s('Error tracking without personal data', undefined, 'Error tracking with Sentry'),
    s('Stolen refresh token detection'), s('S3-compatible storage with signed links (MinIO)', undefined, 'Object storage through the S3 API (R2)'),
    s('Rotating secrets without downtime'),
  ] },
  { name: 'Testing and tooling', skills: [
    s('Testing race conditions', 'Race tests'), s('Mock services for testing a pipeline'), s('esbuild bundling'),
    s('PDF generation with Gotenberg', undefined, 'PDF generation with headless Chromium'), s('Amazon SNS'), s('Building PDFs in the backend with pdf-lib', undefined, 'PDF generation with headless Chromium'),
    s('Fixing race conditions and flaky tests from logs', undefined, 'Race tests'),
  ] },
];

/** Every chip label a drawing may use. */
export const drawnNames = new Set(skillGroups.flatMap((g) => g.skills.flatMap((k) => k.drawn ?? [])));
