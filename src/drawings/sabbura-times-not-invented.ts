import type { Drawing } from '../sketch/types';

/** Sabbura (v1.0.0): the model names a sentence, and code writes the time. */
export const sabburaTimesNotInvented: Drawing = {
  id: 'times-not-invented',
  project: 'sabbura',
  kicker: 'in the released version, v1.0.0',
  title: 'The AI cannot invent a time, because it never sees one',
  intro:
    'Every point in a summary links to its moment in the recording. A model that writes times will sometimes make one up, so here the model only names a sentence and code looks up the time.',
  nodes: [
    { id: 'sent', fig: 'page', label: 'Sentence 142', sub: 'starts at 14:30', skills: ['Speech to text'], wide: [-320, 0], narrow: [0, -255] },
    { id: 'model', fig: 'ai', label: 'The model', sub: 'sees only [142] and the text', skills: ['LLM', 'Structured output'], wide: [-130, -115], narrow: [-125, -90] },
    { id: 'time', fig: 'clock', label: 'The time', sub: 'stays outside the model', skills: ['Source checks'], wide: [-60, 135], narrow: [125, -90] },
    { id: 'ans', fig: 'card', args: ['142', 'yellow'], label: 'Its answer', sub: 'points to sentence 142', skills: ['Structured output'], wide: [60, -115], narrow: [-125, 80] },
    { id: 'check', fig: 'magnifier', label: 'Code checks', sub: 'was 142 really given?', skills: ['Source checks', 'Python'], wide: [250, -115], narrow: [-125, 250] },
    { id: 'out', fig: 'film', label: 'The recording', sub: 'opens at 14:30', skills: ['Source checks'], wide: [250, 135], narrow: [125, 250] },
  ],
  edges: [
    { from: 'sent', to: 'model' }, { from: 'sent', to: 'time' }, { from: 'model', to: 'ans' },
    { from: 'ans', to: 'check' }, { from: 'check', to: 'out' }, { from: 'time', to: 'out' },
  ],
  steps: [
    { at: 'sent', move: [], say: 'Every sentence of the transcript has a number and a start time. Sentence 142 starts at 14:30.' },
    { at: 'model', move: [0, 1], say: 'The model gets only the number and the text. The time stays outside, where the model cannot touch it.' },
    { at: 'ans', move: [2], say: 'The model writes a summary point and names the sentence it came from. It never writes a time.' },
    { at: 'check', move: [3], say: 'Code checks that sentence 142 was really in the part the model was given. If it was not, the model is asked again.' },
    { at: 'out', move: [4, 5], say: 'Code looks up sentence 142 and writes 14:30. A click on the point opens the recording at that moment.' },
  ],
  notes: [
    { big: 'no times', text: 'are written by the model. Code writes every one of them' },
    { big: '3 tries', text: 'in all for an answer that fails a check, then a clear failure' },
    { big: 'every point', text: 'in the summary links back to its moment in the recording' },
  ],
};
