import type { Drawing } from '../sketch/types';

/** Afaaq: two requests and one seat left, and the lock that first made it worse. */
export const afaaqLastSeat: Drawing = {
  id: 'last-seat',
  project: 'afaaq',
  kicker: 'built and tested, not launched yet',
  title: 'Two admins, one seat left, and the lock that first made it worse',
  intro:
    'A plan allows five teachers and four are active. Two admins invite a teacher in the same moment. Exactly one of them may succeed.',
  nodes: [
    { id: 'a1', fig: 'person', args: ['sky'], label: 'Admin 1', sub: 'invites a teacher', skills: [], wide: [-320, -110], narrow: [-125, -255] },
    { id: 'a2', fig: 'person', args: ['pink'], label: 'Admin 2', sub: 'in the same moment', skills: [], wide: [-320, 110], narrow: [125, -255] },
    { id: 'lock', fig: 'padlock', label: 'Row lock', sub: 'on the academy row', skills: ['Row locks', 'Deadlocks', 'PostgreSQL', 'Idempotency'], wide: [-60, 0], narrow: [0, -90] },
    { id: 'db', fig: 'elephant', label: 'PostgreSQL', sub: '4 of 5 seats used', skills: ['PostgreSQL'], wide: [140, 0], narrow: [0, 120] },
    { id: 'ok', fig: 'card', args: ['tick', 'mint'], label: 'Teacher added', sub: '5 of 5', skills: [], wide: [320, -110], narrow: [-125, 255] },
    { id: 'no', fig: 'stop', label: 'Refused', sub: 'seats are full', skills: [], wide: [320, 110], narrow: [125, 255] },
    { id: 'tests', fig: 'tests', label: 'Tests', sub: 'send both at once', skills: ['Race tests', 'Testing'], wide: [-60, 200], narrow: [125, -90] },
  ],
  edges: [
    { from: 'a1', to: 'lock' }, { from: 'a2', to: 'lock' }, { from: 'lock', to: 'db' },
    { from: 'db', to: 'ok' }, { from: 'db', to: 'no' }, { from: 'tests', to: 'lock' },
  ],
  steps: [
    { at: 'db', move: [], say: 'A plan allows five teachers and four are active. Two admins invite a teacher in the same moment.' },
    { at: 'db', move: [0, 1], say: 'With no lock, both requests read "4 of 5" and both add one. The academy ends with six teachers.' },
    { at: 'lock', move: [], say: 'My first fix, a normal row lock, made it worse: the two requests froze each other. The cause was hidden. Saving the idempotency key already takes a light lock on the same row.' },
    { at: 'ok', move: [0, 2, 3], say: 'A weaker lock does not clash with that light lock, but still makes the requests take turns. Admin 1 counts 4 of 5 and adds the teacher.' },
    { at: 'no', move: [1, 2, 4], say: 'Admin 2 had to wait. It counts again, finds 5 of 5, and is refused.' },
    { at: 'tests', move: [5], say: 'Tests send both requests at once, so the problem cannot come back unnoticed.' },
  ],
  notes: [
    { big: 'about 60', text: 'tests are named for two things happening in the same moment' },
    { big: 'one order', text: 'of locks for every route removed the other deadlocks I found' },
    { big: '5 records', text: 'of decisions tell this story step by step' },
  ],
};
