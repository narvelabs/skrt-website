# Technical Specification — SKRT Website

Architecture reference for the Astro implementation. Read alongside `CLAUDE.md` and `docs/design-system.md`.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Astro | `^4.x` |
| Language | TypeScript | `^5.x` |
| Styling | CSS Custom Properties + Scoped Astro styles | — |
| Image optimization | `astro:assets` built-in | — |
| Sitemap | `@astrojs/sitemap` | latest |
| Icons | Inline SVG (no icon library) | — |
| Fonts | Google Fonts (self-hosted via fontsource or CDN with preconnect) | — |
| Deployment | Static output (SSG) | — |

No CSS frameworks. No component frameworks (React/Vue/Svelte). No JS runtimes at the edge.

---

## Astro Configuration

```ts
// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://skrt.in',  // update to actual domain
  output: 'static',
  integrations: [sitemap()],
  build: {
    assets: '_assets',
  },
  image: {
    domains: [],  // no external image domains
  },
  compressHTML: true,
});
```

---

## Folder Structure

```
skrt-website/
├── public/                     # Copied verbatim to dist — no processing
│   ├── favicon.ico
│   ├── robots.txt
│   └── og-image.jpg            # Open Graph image (1200×630)
│
├── src/
│   ├── assets/
│   │   └── images/             # All images (processed by Astro)
│   │       ├── hero-fabric.jpg
│   │       ├── sustain-turbines.jpg
│   │       ├── about-fabric-rolls.jpg
│   │       └── contact-linen.jpg
│   │
│   ├── components/
│   │   ├── ui/                 # Primitive UI components
│   │   │   ├── Button.astro
│   │   │   ├── Badge.astro
│   │   │   ├── Eyebrow.astro
│   │   │   ├── IconWrap.astro
│   │   │   └── StatCard.astro
│   │   │
│   │   ├── nav/
│   │   │   ├── Navbar.astro
│   │   │   └── MobileMenu.astro
│   │   │
│   │   ├── sections/           # Full page sections (one file per section)
│   │   │   ├── Hero.astro
│   │   │   ├── Sectors.astro
│   │   │   ├── Process.astro
│   │   │   ├── Sustainability.astro
│   │   │   ├── GreenTicker.astro
│   │   │   ├── About.astro
│   │   │   └── Contact.astro
│   │   │
│   │   └── shared/             # Cross-section shared patterns
│   │       ├── SectionHeader.astro
│   │       └── Container.astro
│   │
│   ├── data/                   # Static data — all authored content
│   │   ├── sectors.ts
│   │   ├── process-steps.ts
│   │   ├── stats.ts
│   │   ├── sustainability.ts
│   │   └── site.ts             # Site-wide constants (name, tagline, contact info)
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro    # HTML shell: <head>, <body>, fonts, global styles
│   │
│   ├── pages/
│   │   └── index.astro         # Homepage — assembles all section components
│   │
│   ├── scripts/                # Vanilla JS modules (loaded via <script src>)
│   │   ├── mobile-menu.ts
│   │   ├── scroll-reveal.ts
│   │   └── parallax.ts
│   │
│   └── styles/
│       ├── tokens.css          # All CSS custom properties on :root
│       ├── global.css          # Reset, body defaults, .container
│       └── animations.css      # @keyframes, prefers-reduced-motion gate
│
├── docs/                       # Engineering documentation (this folder)
├── raw/                        # Original prototype
├── CLAUDE.md                   # AI operating instructions
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## Rendering Strategy

**Output:** `static` — every page is pre-rendered at build time to static HTML.  
**No SSR.** No `server` output. No API routes. No runtime data fetching.

All content is authored in TypeScript data files (`src/data/`). Components consume these at build time via imports.

### Why Static

- Maximum Lighthouse scores (no server latency, no hydration overhead)
- Free to host on any CDN (Netlify, Vercel, Cloudflare Pages, GitHub Pages)
- No database or server maintenance for the client
- Perfect fit for a brochure/marketing site with content that changes infrequently

---

## Component Organization

### Hierarchy

```
BaseLayout.astro
└── index.astro (page)
    ├── Navbar.astro
    │   └── MobileMenu.astro
    ├── Hero.astro
    │   └── StatCard.astro (×3)
    ├── Sectors.astro
    │   └── SectorCard.astro (×6)
    ├── Process.astro
    │   └── ProcessStep.astro (×6)
    ├── Sustainability.astro
    │   ├── SustainCard.astro (×4)
    │   └── SustainStat.astro (×2)
    ├── GreenTicker.astro
    ├── About.astro
    │   ├── AboutStat.astro (×4)
    │   └── MvvCard.astro (×3)
    └── Contact.astro
        └── ContactCard.astro (×2)
```

### Component Rules

- **Section components** (`src/components/sections/`) are page-level only. They are never nested inside another section component.
- **UI primitives** (`src/components/ui/`) are fully generic — zero business logic, zero hardcoded content.
- **Data** never lives in components. Components receive data as props from the page or from a section that imports from `src/data/`.

---

## CSS Strategy

### Layer Order

1. `tokens.css` — Custom property definitions (`:root`)
2. `global.css` — Box model reset, body font, `.container`, section base styles
3. `animations.css` — `@keyframes` declarations and `prefers-reduced-motion` gate
4. Per-component `<style>` blocks — scoped, override-free

### Scoping

Astro's scoped styles use attribute selectors under the hood. Rely on this for component isolation. Never use BEM or complex namespacing — class names can be simple inside a scoped block.

### Custom Property Naming

Pattern: `--skrt-{category}-{name}-{modifier}`

Examples:
- `--skrt-color-violet`
- `--skrt-text-hero`
- `--skrt-space-8`
- `--skrt-radius-xl`
- `--skrt-shadow-lg`

### Dynamic Values via CSS Custom Properties

Pass runtime values (e.g., stagger delay, parallax offset) as inline custom properties, not inline styles:

```astro
<!-- Component -->
<div class="step" style={`--delay: ${index * 0.08}s`}>

<!-- Style -->
<style>
  .step {
    transition-delay: var(--delay, 0s);
  }
</style>
```

---

## TypeScript Standards

### `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "strictNullChecks": true,
    "noUncheckedIndexedAccess": true,
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@data/*": ["src/data/*"],
      "@styles/*": ["src/styles/*"],
      "@assets/*": ["src/assets/*"]
    }
  }
}
```

### Data File Pattern

```ts
// src/data/sectors.ts
export interface Sector {
  id: string;
  name: string;
  description: string;
  icon: string;  // SVG path string
}

export const SECTORS: Sector[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Medical',
    description: 'Antimicrobial and hygienic fabrics for hospitals, clinics, and medical linen.',
    icon: '...',
  },
  // ...
];
```

### Component Props Pattern

```astro
---
// src/components/ui/Button.astro
export interface Props {
  variant?: 'primary' | 'secondary' | 'ghost-dark' | 'green';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  class?: string;
}

const {
  variant = 'primary',
  size = 'md',
  href,
  class: className,
} = Astro.props;
---
```

---

## Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Astro component files | PascalCase | `SectorCard.astro` |
| Page files | kebab-case | `index.astro` |
| TypeScript data files | kebab-case | `sectors.ts` |
| Data constants | SCREAMING_SNAKE_CASE | `SECTORS`, `PROCESS_STEPS` |
| TypeScript interfaces | PascalCase | `SectorCardProps` |
| CSS custom properties | `--skrt-category-name` | `--skrt-color-violet` |
| CSS classes (scoped) | kebab-case | `sector-card`, `hero-content` |
| Image files | kebab-case descriptive | `hero-fabric.jpg` |
| Script modules | kebab-case | `scroll-reveal.ts` |

---

## SEO Structure

### `BaseLayout.astro` Head

```astro
---
export interface Props {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
}

const {
  title,
  description,
  canonicalUrl = Astro.url.href,
  ogImage = '/og-image.jpg',
} = Astro.props;

const fullTitle = `${title} | SKRT — Sri Kalaram Textiles`;
---
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalUrl} />

  <!-- Open Graph -->
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="SKRT — Sri Kalaram Textiles" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

  <!-- Preload hero image -->
  <link rel="preload" as="image" href="/images/hero-fabric.jpg" />

  <!-- Structured data -->
  <script type="application/ld+json" is:inline>
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Sri Kalaram Textiles",
      "alternateName": "SKRT",
      "foundingDate": "1989",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Perundurai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN"
      },
      "description": "Full-scale textile manufacturer — Greige to Finished fabric — established 1989."
    }
  </script>

  <!-- Styles -->
  <link rel="stylesheet" href="/styles/tokens.css" />
  <link rel="stylesheet" href="/styles/global.css" />
  <link rel="stylesheet" href="/styles/animations.css" />
</head>
```

---

## Asset Handling

### Images

All images are in `src/assets/images/` and imported using Astro's `<Image>` component:

```astro
---
import { Image } from 'astro:assets';
import heroFabric from '@assets/images/hero-fabric.jpg';
---
<Image
  src={heroFabric}
  alt="Rolls of finished fabric at SKRT's Perundurai facility"
  width={1400}
  height={900}
  loading="eager"
  fetchpriority="high"
  class="hero-image"
/>
```

Astro automatically:
- Generates modern formats (WebP, AVIF)
- Adds width/height to prevent CLS
- Outputs hashed filenames for cache busting

### SVG Icons

All icons are inline SVG in component markup. No icon library. No external SVG sprites. This keeps icons style-controllable via CSS `currentColor` and eliminates network requests.

Pattern: store complex SVG paths as strings in data files. Simple icons are written directly in the component.

### Fonts

Google Fonts via CDN with `<link rel="preconnect">`. Font files are served by Google's CDN. `font-display: swap` is applied via the `display=swap` query param in the URL.

---

## Performance Standards

### Lighthouse Targets

| Metric | Target |
|---|---|
| Performance | ≥ 95 desktop / ≥ 85 mobile |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

### Core Web Vitals

| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| INP (Interaction to Next Paint) | < 200ms |

### Techniques

- Hero image: `loading="eager"`, `fetchpriority="high"`, `<link rel="preload">`
- All below-fold images: `loading="lazy"`
- `<Image>` component: automatic WebP/AVIF output, correct dimensions prevent CLS
- No render-blocking JS: all `<script>` in `<body>` end, or `type="module"`
- CSS in `<head>`: global styles inlined or linked in head; no flash of unstyled content
- No unused CSS shipped — scoped styles are per-component and tree-shaken
- `compressHTML: true` in Astro config
- Minification handled by Astro's Vite build pipeline

---

## JavaScript Architecture

### Guiding Principle

Minimal JS. Only what the HTML and CSS cannot do.

### What Requires JS

| Feature | Implementation |
|---|---|
| Mobile menu toggle | `src/scripts/mobile-menu.ts` |
| Scroll reveal (IntersectionObserver) | `src/scripts/scroll-reveal.ts` |
| Parallax on bg images | `src/scripts/parallax.ts` |
| Ticker animation | Pure CSS `animation: marquee` |

### Loading Strategy

Scripts are loaded as ES modules at the bottom of `<body>` in `BaseLayout.astro`:

```astro
<script src="/scripts/mobile-menu.js" type="module"></script>
<script src="/scripts/scroll-reveal.js" type="module"></script>
<script src="/scripts/parallax.js" type="module"></script>
```

Each script is self-contained, idempotent, and checks for element existence before running.

### `scroll-reveal.ts` Pattern

```ts
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
}
```

Use `data-reveal` attribute to opt elements into scroll reveal. No global class scanning.

---

## Build Pipeline

```bash
npm run dev      # Astro dev server (localhost:4321)
npm run build    # Static output to ./dist
npm run preview  # Preview built output
npm run check    # Astro type checking
```

### Pre-deployment Checklist

- [ ] `npm run check` passes with no errors
- [ ] `npm run build` completes without warnings
- [ ] Lighthouse run on built output (not dev server)
- [ ] `robots.txt` present in `public/`
- [ ] `sitemap.xml` generated in `dist/`
- [ ] All images have `alt` attributes
- [ ] Open Graph image present at `/og-image.jpg`
- [ ] No `console.log` in production scripts
