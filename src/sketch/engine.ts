/**
 * The 3D sketch engine. It keeps a few things standing on a ground plane,
 * projects them the way a person draws 3D on a board (parallel lines stay
 * parallel), and draws every outline and hatch with Rough.js so it looks
 * drawn by hand. The whole drawing turns when the pointer moves.
 */
import rough from 'roughjs';
import type { Decal, Prism, Pt, SceneEdge, SceneNode, Theme } from './types';

type P3 = [number, number, number];
type Kind = 'top' | 'light' | 'shade';
type Token = { e: SceneEdge; t: number; dur: number; loop: boolean; done?: () => void };

export interface SceneConfig {
  yaw: number;
  pitch: number;
  /** how far the drawing turns to each side, in radians */
  range: number;
  /** idle sway, in radians */
  sway?: number;
  /** turn slowly and without end, in radians a second. Dragging then turns it freely, all the way round */
  spin?: number;
  kMax: number;
  padX: number;
  padTop: number;
  /** seconds for the parts to rise from the board on load */
  popIn?: number;
  autoHeight?: boolean;
  minLabel?: number;
  noSub?: boolean;
}

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let T: Theme;
export function setTheme(t: Theme) {
  T = t;
}

/* Chalk grain: a noise tile that eats tiny holes out of every stroke in blackboard mode. */
let grainTile: HTMLCanvasElement | null = null;
function grain(): HTMLCanvasElement {
  if (grainTile) return grainTile;
  const c = document.createElement('canvas');
  c.width = c.height = 160;
  const x = c.getContext('2d')!;
  const d = x.createImageData(160, 160);
  let r = 12345;
  for (let i = 0; i < d.data.length; i += 4) {
    r = (r * 1103515245 + 12345) & 0x7fffffff;
    const v = (r >> 8) % 100;
    d.data[i + 3] = v < 30 ? 150 : v < 55 ? 60 : 0;
  }
  x.putImageData(d, 0, 0);
  grainTile = c;
  return c;
}

export class Scene {
  c: HTMLCanvasElement;
  cfg: SceneConfig;
  nodes: SceneNode[] = [];
  edges: SceneEdge[] = [];
  tokens: Token[] = [];
  /** the node with the red ring */
  active: string | null = null;
  /** when set, only nodes that list this skill stay bright */
  filter: string | null = null;
  dirty = true;
  visible = true;
  yaw0: number;
  target: number;
  t0 = performance.now();

  private ctx: CanvasRenderingContext2D;
  private layer: HTMLCanvasElement;
  private lctx: CanvasRenderingContext2D;
  private rc: ReturnType<typeof rough.canvas>;
  private byId: Record<string, SceneNode> = {};
  private yaw: number;
  private drawnYaw: number | null = null;
  private sp: number;
  private cp: number;
  private reveal: number;
  private k = 1;
  private ox = 0;
  private oy = 0;
  private W = 0;
  private H = 0;
  private dpr = 1;
  private hover = false;
  private last = 0;
  private hadTokens = false;

  constructor(canvas: HTMLCanvasElement, cfg: SceneConfig) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.layer = document.createElement('canvas');
    this.lctx = this.layer.getContext('2d')!;
    this.rc = rough.canvas(this.layer);
    this.cfg = cfg;
    this.yaw0 = this.yaw = this.target = cfg.yaw;
    this.sp = Math.sin(cfg.pitch);
    this.cp = Math.cos(cfg.pitch);
    this.reveal = reducedMotion || !cfg.popIn ? 1 : 0;
    let grabX = 0;
    let grabYaw = 0;
    const turn = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (this.cfg.spin) {
        /* no limits: the pointer carries the drawing round from wherever it was */
        if (!this.hover) {
          grabX = e.clientX;
          grabYaw = this.target;
        }
        this.target = grabYaw + ((e.clientX - grabX) / r.width) * Math.PI * 1.5;
      } else this.target = this.yaw0 + ((e.clientX - r.left) / r.width - 0.5) * 2 * this.cfg.range;
      this.hover = true;
    };
    canvas.addEventListener('pointermove', turn);
    canvas.addEventListener('pointerdown', turn);
    canvas.addEventListener('pointerleave', () => {
      if (!this.cfg.spin) this.target = this.yaw0;
      this.hover = false;
    });
  }

  setLayout(nodes: Omit<SceneNode, 'i'>[], edges: Omit<SceneEdge, 'i'>[]) {
    this.nodes = nodes.map((n, i) => ({ ...n, i }));
    this.edges = edges.map((e, i) => ({ ...e, i }));
    this.byId = {};
    for (const n of this.nodes) this.byId[n.id] = n;
    this.tokens = [];
    this.fit();
  }

  /** Send an envelope along one edge. */
  send(edge: number, dur: number, done?: () => void) {
    this.tokens.push({ e: this.edges[edge], t: 0, dur, done, loop: false });
  }

  /** Keep an envelope going round one edge for ever (the first screen). */
  loop(edge: number, dur: number, delay: number) {
    this.tokens.push({ e: this.edges[edge], t: -delay, dur, loop: true });
  }

  redraw() {
    this.dirty = true;
    this.frame(performance.now());
  }

  /* ---------- projection ---------- */

  private raw(x: number, y: number, z: number, yaw: number): P3 {
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const xr = x * c - z * s;
    const zr = x * s + z * c;
    return [xr, -y * this.cp + zr * this.sp, zr];
  }

  private p(x: number, y: number, z: number): P3 {
    const r = this.raw(x, y, z, this.yaw);
    return [this.ox + r[0] * this.k, this.oy + r[1] * this.k, r[2]];
  }

  private halfW(n: SceneNode) {
    return n.r ?? (n.w ?? 0) / 2;
  }
  private halfD(n: SceneNode) {
    return n.r ?? (n.d ?? 0) / 2;
  }

  /** Size the drawing so it fits its canvas at every angle it can turn to. */
  fit() {
    const cfg = this.cfg;
    const W = this.c.clientWidth;
    if (!W || !this.nodes.length) return;
    let minX = 1e9;
    let maxX = -1e9;
    let minY = 1e9;
    let maxY = -1e9;
    const yaws = cfg.spin
      ? Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2)
      : [this.yaw0 - cfg.range, this.yaw0, this.yaw0 + cfg.range];
    for (const yaw of yaws) {
      for (const n of this.nodes) {
        const hw = this.halfW(n);
        const hd = this.halfD(n);
        for (const o of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) {
          for (const y of [0, n.h]) {
            const q = this.raw(n.x + o[0], y, n.z + o[1], yaw);
            if (q[0] < minX) minX = q[0];
            if (q[0] > maxX) maxX = q[0];
            if (q[1] < minY) minY = q[1];
            if (q[1] > maxY) maxY = q[1];
          }
        }
      }
    }
    const padB = 26;
    let k = Math.min((W - 2 * cfg.padX) / (maxX - minX), cfg.kMax);
    let H: number;
    if (cfg.autoHeight) {
      H = Math.round((maxY - minY) * k + cfg.padTop + padB);
      this.c.style.height = H + 'px';
    } else {
      H = this.c.clientHeight;
      k = Math.min(k, (H - cfg.padTop - padB) / (maxY - minY));
    }
    this.k = k;
    this.W = W;
    this.H = H;
    this.ox = W / 2 - ((minX + maxX) / 2) * k;
    this.oy = cfg.autoHeight
      ? cfg.padTop - minY * k
      : cfg.padTop + (H - cfg.padTop - padB - (maxY - minY) * k) / 2 - minY * k;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const cv of [this.c, this.layer]) {
      cv.width = Math.round(W * this.dpr);
      cv.height = Math.round(H * this.dpr);
    }
    this.dirty = true;
  }

  /* ---------- drawing ---------- */

  private col(name?: string | null): string | null {
    if (!name) return null;
    if (T.fills[name]) return T.fills[name][0];
    const named: Record<string, string> = {
      ink: T.ink, board: T.board, red: T.red, blue: T.blue, green: T.green, slip: T.slip, soft: T.inkSoft,
    };
    return named[name] ?? name;
  }

  private fillPoly(pts: ArrayLike<number>[], color: string) {
    const x = this.lctx;
    x.beginPath();
    pts.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
    x.closePath();
    x.fillStyle = color;
    x.fill();
  }

  /** One flat face: a soft fill underneath, then a sketchy outline and hatching. */
  private face(pts: ArrayLike<number>[], pair: [string, string] | null, kind: Kind, seed: number) {
    const soft = T.dark ? T.board : pair ? pair[1] : T.board;
    this.fillPoly(pts, soft);
    const o: Record<string, unknown> = { stroke: T.ink, strokeWidth: 2.2, roughness: 1.05, bowing: 1.2, seed };
    if (pair && (kind !== 'top' || T.dark)) {
      o.fill = pair[0];
      o.fillStyle = 'hachure';
      o.hachureAngle = kind === 'top' ? 20 : kind === 'shade' ? -48 : -38;
      o.hachureGap = (kind === 'top' ? 11 : kind === 'shade' ? 4.6 : 8) * Math.max(0.75, this.k);
      o.fillWeight = T.dark ? 1.5 : 1.7;
    }
    this.rc.polygon(pts.map((q) => [q[0], q[1]] as Pt), o);
  }

  private prism(n: SceneNode, pr: Prism, grow: number, seed: number) {
    const zf = n.z + (pr.oz ?? 0) + pr.d / 2;
    const zb = zf - pr.d;
    const cx = n.x + (pr.ox ?? 0);
    const pair = pr.color ? T.fills[pr.color] ?? null : null;
    const s = Math.sin(this.yaw);
    const o = pr.o;
    const P = (lx: number, ly: number, z: number) => this.p(cx + lx, ly * grow, z);
    const sides: { q: P3[]; top: boolean; z: number; i: number }[] = [];
    for (let i = 0; i < o.length; i++) {
      const a = o[i];
      const b = o[(i + 1) % o.length];
      const ex = b[0] - a[0];
      const ey = b[1] - a[1];
      const L = Math.sqrt(ex * ex + ey * ey) || 1;
      const nx = ey / L;
      const ny = -ex / L;
      /* skip the sides that face away from the viewer */
      if (ny * this.sp + nx * s * this.cp <= 0.001) continue;
      const q = [P(a[0], a[1], zf), P(b[0], b[1], zf), P(b[0], b[1], zb), P(a[0], a[1], zb)];
      const top = ny > 0.5;
      sides.push({ q, top, z: (q[0][2] + q[2][2]) / 2 + (top ? 1e4 + a[1] : 0), i });
    }
    sides.sort((u, v) => u.z - v.z);
    for (const sd of sides) this.face(sd.q, pair, sd.top ? 'top' : 'shade', seed + 2 + sd.i);
    /* seen from behind, the big face we look at is the back one */
    const behind = Math.cos(this.yaw) < 0;
    const zFace = behind ? zb : zf;
    this.face(o.map((v) => P(v[0], v[1], zFace)), pair, 'light', seed + 1);
    if (pr.decals && grow > 0.95) {
      this.decals(pr.decals, (lx, ly) => {
        const v = P(lx, ly, zFace);
        return [v[0], v[1]];
      }, seed + 20, behind);
    }
  }

  private decals(list: Decal[], M: (x: number, y: number) => Pt, seed: number, behind = false) {
    const x = this.lctx;
    list.forEach((d, j) => {
      const stroke = this.col(d.stroke === undefined ? 'ink' : d.stroke) ?? 'transparent';
      if (d.k === 'text' && d.c) {
        const O = M(d.c[0], d.c[1]);
        /* from behind the face is mirrored, so turn the writing back to read left to right */
        const U = M(d.c[0] + (behind ? -1 : 1), d.c[1]);
        const V = M(d.c[0], d.c[1] + 1);
        x.save();
        x.transform(U[0] - O[0], U[1] - O[1], -(V[0] - O[0]), -(V[1] - O[1]), O[0], O[1]);
        x.font = `700 ${d.s ?? 16}px Caveat, cursive`;
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillStyle = this.col(d.col ?? 'ink')!;
        x.fillText(d.t ?? '', 0, 0);
        x.restore();
        return;
      }
      let pts: Pt[] = [];
      if (d.k === 'circ' && d.c) {
        for (let a = 0; a < 14; a++) {
          pts.push(M(d.c[0] + Math.cos((a / 14) * 6.2832) * (d.r ?? 1), d.c[1] + Math.sin((a / 14) * 6.2832) * (d.r ?? 1)));
        }
      } else if (d.p) {
        pts = d.p.map((v) => M(v[0], v[1]));
      }
      const closed = d.k === 'poly' || d.k === 'circ' || !!d.close;
      if (closed && d.fill) this.fillPoly(pts, this.col(d.fill)!);
      const o = { stroke, strokeWidth: d.w ?? 2, roughness: d.k === 'circ' ? 0.5 : 0.8, bowing: 0.8, seed: seed + j };
      if (d.k === 'curve') this.rc.curve(d.close ? pts.concat([pts[0]]) : pts, o);
      else if (closed) this.rc.polygon(pts, o);
      else this.rc.linearPath(pts, o);
    });
  }

  private drum(n: SceneNode, grow: number, seed: number) {
    const x = this.lctx;
    const pair = T.fills[n.color ?? 'sky'];
    const r = n.r ?? 30;
    const b = this.p(n.x, 0, n.z);
    const t = this.p(n.x, n.h * grow, n.z);
    const rx = r * this.k;
    const ry = r * this.sp * this.k;
    const soft = T.dark ? T.board : pair[1];
    x.beginPath();
    x.moveTo(t[0] - rx, t[1]);
    x.lineTo(b[0] - rx, b[1]);
    x.ellipse(b[0], b[1], rx, ry, 0, Math.PI, 0, true);
    x.lineTo(t[0] + rx, t[1]);
    x.ellipse(t[0], t[1], rx, ry, 0, 0, Math.PI, true);
    x.closePath();
    x.fillStyle = soft;
    x.fill();
    const d = `M${t[0] - rx} ${t[1]} L${b[0] - rx} ${b[1]} A${rx} ${ry} 0 0 0 ${b[0] + rx} ${b[1]} L${t[0] + rx} ${t[1]}`;
    this.rc.path(`${d} A${rx} ${ry} 0 0 1 ${t[0] - rx} ${t[1]} Z`, {
      stroke: 'transparent', fill: pair[0], fillStyle: 'hachure', hachureAngle: -42,
      hachureGap: 6.5 * Math.max(0.75, this.k), fillWeight: 1.6, roughness: 1, seed,
    });
    this.rc.path(d, { stroke: T.ink, strokeWidth: 2.2, roughness: 0.9, seed: seed + 1 });
    this.rc.arc(b[0], (t[1] + b[1]) / 2, rx * 2, ry * 2, 0.12, Math.PI - 0.12, false, {
      stroke: T.ink, strokeWidth: 1.8, roughness: 0.9, seed: seed + 2,
    });
    x.beginPath();
    x.ellipse(t[0], t[1], rx, ry, 0, 0, Math.PI * 2);
    x.fillStyle = soft;
    x.fill();
    const eo: Record<string, unknown> = { stroke: T.ink, strokeWidth: 2.2, roughness: 0.9, seed: seed + 3 };
    if (T.dark) Object.assign(eo, { fill: pair[0], fillStyle: 'hachure', hachureAngle: 20, hachureGap: 11, fillWeight: 1.4 });
    this.rc.ellipse(t[0], t[1], rx * 2, ry * 2, eo);
    if (n.decals && grow > 0.95) {
      /* marks on a drum always face the viewer */
      this.decals(n.decals, (lx, ly) => [b[0] + lx * this.k, this.p(n.x, ly, n.z)[1] + ry], seed + 20);
    }
  }

  private drawNode(n: SceneNode, grow: number) {
    const seed = 100 + n.i * 200;
    if (n.type === 'cyl') this.drum(n, grow, seed);
    else (n.fig ?? []).forEach((pr, j) => this.prism(n, pr, grow, seed + j * 40));
  }

  /** The arrow between two nodes, as a gently bent line on the ground. */
  private edgePts(e: SceneEdge): (t: number) => Pt {
    const a = this.byId[e.from];
    const b = this.byId[e.to];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const L = Math.sqrt(dx * dx + dz * dz) || 1;
    const ux = dx / L;
    const uz = dz / L;
    const rad = (n: SceneNode) => (n.r ? n.r + 12 : Math.abs(ux) * this.halfW(n) + Math.abs(uz) * this.halfD(n) + 12);
    const sx = a.x + ux * rad(a);
    const sz = a.z + uz * rad(a);
    const ex = b.x - ux * (rad(b) + 6);
    const ez = b.z - uz * (rad(b) + 6);
    const bend = e.bend ?? 10;
    const mx = (sx + ex) / 2 - uz * bend;
    const mz = (sz + ez) / 2 + ux * bend;
    return (t) => {
      const u = 1 - t;
      return [u * u * sx + 2 * u * t * mx + t * t * ex, u * u * sz + 2 * u * t * mz + t * t * ez];
    };
  }

  private drawEdge(e: SceneEdge, prog: number) {
    const f = this.edgePts(e);
    const N = 12;
    const n = Math.max(2, Math.round(N * prog));
    const pts: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const w = f(i / N);
      const q = this.p(w[0], 0, w[1]);
      pts.push([q[0], q[1]]);
    }
    this.rc.curve(pts, { stroke: T.ink, strokeWidth: 2.4, roughness: 0.9, bowing: 1, seed: 700 + e.i });
    if (prog >= 1) {
      const a = pts[pts.length - 1];
      const b = pts[pts.length - 2];
      const ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
      const s = 12 * Math.max(0.8, this.k);
      for (const side of [-0.5, 0.5]) {
        this.rc.line(a[0], a[1], a[0] - s * Math.cos(ang + side), a[1] - s * Math.sin(ang + side), {
          stroke: T.ink, strokeWidth: 2.4, roughness: 0.7, seed: 800 + e.i + (side > 0 ? 50 : 0),
        });
      }
    }
  }

  private drawLabel(n: SceneNode, alpha: number) {
    const x = this.lctx;
    const top = this.p(n.x, n.h, n.z);
    const fs = Math.max(this.cfg.minLabel ?? 17, Math.min(27, 13 + this.k * 9));
    const ss = Math.max(13, fs * 0.62);
    const depth = n.type === 'cyl'
      ? (n.r ?? 0)
      : (Math.abs(Math.sin(this.yaw)) * (n.w ?? 0) + Math.abs(Math.cos(this.yaw)) * (n.d ?? 0)) / 2;
    const sub = this.cfg.noSub ? undefined : n.sub;
    const y = top[1] - depth * this.sp * this.k - 9 - (sub ? ss + 2 : 0);
    x.save();
    x.globalAlpha = alpha;
    x.textAlign = 'center';
    x.textBaseline = 'alphabetic';
    x.lineJoin = 'round';
    x.font = `700 ${fs}px Caveat, cursive`;
    x.lineWidth = 6;
    x.strokeStyle = T.board;
    x.strokeText(n.label, top[0], y);
    x.fillStyle = this.active === n.id ? T.red : T.ink;
    x.fillText(n.label, top[0], y);
    if (sub) {
      x.font = `${ss}px "Patrick Hand", cursive`;
      x.lineWidth = 5;
      x.strokeText(sub, top[0], y + ss + 1);
      x.fillStyle = T.inkSoft;
      x.fillText(sub, top[0], y + ss + 1);
    }
    x.restore();
  }

  private bright(n: SceneNode) {
    return !this.filter || (n.skills ?? []).includes(this.filter);
  }

  /** Draw everything that does not move into the layer canvas. */
  private renderLayer() {
    const x = this.lctx;
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    x.clearRect(0, 0, this.W, this.H);
    const rv = this.reveal;
    const count = this.nodes.length;
    const prog = (i: number) => Math.max(0, Math.min(1, rv * (count + 2) - i));
    const ease = (v: number) => 1 - Math.pow(1 - v, 3);
    for (const e of this.edges) {
      const pr = prog(this.byId[e.to].i + 1);
      if (pr <= 0) continue;
      x.globalAlpha = this.bright(this.byId[e.from]) && this.bright(this.byId[e.to]) ? 1 : 0.25;
      this.drawEdge(e, pr);
    }
    x.globalAlpha = 1;
    if (this.active && rv >= 1 && this.byId[this.active]) {
      const n = this.byId[this.active];
      const b = this.p(n.x, 0, n.z);
      const R = (Math.max(this.halfW(n), this.halfD(n)) + 24) * this.k;
      this.rc.ellipse(b[0], b[1], R * 2.1, R * 2.1 * this.sp, { stroke: T.red, strokeWidth: 3, roughness: 1.6, seed: 31 });
    }
    const depth = (n: SceneNode) => this.raw(n.x, 0, n.z, this.yaw)[2];
    const order = this.nodes.slice().sort((a, b) => depth(a) - depth(b));
    for (const n of order) {
      const pr = prog(n.i);
      if (pr <= 0) continue;
      x.globalAlpha = this.bright(n) ? 1 : 0.2;
      this.drawNode(n, Math.max(0.05, ease(pr)));
    }
    for (const n of order) if (prog(n.i) >= 1) this.drawLabel(n, this.bright(n) ? 1 : 0.3);
    x.globalAlpha = 1;
    if (T.dark) {
      x.save();
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalCompositeOperation = 'destination-out';
      x.fillStyle = x.createPattern(grain(), 'repeat')!;
      x.fillRect(0, 0, this.layer.width, this.layer.height);
      x.restore();
    }
    this.drawnYaw = this.yaw;
  }

  private drawEnvelope(px: number, py: number, ang: number) {
    const x = this.ctx;
    const s = Math.max(0.8, Math.min(1.25, this.k));
    x.save();
    x.translate(px, py);
    x.rotate(ang);
    x.fillStyle = T.slip;
    x.strokeStyle = T.dark ? T.slip : T.ink;
    x.lineWidth = 1.8;
    x.lineJoin = 'round';
    x.beginPath();
    x.moveTo(-12 * s, -8 * s);
    x.lineTo(11 * s, -9 * s);
    x.lineTo(12 * s, 8 * s);
    x.lineTo(-11 * s, 9 * s);
    x.closePath();
    x.fill();
    x.stroke();
    x.strokeStyle = T.slipInk;
    x.lineWidth = 1.4;
    x.beginPath();
    x.moveTo(-11 * s, -7 * s);
    x.lineTo(0, 1 * s);
    x.lineTo(10 * s, -8 * s);
    x.stroke();
    x.restore();
  }

  /** One animation frame. Does nothing when nothing changed. */
  frame(now: number) {
    if (!this.W) return;
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    const cfg = this.cfg;
    if (this.reveal < 1) {
      this.reveal = Math.min(1, (now - this.t0) / 1000 / (cfg.popIn ?? 1));
      this.dirty = true;
    }
    let tgt = this.target;
    if (cfg.spin && !this.hover && !reducedMotion) tgt = this.target += cfg.spin * dt;
    if (cfg.sway && !this.hover && !reducedMotion) tgt += Math.sin(now / 2600) * cfg.sway;
    this.yaw += (tgt - this.yaw) * (reducedMotion ? 1 : Math.min(1, dt * 6));
    if (this.drawnYaw == null || Math.abs(this.yaw - this.drawnYaw) > 0.004) this.dirty = true;
    const moving = this.tokens.length > 0;
    if (!this.dirty && !moving && !this.hadTokens) return;
    if (this.dirty) {
      this.renderLayer();
      this.dirty = false;
    }
    const x = this.ctx;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, this.c.width, this.c.height);
    x.drawImage(this.layer, 0, 0);
    x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.hadTokens = moving;
    if (this.reveal < 1) return;
    const arrived: (() => void)[] = [];
    this.tokens = this.tokens.filter((tk) => {
      tk.t += dt / tk.dur;
      if (tk.t >= 1) {
        if (tk.loop) tk.t -= 1;
        else {
          if (tk.done) arrived.push(tk.done);
          return false;
        }
      }
      if (tk.t < 0) return true;
      const w = this.edgePts(tk.e)(tk.t);
      const q = this.p(w[0], 20 + Math.sin(Math.PI * tk.t) * 30, w[1]);
      this.drawEnvelope(q[0], q[1], Math.sin(tk.t * 6.283) * 0.25);
      return true;
    });
    /* run these after the list is rebuilt, because they may send the next envelope */
    for (const done of arrived) done();
  }
}
