/**
 * The things that stand on the board. Each one is drawn as what it is:
 * RabbitMQ is its rabbit mark, PostgreSQL is a drum with the elephant on it,
 * a queue job is a gear, a person is a person. Nothing is a plain box.
 *
 * A figure is one or more sheets with thickness (prisms) plus marks on the
 * front. Units are the same as the ground plane; y goes up from the board.
 */
import type { Decal, Fig, Prism, Pt } from './types';

const R = (w: number, y0: number, y1: number): Pt[] => [[-w / 2, y0], [w / 2, y0], [w / 2, y1], [-w / 2, y1]];
const box = (x0: number, x1: number, y0: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const star = (cx: number, cy: number, r: number): Pt[] => {
  const q = r * 0.26;
  return [[cx, cy + r], [cx + q, cy + q], [cx + r, cy], [cx + q, cy - q], [cx, cy - r], [cx - q, cy - q], [cx - r, cy], [cx - q, cy + q]];
};
const ngon = (n: number, r: number, cy: number, turn = 0): Pt[] =>
  Array.from({ length: n }, (_, i): Pt => {
    const a = turn + (i / n) * Math.PI * 2;
    return [Math.cos(a) * r, cy + Math.sin(a) * r];
  });
const line = (p: Pt[], w = 1.6, stroke: string | null = 'ink'): Decal => ({ k: 'line', p, w, stroke });
const text = (t: string, x: number, y: number, s: number, col = 'ink'): Decal => ({ k: 'text', c: [x, y], s, t, col });
const dot = (x: number, y: number, r: number, fill = 'ink', w = 1.2): Decal => ({ k: 'circ', c: [x, y], r, fill, w });

const envelope = (ox: number, oz: number): Prism => ({
  o: R(22, 0, 15), d: 2, ox, oz, color: null, decals: [line([[-11, 15], [0, 6], [11, 15]])],
});

/** A sheet of paper standing up, with whatever is written on it. */
const sheet = (decals: Decal[], color: string | null = null): Fig => ({
  w: 48, d: 26, h: 64, fig: [{ o: R(46, 0, 62), d: 5, color, decals }],
});
const lines = (ys: number[]): Decal[] => ys.map((y, i) => line([[-15, y], [i === ys.length - 1 ? 4 : 15, y]], 1.6, 'soft'));

export const FIG: Record<string, (...args: any[]) => Fig> = {
  /** a phone showing the Telegram paper plane */
  phone: () => ({
    w: 50, d: 30, h: 86,
    fig: [{ o: R(48, 0, 86), d: 9, color: 'sky', decals: [
      { k: 'poly', p: box(-19, 19, 12, 78), fill: 'board', w: 1.8 },
      { k: 'poly', p: [[-15, 54], [16, 68], [7, 38], [-1, 48]], fill: 'sky', w: 2 },
      line([[-1, 48], [16, 68]]),
      line([[-13, 28], [8, 28]], 1.6, 'soft'), line([[-13, 21], [2, 21]], 1.6, 'soft'),
      { k: 'circ', c: [0, 6], r: 2.6, w: 1.4 },
    ] }],
  }),

  /** a small robot: a bot, or an AI coding agent */
  robot: (chest = 'JS') => ({
    w: 56, d: 46, h: 92,
    fig: [
      { o: R(54, 0, 38), d: 44, color: 'yellow', decals: [text(chest, 0, 19, 20), line([[-6, 38], [-6, 42]], 2), line([[6, 38], [6, 42]], 2)] },
      { o: R(44, 42, 72), d: 34, color: 'yellow', decals: [
        dot(-10, 61, 4.5), dot(10, 61, 4.5),
        { k: 'curve', p: [[-9, 51], [0, 47], [9, 51]], w: 2 },
        line([[0, 72], [0, 84]], 2), dot(0, 87, 3.6, 'red'),
      ] },
    ],
  }),

  /** the RabbitMQ mark, cut out and stood up, with envelopes waiting in line */
  rabbit: () => ({
    w: 70, d: 70, h: 66,
    fig: [
      { o: [[-32, 0], [32, 0], [32, 36], [12, 36], [12, 64], [-4, 64], [-4, 36], [-12, 36], [-12, 64], [-32, 64]],
        d: 22, oz: -14, color: 'orange', decals: [{ k: 'poly', p: box(13, 25, 11, 23), fill: 'board', w: 2 }] },
      envelope(-25, 24), envelope(0, 24), envelope(25, 24),
    ],
  }),

  /** the AI box: sparkles in, structured JSON out */
  ai: (h = 72) => ({
    w: 62, d: 48, h,
    fig: [{ o: R(62, 0, h), d: 48, color: 'violet', decals: [
      { k: 'poly', p: star(-4, h - 26, 17), fill: 'yellow', w: 2 },
      { k: 'poly', p: star(17, h - 12, 7), fill: 'yellow', w: 1.6 },
      text('{ }', 0, 15, 22),
    ] }],
  }),

  /** a picture on an easel, with its watermark being crossed out */
  picture: () => ({
    w: 74, d: 30, h: 76,
    fig: [{ o: R(74, 18, 76), d: 6, color: null, decals: [
      { k: 'poly', p: box(-31, 31, 24, 70), w: 1.6 },
      line([[-30, 26], [-13, 48], [-3, 36], [11, 55], [30, 26]], 2.2, 'green'),
      dot(19, 61, 5, 'yellow', 1.6),
      text('©', -19, 59, 17, 'red'), line([[-27, 53], [-11, 65]], 2.4, 'red'),
      line([[-22, 18], [-29, 0]], 2.4), line([[22, 18], [29, 0]], 2.4),
    ] }],
  }),

  /** a server rack: an API */
  server: () => {
    const unit = (y: number): Prism => ({ o: R(66, y, y + 18), d: 48, color: 'pink', decals: [
      dot(-24, y + 9, 3, 'green', 1.4), dot(-15, y + 9, 3, 'green', 1.4),
      line([[2, y + 6], [26, y + 6]]), line([[2, y + 12], [26, y + 12]]),
    ] });
    return { w: 66, d: 48, h: 60, fig: [unit(0), unit(21), unit(42)] };
  },

  /** a database drum with the PostgreSQL elephant on it */
  elephant: (r = 36, h = 58) => {
    const c = h * 0.5;
    return { type: 'cyl', r, h, color: 'sky', decals: [
      { k: 'curve', close: true, p: [[-7, c + 9], [-21, c + 13], [-24, c - 3], [-13, c - 10], [-7, c - 3]], fill: 'board', w: 2 },
      { k: 'curve', close: true, p: [[7, c + 9], [21, c + 13], [24, c - 3], [13, c - 10], [7, c - 3]], fill: 'board', w: 2 },
      { k: 'circ', c: [0, c + 3], r: 10.5, fill: 'board', w: 2 },
      { k: 'curve', p: [[-1, c - 6], [-2, c - 15], [3, c - 21], [9, c - 18]], w: 2.6 },
      dot(-4, c + 5, 1.3), dot(4, c + 5, 1.3),
    ] };
  },

  /** a shop front with a striped awning: the live store */
  shop: () => {
    const dec: Decal[] = [];
    for (let i = 0; i < 6; i++) dec.push({ k: 'poly', p: box(-36 + i * 12, -24 + i * 12, 38, 52), fill: i % 2 ? 'board' : 'red', w: 1.6 });
    dec.push({ k: 'poly', p: box(-26, -8, 0, 28), fill: 'board', w: 2 }, dot(-12, 14, 1.5, 'ink', 1));
    dec.push({ k: 'poly', p: box(4, 28, 10, 28), fill: 'board', w: 2 }, line([[16, 10], [16, 28]], 1.4));
    return { w: 72, d: 44, h: 54, fig: [{ o: R(72, 0, 52), d: 44, color: 'mint', decals: dec }] };
  },

  /** a person, cut from card */
  person: (color = 'sky') => ({
    w: 36, d: 22, h: 66,
    fig: [{ o: [[-16, 0], [16, 0], [14, 34], [8, 40], [8, 44], [12, 48], [12, 58], [6, 64], [-6, 64], [-12, 58], [-12, 48], [-8, 44], [-8, 40], [-14, 34]],
      d: 8, color, decals: [dot(-4.5, 55, 1.6), dot(4.5, 55, 1.6), { k: 'curve', p: [[-4, 50], [0, 48], [4, 50]], w: 1.6 }] }],
  }),

  /** a payment receipt with a coin on it */
  receipt: () => sheet([dot(0, 43, 10, 'yellow', 1.8), text('$', 0, 43, 17), ...lines([24, 16])]),
  /** a page of text */
  page: () => sheet(lines([50, 42, 34, 26, 18])),
  /** a PDF */
  pdf: () => sheet([text('PDF', 0, 45, 19, 'red'), ...lines([28, 20, 12])]),
  /** a written plan with ticked steps */
  plan: () => sheet([
    text('PLAN', 0, 50, 15),
    ...[36, 25, 14].flatMap((y): Decal[] => [line([[-16, y], [-13, y - 3], [-8, y + 4]], 2, 'green'), line([[-3, y], [15, y]], 1.6, 'soft')]),
  ]),
  /** a source file with no tenant */
  code: () => sheet([text('</>', 0, 38, 22, 'red'), ...lines([18, 10])]),
  /** a list of passing tests */
  tests: () => sheet(
    [48, 34, 20].flatMap((y): Decal[] => [
      { k: 'poly', p: box(-17, -7, y - 5, y + 5), w: 1.4 },
      line([[-15, y], [-12, y - 3], [-6, y + 5]], 2.2, 'green'),
      line([[-1, y], [16, y]], 1.6, 'soft'),
    ]),
  ),

  /** three drawers written in one go: one database transaction */
  cabinet: (a = 'status', b = 'audit', c = 'outbox') => {
    const unit = (y: number, t: string): Prism => ({ o: R(80, y, y + 19), d: 44, color: 'mint', decals: [
      { k: 'poly', p: box(-30, 30, y + 3, y + 16), fill: 'board', w: 1.4 }, text(t, 0, y + 9.5, 13),
    ] });
    return { w: 80, d: 44, h: 63, fig: [unit(0, c), unit(22, b), unit(44, a)] };
  },

  /** a gear: a background job */
  gear: () => {
    const o: Pt[] = [];
    for (let k = 0; k < 8; k++) {
      const A = (k / 8) * Math.PI * 2;
      for (const [da, r] of [[-0.2, 23], [-0.13, 31], [0.13, 31], [0.2, 23]]) o.push([Math.cos(A + da) * r, 33 + Math.sin(A + da) * r]);
    }
    return { w: 62, d: 26, h: 64, fig: [{ o, d: 12, color: 'yellow', decals: [{ k: 'circ', c: [0, 33], r: 9, fill: 'board', w: 2 }] }] };
  },

  /** a clock: something that runs on a schedule */
  clock: () => ({
    w: 62, d: 24, h: 64,
    fig: [{ o: ngon(16, 30, 33), d: 8, color: null, decals: [
      { k: 'circ', c: [0, 33], r: 24, w: 1.6 },
      line([[0, 33], [0, 51]], 2.6), line([[0, 33], [12, 26]], 2.6, 'red'), dot(0, 33, 2),
      line([[0, 54], [0, 57]], 1.6), line([[21, 33], [24, 33]], 1.6), line([[0, 9], [0, 12]], 1.6), line([[-24, 33], [-21, 33]], 1.6),
    ] }],
  }),

  /** a card with one big mark on it: a tick, or a letter */
  card: (mark = 'tick', color = 'mint') => ({
    w: 62, d: 24, h: 50,
    fig: [{ o: R(60, 6, 48), d: 6, color, decals: [
      { k: 'poly', p: box(-23, 23, 12, 42), fill: 'board', w: 1.6 },
      mark === 'tick' ? line([[-12, 27], [-4, 18], [13, 37]], 3.4, 'green') : text(mark, 0, 27, 24),
    ] }],
  }),

  /** a bell: a notification */
  bell: () => ({
    w: 54, d: 24, h: 60,
    fig: [{ o: [[-26, 8], [26, 8], [20, 16], [17, 40], [10, 54], [0, 58], [-10, 54], [-17, 40], [-20, 16]],
      d: 10, color: 'yellow', decals: [dot(0, 5, 4.5), line([[-12, 22], [12, 22]], 1.6)] }],
  }),

  /** a sound recording */
  wave: () => ({
    w: 68, d: 24, h: 48,
    fig: [{ o: R(66, 0, 46), d: 6, color: 'sky', decals: [
      { k: 'poly', p: box(-28, 28, 6, 40), fill: 'board', w: 1.6 },
      ...[6, 12, 18, 9, 15, 20, 10, 16, 7].map((hh, i) => line([[-24 + i * 6, 23 - hh / 2], [-24 + i * 6, 23 + hh / 2]], 2.4, 'blue')),
    ] }],
  }),

  /** a stack of coloured sheets: the lecture cut into topics */
  stack: () => ({
    w: 56, d: 44, h: 34,
    fig: ['yellow', 'pink', 'sky'].map((color, i): Prism => ({ o: R(54 - i * 4, i * 11, i * 11 + 8), d: 42 - i * 3, ox: i * 3 - 3, color })),
  }),

  /** a card of simple shapes: a scene laid out by code */
  shapes: () => ({
    w: 68, d: 24, h: 54,
    fig: [{ o: R(66, 0, 52), d: 6, color: null, decals: [
      dot(-17, 36, 8, 'sky', 1.8),
      { k: 'poly', p: box(6, 24, 28, 44), fill: 'pink', w: 1.8 },
      { k: 'poly', p: [[-10, 8], [10, 8], [0, 23]], fill: 'yellow', w: 1.8 },
      line([[-8, 36], [5, 36]], 1.8), line([[-14, 27], [-6, 18]], 1.8), line([[13, 27], [6, 18]], 1.8),
    ] }],
  }),

  /** a magnifying glass */
  magnifier: () => ({
    w: 56, d: 22, h: 66,
    fig: [{ o: ngon(16, 21, 43), d: 6, color: null, decals: [
      { k: 'circ', c: [0, 43], r: 15, fill: 'board', w: 2 },
      { k: 'poly', p: star(0, 43, 9), fill: 'yellow', w: 1.4 },
      line([[14, 28], [27, 4]], 5.5),
    ] }],
  }),

  /** a strip of film with a play button */
  film: () => ({
    w: 68, d: 24, h: 50,
    fig: [{ o: R(66, 0, 48), d: 6, color: 'violet', decals: [
      { k: 'poly', p: box(-22, 22, 10, 38), fill: 'board', w: 1.6 },
      { k: 'poly', p: [[-6, 16], [-6, 32], [9, 24]], fill: 'red', w: 1.8 },
      ...[-24, -12, 0, 12, 24].flatMap((x): Decal[] => [dot(x, 44, 1.6, 'board', 1), dot(x, 5, 1.6, 'board', 1)]),
    ] }],
  }),

  /** a small academy building with its letter on it */
  academy: (letter = 'A', color = 'sky') => ({
    w: 70, d: 40, h: 64,
    fig: [{ o: [[-35, 0], [35, 0], [35, 40], [0, 62], [-35, 40]], d: 40, color, decals: [
      { k: 'poly', p: box(-9, 9, 0, 20), fill: 'board', w: 1.8 },
      { k: 'circ', c: [0, 37], r: 10, fill: 'board', w: 1.6 }, text(letter, 0, 37, 18),
      { k: 'poly', p: box(-27, -17, 10, 22), fill: 'board', w: 1.4 }, { k: 'poly', p: box(17, 27, 10, 22), fill: 'board', w: 1.4 },
    ] }],
  }),

  /** a door in its frame: the only way in */
  door: () => ({
    w: 50, d: 22, h: 78,
    fig: [{ o: R(48, 0, 78), d: 10, color: 'orange', decals: [
      { k: 'poly', p: box(-17, 17, 0, 69), fill: 'board', w: 2 },
      { k: 'poly', p: box(-11, 11, 40, 61), w: 1.4 }, { k: 'poly', p: box(-11, 11, 8, 32), w: 1.4 },
      dot(12, 36, 2.6),
    ] }],
  }),

  /** a shield with a lock: the database guarding its rows */
  shield: () => ({
    w: 52, d: 24, h: 66,
    fig: [{ o: [[0, 4], [22, 22], [24, 56], [0, 64], [-24, 56], [-22, 22]], d: 10, color: 'mint', decals: [
      { k: 'poly', p: box(-9, 9, 22, 37), fill: 'board', w: 2 },
      { k: 'curve', p: [[-5.5, 37], [-5.5, 45], [0, 49], [5.5, 45], [5.5, 37]], w: 2.2 },
      dot(0, 29, 2),
    ] }],
  }),

  /** a thought bubble: the model thinking */
  thought: () => {
    const o: Pt[] = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const r = i % 2 ? 31 : 26;
      o.push([Math.cos(a) * r * 1.12, 46 + Math.sin(a) * r * 0.82]);
    }
    return { w: 70, d: 24, h: 74, fig: [{ o, d: 8, color: 'violet', decals: [
      { k: 'poly', p: star(-6, 46, 13), fill: 'yellow', w: 1.8 }, { k: 'poly', p: star(13, 57, 6), fill: 'yellow', w: 1.4 },
      { k: 'circ', c: [-22, 13], r: 5, fill: 'board', w: 1.8 }, { k: 'circ', c: [-30, 3], r: 3, fill: 'board', w: 1.6 },
    ] }] };
  },

  /** a few framed pictures leaning together: a library of pictures */
  gallery: () => {
    const frame = (ox: number, oz: number, y0: number, color: string, sun: string): Prism => ({
      o: R(40, y0, y0 + 32), d: 4, ox, oz, color: null, decals: [
        { k: 'poly', p: box(-16, 16, y0 + 4, y0 + 28), fill: color, w: 1.4 },
        line([[-15, y0 + 6], [-6, y0 + 17], [0, y0 + 11], [8, y0 + 21], [15, y0 + 6]], 1.8),
        dot(9, y0 + 23, 2.6, sun, 1.2),
      ],
    });
    return { w: 76, d: 44, h: 58, fig: [frame(-16, -14, 24, 'sky', 'yellow'), frame(16, -2, 14, 'pink', 'yellow'), frame(-6, 14, 0, 'mint', 'red')] };
  },

  /** a camera: code photographing the result */
  camera: () => ({
    w: 64, d: 28, h: 50,
    fig: [{ o: [[-31, 0], [31, 0], [31, 38], [15, 38], [11, 47], [-11, 47], [-15, 38], [-31, 38]], d: 24, color: 'sky', decals: [
      { k: 'circ', c: [0, 19], r: 13, fill: 'board', w: 2 }, { k: 'circ', c: [0, 19], r: 6, fill: 'ink', w: 1.4 },
      { k: 'poly', p: box(19, 27, 28, 34), fill: 'yellow', w: 1.4 },
    ] }],
  }),

  /** a padlock: a row lock in the database */
  padlock: () => ({
    w: 56, d: 26, h: 68,
    fig: [{ o: R(52, 0, 40), d: 16, color: 'yellow', decals: [
      line([[-15, 40], [-15, 54], [-8, 63], [8, 63], [15, 54], [15, 40]], 5),
      dot(0, 23, 5.5, 'ink'), line([[0, 21], [0, 10]], 3.4),
    ] }],
  }),

  /** a stop sign on a post */
  stop: () => ({
    w: 56, d: 20, h: 74,
    fig: [{ o: ngon(8, 27, 46, Math.PI / 8), d: 6, color: 'red', decals: [
      { k: 'circ', c: [0, 46], r: 19, fill: 'board', w: 1.4, stroke: null },
      text('STOP', 0, 46, 15, 'red'),
      line([[0, 20], [0, 0]], 5),
    ] }],
  }),
};

export function makeFig(name: string, args: (string | number)[] = []): Fig {
  const f = FIG[name];
  if (!f) throw new Error(`No figure called "${name}"`);
  return f(...args);
}
