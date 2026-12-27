import type { Drawing } from '../sketch/types';

/** Sabbura: a lecture recording becomes a visual summary. */
export const sabburaRecordingToSummary: Drawing = {
  id: 'recording-to-summary',
  project: 'sabbura',
  title: 'A lecture recording becomes a visual summary',
  intro:
    'Sabbura turns a lecture recording into diagrams, a PDF and a narrated video, and every item links back to its moment in the lecture. I designed and directed it, and built it with AI coding agents under my plans and review.',
  nodes: [
    { id: 'rec', fig: 'wave', label: 'Recording', sub: 'upload', skills: ['Python'], wide: [-300, -140], narrow: [-125, -255] },
    { id: 'stt', fig: 'page', label: 'Transcript', sub: 'Whisper', skills: ['Python', 'Speech to text'], wide: [-100, -140], narrow: [0, -255] },
    { id: 'chunks', fig: 'stack', label: 'Topic chunks', sub: 'local embeddings', skills: ['Python', 'Embeddings'], wide: [100, -140], narrow: [125, -255] },
    { id: 'sum', fig: 'ai', label: 'Summary', sub: 'Claude, JSON only', skills: ['Python', 'LLM'], wide: [300, -140], narrow: [125, 0] },
    { id: 'scenes', fig: 'shapes', label: 'Scenes', sub: 'drawn by code', skills: ['Python'], wide: [300, 140], narrow: [0, 0] },
    { id: 'icons', fig: 'magnifier', label: 'Icon search', sub: 'by meaning', skills: ['Python', 'Embeddings'], wide: [100, 140], narrow: [-125, 0] },
    { id: 'pdf', fig: 'pdf', label: 'Summary page', sub: 'and PDF', skills: ['Python'], wide: [-100, 140], narrow: [-125, 255] },
    { id: 'video', fig: 'film', label: 'Narrated video', sub: 'on request', skills: ['Python', 'LLM'], wide: [-300, 140], narrow: [0, 255] },
  ],
  edges: [
    { from: 'rec', to: 'stt' }, { from: 'stt', to: 'chunks' }, { from: 'chunks', to: 'sum' }, { from: 'sum', to: 'scenes' },
    { from: 'scenes', to: 'icons' }, { from: 'icons', to: 'pdf' }, { from: 'pdf', to: 'video' },
  ],
  steps: [
    { at: 'rec', move: [], say: 'A lecture recording comes in. The app checks it and keeps a small audio copy.' },
    { at: 'stt', move: [0], say: 'The audio is cut at silences, transcribed in pieces and joined back together.' },
    { at: 'chunks', move: [1], say: 'The text becomes sentences, misheard terms are fixed, and the lecture is cut where the topic changes.' },
    { at: 'sum', move: [2], say: 'The summary takes 2 model calls per lecture. The model writes only JSON, checked against a schema.' },
    { at: 'scenes', move: [3], say: 'Code turns each section into a scene. The model never draws and never writes a timestamp.' },
    { at: 'icons', move: [4], say: 'Each shape gets an icon found by meaning, with embeddings that run locally.' },
    { at: 'pdf', move: [5], say: 'The summary page and a PDF are rendered. Every item links to its moment in the lecture.' },
    { at: 'video', move: [6], say: 'On request, a narrated video walks through the summary.' },
  ],
  notes: [
    { big: '48 to 2', text: 'model calls per lecture, chosen through measured experiments' },
    { big: '$0.019', text: 'to summarize a 70 minute lecture, down from $0.039' },
    { big: '8 stages', text: 'plus two optional ones, each with a typed contract' },
  ],
};
