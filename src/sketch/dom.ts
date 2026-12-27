/**
 * The parts of the look that live in the page itself, not in a canvas:
 * reading the theme tokens, the sketchy outlines around buttons and chips,
 * and flipping between whiteboard and blackboard.
 */
import rough from 'roughjs';
import { drawIcon } from './icons';
import { reducedMotion } from './engine';
import type { Theme } from './types';

const root = document.documentElement;
const NS = 'http://www.w3.org/2000/svg';

export function readTheme(): Theme {
  const cs = getComputedStyle(root);
  const g = (n: string) => cs.getPropertyValue(n).trim();
  const pair = (n: string): [string, string] => [g(`--${n}`), g(`--${n}-soft`)];
  return {
    dark: g('--mode') === 'dark',
    board: g('--board'), ink: g('--ink'), inkSoft: g('--ink-soft'),
    blue: g('--blue'), red: g('--red'), green: g('--green'),
    slip: g('--slip'), slipInk: g('--slip-ink'),
    fills: {
      yellow: pair('yellow'), sky: pair('sky'), mint: pair('mint'), pink: pair('pink'),
      orange: pair('orange'), violet: pair('violet'), red: [g('--red'), g('--pink-soft')],
    },
    raw: g,
  };
}

/** Draw the hand-drawn outline (and fill) behind one `.sk` element. */
export function sketchBox(el: HTMLElement, T: Theme) {
  el.querySelector(':scope > svg.sk-bg')?.remove();
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  if (!w || !h) return;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'sk-bg');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('aria-hidden', 'true');
  const pressed = el.getAttribute('aria-pressed') === 'true';
  const token = pressed ? '--yellow' : el.getAttribute('data-fill');
  const o: Record<string, unknown> = { stroke: T.ink, strokeWidth: 2.3, roughness: 1.3, bowing: 1.4, seed: ((w * 7 + h) % 1000) + 1 };
  if (token) {
    o.fill = T.raw(token);
    if (T.dark) Object.assign(o, { fillStyle: 'hachure', hachureGap: 6, fillWeight: 1.3, hachureAngle: -41 });
    else o.fillStyle = 'solid';
  }
  svg.appendChild(rough.svg(svg).rectangle(3, 3, w - 6, h - 6, o));
  el.appendChild(svg);
  drawIcon(el, T);
}

export function sketchAll(T: Theme) {
  document.querySelectorAll<HTMLElement>('.sk').forEach((el) => sketchBox(el, T));
}

/** Wire the flip button. `refresh` redraws everything that depends on the theme. */
export function setupFlip(button: HTMLElement, isDark: () => boolean, refresh: () => void) {
  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    const r = button.getBoundingClientRect();
    root.style.setProperty('--vx', `${r.left + r.width / 2}px`);
    root.style.setProperty('--vy', `${r.top + r.height / 2}px`);
    const apply = () => {
      root.setAttribute('data-theme', next);
      refresh();
    };
    if (document.startViewTransition && !reducedMotion) document.startViewTransition(apply);
    else apply();
    try {
      localStorage.setItem('board-theme', next);
    } catch {
      /* the choice just won't be remembered */
    }
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', refresh);
}
