/**
 * Starts everything on the page: the first-screen sketch, every drawing with
 * its player and skill chips, the skills map, and the board flip.
 */
import { Scene, reducedMotion, setTheme } from './engine';
import { makeFig } from './figures';
import { readTheme, setupFlip, sketchAll, sketchBox } from './dom';
import type { Drawing, Theme } from './types';

let T: Theme = readTheme();
setTheme(T);
const scenes: Scene[] = [];
const relayout: (() => void)[] = [];

/* ---------- the first screen: a small backend that keeps running ---------- */
const heroCanvas = document.querySelector<HTMLCanvasElement>('canvas[data-hero]');
if (heroCanvas) {
  const hero = new Scene(heroCanvas, { yaw: -0.5, pitch: 0.56, range: 0.7, sway: 0.14, kMax: 1.5, padX: 34, padTop: 62, popIn: 1.5 });
  hero.setLayout(
    [
      { ...makeFig('server'), id: 'api', x: -125, z: -60, label: 'API' },
      { ...makeFig('rabbit'), id: 'q', x: 45, z: -110, label: 'RabbitMQ' },
      { ...makeFig('ai', [92]), id: 'w', x: 140, z: 55, label: 'AI worker' },
      { ...makeFig('elephant', [42, 66]), id: 'db', x: -35, z: 110, label: 'PostgreSQL' },
    ],
    [
      { from: 'api', to: 'q', bend: -16 }, { from: 'q', to: 'w', bend: -16 },
      { from: 'w', to: 'db', bend: -16 }, { from: 'db', to: 'api', bend: -16 },
    ],
  );
  /* An endless stream: each message goes all the way round the ring, from one
     stop straight on to the next, and never disappears. */
  if (!reducedMotion) {
    const stops = hero.edges.length;
    const travel = (edge: number) => hero.send(edge % stops, 1.5, () => travel(edge + 1));
    for (let m = 0; m < 6; m++) setTimeout(() => travel(m), 1500 + m * 620);
  }
  scenes.push(hero);
  relayout.push(() => hero.fit());
}

/* ---------- every drawing on the page ---------- */
type Player = { el: HTMLElement; scene: Scene; pick: (skill: string | null) => void; start: () => void };
const players: Player[] = [];

document.querySelectorAll<HTMLElement>('[data-drawing]').forEach((el) => {
  const data = JSON.parse(el.querySelector('script[type="application/json"]')!.textContent!) as Drawing;
  const canvas = el.querySelector('canvas')!;
  const caption = el.querySelector<HTMLElement>('.caption')!;
  const count = el.querySelector<HTMLElement>('.count')!;
  const playBtn = el.querySelector<HTMLElement>('[data-play]')!;
  const chips = Array.from(el.querySelectorAll<HTMLElement>('.chip'));
  const scene = new Scene(canvas, { yaw: -0.26, pitch: 0.56, range: 0.3, kMax: 1.45, padX: 60, padTop: 70, autoHeight: true });

  const layout = () => {
    const narrow = canvas.clientWidth < 640;
    Object.assign(scene.cfg, narrow
      ? { padX: 30, yaw: -0.07, range: 0.07, minLabel: 15, noSub: true }
      : { padX: 60, yaw: -0.26, range: 0.3, minLabel: 17, noSub: false });
    scene.yaw0 = scene.target = scene.cfg.yaw;
    const active = scene.active;
    scene.setLayout(
      data.nodes.map((n) => {
        const at = narrow ? n.narrow : n.wide;
        return { ...makeFig(n.fig, n.args), id: n.id, x: at[0], z: at[1], label: n.label, sub: n.sub, skills: n.skills };
      }),
      data.edges,
    );
    scene.active = active;
  };
  layout();
  relayout.push(layout);

  let step = 0;
  let playing = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let run = 0;
  const last = data.steps.length - 1;

  const label = () => {
    playBtn.firstChild!.nodeValue = playing ? 'Pause' : step === last ? 'Play again' : 'Play';
    sketchBox(playBtn, T);
  };
  const show = (i: number, animate: boolean) => {
    step = i;
    const st = data.steps[i];
    const id = ++run;
    clearTimeout(timer);
    scene.tokens = [];
    caption.textContent = st.say;
    count.textContent = `step ${i + 1} of ${data.steps.length}`;
    const arrive = () => {
      if (id !== run) return;
      scene.active = st.at;
      scene.dirty = true;
      if (!playing) {
        /* while a step is on show, its messages keep travelling */
        if (st.move.length && !reducedMotion) timer = setTimeout(() => show(i, true), 1300);
        return;
      }
      if (step < last) timer = setTimeout(() => show(step + 1, true), reducedMotion ? 3200 : 1900);
      /* the story never ends: after the last step it rests a moment and begins again */
      else timer = setTimeout(() => show(0, false), reducedMotion ? 4200 : 3000);
    };
    if (animate && !reducedMotion && st.move.length) {
      scene.active = data.steps[Math.max(0, i - 1)].at;
      scene.dirty = true;
      let k = 0;
      const next = () => {
        if (id !== run) return;
        if (k >= st.move.length) arrive();
        else scene.send(st.move[k++], 0.95, next);
      };
      next();
    } else arrive();
    label();
  };

  playBtn.addEventListener('click', () => {
    playing = !playing;
    if (!playing) {
      clearTimeout(timer);
      label();
      return;
    }
    show(step === last ? 0 : step, false);
  });
  el.querySelector('[data-next]')!.addEventListener('click', () => {
    playing = false;
    show((step + 1) % data.steps.length, true);
  });
  el.querySelector('[data-back]')!.addEventListener('click', () => {
    playing = false;
    show((step + data.steps.length - 1) % data.steps.length, false);
  });

  const pick = (skill: string | null) => {
    for (const c of chips) {
      const on = c.dataset.icon === skill;
      if ((c.getAttribute('aria-pressed') === 'true') !== on) {
        c.setAttribute('aria-pressed', String(on));
        sketchBox(c, T);
      }
    }
    scene.filter = skill;
    scene.dirty = true;
  };
  for (const c of chips) {
    c.addEventListener('click', () => pick(c.getAttribute('aria-pressed') === 'true' ? null : c.dataset.icon!));
  }

  show(0, false);
  scenes.push(scene);
  players.push({
    el, scene, pick,
    start: () => {
      playing = true;
      label();
      timer = setTimeout(() => show(1, true), 1200);
    },
  });
});

/* ---------- the skills map: a chip jumps to the first drawing that uses it ---------- */
document.querySelectorAll<HTMLElement>('[data-jump]').forEach((chip) => {
  chip.addEventListener('click', () => {
    const skill = chip.dataset.jump!;
    const target = players.find((p) => p.el.querySelector(`.chip[data-icon="${CSS.escape(skill)}"]`));
    if (!target) return;
    target.pick(skill);
    target.el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  });
});

/* ---------- theme, resize, and the animation loop ---------- */
const refresh = () => {
  T = readTheme();
  setTheme(T);
  const flip = document.getElementById('flip');
  if (flip) flip.firstChild!.nodeValue = T.dark ? 'Flip to whiteboard' : 'Flip to blackboard';
  sketchAll(T);
  for (const s of scenes) s.redraw();
};
const flip = document.getElementById('flip');
if (flip) setupFlip(flip, () => T.dark, refresh);

const started = new WeakSet<Scene>();
const io = new IntersectionObserver((entries) => {
  for (const en of entries) {
    const scene = scenes.find((s) => s.c === en.target);
    if (!scene) continue;
    scene.visible = en.isIntersecting;
    const player = players.find((p) => p.scene === scene);
    /* a drawing plays by itself the first time it is properly in view */
    if (player && en.intersectionRatio > 0.6 && !started.has(scene) && !reducedMotion) {
      started.add(scene);
      player.start();
    }
  }
}, { threshold: [0, 0.6] });
for (const s of scenes) io.observe(s.c);

let resizeTimer: ReturnType<typeof setTimeout> | undefined;
let lastWidth = window.innerWidth;
window.addEventListener('resize', () => {
  if (window.innerWidth === lastWidth) return;
  lastWidth = window.innerWidth;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    for (const f of relayout) f();
    refresh();
  }, 120);
});

const loop = (now: number) => {
  for (const s of scenes) if (s.visible) s.frame(now);
  requestAnimationFrame(loop);
};
refresh();
requestAnimationFrame(loop);

/* the handwriting fonts change the size of every label and box, so redraw once they arrive */
document.fonts?.ready.then(() =>
  Promise.all([document.fonts.load('700 20px Caveat'), document.fonts.load('16px "Patrick Hand"')]),
).then(() => {
  for (const f of relayout) f();
  refresh();
}).catch(() => {});
