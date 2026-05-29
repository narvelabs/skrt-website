# CLAUDE.md — SKRT Website AI Operating Instructions

This file is the permanent engineering context for the SKRT (Sri Kalaram Textiles) website. Every AI assistant working on this project must read and internalize this document before touching any code.

---

## Project Overview

**Client:** Sri Kalaram Textiles (SKRT)  
**Founded:** 1989  
**Location:** SIPCOT Perundurai, Tamil Nadu, India  
**Business:** Full-scale textile manufacturer — Greige to Finished fabric  
**Tech stack:** Astro (static site, SSG), TypeScript, CSS custom properties  
**Goal:** Convert a raw HTML prototype into a production-grade Astro website

---

## Engineering Principles

### 1. Semantic HTML First
Every element must use the most semantically correct HTML tag. Never use `<div>` where `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`, `<main>`, `<aside>`, or `<figure>` applies. Headings must follow a strict hierarchy (`h1` → `h2` → `h3`). There is exactly one `<h1>` per page.

### 2. Design System Adherence
Never hardcode colors, font sizes, or spacing values directly in component styles. All values must reference CSS custom properties defined in `src/styles/tokens.css`. No magic numbers. No inline `style=""` attributes with arbitrary values.

### 3. Component Granularity
Build small, composable components. A component that does two unrelated things must be split. If you find yourself duplicating markup in two places, extract a shared component. Composition over configuration, but not at the cost of clarity.

### 4. Performance by Default
- All images use `loading="lazy"` except above-the-fold hero images
- Hero images are preloaded via `<link rel="preload">`
- No render-blocking scripts — all JS is `defer` or `type="module"`
- Web fonts loaded via `font-display: swap`
- No third-party scripts that are not strictly necessary
- Target: Lighthouse Performance ≥ 95 on desktop, ≥ 85 on mobile

### 5. Accessibility is Non-Negotiable
- All interactive elements have visible focus states
- Color contrast meets WCAG AA minimum (4.5:1 for body text, 3:1 for large text)
- All images have meaningful `alt` text or `alt=""` for decorative images
- Animated elements respect `prefers-reduced-motion`
- The mobile menu is keyboard-navigable and traps focus when open
- All form inputs have associated `<label>` elements

### 6. No Dead Code
Never leave commented-out code, unused CSS classes, or unused imports. If a pattern is removed, remove it completely.

---

## Coding Standards

### TypeScript
- Strict mode enabled (`"strict": true` in `tsconfig.json`)
- All component props must be typed with an interface or type alias
- No `any`. Use `unknown` if the type is genuinely unknown, then narrow it.
- Props interfaces are colocated with the component, not in a global types file
- Optional props use `?`. Required props do not.

### Astro Components
- File extension: `.astro`
- Component frontmatter is TypeScript
- `Props` interface is always exported if the component accepts props
- Scoped styles via `<style>` block (not `<style is:global>` unless explicitly needed for global tokens)
- No inline styles except for dynamic values bound to CSS custom properties (e.g., `style="--delay: 0.2s"`)
- Client-side JS goes in `<script>` blocks using `is:inline` only when strictly necessary; prefer `src/scripts/` modules

### CSS
- **Tailwind CSS v4** via `@tailwindcss/vite` — primary styling approach
- Design tokens defined in `src/styles/global.css` as a `@theme` block (not `tokens.css`)
- CSS custom property names in `@theme`: `--color-{name}`, `--font-{name}`, `--text-{name}`, `--shadow-{name}` (no `--skrt-` prefix)
- Complex gradients and ARIA-driven state selectors go in `<style>` blocks — do not force these into Tailwind arbitrary values
- Use `clamp()` for fluid typography — never fixed `px` font sizes on headings
- Breakpoints: Tailwind's `md` (768px) for tablet/mobile split, `lg` (1024px) for desktop
- Mobile-first: write default classes for mobile, add `md:` and `lg:` modifiers for larger screens
- Prefer CSS Grid for two-dimensional layouts, Flexbox for one-dimensional
- No `!important` in component styles

### Naming Conventions
- Component files: `PascalCase.astro` (e.g., `SectorCard.astro`, `HeroStats.astro`)
- Layout files: `PascalCase.astro` in `src/layouts/`
- Page files: `kebab-case.astro` in `src/pages/`
- Tailwind color tokens: `bg-violet`, `text-ink`, `text-warm`, `text-ghost`, `text-dim`, `bg-canvas`, `bg-obsidian`, `bg-midnight`
- CSS class names in Astro scoped `<style>` blocks: `kebab-case`
- TypeScript interfaces: `PascalCase` prefixed with the component name (e.g., `SectorCardProps`)
- Content/data constants: `SCREAMING_SNAKE_CASE` in `src/data/`

---

## Architectural Constraints

### Rendering Strategy
This is a **fully static site** (Astro SSG, `output: 'static'`). No SSR. No server endpoints. No database calls at runtime. All data is authored in TypeScript data files under `src/data/` and consumed at build time.

### CSS Framework
Tailwind CSS v4 is the project's styling framework, added via `@tailwindcss/vite` in `astro.config.mjs`. Do not add any other CSS frameworks (Bootstrap, UnoCSS, etc.). Do not use `@apply` — write actual Tailwind classes in the HTML template. Scoped `<style>` blocks are reserved for ARIA-driven state selectors, multi-layer gradients, and `nth-child` rules that cannot be cleanly expressed as Tailwind classes.

### No JavaScript Frameworks for Components
Do not add React, Vue, or Svelte unless a specific interactive feature demonstrably cannot be built in vanilla JS. All current interactivity (scroll reveals, parallax, mobile menu, ticker) is vanilla JS and must remain so.

### Image Strategy
- All images go in `src/assets/images/` and are imported into components (Astro processes them)
- Use Astro's `<Image>` component from `astro:assets` for all content images
- Provide `width` and `height` on all `<Image>` components to prevent layout shift
- Base64-embedded images from the prototype must be extracted to actual image files

### Section Structure
Every page section follows this wrapper pattern:
```astro
<section class="section-name" aria-labelledby="section-name-heading">
  <div class="container">
    <!-- content -->
  </div>
</section>
```
The `.container` class enforces `max-width: 1200px` and horizontal padding. Never put `max-width` directly on a section.

---

## SEO Requirements

- Page `<title>` follows pattern: `{Page Title} | SKRT — Sri Kalaram Textiles`
- Every page has a unique `<meta name="description">` under 160 characters
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Canonical URL on every page
- Structured data: `Organization` schema on the homepage (JSON-LD in `<head>`)
- `robots.txt` and `sitemap.xml` generated by Astro's sitemap integration
- All images have descriptive filenames (not `img1.jpg`)
- No orphan pages — every page is reachable from the navigation

---

## Responsiveness Requirements

| Breakpoint | Width | Notes |
|---|---|---|
| Desktop | ≥ 1025px | Full layout, all elements visible |
| Tablet | 769px – 1024px | Reduced columns, adjusted padding |
| Mobile | 481px – 768px | Single column, hamburger nav, stacked content |
| Small mobile | ≤ 480px | Smallest font sizes, tightest padding |

- The navigation collapses to a hamburger at ≤ 768px
- Stat cards stack vertically on mobile
- Section grids go from 3-col → 2-col → 1-col across breakpoints
- Hero content becomes full-width on mobile; background image fades vertically
- Padding scales: `64px` desktop → `40px` tablet → `24px` mobile → `20px` small mobile
- Touch targets must be ≥ 44×44px on mobile

---

## Animation Philosophy

- Scroll-reveal animations use `IntersectionObserver` — elements animate in once when they enter the viewport
- Stagger delays are applied via `--delay` CSS custom property set inline on each child
- All animations default to `off` for `prefers-reduced-motion: reduce`
- Duration guidelines: micro-interactions 150–250ms, reveals 400–600ms, page-level 600–900ms
- Easing: `ease-out` for reveals/entrances, `ease-in-out` for toggles
- No animation should block user interaction

---

## What Not to Do

- Do not implement features that are not in scope (infinite scroll, blog, e-commerce, CMS integration)
- Do not add npm packages without discussing it first — every dependency is a liability
- Do not write CSS that assumes a specific viewport height (`100vh`) without a `min-height` fallback for mobile browsers
- Do not use `position: fixed` for anything other than the navigation
- Do not skip the `alt` attribute on any `<img>` element
- Do not use `document.write`, `eval`, or `innerHTML` for user-generated content
- Do not add tracking scripts (Google Analytics, etc.) without explicit client approval
- Do not commit build artifacts, `.env` files, or `node_modules`
