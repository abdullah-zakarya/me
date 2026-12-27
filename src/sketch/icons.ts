/**
 * Small hand-drawn marks for the skill chips, on a 40 by 40 grid.
 * A skill without its own mark gets its initials in a circle.
 */
import rough from 'roughjs';
import type { Pt, Theme } from './types';

type Rough = ReturnType<typeof rough.svg>;
type Opts = Record<string, unknown>;
type Tools = {
  r: Rough;
  T: Theme;
  /** options for a filled shape in the given colour token */
  f: (token: string) => Opts;
  /** options for a plain ink stroke */
  ink: (w?: number) => Opts;
  /** options for a small solid ink or board fill */
  solid: (color: string) => Opts;
  add: (node: SVGElement) => void;
  text: (t: string, x: number, y: number, size?: number) => void;
};

const NS = 'http://www.w3.org/2000/svg';
const star = (cx: number, cy: number, R: number): Pt[] => {
  const q = R * 0.26;
  return [[cx, cy - R], [cx + q, cy - q], [cx + R, cy], [cx + q, cy + q], [cx, cy + R], [cx - q, cy + q], [cx - R, cy], [cx - q, cy - q]];
};

const ICONS: Record<string, (t: Tools) => void> = {
  RabbitMQ: ({ r, f, solid, add }) => {
    const o: Pt[] = [[-32, 0], [32, 0], [32, 36], [12, 36], [12, 64], [-4, 64], [-4, 36], [-12, 36], [-12, 64], [-32, 64]];
    add(r.polygon(o.map((v): Pt => [20 + v[0] * 0.5, 37 - v[1] * 0.52]), f('--orange')));
    add(r.rectangle(26.5, 25, 6, 6, solid('board')));
  },
  'Node.js': ({ r, f, add, text }) => {
    const p: Pt[] = [];
    for (let a = 0; a < 6; a++) p.push([20 + 17 * Math.sin((a * Math.PI) / 3), 20 - 17 * Math.cos((a * Math.PI) / 3)]);
    add(r.polygon(p, f('--mint')));
    text('JS', 20, 25);
  },
  Python: ({ r, f, solid, add }) => {
    const d = 'M13 4 H24 Q29 4 29 9 V16 Q29 20 25 20 H15 Q11 20 11 24 V27 H8 Q4 27 4 22 V16 Q4 12 9 12 H19 V10 H13 Z';
    add(r.path(d, f('--sky')));
    const y = r.path(d, f('--yellow'));
    y.setAttribute('transform', 'rotate(180 20 20)');
    add(y);
    add(r.circle(16, 8, 2.4, solid('ink')));
    add(r.circle(24, 32, 2.4, solid('ink')));
  },
  LLM: ({ r, f, add }) => {
    add(r.polygon(star(17, 23, 15), f('--yellow')));
    add(r.polygon(star(32, 9, 7), f('--violet')));
  },
  NestJS: ({ r, f, ink, add }) => {
    add(r.polygon([[7, 6], [15, 13], [25, 13], [33, 6], [34, 24], [27, 34], [13, 34], [6, 24]], f('--red')));
    add(r.line(13, 21, 17, 23, ink()));
    add(r.line(27, 21, 23, 23, ink()));
    add(r.linearPath([[17, 28], [20, 30], [23, 28]], ink(1.6)));
  },
  PostgreSQL: ({ r, f, ink, solid, add }) => {
    add(r.path('M14 10 Q2 6 3 20 Q5 28 14 24 Z', f('--sky')));
    add(r.path('M26 10 Q38 6 37 20 Q35 28 26 24 Z', f('--sky')));
    add(r.ellipse(20, 16, 18, 20, f('--sky')));
    add(r.curve([[20, 24], [19, 31], [23, 37], [29, 34]], ink(2.4)));
    add(r.circle(16.5, 14, 2, solid('ink')));
    add(r.circle(23.5, 14, 2, solid('ink')));
  },
  Docker: ({ r, f, ink, solid, add }) => {
    add(r.path('M2 23 H33 Q32 35 19 36 Q7 36 2 23 Z', f('--sky')));
    add(r.curve([[33, 24], [36, 17], [39, 20]], ink(2)));
    for (const v of [[7, 16], [14, 16], [21, 16], [14, 9]]) add(r.rectangle(v[0], v[1], 6, 6, solid('board')));
  },
  Prisma: ({ r, f, ink, add }) => {
    add(r.polygon([[17, 3], [35, 30], [12, 37], [6, 25]], f('--violet')));
    add(r.line(17, 3, 12, 37, ink(1.6)));
  },
  'Row-level security': ({ r, f, ink, solid, add }) => {
    add(r.polygon([[20, 37], [34, 26], [35, 7], [20, 3], [5, 7], [6, 26]], f('--mint')));
    add(r.rectangle(14, 17, 12, 10, solid('board')));
    add(r.curve([[16.5, 17], [16.5, 12], [20, 10], [23.5, 12], [23.5, 17]], ink(1.8)));
  },
  'Multi-tenancy': ({ r, f, add }) => {
    const house = (x: number, y: number, tok: string) =>
      add(r.polygon([[x, y + 14], [x + 14, y + 14], [x + 14, y + 6], [x + 7, y], [x, y + 6]], f(tok)));
    house(3, 20, '--sky');
    house(23, 20, '--yellow');
    house(13, 4, '--pink');
  },
  'Bull queues': ({ r, f, solid, add }) => {
    const p: Pt[] = [];
    for (let k = 0; k < 8; k++) {
      const A = (k / 8) * Math.PI * 2;
      for (const [da, rr] of [[-0.2, 12], [-0.13, 17], [0.13, 17], [0.2, 12]]) p.push([20 + Math.cos(A + da) * rr, 20 + Math.sin(A + da) * rr]);
    }
    add(r.polygon(p, f('--yellow')));
    add(r.circle(20, 20, 10, solid('board')));
  },
  'Scheduled jobs': ({ r, T, ink, solid, add }) => {
    add(r.circle(20, 20, 32, { ...solid('board'), strokeWidth: 2 }));
    add(r.line(20, 20, 20, 9, ink(2.4)));
    add(r.line(20, 20, 28, 24, { ...ink(2.4), stroke: T.red }));
  },
  'Transactional outbox': ({ r, f, ink, add }) => {
    add(r.polygon([[4, 22], [36, 22], [33, 36], [7, 36]], f('--mint')));
    add(r.line(20, 26, 20, 5, ink(2.4)));
    add(r.linearPath([[13, 11], [20, 4], [27, 11]], ink(2.4)));
  },
  Idempotency: ({ r, ink, add, text }) => {
    add(r.linearPath([[4, 9], [16, 9], [22, 20]], ink(2.2)));
    add(r.linearPath([[4, 31], [16, 31], [22, 20]], ink(2.2)));
    add(r.line(22, 20, 27, 20, ink(2.2)));
    text('×1', 33, 25, 15);
  },
  'Socket.IO': ({ r, f, add }) => {
    add(r.circle(20, 20, 34, f('--sky')));
    add(r.polygon([[23, 5], [11, 22], [19, 22], [16, 35], [29, 17], [21, 17]], f('--yellow')));
  },
  'Speech to text': ({ r, f, ink, add }) => {
    add(r.rectangle(14, 3, 12, 20, { ...f('--pink') }));
    add(r.curve([[9, 17], [10, 26], [20, 29], [30, 26], [31, 17]], ink(2)));
    add(r.line(20, 29, 20, 36, ink(2)));
    add(r.line(13, 36, 27, 36, ink(2)));
  },
  Embeddings: ({ r, f, ink, add }) => {
    const pts: [number, number, string][] = [[8, 9, '--sky'], [30, 7, '--sky'], [20, 21, '--yellow'], [7, 31, '--pink'], [32, 30, '--pink']];
    for (const [a, b] of [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1]]) add(r.line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], ink(1.4)));
    for (const [x, y, tok] of pts) add(r.circle(x, y, 9, f(tok)));
  },
  'AI coding agents': ({ r, T, f, ink, solid, add }) => {
    add(r.rectangle(6, 12, 28, 22, f('--yellow')));
    add(r.circle(14, 22, 5, solid('ink')));
    add(r.circle(26, 22, 5, solid('ink')));
    add(r.line(20, 12, 20, 5, ink(2)));
    add(r.circle(20, 4, 4, { ...solid('ink'), fill: T.red }));
    add(r.line(15, 29, 25, 29, ink(1.6)));
  },
  Testing: ({ r, T, ink, solid, add }) => {
    add(r.rectangle(5, 5, 30, 30, { ...solid('board'), strokeWidth: 2 }));
    add(r.linearPath([[10, 21], [17, 29], [31, 9]], { ...ink(3.4), stroke: T.green }));
  },
  'Specs and ADRs': ({ r, ink, solid, add }) => {
    add(r.polygon([[8, 3], [26, 3], [33, 10], [33, 37], [8, 37]], { ...solid('board'), strokeWidth: 2 }));
    add(r.linearPath([[26, 3], [26, 10], [33, 10]], ink(1.6)));
    for (const y of [17, 23, 29]) add(r.line(13, y, y === 29 ? 22 : 28, y, ink(1.6)));
  },
  'ReAct agents': ({ r, T, f, ink, add }) => {
    add(r.arc(20, 20, 30, 30, -0.4, Math.PI * 1.45, false, { ...ink(2.6), stroke: T.blue }));
    add(r.linearPath([[26, 2], [34, 6], [29, 14]], { ...ink(2.6), stroke: T.blue }));
    add(r.polygon(star(20, 20, 8), f('--yellow')));
  },
  'RAG as a tool': ({ r, f, ink, solid, add }) => {
    add(r.circle(16, 16, 24, { ...solid('board'), strokeWidth: 2.2 }));
    add(r.line(25, 25, 36, 36, ink(4)));
    add(r.rectangle(9, 11, 6, 6, f('--sky')));
    add(r.rectangle(17, 15, 6, 6, f('--pink')));
  },
  'Tool calling': ({ r, f, ink, add }) => {
    add(r.line(9, 33, 24, 16, ink(4.5)));
    add(r.path('M22 4 A10 10 0 1 0 36 18 L29 17 L25 11 Z', f('--yellow')));
  },
  TypeScript: ({ r, f, add, text }) => {
    add(r.rectangle(4, 4, 32, 32, f('--sky')));
    text('TS', 21, 30, 17);
  },
  JavaScript: ({ r, f, add, text }) => {
    add(r.rectangle(4, 4, 32, 32, f('--yellow')));
    text('JS', 21, 30, 17);
  },
  SQL: ({ r, solid, add, text }) => {
    add(r.ellipse(20, 9, 30, 10, { ...solid('board'), strokeWidth: 2 }));
    add(r.path('M5 9 L5 31 Q20 39 35 31 L35 9', { ...solid('board'), strokeWidth: 2 }));
    text('SQL', 20, 29, 12);
  },
  'Row locks': ({ r, f, ink, solid, add }) => {
    add(r.path('M11 18 L11 12 Q20 0 29 12 L29 18', ink(3.2)));
    add(r.rectangle(6, 18, 28, 19, f('--yellow')));
    add(r.circle(20, 27, 6, solid('ink')));
  },
  'Rate limits': ({ r, T, ink, solid, add }) => {
    add(r.arc(20, 26, 34, 34, Math.PI, Math.PI * 2, false, { ...solid('board'), strokeWidth: 2.2 }));
    add(r.line(3, 26, 37, 26, ink(2.2)));
    add(r.line(20, 26, 30, 13, { ...ink(3), stroke: T.red }));
  },
  'Structured output': ({ r, solid, add, text }) => {
    add(r.rectangle(4, 6, 32, 28, { ...solid('board'), strokeWidth: 2 }));
    text('{ }', 20, 27, 20);
  },
  Redis: ({ r, f, add }) => {
    for (const y of [26, 17, 8]) add(r.polygon([[20, y - 6], [36, y], [20, y + 7], [4, y]], f('--red')));
  },
  Nginx: ({ r, f, add, text }) => {
    const p: Pt[] = [];
    for (let a = 0; a < 6; a++) p.push([20 + 17 * Math.sin((a * Math.PI) / 3), 20 - 17 * Math.cos((a * Math.PI) / 3)]);
    add(r.polygon(p, f('--mint')));
    text('N', 20, 26, 18);
  },
  'GitHub Actions': ({ r, f, add }) => {
    add(r.circle(20, 20, 34, f('--sky')));
    add(r.polygon([[15, 11], [15, 29], [30, 20]], f('--yellow')));
  },
  FastAPI: ({ r, f, add }) => {
    add(r.circle(20, 20, 34, f('--mint')));
    add(r.polygon([[23, 5], [11, 22], [19, 22], [16, 35], [29, 17], [21, 17]], f('--yellow')));
  },
  pgvector: ({ r, T, f, ink, add }) => {
    add(r.line(6, 34, 31, 9, { ...ink(2.6), stroke: T.blue }));
    add(r.linearPath([[21, 8], [32, 8], [32, 19]], { ...ink(2.6), stroke: T.blue }));
    add(r.circle(6, 34, 8, f('--sky')));
    add(r.circle(30, 31, 6, f('--pink')));
    add(r.circle(11, 13, 6, f('--yellow')));
  },
  'Pull requests': ({ r, T, ink, solid, add }) => {
    add(r.circle(16, 16, 22, { ...solid('board'), strokeWidth: 2.2 }));
    add(r.line(24, 24, 35, 36, ink(4)));
    add(r.linearPath([[11, 16], [15, 20], [22, 11]], { ...ink(2.2), stroke: T.green }));
  },
};

/* ---------- marks for the skills that have no chip in a drawing ---------- */
type Mark = (t: Tools) => void;
const board = (t: Tools, w = 2) => ({ ...t.solid('board'), strokeWidth: w });
/** a sheet of paper with a few lines, and an optional word on it */
const paper = (token: string | null, word?: string): Mark => (t) => {
  t.add(t.r.rectangle(8, 3, 24, 34, token ? t.f(token) : board(t)));
  if (word) t.text(word, 20, 25, word.length > 2 ? 10 : 14);
  else for (const y of [11, 18, 25]) t.add(t.r.line(13, y, 27, y, t.ink(1.6)));
};
/** a word on a coloured tile */
const tile = (token: string, word: string, size = 14): Mark => (t) => {
  t.add(t.r.rectangle(4, 6, 32, 28, t.f(token)));
  t.text(word, 20, 26, size);
};
const key: Mark = (t) => {
  t.add(t.r.circle(12, 20, 15, t.f('--yellow')));
  t.add(t.r.linearPath([[19, 20], [37, 20], [37, 27]], t.ink(3)));
  t.add(t.r.line(30, 20, 30, 26, t.ink(3)));
};
const envelope: Mark = (t) => {
  t.add(t.r.rectangle(4, 9, 32, 23, board(t)));
  t.add(t.r.linearPath([[4, 10], [20, 23], [36, 10]], t.ink(2)));
};
const cloud = (token: string): Mark => (t) => {
  t.add(t.r.path('M9 31 Q1 30 3 22 Q4 16 11 17 Q13 7 23 9 Q31 10 31 18 Q39 19 37 26 Q36 31 29 31 Z', t.f(token)));
};
const arrow = (t: Tools, a: [number, number], b: [number, number], w = 2.4, col?: string) => {
  const o = col ? { ...t.ink(w), stroke: col } : t.ink(w);
  t.add(t.r.line(a[0], a[1], b[0], b[1], o));
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (const d of [2.6, -2.6]) t.add(t.r.line(b[0], b[1], b[0] - 7 * Math.cos(ang + d / 5.2), b[1] - 7 * Math.sin(ang + d / 5.2), o));
};
const boxes = (t: Tools, at: [number, number][], tokens: string[], size = 10) =>
  at.forEach((v, i) => t.add(t.r.rectangle(v[0], v[1], size, size, t.f(tokens[i % tokens.length]))));

const star8 = (cx: number, cy: number, r: number): [number, number][] => {
  const q = r * 0.3;
  return [[cx, cy - r], [cx + q, cy - q], [cx + r, cy], [cx + q, cy + q], [cx, cy + r], [cx - q, cy + q], [cx - r, cy], [cx - q, cy - q]];
};

const MORE: Record<string, Mark> = {
  'Bash scripting': (t) => {
    t.add(t.r.rectangle(3, 6, 34, 28, t.solid('ink')));
    t.add(t.r.linearPath([[9, 14], [16, 20], [9, 26]], { ...t.ink(2.6), stroke: t.T.board }));
    t.add(t.r.line(19, 27, 29, 27, { ...t.ink(2.6), stroke: t.T.board }));
  },
  'REST API design': (t) => {
    t.add(t.r.rectangle(3, 13, 12, 14, t.f('--sky')));
    t.add(t.r.rectangle(25, 13, 12, 14, t.f('--mint')));
    arrow(t, [16, 17], [24, 17], 2);
    arrow(t, [24, 24], [16, 24], 2);
  },
  'OpenAPI / Swagger': paper('--mint', '{ }'),
  'Contract-first API with generated clients': (t) => {
    paper(null)(t);
    t.add(t.r.circle(26, 29, 11, t.f('--red')));
  },
  'Server-Sent Events': (t) => {
    t.add(t.r.rectangle(3, 12, 11, 16, t.f('--sky')));
    for (const y of [13, 20, 27]) arrow(t, [16, y], [36, y], 1.8);
  },
  'State machines for business rules': (t) => {
    t.add(t.r.circle(9, 12, 12, t.f('--yellow')));
    t.add(t.r.circle(31, 12, 12, t.f('--sky')));
    t.add(t.r.circle(20, 31, 12, t.f('--mint')));
    arrow(t, [15, 12], [25, 12], 1.8); arrow(t, [29, 18], [24, 26], 1.8); arrow(t, [15, 27], [11, 19], 1.8);
  },
  'Modular monolith architecture': (t) => {
    t.add(t.r.rectangle(3, 3, 34, 34, board(t, 2.4)));
    boxes(t, [[7, 7], [22, 7], [7, 22], [22, 22]], ['--sky', '--yellow', '--pink', '--mint'], 11);
  },
  'Express.js': tile('--mint', 'ex', 17),
  Webhooks: (t) => {
    t.add(t.r.path('M12 4 Q26 4 26 16 Q26 27 14 27', t.ink(3)));
    t.add(t.r.circle(11, 28, 8, t.f('--pink')));
    arrow(t, [22, 34], [37, 34], 2.2);
  },
  'SQLAlchemy and Alembic': (t) => {
    t.add(t.r.path('M14 3 L26 3 L23 16 L35 33 Q20 39 5 33 L17 16 Z', t.f('--red')));
  },
  'Database migrations in production': (t) => {
    t.add(t.r.ellipse(11, 12, 16, 7, board(t)));
    t.add(t.r.path('M3 12 L3 28 Q11 33 19 28 L19 12', board(t)));
    arrow(t, [22, 20], [37, 20], 2.6, t.T.green);
    t.text('v2', 30, 14, 11);
  },
  'Query tuning and indexing': (t) => {
    for (const [i, y] of [10, 18, 26, 34].entries()) t.add(t.r.line(6, y, i === 1 ? 34 : 24, y, t.ink(i === 1 ? 3 : 1.6)));
    t.add(t.r.polygon([[30, 4], [22, 15], [28, 15], [25, 24], [35, 11], [29, 11]], t.f('--yellow')));
  },
  MongoDB: (t) => {
    t.add(t.r.path('M20 2 Q32 14 20 33 Q8 14 20 2 Z', t.f('--mint')));
    t.add(t.r.line(20, 8, 20, 39, t.ink(2)));
  },
  'PostgreSQL as a job queue': (t) => {
    t.add(t.r.ellipse(20, 8, 30, 9, t.f('--sky')));
    t.add(t.r.path('M5 8 L5 31 Q20 39 35 31 L35 8', board(t)));
    boxes(t, [[9, 19], [17, 21], [25, 19]], ['--yellow'], 7);
  },
  'Event-driven design': (t) => {
    t.add(t.r.polygon([[22, 2], [8, 22], [18, 22], [14, 38], [32, 15], [21, 15]], t.f('--yellow')));
  },
  'Prompt engineering': (t) => {
    t.add(t.r.path('M4 6 H36 V27 H18 L10 35 V27 H4 Z', board(t)));
    for (const y of [13, 20]) t.add(t.r.line(10, y, y === 13 ? 30 : 23, y, t.ink(1.8)));
  },
  'Multimodal prompts (image and text)': (t) => {
    t.add(t.r.rectangle(3, 5, 21, 19, t.f('--sky')));
    t.add(t.r.linearPath([[5, 22], [11, 13], [15, 18], [19, 11], [23, 22]], t.ink(1.8)));
    for (const y of [29, 35]) t.add(t.r.line(14, y, y === 29 ? 37 : 30, y, t.ink(2)));
  },
  'Hybrid search (keyword and vector)': (t) => {
    t.add(t.r.circle(15, 15, 22, board(t, 2.2)));
    t.add(t.r.line(23, 23, 36, 36, t.ink(4)));
    t.text('a', 11, 20, 13);
    t.add(t.r.circle(20, 13, 5, t.f('--pink')));
  },
  'Topic chunking with embeddings': (t) => {
    t.add(t.r.rectangle(8, 2, 24, 9, t.f('--yellow')));
    t.add(t.r.rectangle(8, 15, 24, 9, t.f('--sky')));
    t.add(t.r.rectangle(8, 28, 24, 9, t.f('--pink')));
  },
  'LLM evaluation and LLM-as-judge': (t) => {
    t.add(t.r.line(20, 5, 20, 34, t.ink(2.4)));
    t.add(t.r.line(6, 10, 34, 10, t.ink(2.4)));
    t.add(t.r.path('M1 22 Q6 30 12 22 Z', t.f('--yellow')));
    t.add(t.r.path('M28 22 Q34 30 39 22 Z', t.f('--sky')));
    t.add(t.r.line(13, 35, 27, 35, t.ink(3)));
  },
  'Cost and token tracking per call': (t) => {
    t.add(t.r.circle(20, 20, 32, t.f('--yellow')));
    t.text('$', 20, 27, 22);
  },
  'Model gateway across providers': (t) => {
    t.add(t.r.rectangle(15, 13, 10, 14, t.f('--violet')));
    arrow(t, [3, 20], [14, 20], 2.2);
    for (const y of [7, 20, 33]) arrow(t, [26, 20], [37, y], 1.8);
  },
  'Checking model claims against the source': (t) => {
    paper(null)(t);
    t.add(t.r.linearPath([[18, 27], [24, 34], [37, 17]], { ...t.ink(3.4), stroke: t.T.green }));
  },
  'Text to speech': (t) => {
    t.add(t.r.polygon([[4, 15], [12, 15], [21, 7], [21, 33], [12, 25], [4, 25]], t.f('--sky')));
    t.add(t.r.arc(22, 20, 14, 16, -1, 1, false, t.ink(2.2)));
    t.add(t.r.arc(22, 20, 28, 28, -0.9, 0.9, false, t.ink(2.2)));
  },
  'Running local models on CPU': (t) => {
    t.add(t.r.rectangle(10, 10, 20, 20, t.f('--mint')));
    for (const v of [15, 20, 25]) {
      t.add(t.r.line(v, 3, v, 10, t.ink(2))); t.add(t.r.line(v, 30, v, 37, t.ink(2)));
      t.add(t.r.line(3, v, 10, v, t.ink(2))); t.add(t.r.line(30, v, 37, v, t.ink(2)));
    }
  },
  'Circuit breaker and retries around LLM calls': (t) => {
    t.add(t.r.line(2, 26, 13, 26, t.ink(2.6)));
    t.add(t.r.line(13, 26, 27, 11, { ...t.ink(3), stroke: t.T.red }));
    t.add(t.r.line(28, 26, 38, 26, t.ink(2.6)));
    t.add(t.r.circle(13, 26, 5, t.solid('ink')));
    t.add(t.r.circle(28, 26, 5, t.solid('ink')));
  },
  'Classic RAG pipeline': (t) => {
    t.add(t.r.rectangle(2, 8, 13, 17, board(t)));
    t.add(t.r.rectangle(6, 14, 13, 17, t.f('--yellow')));
    arrow(t, [21, 22], [29, 22], 2);
    t.add(t.r.polygon([[34, 14], [36, 20], [40, 22], [36, 24], [34, 30], [32, 24], [28, 22], [32, 20]], t.f('--violet')));
  },
  Reranking: (t) => {
    for (const [i, w] of [26, 18, 11].entries()) t.add(t.r.rectangle(4, 5 + i * 11, w, 7, t.f(['--mint', '--yellow', '--pink'][i])));
    arrow(t, [35, 34], [35, 6], 2.2);
  },
  LangChain: (t) => {
    t.add(t.r.ellipse(13, 20, 20, 12, { ...t.ink(3.2), stroke: t.T.green }));
    t.add(t.r.ellipse(27, 20, 20, 12, t.ink(3.2)));
  },
  'Ollama or other local LLM servers': (t) => {
    t.add(t.r.rectangle(5, 5, 30, 12, t.f('--sky')));
    t.add(t.r.rectangle(5, 22, 30, 12, t.f('--sky')));
    t.add(t.r.circle(11, 11, 4, t.solid('ink')));
    t.add(t.r.circle(11, 28, 4, t.solid('ink')));
  },
  'Vector databases (Pinecone, Qdrant, Chroma)': (t) => {
    t.add(t.r.ellipse(20, 8, 30, 9, board(t)));
    t.add(t.r.path('M5 8 L5 31 Q20 39 35 31 L35 8', board(t)));
    for (const [i, v] of [[12, 21], [20, 26], [27, 19]].entries()) t.add(t.r.circle(v[0], v[1], 6, t.f(['--pink', '--sky', '--yellow'][i])));
  },
  'JWT with refresh rotation': (t) => {
    key(t);
    t.add(t.r.arc(12, 20, 26, 26, 0.6, 4.6, false, { ...t.ink(2), stroke: t.T.blue }));
  },
  'Role-based access control': (t) => {
    t.add(t.r.circle(13, 11, 11, t.f('--sky')));
    t.add(t.r.path('M3 33 Q13 14 23 33 Z', t.f('--sky')));
    t.add(t.r.rectangle(23, 16, 15, 11, t.f('--yellow')));
    t.add(t.r.line(26, 22, 35, 22, t.ink(1.6)));
  },
  'Google OAuth login': (t) => {
    t.add(t.r.arc(20, 20, 30, 30, 0.3, Math.PI * 1.75, false, { ...t.ink(4), stroke: t.T.blue }));
    t.add(t.r.line(20, 20, 35, 20, { ...t.ink(4), stroke: t.T.red }));
  },
  'Audit logging': (t) => {
    paper(null)(t);
    t.add(t.r.circle(27, 28, 13, board(t)));
    t.add(t.r.linearPath([[27, 23], [27, 28], [31, 30]], t.ink(2)));
  },
  'Secrets management': key,
  'OWASP top 10 knowledge': (t) => {
    t.add(t.r.path('M20 3 L35 8 Q36 27 20 37 Q4 27 5 8 Z', t.f('--mint')));
    t.text('10', 20, 26, 15);
  },
  'Two-factor authentication': (t) => {
    t.add(t.r.rectangle(10, 2, 20, 36, board(t, 2.2)));
    t.text('••••', 20, 20, 12);
    t.add(t.r.line(16, 32, 24, 32, t.ink(2)));
  },
  "TLS with Let's Encrypt": (t) => {
    t.add(t.r.path('M12 18 L12 12 Q20 1 28 12 L28 18', { ...t.ink(3.2), stroke: t.T.green }));
    t.add(t.r.rectangle(7, 18, 26, 18, t.f('--mint')));
    t.add(t.r.circle(20, 27, 6, t.solid('ink')));
  },
  'Linux VPS administration': (t) => {
    t.add(t.r.rectangle(4, 4, 32, 9, t.f('--yellow')));
    t.add(t.r.rectangle(4, 16, 32, 9, t.f('--yellow')));
    t.add(t.r.rectangle(4, 28, 32, 9, t.f('--yellow')));
    for (const y of [8, 20, 32]) t.add(t.r.circle(10, y, 4, t.solid('ink')));
  },
  'PostgreSQL backups and restore': (t) => {
    t.add(t.r.ellipse(20, 9, 26, 9, t.f('--sky')));
    t.add(t.r.path('M7 9 L7 30 Q20 37 33 30 L33 9', board(t)));
    t.add(t.r.arc(20, 22, 15, 15, 0.4, 5.2, false, { ...t.ink(2.4), stroke: t.T.green }));
  },
  'Storage migration (Cloudinary to disk)': (t) => {
    cloud('--sky')(t);
    arrow(t, [20, 22], [20, 38], 2.8);
  },
  'Error tracking with Sentry': (t) => {
    t.add(t.r.polygon([[20, 3], [38, 35], [2, 35]], t.f('--yellow')));
    t.add(t.r.line(20, 14, 20, 25, t.ink(3)));
    t.add(t.r.circle(20, 30, 4, t.solid('ink')));
  },
  'Object storage through the S3 API (R2)': (t) => {
    t.add(t.r.path('M5 8 H35 L31 36 H9 Z', t.f('--orange')));
    t.add(t.r.line(5, 8, 35, 8, t.ink(3)));
  },
  'Email delivery (SES, SMTP)': envelope,
  'Load testing (k6, Artillery)': (t) => {
    for (const [i, h] of [8, 15, 23, 31].entries()) t.add(t.r.rectangle(4 + i * 9, 36 - h, 6, h, t.f(['--mint', '--yellow', '--orange', '--red'][i])));
  },
  'Strict type checking and linting in CI': (t) => {
    t.add(t.r.rectangle(4, 4, 32, 32, board(t)));
    t.text('T', 14, 28, 20);
    t.add(t.r.linearPath([[21, 24], [26, 30], [35, 16]], { ...t.ink(3), stroke: t.T.green }));
  },
  'Telegram API (MTProto)': (t) => {
    t.add(t.r.polygon([[3, 19], [37, 4], [30, 35], [19, 27], [13, 34], [13, 24]], t.f('--sky')));
    t.add(t.r.line(13, 24, 31, 10, t.ink(1.8)));
  },
  'PDF generation with headless Chromium': paper('--pink', 'PDF'),
  'Video and audio processing (ffmpeg)': (t) => {
    t.add(t.r.rectangle(3, 7, 34, 26, board(t, 2.2)));
    t.add(t.r.polygon([[15, 12], [28, 20], [15, 28]], t.f('--red')));
  },
  'Image processing (WebP conversion)': (t) => {
    t.add(t.r.rectangle(3, 6, 34, 28, t.f('--sky')));
    t.add(t.r.linearPath([[5, 31], [14, 18], [21, 26], [27, 15], [35, 31]], t.ink(2.2)));
    t.add(t.r.circle(11, 13, 6, t.f('--yellow')));
  },
  Cloudinary: cloud('--sky'),
  'UML and architecture diagrams': (t) => {
    t.add(t.r.rectangle(13, 3, 14, 10, t.f('--yellow')));
    t.add(t.r.rectangle(2, 26, 14, 10, t.f('--sky')));
    t.add(t.r.rectangle(24, 26, 14, 10, t.f('--pink')));
    t.add(t.r.linearPath([[9, 26], [9, 19], [31, 19], [31, 26]], t.ink(1.8)));
    t.add(t.r.line(20, 13, 20, 19, t.ink(1.8)));
  },
  'Technical documentation and handoffs': (t) => {
    t.add(t.r.path('M20 9 Q11 3 3 7 V33 Q11 29 20 35 Q29 29 37 33 V7 Q29 3 20 9 Z', board(t, 2.2)));
    t.add(t.r.line(20, 9, 20, 35, t.ink(2)));
  },
  'System design': (t) => {
    t.add(t.r.rectangle(3, 4, 12, 10, t.f('--sky')));
    t.add(t.r.rectangle(25, 4, 12, 10, t.f('--yellow')));
    t.add(t.r.ellipse(20, 31, 20, 10, t.f('--mint')));
    arrow(t, [15, 9], [24, 9], 1.8); arrow(t, [10, 15], [16, 25], 1.8); arrow(t, [30, 15], [24, 25], 1.8);
  },
  'Data structures and algorithms (LeetCode)': (t) => {
    for (const v of [[20, 7], [10, 21], [30, 21], [5, 34], [16, 34]]) t.add(t.r.circle(v[0], v[1], 8, t.f('--yellow')));
    for (const l of [[20, 7, 10, 21], [20, 7, 30, 21], [10, 21, 5, 34], [10, 21, 16, 34]]) t.add(t.r.line(l[0], l[1] + 4, l[2], l[3] - 4, t.ink(1.6)));
  },
  'Agile / Scrum': (t) => {
    t.add(t.r.arc(20, 20, 28, 28, 0.5, 5.4, false, { ...t.ink(3), stroke: t.T.blue }));
    t.add(t.r.linearPath([[24, 3], [33, 9], [26, 17]], { ...t.ink(3), stroke: t.T.blue }));
  },
  'Working directly with clients': (t) => {
    t.add(t.r.circle(11, 12, 11, t.f('--sky')));
    t.add(t.r.path('M2 34 Q11 16 20 34 Z', t.f('--sky')));
    t.add(t.r.circle(29, 12, 11, t.f('--pink')));
    t.add(t.r.path('M20 34 Q29 16 38 34 Z', t.f('--pink')));
  },
};
Object.assign(MORE, {
  'Ports and adapters': (t) => {
    t.add(t.r.polygon([[20, 5], [33, 12], [33, 28], [20, 35], [7, 28], [7, 12]], t.f('--sky')));
    for (const v of [[7, 20, 0, 20], [33, 20, 40, 20], [20, 5, 20, 0], [20, 35, 20, 40]]) t.add(t.r.line(v[0], v[1], v[2], v[3], t.ink(3)));
  },
  'Unit of Work and Repository patterns': (t) => {
    t.add(t.r.rectangle(4, 6, 32, 28, { ...board(t, 2.2), strokeLineDash: [5, 4] }));
    boxes(t, [[9, 15], [22, 15]], ['--yellow', '--mint'], 9);
  },
  'Failure design: what stops and what carries on': (t) => {
    t.add(t.r.line(3, 20, 17, 20, t.ink(2.4)));
    arrow(t, [17, 20], [36, 8], 2.4, t.T.green);
    t.add(t.r.line(17, 20, 31, 31, { ...t.ink(2.4), stroke: t.T.red }));
    t.add(t.r.line(27, 26, 35, 36, { ...t.ink(3), stroke: t.T.red }));
    t.add(t.r.line(35, 26, 27, 36, { ...t.ink(3), stroke: t.T.red }));
  },
  'Design patterns: State, Strategy, Factory, Registry, Builder': (t) => {
    t.add(t.r.path('M4 4 H17 V10 Q23 6 23 13 Q23 20 17 16 V22 H4 Z', t.f('--yellow')));
    t.add(t.r.rectangle(21, 22, 15, 14, t.f('--sky')));
  },
  'Custom TypeScript decorators': tile('--sky', '@', 18),
  'Fallback chain for an outside service': (t) => {
    for (const [i, x] of [3, 16, 29].entries()) t.add(t.r.circle(x + 4, 20, 9, t.f(['--mint', '--yellow', '--pink'][i])));
    arrow(t, [12, 20], [15, 20], 1.8); arrow(t, [25, 20], [28, 20], 1.8);
  },
  'Polling fallback': (t) => {
    t.add(t.r.arc(20, 20, 28, 28, 0.5, 5.4, false, t.ink(2.6)));
    t.add(t.r.linearPath([[24, 3], [33, 9], [26, 17]], t.ink(2.6)));
    t.add(t.r.circle(20, 20, 7, t.f('--yellow')));
  },
  'Monorepo with pnpm and Turborepo': (t) => {
    boxes(t, [[4, 4], [15, 4], [26, 4], [4, 15], [26, 15], [4, 26], [15, 26], [26, 26]], ['--yellow', '--orange'], 9);
  },
  Deadlocks: (t) => {
    t.add(t.r.arc(20, 20, 28, 28, 0.2, 2.6, false, { ...t.ink(3), stroke: t.T.red }));
    t.add(t.r.arc(20, 20, 28, 28, 3.4, 5.8, false, { ...t.ink(3), stroke: t.T.red }));
    t.add(t.r.rectangle(14, 15, 12, 10, t.f('--yellow')));
  },
  'Optimistic locking with versions': tile('--mint', 'v1→v2', 11),
  'Partial unique indexes, composite keys and checks': (t) => {
    for (const y of [9, 18, 27]) t.add(t.r.line(4, y, 26, y, t.ink(1.8)));
    t.add(t.r.line(4, 36, 26, 36, t.ink(1.8)));
    t.add(t.r.circle(32, 13, 11, t.f('--yellow')));
    t.text('1', 32, 18, 12);
  },
  'Table partitioning': (t) => {
    t.add(t.r.rectangle(4, 5, 32, 30, board(t, 2.2)));
    t.add(t.r.line(15, 5, 15, 35, t.ink(2))); t.add(t.r.line(26, 5, 26, 35, t.ink(2)));
    t.add(t.r.rectangle(5, 6, 9, 28, t.f('--sky')));
  },
  'Trigram and full-text search': (t) => {
    t.add(t.r.circle(15, 15, 22, board(t, 2.2)));
    t.add(t.r.line(23, 23, 36, 36, t.ink(4)));
    t.text('abc', 15, 19, 10);
  },
  'Least-privilege database roles': (t) => {
    t.add(t.r.circle(11, 12, 11, t.f('--sky')));
    t.add(t.r.path('M2 34 Q11 16 20 34 Z', t.f('--sky')));
    t.add(t.r.circle(29, 20, 12, board(t, 2.2)));
    t.add(t.r.line(23, 20, 35, 20, { ...t.ink(3), stroke: t.T.red }));
  },
  'Redis cache with tag invalidation': (t) => {
    t.add(t.r.path('M4 8 H22 L36 20 L22 32 H4 Z', t.f('--red')));
    t.add(t.r.circle(11, 20, 5, t.solid('board')));
  },
  'Agent guards for cost and retries': (t) => {
    t.add(t.r.path('M20 3 L35 8 Q36 27 20 37 Q4 27 5 8 Z', t.f('--yellow')));
    t.text('$', 20, 27, 18);
  },
  'Measuring and calibrating vector search': (t) => {
    t.add(t.r.linearPath([[4, 4], [4, 36], [37, 36]], t.ink(2.2)));
    for (const [i, v] of [[10, 29], [16, 24], [22, 20], [28, 12], [33, 9]].entries()) t.add(t.r.circle(v[0], v[1], 5, t.f(i < 2 ? '--pink' : '--mint')));
    t.add(t.r.line(4, 22, 37, 22, { ...t.ink(1.6), stroke: t.T.red, strokeLineDash: [4, 3] }));
  },
  'Choosing models by quality and price': (t) => {
    t.add(t.r.line(20, 5, 20, 34, t.ink(2.4)));
    t.add(t.r.line(6, 12, 34, 8, t.ink(2.4)));
    t.add(t.r.circle(7, 22, 11, t.f('--yellow')));
    t.add(t.r.polygon(star8(33, 19, 7), t.f('--violet')));
    t.add(t.r.line(13, 35, 27, 35, t.ink(3)));
  },
  'Prompt caching': (t) => {
    t.add(t.r.path('M4 5 H30 V22 H15 L9 28 V22 H4 Z', board(t)));
    t.add(t.r.polygon([[30, 17], [23, 29], [29, 29], [26, 38], [36, 25], [30, 25]], t.f('--yellow')));
  },
  'Content-hash caching of results': (t) => {
    t.text('#', 13, 29, 26);
    t.add(t.r.rectangle(23, 14, 14, 20, t.f('--mint')));
  },
  'Human approval of AI output': (t) => {
    t.add(t.r.circle(12, 11, 11, t.f('--sky')));
    t.add(t.r.path('M3 34 Q12 15 21 34 Z', t.f('--sky')));
    t.add(t.r.linearPath([[22, 22], [28, 30], [38, 12]], { ...t.ink(3.4), stroke: t.T.green }));
  },
  'Deterministic SVG animation from data': (t) => {
    t.add(t.r.rectangle(3, 7, 34, 26, board(t, 2.2)));
    t.add(t.r.curve([[7, 26], [14, 12], [22, 26], [33, 13]], { ...t.ink(2.4), stroke: t.T.blue }));
    t.add(t.r.circle(33, 13, 6, t.f('--yellow')));
  },
  'Context engineering: what an agent reads and what it must not': (t) => {
    t.add(t.r.rectangle(3, 6, 15, 20, t.f('--mint')));
    t.add(t.r.rectangle(22, 14, 15, 20, board(t)));
    t.add(t.r.line(22, 14, 37, 34, { ...t.ink(2.6), stroke: t.T.red }));
    t.add(t.r.linearPath([[6, 16], [10, 21], [16, 11]], t.ink(2.2)));
  },
  'Writing custom agent skills': (t) => {
    paper(null)(t);
    t.add(t.r.polygon(star8(28, 28, 9), t.f('--yellow')));
  },
  'Review of agent code by a second model': (t) => {
    t.add(t.r.polygon(star8(11, 13, 9), t.f('--yellow')));
    t.add(t.r.polygon(star8(29, 13, 9), t.f('--violet')));
    t.add(t.r.linearPath([[11, 30], [18, 36], [30, 24]], { ...t.ink(3), stroke: t.T.green }));
  },
  'Encryption with key versions, HMAC and hashed tokens': (t) => {
    key(t);
    t.text('v2', 30, 12, 11);
  },
  'Webhook signature checks': (t) => {
    t.add(t.r.curve([[4, 24], [9, 10], [14, 26], [19, 14], [24, 26], [30, 20]], t.ink(2.2)));
    t.add(t.r.linearPath([[22, 32], [27, 37], [37, 26]], { ...t.ink(3), stroke: t.T.green }));
  },
  'Safe file uploads': (t) => {
    t.add(t.r.path('M20 3 L35 8 Q36 27 20 37 Q4 27 5 8 Z', t.f('--mint')));
    arrow(t, [20, 29], [20, 11], 2.8);
  },
  'Spreadsheet formula injection defence': (t) => {
    t.add(t.r.rectangle(3, 6, 34, 28, board(t, 2)));
    t.add(t.r.line(3, 15, 37, 15, t.ink(1.4))); t.add(t.r.line(3, 24, 37, 24, t.ink(1.4))); t.add(t.r.line(20, 6, 20, 34, t.ink(1.4)));
    t.text('=', 11, 23, 13);
    t.add(t.r.line(6, 16, 17, 23, { ...t.ink(2.4), stroke: t.T.red }));
  },
  'Anonymisation and data retention': (t) => {
    t.add(t.r.circle(20, 12, 13, board(t, 2.2)));
    t.add(t.r.path('M7 36 Q20 14 33 36 Z', board(t, 2.2)));
    t.add(t.r.rectangle(11, 9, 18, 6, t.solid('ink')));
  },
  'Stolen refresh token detection': (t) => {
    key(t);
    t.add(t.r.polygon([[29, 3], [38, 18], [20, 18]], t.f('--red')));
  },
  'Race tests': (t) => {
    arrow(t, [3, 12], [22, 12], 2.4); arrow(t, [3, 26], [22, 26], 2.4);
    t.add(t.r.linearPath([[25, 20], [30, 27], [38, 10]], { ...t.ink(3.2), stroke: t.T.green }));
  },
  'Mock services for testing a pipeline': (t) => {
    t.add(t.r.rectangle(6, 9, 28, 22, { ...board(t, 2.2), strokeLineDash: [5, 4] }));
    t.add(t.r.circle(15, 18, 5, t.solid('ink'))); t.add(t.r.circle(25, 18, 5, t.solid('ink')));
    t.add(t.r.line(14, 26, 26, 26, t.ink(2)));
  },
  'esbuild bundling': (t) => {
    t.add(t.r.circle(20, 20, 32, t.f('--yellow')));
    t.add(t.r.linearPath([[12, 12], [20, 20], [12, 28]], t.ink(2.8)));
    t.add(t.r.linearPath([[20, 12], [28, 20], [20, 28]], t.ink(2.8)));
  },
  'Amazon SNS': (t) => {
    t.add(t.r.circle(9, 20, 10, t.f('--orange')));
    for (const y of [7, 20, 33]) arrow(t, [15, 20], [36, y], 1.8);
  },
  'LiveKit server integration (rooms and scoped tokens)': (t) => {
    t.add(t.r.rectangle(3, 9, 23, 22, t.f('--sky')));
    t.add(t.r.polygon([[27, 20], [37, 12], [37, 28]], t.f('--sky')));
  },
  'Database triggers for history that cannot be changed': (t) => {
    paper(null)(t);
    t.add(t.r.path('M24 24 L24 21 Q29 15 34 21 L34 24', t.ink(2.4)));
    t.add(t.r.rectangle(21, 24, 16, 12, t.f('--yellow')));
  },
  'Rotating secrets without downtime': (t) => {
    key(t);
    t.add(t.r.arc(26, 12, 20, 16, 3.4, 6.2, false, { ...t.ink(2.2), stroke: t.T.green }));
  },
} satisfies Record<string, Mark>);
/* short chip names used inside drawings for three of the marks above */
MORE['PostgreSQL queue'] = MORE['PostgreSQL as a job queue'];
MORE['Source checks'] = MORE['Checking model claims against the source'];
MORE['Refresh rotation'] = MORE['JWT with refresh rotation'];
Object.assign(ICONS, MORE);

export function drawIcon(el: HTMLElement, T: Theme) {
  const name = el.getAttribute('data-icon');
  if (!name) return;
  let svg = el.querySelector<SVGSVGElement>(':scope > svg.ico');
  if (!svg) {
    svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'ico');
    svg.setAttribute('viewBox', '0 0 40 40');
    svg.setAttribute('aria-hidden', 'true');
    el.insertBefore(svg, el.firstChild);
  }
  svg.replaceChildren();
  const target = svg;
  const r = rough.svg(target);
  let n = 0;
  const tools: Tools = {
    r,
    T,
    f: (token) => ({
      stroke: T.ink, strokeWidth: 1.8, roughness: 0.8, bowing: 0.8, fill: T.raw(token), seed: 40 + n++,
      ...(T.dark ? { fillStyle: 'hachure', hachureGap: 3.2, fillWeight: 1.1, hachureAngle: -41 } : { fillStyle: 'solid' }),
    }),
    ink: (w = 1.8) => ({ stroke: T.ink, strokeWidth: w, roughness: 0.6, seed: 80 + n++ }),
    solid: (color) => ({
      stroke: T.ink, strokeWidth: 1.4, fill: color === 'ink' ? T.ink : T.board, fillStyle: 'solid', roughness: 0.5, seed: 120 + n++,
    }),
    add: (node) => target.appendChild(node),
    text: (t, x, y, size = 15) => {
      const e = document.createElementNS(NS, 'text');
      e.setAttribute('x', String(x));
      e.setAttribute('y', String(y));
      e.setAttribute('font-size', String(size));
      e.textContent = t;
      target.appendChild(e);
    },
  };
  const draw = ICONS[name];
  if (draw) draw(tools);
  else {
    tools.add(r.circle(20, 20, 34, tools.f('--yellow')));
    tools.text(name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase(), 20, 25);
  }
}
