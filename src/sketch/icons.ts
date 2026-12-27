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
