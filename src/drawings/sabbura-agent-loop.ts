import type { Drawing } from '../sketch/types';

/**
 * Sabbura: the ReAct agent that draws one close-up of the Animated lecture.
 * This ran as an experiment on real lectures. It is not in the released app,
 * and the search looks in a library of pictures, not documents.
 */
export const sabburaAgentLoop: Drawing = {
  id: 'agent-loop',
  project: 'sabbura',
  kicker: 'an experiment that ran on real lectures · not in the released app',
  title: 'An agent that thinks, searches, draws, looks at its own drawing and fixes it',
  intro:
    'To turn narration into a picture, the agent works in a loop: think, act, observe. Search is a tool it can call in the middle of its work. This ran as an experiment on whole lectures and its results shaped the app.',
  nodes: [
    { id: 'lines', fig: 'page', label: 'Narration', sub: 'a few lines', skills: [], wide: [-330, -50], narrow: [-125, -255] },
    { id: 'think', fig: 'thought', label: 'Think', sub: 'Claude Haiku', skills: ['ReAct agents', 'LLM'], wide: [-150, -50], narrow: [0, -255] },
    { id: 'search', fig: 'magnifier', label: 'Search tool', sub: 'called by the agent', skills: ['ReAct agents', 'RAG as a tool', 'Tool calling'], wide: [40, -170], narrow: [125, -255] },
    { id: 'index', fig: 'gallery', label: 'Picture library', sub: 'vector index', skills: ['RAG as a tool', 'Embeddings'], wide: [250, -170], narrow: [125, -60] },
    { id: 'draw', fig: 'shapes', label: 'Drawing', sub: 'written as JSON', skills: ['Structured output', 'LLM'], wide: [40, 80], narrow: [-125, -20] },
    { id: 'cam', fig: 'camera', label: 'Code checks it', sub: 'and photographs each step', skills: ['Self-correction', 'Python'], wide: [250, 80], narrow: [70, 200] },
    { id: 'best', fig: 'card', args: ['tick', 'mint'], label: 'Better version', sub: 'is the one used', skills: ['Self-correction'], wide: [-150, 190], narrow: [-125, 200] },
  ],
  edges: [
    { from: 'lines', to: 'think' }, { from: 'think', to: 'search' }, { from: 'search', to: 'index' }, { from: 'index', to: 'think', bend: 26 },
    { from: 'think', to: 'draw' }, { from: 'draw', to: 'cam' }, { from: 'cam', to: 'think', bend: -34 }, { from: 'draw', to: 'best' },
  ],
  steps: [
    { at: 'lines', move: [], say: 'The agent gets a few lines of narration. It is told what to teach, not where things go.' },
    { at: 'think', move: [0], say: 'Think: what happens here, and what picture would show it?' },
    { at: 'index', move: [1, 2], say: 'Act: it calls the search tool, which looks in a vector index of 331 props and 1,403 icons. It can ask for a thing or for an event, like "the way is blocked".' },
    { at: 'think', move: [3], say: 'Observe: the nearest pictures come back, with what each one can do.' },
    { at: 'draw', move: [4], say: 'Act: it writes the drawing as JSON.' },
    { at: 'cam', move: [5], say: 'Code checks the drawing and photographs every step of it.' },
    { at: 'think', move: [6], say: 'Observe: the agent sees its own drawing as an image, with the faults that code found.' },
    { at: 'best', move: [4, 7], say: 'It fixes the drawing once. If the second version scores clearly worse, the first one is kept.' },
  ],
  notes: [
    { big: '$0.08 to $0.11', text: 'to draw a whole lecture, 18 to 20 close-ups, with Claude Haiku' },
    { big: 'a tool', text: 'is what search is here. The agent calls it when it needs a picture' },
    { big: 'experiment', text: 'run on real lectures and measured. Not in the released app' },
  ],
};
