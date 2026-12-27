/**
 * The brief for each project: what it is, its goal, my part in it, and the
 * problems I solved. The home page shows the short part; the project's own
 * page shows everything. Only what the code or I can confirm goes in here.
 */
import type { Drawing } from './sketch/types';
import { hijabTelegramToProduct } from './drawings/hijab-telegram-to-product';
import { institutePaymentOutbox } from './drawings/institute-payment-outbox';
import { afaaqTenantIsolation } from './drawings/afaaq-tenant-isolation';
import { sabburaAgentLoop } from './drawings/sabbura-agent-loop';

export interface Project {
  slug: string;
  name: string;
  /** one short line above the name: what kind of work, and its state */
  kicker: string;
  what: string;
  goal: string;
  role: string;
  stack: string[];
  numbers: { big: string; text: string }[];
  problems: { problem: string; solution: string }[];
  drawings: Drawing[];
  /** false while the project's detail page is still being prepared */
  page: boolean;
}

export const projectList: Project[] = [
  {
    slug: 'islamic-hijab',
    name: 'Islamic Hijab',
    kicker: 'client project · islamichijab.com · live',
    what: 'A wholesale modest-fashion store whose catalogue fills itself from supplier posts on Telegram.',
    goal: 'Suppliers post new items on Telegram all day. The goal was to turn those posts into store products without anyone typing them in, and to keep the running cost close to zero.',
    role: 'Everything except the frontend: the API, the AI pipeline, the image worker and the deployment.',
    stack: ['NestJS', 'PostgreSQL', 'pgvector', 'Redis', 'RabbitMQ', 'Node.js', 'Python', 'Docker', 'Nginx'],
    numbers: [
      { big: '5,000+ items', text: 'a month catalogued by the pipeline' },
      { big: 'under $3', text: 'a month in model API cost' },
      { big: '75% less', text: 'database read traffic after caching' },
    ],
    problems: [
      { problem: 'Thousands of products typed by hand', solution: 'A pipeline of three services on durable RabbitMQ queues reads each supplier post, turns the Arabic text and a photo into an English product with prices, and leaves a draft that an admin only has to review.' },
      { problem: 'An AI provider that fails or slows down', solution: 'The model sits behind one interface, so OpenRouter, Gemini and Claude are interchangeable by a setting. Retries and a circuit breaker keep a failing provider from blocking the queue.' },
      { problem: 'Supplier watermarks on every photo', solution: 'I integrated existing open-source models (Florence-2 and LaMa) into a Python queue worker that finds the watermark and paints it out before the product is uploaded.' },
      { problem: 'Too many database reads', solution: 'Redis cache decorators with invalidation by tag cut read traffic by about 75%. A Redis distributed lock stops scheduled jobs from overlapping.' },
      { problem: 'Search that understands what the buyer means', solution: 'Hybrid search joins pgvector embeddings with keyword search, tuned on production data. The parser also reads the product photo and writes a search-ready description.' },
      { problem: 'Two buyers and one item left', solution: 'The order lifecycle is a state machine, and stock changes with a conditional database update, so the last item can be sold only once.' },
      { problem: 'Losing data on a bad deploy', solution: 'GitHub Actions builds and deploys. PostgreSQL is backed up daily and before every deploy, and the backups are verified.' },
    ],
    drawings: [hijabTelegramToProduct],
    page: true,
  },
  {
    slug: 'online-institute-platform',
    name: 'Online institute platform',
    kicker: 'client project · backend and deployment',
    what: 'The backend of an online institute where students subscribe to programs, are matched with instructors and get a weekly timetable.',
    goal: "Run the institute's daily operations reliably: payments approved by staff, monthly subscriptions, class credits and notifications, with no decision ever lost.",
    role: 'The backend for eight feature areas, and the deployment. Another developer built the frontend.',
    stack: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Bull queues', 'Socket.IO', 'Docker', 'GitHub Actions', 'Nginx'],
    numbers: [
      { big: '8 areas', text: 'from identity and payments to scheduling' },
      { big: '1,156 tests', text: '836 unit and 320 integration, all passing' },
      { big: '500 at a time', text: 'recipients per notification batch' },
    ],
    problems: [
      { problem: 'A payment approval lost when the server stops', solution: 'A transactional outbox: the status change, the audit row and the outgoing event are written in one transaction, then delivered at least once by a queue relay and a sweep that looks for rows left behind.' },
      { problem: 'One event, thousands of notifications', solution: 'A notifications hub that other modules reach only through events. It fans out in batches of 500, saves each notification once, and delivers over Socket.IO with a Redis adapter and a retrying email queue.' },
      { problem: 'Users logged out by two tabs refreshing at once', solution: 'Refresh token rotation with a short grace window, so two requests that race each other both succeed. Permissions travel in the JWT.' },
      { problem: 'Subscriptions and credits that drift', solution: 'The monthly subscription is a state machine that only a scheduled job can move, and class credits are kept in an append-only ledger.' },
      { problem: 'Changes that break something far away', solution: '1,156 passing tests. The 320 integration tests run against real PostgreSQL and Redis, not mocks.' },
      { problem: 'Shipping without downtime surprises', solution: 'GitHub Actions builds images to GHCR and deploys them to a VPS behind Nginx, with TLS certificates that renew themselves.' },
    ],
    drawings: [institutePaymentOutbox],
    page: true,
  },
  {
    slug: 'sabbura',
    name: 'Sabbura',
    kicker: 'my own product · v1.0.0, with newer work not merged yet',
    what: 'Sabbura turns a lecture recording into something you can see: a visual summary, a PDF and an animated lecture with a voice. Every item links back to its moment in the recording.',
    goal: 'Make a long lecture quick to review, in English and Arabic. Keep it true to the lecture, so the AI may not invent a time or a source. Keep it cheap, with a target of about 10 cents a lecture. Explain by showing things happen.',
    role: 'I set the goals, chose between results, approved every step and reviewed the pull requests. Most of the code was written with AI coding agents under that direction.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM', 'ReAct agents', 'RAG as a tool', 'Embeddings', 'Speech to text'],
    numbers: [
      { big: '10 cents', text: 'a lecture is the cost target' },
      { big: '80 to 97', text: 'right pictures out of 112 after moving to vector search' },
      { big: '8 to 4', text: 'services, after replacing the queue with PostgreSQL' },
    ],
    problems: [
      { problem: 'The agent would not search by itself', solution: 'In the first version it never called the search tool. I changed the prompt, then had code run the first search and left the tool for a second one. In the app the candidates are always given. A tool that must run should not be left to the model.' },
      { problem: 'Paying for answers nobody used', solution: "Of $0.076 on one lecture, only $0.020 paid for answers that were used, because the model's thinking cut the JSON short. Raising the output limit made the summary step cheaper ($0.027 to $0.020) and facts covered rose from 64% to 75%." },
      { problem: 'Most of the output was thinking', solution: 'About 85% of what the drawing step paid for was thinking. I tested each step with medium effort, low effort and none. Low effort plus repair by code brought one lecture from $0.117 to about $0.066.' },
      { problem: 'Search by words found the wrong picture', solution: 'Search by meaning with a vector index raised right picks from 80 to 97 out of 112. A coverage test on 17 lectures then showed which 126 pictures were missing.' },
      { problem: 'Invented words on the screen', solution: 'Code compares every word of a drawing with the lecture and sends the strange ones back to the model.' },
      { problem: 'The AI could invent a time', solution: 'The model may only name a sentence. Code looks up the time, so a timestamp cannot be made up.' },
      { problem: 'A crashed worker lost its job', solution: 'The job queue runs on PostgreSQL with a heartbeat. When a worker dies, another one takes its job over.' },
      { problem: 'A cheaper model that was not cheaper', solution: 'One model scored better than Claude Haiku in a test, but its hosts charged 3 to 5 times the listed price, about $0.40 a lecture. I did not use it. Measure the bill, not the price list.' },
    ],
    drawings: [sabburaAgentLoop],
    page: true,
  },
  {
    slug: 'afaaq',
    name: 'Afaaq',
    kicker: 'co-founder · built and tested, not launched yet',
    what: 'A white-label platform for academies and teachers who teach live one-to-one sessions.',
    goal: 'Let many academies run on one system, each under its own brand, with their data kept strictly apart.',
    role: 'I own the backend, the API contract and the infrastructure. I designed them and built them with AI coding agents under my plans and review.',
    stack: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Bull queues', 'Socket.IO'],
    numbers: [
      { big: '250', text: 'API operations in a contract-first specification' },
      { big: '66 tables', text: 'for the first five product parts' },
      { big: '240', text: 'test files' },
    ],
    problems: [
      { problem: "One academy seeing another's data", solution: 'PostgreSQL row-level security is forced on every tenant table, and every query goes through one door that sets the tenant first. The app role cannot switch the protection off.' },
      { problem: 'Frontend and backend drifting apart', solution: 'The OpenAPI contract is written first and is the source of truth. It generates the frontend client, the validators and the mocks.' },
      { problem: 'Two requests and one seat left', solution: 'A test that sends two requests at once found a deadlock in my first locking approach. A weaker row lock fixed it, and the test now guards it.' },
      { problem: 'A large system that stays understandable', solution: 'A modular monolith with written architecture decisions, so each part can be built and tested on its own.' },
    ],
    drawings: [afaaqTenantIsolation],
    page: true,
  },
];
