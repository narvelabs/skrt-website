# SKRT — Sri Kalaram Textiles

Official website for Sri Kalaram Textiles (SKRT), a full-scale textile manufacturer founded in 1989, based in SIPCOT Perundurai, Tamil Nadu, India.

## Tech Stack

- [Astro](https://astro.build) — static site generator (SSG)
- TypeScript — strict mode
- Vanilla CSS — design tokens via CSS custom properties
- Vanilla JS — scroll reveals, mobile menu, parallax

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Commands

| Command         | Description                        |
|-----------------|------------------------------------|
| `npm run dev`   | Start local dev server at `localhost:4321` |
| `npm run build` | Build production site to `dist/`   |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro TypeScript checks        |

## Project Structure

```
src/
├── assets/       # Images and static assets (processed by Astro)
├── components/   # Reusable Astro components
├── data/         # Content and configuration as TypeScript constants
├── layouts/      # Page layout components
├── pages/        # File-based routing (.astro pages)
├── scripts/      # Client-side JavaScript modules
└── styles/       # Global styles and design tokens (tokens.css)
public/           # Files copied as-is to dist/
raw/              # Original HTML prototype (reference only)
```

## Design System

All colors, spacing, and typography are defined as CSS custom properties in `src/styles/tokens.css` using the naming convention `--skrt-{category}-{name}`. No utility frameworks — full visual control through scoped component styles.

## Deployment

The site builds to a fully static `dist/` folder. Deploy to any static host (Netlify, Vercel, Cloudflare Pages, etc.). The production URL is `https://skrt.in`.
