import type { Drawing } from '../sketch/types';

/** Islamic Hijab: live updates can go silent, so a poller runs beside them. */
export const hijabNeverMissAPost: Drawing = {
  id: 'never-miss-a-post',
  project: 'islamic-hijab',
  title: 'Supplier channels went quiet with no error. A poller fixed it',
  intro:
    'Older supplier channels stopped sending live updates after a while, and nothing reported a fault. A poller now runs beside the live line, and both feed the same code.',
  nodes: [
    { id: 'tg', fig: 'phone', label: 'Telegram', sub: 'supplier channel', skills: [], wide: [-320, 0], narrow: [0, -255] },
    { id: 'live', fig: 'bell', label: 'Live updates', sub: 'can go silent', skills: ['Node.js'], wide: [-130, -125], narrow: [-125, -110] },
    { id: 'poll', fig: 'clock', label: 'Poller', sub: 'every 60 seconds', skills: ['Polling fallback', 'Scheduled jobs', 'Rate limits', 'Node.js'], wide: [-130, 125], narrow: [125, -110] },
    { id: 'seen', fig: 'magnifier', label: 'Seen before?', sub: 'channel + message', skills: ['Idempotency'], wide: [70, 0], narrow: [0, 40] },
    { id: 'q', fig: 'rabbit', label: 'RabbitMQ', sub: 'a new post goes on', skills: ['RabbitMQ'], wide: [270, -125], narrow: [-125, 190] },
    { id: 'drop', fig: 'stop', label: 'Dropped', sub: 'the second copy', skills: ['Idempotency'], wide: [270, 125], narrow: [125, 190] },
  ],
  edges: [
    { from: 'tg', to: 'live' }, { from: 'tg', to: 'poll' }, { from: 'live', to: 'seen' },
    { from: 'poll', to: 'seen' }, { from: 'seen', to: 'q' }, { from: 'seen', to: 'drop' },
  ],
  steps: [
    { at: 'tg', move: [], say: 'A supplier posts a new item in a Telegram channel.' },
    { at: 'q', move: [0, 2, 4], say: 'Normally the post arrives as a live update and goes straight onto the queue.' },
    { at: 'live', move: [], say: 'The problem: the Telegram library can silently stop delivering updates for a channel. Older channels went quiet until the bot was restarted.' },
    { at: 'poll', move: [1], say: 'So a poller asks every channel, once a minute, for anything newer than the last message it saw.' },
    { at: 'q', move: [3, 4], say: 'A missed post is rescued and takes the same path as a live one.' },
    { at: 'drop', move: [0, 1, 2, 3, 5], say: 'When both lines deliver the same post, a check on channel plus message drops the second copy.' },
    { at: 'poll', move: [], say: 'Later the poller itself hit Telegram\'s flood limit when it rescued many posts at once. It now pauses 2 seconds after each one.' },
  ],
  notes: [
    { big: '60 seconds', text: 'is the longest a post can wait when the live line is silent' },
    { big: '2 seconds', text: "pause after each rescued post keeps the poller under Telegram's flood limit" },
    { big: '100 posts', text: 'wait in a buffer inside the bot while RabbitMQ is down' },
  ],
};
