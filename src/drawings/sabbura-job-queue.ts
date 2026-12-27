import type { Drawing } from '../sketch/types';

/** Sabbura (v1.0.0): the job queue is a PostgreSQL table, with worker takeover. */
export const sabburaJobQueue: Drawing = {
  id: 'job-queue',
  project: 'sabbura',
  kicker: 'in the released version, v1.0.0',
  title: 'A worker dies in the middle of a job, and the job still finishes',
  intro:
    'A lecture takes minutes to process, so the work runs as a job. The queue is a table in PostgreSQL, not a separate service, and a job never depends on one worker staying alive.',
  nodes: [
    { id: 'api', fig: 'server', label: 'API', sub: 'FastAPI', skills: ['FastAPI', 'Python'], wide: [-320, 0], narrow: [0, -255] },
    { id: 'db', fig: 'elephant', label: 'PostgreSQL', sub: 'the queue is a table', skills: ['PostgreSQL', 'PostgreSQL queue'], wide: [-130, 0], narrow: [0, -90] },
    { id: 'w1', fig: 'gear', label: 'Worker 1', sub: 'claims the job', skills: ['Python', 'Row locks'], wide: [70, -120], narrow: [-125, 60] },
    { id: 'w2', fig: 'gear', label: 'Worker 2', sub: 'finds nothing free', skills: ['Python', 'Row locks'], wide: [70, 120], narrow: [125, 60] },
    { id: 'beat', fig: 'clock', label: 'Heartbeat', sub: 'every 10 seconds', skills: ['PostgreSQL queue'], wide: [260, -120], narrow: [-125, 230] },
    { id: 'done', fig: 'card', args: ['tick', 'mint'], label: 'Job done', sub: 'finished stages are kept', skills: ['PostgreSQL queue'], wide: [260, 120], narrow: [125, 230] },
  ],
  edges: [
    { from: 'api', to: 'db' }, { from: 'db', to: 'w1' }, { from: 'db', to: 'w2' }, { from: 'w1', to: 'beat' }, { from: 'w2', to: 'done' },
  ],
  steps: [
    { at: 'db', move: [0], say: 'The API puts a job in a table, and PostgreSQL wakes the workers. There is no separate queue service.' },
    { at: 'w1', move: [1, 2], say: 'Two workers reach for the job. The claim is one SQL statement that skips locked rows, so only one of them gets it.' },
    { at: 'beat', move: [3], say: 'While it works, worker 1 sends a heartbeat every 10 seconds.' },
    { at: 'w1', move: [], say: 'Worker 1 dies in the middle of stage 4. Its heartbeat stops.' },
    { at: 'w2', move: [2], say: 'After 60 seconds with no heartbeat, worker 2 takes the job over.' },
    { at: 'done', move: [4], say: 'It keeps stages 1 to 3, runs stage 4 again in a clean folder, and finishes the job.' },
  ],
  notes: [
    { big: 'one statement', text: 'claims a job, so two workers can never take the same one' },
    { big: '60 seconds', text: 'without a heartbeat, and another worker takes the job over' },
    { big: '8 to 4', text: 'services in the refactor that moved the queue into PostgreSQL' },
  ],
};
