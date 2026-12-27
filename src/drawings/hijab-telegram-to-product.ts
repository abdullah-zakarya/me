import type { Drawing } from '../sketch/types';

/** Islamic Hijab: a supplier's Telegram post becomes a draft product. */
export const hijabTelegramToProduct: Drawing = {
  id: 'telegram-to-product',
  project: 'hijab',
  title: "A supplier's Telegram post becomes a product, with no typing",
  intro:
    'Islamic Hijab is a wholesale store. I built everything except the frontend: the API, the AI pipeline, the image worker and the deployment. Press play and watch one post travel through the pipeline.',
  nodes: [
    { id: 'tg', fig: 'phone', label: 'Telegram', sub: 'supplier channel', skills: [], wide: [-320, -145], narrow: [-125, -255] },
    { id: 'bot', fig: 'robot', label: 'Bot', sub: 'Node.js', skills: ['Node.js', 'Docker'], wide: [-160, -145], narrow: [0, -255] },
    { id: 'q1', fig: 'rabbit', label: 'RabbitMQ', sub: 'raw-posts queue', skills: ['RabbitMQ'], wide: [0, -145], narrow: [125, -255] },
    { id: 'parser', fig: 'ai', label: 'AI parser', sub: 'Node.js + LLM', skills: ['Node.js', 'LLM', 'Docker'], wide: [160, -145], narrow: [125, 0] },
    { id: 'q2', fig: 'rabbit', label: 'RabbitMQ', sub: 'parsed-products queue', skills: ['RabbitMQ'], wide: [320, -145], narrow: [0, 0] },
    { id: 'editor', fig: 'picture', label: 'Image editor', sub: 'Python', skills: ['Python', 'Docker'], wide: [320, 145], narrow: [-125, 0] },
    { id: 'api', fig: 'server', label: 'API', sub: 'NestJS', skills: ['NestJS', 'Docker'], wide: [160, 145], narrow: [-125, 255] },
    { id: 'draft', fig: 'elephant', label: 'PostgreSQL', sub: 'draft product', skills: ['PostgreSQL'], wide: [0, 145], narrow: [0, 255] },
    { id: 'live', fig: 'shop', label: 'The store', sub: 'live product', skills: ['NestJS'], wide: [-160, 145], narrow: [125, 255] },
  ],
  edges: [
    { from: 'tg', to: 'bot' }, { from: 'bot', to: 'q1' }, { from: 'q1', to: 'parser' }, { from: 'parser', to: 'q2' },
    { from: 'q2', to: 'editor' }, { from: 'editor', to: 'api' }, { from: 'api', to: 'draft' }, { from: 'draft', to: 'live' },
  ],
  steps: [
    { at: 'tg', move: [], say: 'A supplier posts photos and Arabic text in a Telegram channel.' },
    { at: 'bot', move: [0], say: 'The bot saves the photos to a shared volume and gives the job an ID.' },
    { at: 'q1', move: [1], say: 'A small message enters the raw-posts queue. It carries file paths, never the image bytes.' },
    { at: 'parser', move: [2], say: 'The AI parser turns the Arabic text and one photo into an English product with prices in USD.' },
    { at: 'q2', move: [3], say: 'The result moves to the parsed-products queue.' },
    { at: 'editor', move: [4], say: 'The image editor removes the watermarks from every photo, using an existing model.' },
    { at: 'draft', move: [5, 6], say: 'It uploads the product to the API, which saves it as a draft.' },
    { at: 'live', move: [7], say: 'An admin reviews the draft and promotes it. The product is live.' },
  ],
  notes: [
    { big: '5,000+ items', text: 'a month go through this pipeline' },
    { big: 'under $3', text: 'a month in model API cost' },
    { big: '3 services', text: 'in 2 languages, joined by durable queues' },
  ],
};
