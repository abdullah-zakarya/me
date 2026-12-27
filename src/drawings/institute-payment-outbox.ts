import type { Drawing } from '../sketch/types';

/** Online institute platform: a payment decision that is never lost (transactional outbox). */
export const institutePaymentOutbox: Drawing = {
  id: 'payment-outbox',
  project: 'institute',
  title: 'A payment decision that is never lost, even if the server stops',
  intro:
    'Students pay by bank transfer and upload proof. When an admin approves it, the approval must reach the subscription and the student, even if the server stops at the worst moment. I built the backend and the deployment.',
  nodes: [
    { id: 'student', fig: 'person', args: ['sky'], label: 'Student', sub: 'pays by transfer', skills: [], wide: [-330, -140], narrow: [-125, -255] },
    { id: 'claim', fig: 'receipt', label: 'Payment claim', sub: 'private proof file', skills: ['NestJS'], wide: [-165, -140], narrow: [0, -255] },
    { id: 'admin', fig: 'person', args: ['yellow'], label: 'Admin', sub: 'approves', skills: [], wide: [0, -140], narrow: [125, -255] },
    { id: 'tx', fig: 'cabinet', label: 'One transaction', sub: 'PostgreSQL', skills: ['PostgreSQL', 'Transactional outbox', 'NestJS'], wide: [165, -140], narrow: [125, 0] },
    { id: 'relay', fig: 'gear', label: 'Relay job', sub: 'Bull queue', skills: ['Bull queues', 'Transactional outbox'], wide: [330, -140], narrow: [125, 255] },
    { id: 'sweep', fig: 'clock', label: 'Sweep', sub: 'every 30 s', skills: ['Scheduled jobs', 'Transactional outbox'], wide: [0, 150], narrow: [-125, 255] },
    { id: 'sub', fig: 'card', args: ['tick', 'mint'], label: 'Subscription', sub: 'activated once', skills: ['Idempotency', 'NestJS'], wide: [165, 150], narrow: [0, 255] },
    { id: 'bell', fig: 'bell', label: 'Student notified', sub: 'Socket.IO + email', skills: ['Socket.IO'], wide: [330, 150], narrow: [125, 500] },
  ],
  edges: [
    { from: 'student', to: 'claim' }, { from: 'claim', to: 'admin' }, { from: 'admin', to: 'tx' }, { from: 'tx', to: 'relay' },
    { from: 'relay', to: 'sub' }, { from: 'relay', to: 'bell' }, { from: 'tx', to: 'sweep' }, { from: 'sweep', to: 'sub' },
  ],
  steps: [
    { at: 'student', move: [], say: 'A student opens a payment and gets a reference code. Asking twice returns the same open payment.' },
    { at: 'claim', move: [0], say: 'They upload proof of the transfer. The file stays private.' },
    { at: 'admin', move: [1], say: 'An admin reviews the claim and approves it.' },
    { at: 'tx', move: [2], say: 'The new status, an audit row and an outbox row are written in one database transaction. All three, or none.' },
    { at: 'relay', move: [3], say: 'After the commit, a relay job picks up the outbox row and sends the event.' },
    { at: 'sub', move: [5, 4], say: 'The student is notified and the subscription is activated.' },
    { at: 'sweep', move: [6], say: 'If the server stops before the relay runs, a sweep finds the row left behind 30 seconds later.' },
    { at: 'sub', move: [7], say: 'The sweep sends it. If the event arrives twice, the subscription recognises it and ignores the second one.' },
  ],
  notes: [
    { big: '8 tries', text: 'with growing waits, then a dead-letter queue' },
    { big: 'every 30 s', text: 'the sweep looks for rows left behind' },
    { big: '1,156 tests', text: 'pass on this backend, 320 of them against real PostgreSQL and Redis' },
  ],
};
