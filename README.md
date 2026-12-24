# Pixel portfolio

Personal portfolio of Ho Quang Huy, fullstack developer in Da Nang: a single page with a seaside fairground hero, a project timeline and contact details.

Built with Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS 4 and Motion. Formatted with Biome.

## Features

- Day and night themes. Follows the system setting and remembers the visitor's choice
- Interactive hero: the circus tent, lighthouse and Ferris wheel stand in for letters of the title
- Separate title layouts for desktop and phone
- Project cards that rotate through the color palette automatically
- Honors the "reduce motion" setting
- Pre-rendered to static HTML, so it can be hosted anywhere

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and export the static site to `out/` |
| `npm run preview` | Serve `out/` with gzip. Use `PORT=4318 npm run preview` for another port |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run format` | Format and sort imports with Biome |
| `npm run format:check` | Check formatting without changing files |

## Editing content

Text lives in [`src/content.ts`](src/content.ts): name, intro, email, links, projects, stamps and tools.

To add a project, append an entry to `projects`:

```ts
{
  name: 'Project name',
  code: 'CODE',                 // shown large behind the heading
  keywords: ['AWS Lambda'],     // set in bold inside the responsibilities
  metric: { value: '80%', label: 'fewer requests' }, // optional
  period: 'Jan 2026 – Present', // ending in "Present" adds a "Now" badge
  description: '…',
  role: 'Backend Developer',
  fe: 'React, Next.js',
  be: 'Node.js, NestJS',
  responsibilities: ['…'],
  process: 'Scrum/Agile',
}
```

The card picks its color from its position in the list. Set `tone` to override it (`rose`, `orange`, `sea`, `brick`, `ink`, `plum` or `peach`).

The page title and description are in [`src/app/layout.tsx`](src/app/layout.tsx).

## Changing the look

| What | Where |
|---|---|
| Day and night colors | top of `src/styles.css` |
| Project card colors | `src/sections/Projects/styles.ts` |
| Tent, lighthouse, Ferris wheel, pier | `src/sections/Hero/` |
| Title layout and rocket positions | `src/sections/Hero/layout.ts` |
| Favicon | `src/app/icon.svg` |

## Generated assets

These are committed, so you only need the scripts when changing them.

| Script | Output |
|---|---|
| `python scripts/glyphs.py` | `src/glyphs.json`, the outlines of the hero title. Add any new letters to `LETTERS` first |
| `python scripts/paper.py` | paper grain and speckle textures in `src/img/` |

Both need `pip install fonttools brotli numpy pillow`.

## Project structure

```
src/
  app/          layout, page, icon, robots
  components/   header, rockets, back-to-top, shared SVG patterns
  sections/     Hero, Projects, About (one folder each)
  hooks/        useThemeMode, useCopy, useMediaQuery
  utils/        small helpers
  img/          textures
  content.ts    content
  types.ts      data types
  styles.css    theme colors, keyframes, Tailwind setup
scripts/        preview server and asset generators
```

## Deploying

Run `npm run build` and upload `out/` to any static host (Vercel, Netlify, S3 + CloudFront, GitHub Pages at a domain root).

Run Lighthouse against `npm run preview` or the deployed site, in a private window. Scores from the dev server are much lower than the real ones.
