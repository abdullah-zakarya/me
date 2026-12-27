import type { Drawing } from '../sketch/types';

/** Online institute platform: admins were logged out at random by a 0.4 second race. */
export const instituteLoginRace: Drawing = {
  id: 'login-race',
  project: 'online-institute-platform',
  title: 'Admins were logged out at random. The cause was 0.4 seconds wide',
  intro:
    'Refresh tokens are replaced on every use, so a stolen one soon stops working. The side effect showed up in real use: admins were thrown out while moving between pages.',
  nodes: [
    { id: 'admin', fig: 'person', args: ['sky'], label: 'Admin', sub: 'moving between pages', skills: [], wide: [-320, 0], narrow: [0, -255] },
    { id: 'r1', fig: 'card', args: ['1', 'sky'], label: 'Request 1', sub: 'renews the login', skills: ['Refresh rotation'], wide: [-140, -120], narrow: [-125, -100] },
    { id: 'r2', fig: 'card', args: ['2', 'pink'], label: 'Request 2', sub: '0.4 s later, with the old login', skills: ['Refresh rotation'], wide: [-140, 120], narrow: [125, -100] },
    { id: 'db', fig: 'elephant', label: 'PostgreSQL', sub: 'one step, one winner', skills: ['PostgreSQL'], wide: [60, 0], narrow: [0, 60] },
    { id: 'ok', fig: 'card', args: ['tick', 'mint'], label: 'The same new login', sub: 'for both requests', skills: ['Refresh rotation'], wide: [260, -120], narrow: [-125, 230] },
    { id: 'no', fig: 'stop', label: 'Refused', sub: 'anything older', skills: ['Refresh rotation'], wide: [260, 120], narrow: [125, 230] },
  ],
  edges: [
    { from: 'admin', to: 'r1' }, { from: 'admin', to: 'r2' }, { from: 'r1', to: 'db' },
    { from: 'r2', to: 'db' }, { from: 'db', to: 'ok' }, { from: 'db', to: 'no' },
  ],
  steps: [
    { at: 'admin', move: [], say: 'An admin moves between pages. Each page may renew the login in the background.' },
    { at: 'r1', move: [0, 2], say: 'One request renews the login. The old one is replaced.' },
    { at: 'r2', move: [1, 3], say: '0.4 seconds later a second request arrives with the login that was just replaced. It used to be refused, and the admin was logged out.' },
    { at: 'db', move: [], say: 'I found it in the logs. The fix: the renewal became a single database step that only one request can win.' },
    { at: 'ok', move: [4], say: 'The version just replaced is still accepted for 10 seconds, and leads to the same new login. Both requests succeed.' },
    { at: 'no', move: [5], say: 'Anything older is refused, and a logout always wins over a renewal.' },
  ],
  notes: [
    { big: '0.4 seconds', text: 'between the two requests, so the frontend could not fix it' },
    { big: '10 seconds', text: 'is how long the replaced version is still accepted' },
    { big: 'logout wins', text: 'over a renewal, every time' },
  ],
};
