import type { Drawing } from '../sketch/types';

/** How Sabbura and Afaaq are built: AI coding agents under plans, gates and review. */
export const processAgentsUnderGates: Drawing = {
  id: 'agents-under-gates',
  project: 'process',
  title: 'I plan and review. AI agents write the code, test first',
  intro:
    'Sabbura and Afaaq are built with AI coding agents. That only works with a process around it, so I say plainly what is mine: the plans, the decisions and the review.',
  nodes: [
    { id: 'me', fig: 'person', args: ['sky'], label: 'Me', sub: 'requirements, design', skills: [], wide: [-320, 0], narrow: [-125, -255] },
    { id: 'plan', fig: 'plan', label: 'Plan and decisions', sub: 'specs, ADRs, gates', skills: ['Specs and ADRs'], wide: [-160, 0], narrow: [0, -255] },
    { id: 'agent', fig: 'robot', args: ['AI'], label: 'AI agents', sub: 'write the code', skills: ['AI coding agents'], wide: [0, 0], narrow: [125, -255] },
    { id: 'tests', fig: 'tests', label: 'Tests first', sub: 'real PostgreSQL and Redis', skills: ['Testing', 'AI coding agents'], wide: [160, 0], narrow: [125, 0] },
    { id: 'review', fig: 'magnifier', label: 'Review', sub: 'before anything merges', skills: ['Pull requests'], wide: [320, 0], narrow: [0, 0] },
  ],
  edges: [
    { from: 'me', to: 'plan' }, { from: 'plan', to: 'agent' }, { from: 'agent', to: 'tests' }, { from: 'tests', to: 'review' },
  ],
  steps: [
    { at: 'me', move: [], say: 'I start from the requirement and decide the design myself.' },
    { at: 'plan', move: [0], say: 'I write the plan and the architecture decisions. Each step has a gate that I approve before the next one starts.' },
    { at: 'agent', move: [1], say: 'AI coding agents write the code from that plan.' },
    { at: 'tests', move: [2], say: 'Tests come first, and the integration tests run against real PostgreSQL and Redis.' },
    { at: 'review', move: [3], say: 'Nothing merges without review. On Sabbura I approve every pull request myself.' },
  ],
  notes: [
    { big: 'about 1,000', text: 'automated tests on Sabbura' },
    { big: '240', text: 'test files on Afaaq' },
    { big: 'every PR', text: 'on Sabbura is approved by me before it merges' },
  ],
};
