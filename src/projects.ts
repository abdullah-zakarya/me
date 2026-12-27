/**
 * The brief for each project: what it is, its goal, my part in it, and the
 * problems I solved. The home page shows the short part; the project's own
 * page shows everything. Only what the code or I can confirm goes in here.
 */
import type { Drawing } from './sketch/types';
import { hijabTelegramToProduct } from './drawings/hijab-telegram-to-product';
import { institutePaymentOutbox } from './drawings/institute-payment-outbox';
import { afaaqTenantIsolation } from './drawings/afaaq-tenant-isolation';
import { afaaqLastSeat } from './drawings/afaaq-last-seat';
import { hijabNeverMissAPost } from './drawings/hijab-never-miss-a-post';
import { sabburaTimesNotInvented } from './drawings/sabbura-times-not-invented';
import { sabburaJobQueue } from './drawings/sabbura-job-queue';
import { instituteLoginRace } from './drawings/institute-login-race';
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
    what: "A wholesale modest-fashion store. Suppliers post photos and Egyptian Arabic text on Telegram, and the system turns each post into a clean English product priced in USD, as a draft for an admin to approve.",
    goal: "Fill the catalogue from Telegram without typing products by hand. Keep a person in control, so nothing the AI writes is public before an admin approves it. Keep the running cost low, on a server with no GPU. Never sell a piece twice.",
    role: 'Everything except the frontend: the API, the AI pipeline, the image worker and the deployment.',
    stack: ['NestJS', 'PostgreSQL', 'pgvector', 'Redis', 'RabbitMQ', 'Node.js', 'Python', 'Docker', 'Nginx'],
    numbers: [
      { big: '5,000+ items', text: 'a month catalogued by the pipeline' },
      { big: 'under $3', text: 'a month in model API cost' },
      { big: '75% less', text: 'database read traffic after caching' },
    ],
    problems: [
      { problem: "Supplier channels went quiet with no error", solution: "The Telegram library can silently stop delivering updates for a channel. A poller now asks every channel once a minute and feeds the same code as live updates, and a check on channel plus message makes a double delivery harmless." },
      { problem: "Photos landing on the wrong product", solution: "Suppliers post in every layout. I wrote clear ownership rules: an album owns its photos, a text may take only the photos right before it, and each photo is recorded as used. The rules are plain functions with their own tests." },
      { problem: "Search that hid the right results", solution: "The first vector search used a similarity cutoff of 0.50, but on production data the right matches scored 0.33 to 0.45. I measured the real scores, lowered the cutoff to 0.30 and merged keyword, typo and meaning search by rank in one SQL query." },
      { problem: "Four tries at one build problem", solution: "The services share TypeScript code that the containers could not find. After relative imports, path aliases and rewriting aliases, I bundled each service into one file with esbuild. Images are now built by GitHub Actions, and the server only downloads them." },
      { problem: 'Thousands of products typed by hand', solution: 'A pipeline of three services on durable RabbitMQ queues reads each supplier post, turns the Arabic text and a photo into an English product with prices, and leaves a draft that an admin only has to review.' },
      { problem: 'An AI provider that fails or slows down', solution: 'The model sits behind one interface, so OpenRouter, Gemini and Claude are interchangeable by a setting. Retries and a circuit breaker keep a failing provider from blocking the queue.' },
      { problem: 'Supplier watermarks on every photo', solution: 'I integrated existing open-source models (Florence-2 and LaMa) into a Python queue worker that finds the watermark and paints it out before the product is uploaded.' },
      { problem: 'Too many database reads', solution: 'Redis cache decorators with invalidation by tag cut read traffic by about 75%. A Redis distributed lock stops scheduled jobs from overlapping.' },
      { problem: 'Two buyers and one item left', solution: 'The order lifecycle is a state machine, and stock changes with a conditional database update, so the last item can be sold only once.' },
      { problem: 'Losing data on a bad deploy', solution: 'GitHub Actions builds and deploys. PostgreSQL is backed up daily and before every deploy, and the backups are verified.' },
    ],
    drawings: [hijabTelegramToProduct, hijabNeverMissAPost],
    page: true,
  },
  {
    slug: 'online-institute-platform',
    name: 'Online institute platform',
    kicker: 'client project · backend and deployment',
    what: "The backend and deployment of an online institute, where students subscribe to programs, are matched with instructors, and get a weekly timetable that maintains itself.",
    goal: "Let an institute run online without spreadsheets. Accept payments that no payment gateway handles, with nothing lost between the approval and the student's access. Keep every timetable correct across time zones without someone checking it daily.",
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
      { problem: "Admins logged out at random", solution: "The logs showed why: one request renewed the login, and 0.4 seconds later a second request arrived with the login it had just replaced. The renewal became a single database step that only one request can win, the version just replaced is still accepted for 10 seconds, and a logout always wins over a renewal." },
      { problem: 'Subscriptions and credits that drift', solution: 'The monthly subscription is a state machine that only a scheduled job can move, and class credits are kept in an append-only ledger.' },
      { problem: 'Changes that break something far away', solution: '1,156 passing tests. The 320 integration tests run against real PostgreSQL and Redis, not mocks.' },
      { problem: 'Shipping without downtime surprises', solution: 'GitHub Actions builds images to GHCR and deploys them to a VPS behind Nginx, with TLS certificates that renew themselves.' },
      { problem: "Live notifications that broke with several servers", solution: "They worked on one server and returned \"not found\" with several, because the Redis adapter was attached to the wrong port. I attached it to the real web server, so messages reach users on any server." },
      { problem: "A different test failing on every run", solution: "The clean-up between test suites was slower than the default limit under load. After the fix, three full runs passed in a row." },
    ],
    drawings: [institutePaymentOutbox, instituteLoginRace],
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
      { big: '8 to 4', text: 'services in the refactor that moved the queue into PostgreSQL' },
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
    drawings: [sabburaAgentLoop, sabburaTimesNotInvented, sabburaJobQueue],
    page: true,
  },
  {
    slug: 'afaaq',
    name: 'Afaaq',
    kicker: 'co-founder · built and tested, not launched yet',
    what: "A white-label platform where academies and independent teachers run their own branded site, staff area and student portal for live one-to-one teaching.",
    goal: "A small academy should not need a developer. It picks a plan, chooses an address, and gets a working site with its own logo, roles, programs and students. Many academies share one system, and none of them can ever see another.",
    role: "Co-founder. I own the backend, the API contract, the infrastructure and CI. It is designed and directed by me, and built with AI agents, test first.",
    stack: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Bull queues', 'Socket.IO'],
    numbers: [
      { big: '250', text: 'API operations in a contract-first specification' },
      { big: '66 tables', text: 'for the first five product parts' },
      { big: '240', text: 'test files' },
    ],
    problems: [
      { problem: "The lock that made it worse", solution: "Fixing a double booking of teacher seats caused deadlocks. The cause was a hidden light lock that saving the idempotency key takes on the same row. A weaker row lock fixed it, and tests now send both requests at once." },
      { problem: "The database says no", solution: "Many academies share one database, so one forgotten filter could leak a customer's data. PostgreSQL row-level security is forced on every tenant table, every query goes through one door that sets the tenant first, and tests prove no academy sees another." },
      { problem: "Two tabs are not a thief", solution: "Refresh tokens change on every use so a stolen copy is noticed, but two tabs refreshing together look the same as a thief. The next token is computed from the current one with a secret key, so a second tab within 30 seconds gets the same answer and nothing readable is stored." },
      { problem: "A thousand students or none", solution: "An import from a spreadsheet is judged first and nothing is written. It then runs as one transaction with its own time limit, and a lock lets one run in at a time, so a crash never leaves half an academy imported." },
      { problem: "The swapped file", solution: "An upload link stays valid after the file is checked, so a checked file could be swapped for a bad one. Raw uploads land under one address and the server writes the cleaned copy under another, which is the only one used." },
      { problem: "Which failures may pass?", solution: "The platform leans on Redis, a captcha service, an email provider and a PDF service. Each has a decided answer for when it is down: security refuses, comfort carries on, and every call is bounded in time." },
      { problem: "Frontend and backend drifting apart", solution: "The OpenAPI contract is written first and is the source of truth for all 250 operations. It generates the frontend client, the validators and the mocks." },
      { problem: "Teaching an agent what not to read", solution: "I direct the AI agents with context maps, small tools and approval stops, and I review every pull request before it merges." },
    ],
    drawings: [afaaqTenantIsolation, afaaqLastSeat],
    page: true,
  },
];
