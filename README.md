# abdullahzakaria.com

My portfolio. It looks like a whiteboard drawn with markers in light mode and a blackboard drawn with chalk in dark mode. Every project is shown as a hand-drawn 3D diagram that plays step by step.

## Run it

```bash
yarn install
yarn dev      # local preview
yarn check    # type check
yarn build    # static site in dist/
```

## How it is put together

| Path | What it holds |
|---|---|
| `src/site.ts` | Names, contact details and how each project is named in public. Change these here only. |
| `src/drawings/` | One data file per drawing: its parts, arrows, steps with captions, and the skills each part proves. |
| `src/sketch/engine.ts` | The 3D sketch engine. Draws any drawing on a canvas with Rough.js. |
| `src/sketch/figures.ts` | The things that stand on the board (the RabbitMQ rabbit, the PostgreSQL drum, a gear, a person and so on). |
| `src/sketch/icons.ts` | The small hand-drawn marks on the skill chips. |
| `src/skills.ts` | Which group each skill belongs to. |
| `src/styles/board.css` | Every colour, font and stroke, as tokens for both modes. |

## Rules for changes

- A new drawing is a new file in `src/drawings/`, added to `src/drawings/index.ts`. It needs no new component.
- A technology is never drawn as a plain box. Give it a figure in `figures.ts` that looks like the thing.
- A skill appears on the site only when a drawing uses it. The skills map is built from the drawings.
- Say only what the code or I can confirm. The online institute's client is never named.
- `public/Abdullah_Zakaria_CV.pdf` is made from the general CV, which is kept outside this repository.

## Deploying

Cloudflare builds the site with `yarn build` and deploys it with `npx wrangler deploy`.
`wrangler.jsonc` names the Worker `abdullahzakaria-site`, which is the one abdullahzakaria.com is attached to. Do not rename it.
