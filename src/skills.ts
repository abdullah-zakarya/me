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
];

/** Every chip label a drawing may use. */
export const drawnNames = new Set(skillGroups.flatMap((g) => g.skills.flatMap((k) => k.drawn ?? [])));
