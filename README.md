# Early Bird School

Production-ready static marketing site for Early Bird School, built with Next.js App Router, TypeScript (strict), and CSS Modules.

## Prerequisites

- Node.js 20.x or newer recommended (Next.js 16 supports current Node LTS)

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production build (static export)

This project is configured with `output: "export"` in `next.config.js`.

```bash
npm run build
```

The static output is written to the `out/` folder. Deploy `out/` to any static host (object storage, CDN, static hosting, and so on).

With `output: "export"`, production traffic should be served from `out/` (or your host’s equivalent). Use `npm run preview` to test that folder locally after a build, not `npm run start` (that command targets the Node server build, which this project does not produce).

### Preview the static export locally

After `npm run build`:

```bash
npm run preview
```

Then open `http://localhost:3000` to browse the exported HTML.

## Project structure

- `app/`: routes, global styles, layout, and metadata
- `components/`: reusable UI (Navbar, Footer, Hero, sections, modals, and utilities)
- `contexts/`: language and application modal state
- `hooks/`: scroll reveal, reduced motion, and counters
- `lib/`: translations and fee menu data
- `public/`: static assets (`icon.svg`, `robots.txt`, `sitemap.xml`, and `images/` for optional local files)

## Credits

- Typography: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) via `next/font/google`
- Placeholder photography: `picsum.photos`
- Hero background: `public/images/hero-school.png` (school hallway photography)
