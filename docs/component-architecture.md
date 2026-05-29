# Component Architecture — SKRT Website

Reusable component patterns, composition strategy, prop conventions, and layout abstractions. Read alongside `docs/technical-spec.md`.

---

## Architecture Layers

There are three distinct component layers. Components should not skip layers.

```
Layer 1: UI Primitives     src/components/ui/
Layer 2: Section Components src/components/sections/
Layer 3: Pages             src/pages/
```

**UI Primitives** are the atoms. They have no knowledge of the page or any specific section.  
**Section Components** compose primitives and receive data from the page.  
**Pages** import section components, pass data, and own layout order.

---

## UI Primitives

### `Button.astro`

The single button component for the entire site. All visual button variants route through here.

```astro
---
export interface Props {
  variant?: 'primary' | 'secondary' | 'ghost-dark' | 'ghost-light' | 'green' | 'nav';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  class?: string;
  [key: string]: unknown;  // Spread to allow aria-*, data-* etc.
}
---
```

**Variants:**

| Variant | Background | Text | Border | Used In |
|---|---|---|---|---|
| `primary` | `--skrt-color-violet` | white | none | Hero, Sectors CTA, Nav |
| `secondary` | transparent | `#333` | `1.5px rgba(0,0,0,0.15)` | Hero secondary action |
| `ghost-dark` | transparent | white | `1px rgba(255,255,255,0.20)` | Process section, dark sections |
| `ghost-light` | transparent | `--skrt-color-violet` | `1.5px var(--skrt-color-violet)` | Light section outlines |
| `green` | `--skrt-color-green-dark` | white | none | Sustainability section |
| `nav` | `--skrt-color-violet` | white | none | Navigation (compact: 10px 20px) |

**Sizes:**

| Size | Padding | Font Size |
|---|---|---|
| `sm` | `10px 20px` | `13.5px` |
| `md` | `15px 28px` | `15px` |
| `lg` | `16px 36px` | `15px` |

Renders as `<a>` when `href` is provided, `<button>` otherwise.

---

### `Eyebrow.astro`

Section eyebrow label — a short line + small text. Appears above every section heading.

```astro
---
export interface Props {
  text: string;
  theme?: 'violet' | 'dark' | 'green';
}
---
```

Renders:
```html
<div class="eyebrow eyebrow--{theme}">
  <div class="eyebrow-line"></div>
  <span class="eyebrow-text">{text}</span>
</div>
```

**Theme variants:**

| Theme | Line color | Text color | Letter spacing | Case |
|---|---|---|---|---|
| `violet` | `--skrt-color-violet` | `--skrt-color-violet` | `normal` | normal |
| `dark` | `rgba(255,255,255,0.3)` | `rgba(255,255,255,0.3)` | `3px` | uppercase |
| `green` | `--skrt-color-green-mid` | `--skrt-color-green-mid` | `normal` | normal |

---

### `IconWrap.astro`

Circular icon container used throughout the site for SVG icons.

```astro
---
export interface Props {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  theme?: 'violet-light' | 'violet-dark' | 'green' | 'white' | 'solid-green';
  class?: string;
}
---
```

| Size | Dimensions |
|---|---|
| `xs` | 26×26px |
| `sm` | 34×34px |
| `md` | 40×40px |
| `lg` | 48×48px |
| `xl` | 52×52px |
| `2xl` | 64×64px |

| Theme | Background | Border |
|---|---|---|
| `violet-light` | `rgba(107,63,243,0.07)` | none |
| `violet-dark` | `rgba(107,63,243,0.12)` | `1px rgba(107,63,243,0.20)` |
| `green` | `rgba(45,122,58,0.10)` | none |
| `white` | `rgba(255,255,255,0.07)` | none |
| `solid-green` | `var(--skrt-color-green-dark)` | none |

Accepts default slot for SVG content.

---

### `StatCard.astro`

Glass card with icon, stat value, and label. Used in the hero section (3 cards).

```astro
---
export interface Props {
  value: string;
  label: string;
  icon: string;  // SVG path data
}
---
```

Structure:
```
[IconWrap(md, violet-light)] [value | label]
                             [stat-line (28px violet line)]
```

Has glass morphism background (`rgba(255,255,255,0.78)`, `backdrop-filter: blur(16px)`).

---

### `Badge.astro`

Small inline badge/tag. Used for sector labels, certification badges.

```astro
---
export interface Props {
  text: string;
  variant?: 'violet' | 'green' | 'dark';
}
---
```

---

## Section Components

### `Navbar.astro`

Fixed navigation. Receives nav link data and renders desktop nav + mobile hamburger trigger.

```astro
---
export interface NavLink {
  label: string;
  href: string;
}

export interface Props {
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}
---
```

**Structure:**
```
<nav>
  <a class="nav-logo">SKRT</a>
  <ul class="nav-links">
    {links.map(l => <li><a>{l.label}</a></li>)}
  </ul>
  <Button variant="nav" href={ctaHref}>{ctaLabel}</Button>
  <button class="hamburger" id="hamburger">...</button>
</nav>
<MobileMenu links={links} ctaLabel={ctaLabel} ctaHref={ctaHref} />
```

**Behavior:**
- Frosted glass background: `rgba(238,238,240,0.92)` + `backdrop-filter: blur(20px)`
- Links hidden at ≤768px; hamburger shown
- Delegates to `MobileMenu.astro` for mobile overlay

---

### `MobileMenu.astro`

Full-screen overlay mobile navigation. Controlled by `mobile-menu.ts`.

```astro
---
export interface Props {
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
}
---
```

**Structure:**
```
<div class="mobile-menu" id="mobileMenu" aria-modal="true" role="dialog">
  <ul>...</ul>
  <Button variant="primary" href={ctaHref} size="lg">{ctaLabel}</Button>
  <p class="mobile-menu-footer">Sri Kalaram Textiles · Est. 1989 · Perundurai, Tamil Nadu</p>
</div>
```

**Accessibility requirements:**
- `role="dialog"` + `aria-modal="true"` on the overlay
- Focus trap when open: Tab cycles through focusable elements inside the menu
- `Escape` key closes the menu
- `aria-expanded` on the hamburger button reflects open/closed state

---

### `Hero.astro`

Full-viewport hero section. Imports `StatCard`.

```astro
---
import type { HeroStat } from '@data/stats';

export interface Props {
  headline: string;       // Can contain <br> — use set:html or split by \n
  subtext: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  stats: HeroStat[];      // Array of 3
  heroImage: ImageMetadata;
  eyebrow: string;
}
---
```

**Layout:** CSS Grid or positioned layers.  
- Background image: absolute, right side, 78% width desktop
- Gradient fade overlay: `--skrt-gradient-hero-fade`
- Content: left-aligned, max-width 520px, z-index above image
- Stats grid: absolute bottom of section on desktop, in-flow stacked on mobile

**Responsive behavior:**
- Desktop: image right, content left, stats pinned bottom
- Mobile: image full-width, vertical gradient fade (top-to-bottom), content above, stats stacked below in normal flow

---

### `SectorCard.astro`

Individual sector card. Used inside `Sectors.astro`.

```astro
---
export interface Props {
  name: string;
  description: string;
  icon: string;  // SVG path data
  href?: string;
}
---
```

**Structure:**
```
<article class="sector-card">
  [sector-card-top]
    [IconWrap(xl, violet-light)] [sector-name]
  [/sector-card-top]
  <p class="sector-desc">{description}</p>
  [IconWrap(xs, violet-light)] ← arrow indicator, bottom-right
</article>
```

Hover state: `translateY(-2px)` + `box-shadow: 0 8px 32px rgba(107,63,243,0.10)`

---

### `Sectors.astro`

"Who We Serve" section. Composes `SectorCard`.

```astro
---
import { SECTORS } from '@data/sectors';
---
```

**Layout:** `SectionHeader` (2-col eyebrow/title + intro text) + 3-col card grid + CTA.  
Background: `--skrt-color-surface` (`#F5F5F8`)

---

### `ProcessStep.astro`

Individual step in the manufacturing process grid. Used inside `Process.astro`.

```astro
---
export interface Props {
  stepNumber: number;    // 1–6
  name: string;
  description: string;
  icon: string;          // SVG path data
  delay?: number;        // Stagger delay multiplier
}
---
```

**Structure:**
```
<div class="process-step" data-reveal style="--delay: {delay * 0.08}s">
  <span class="process-step-bg-num">{stepNumber}</span>  ← faint bg number
  [IconWrap(2xl, violet-dark)]
  <span class="process-step-num">STEP {stepNumber.toString().padStart(2,'0')}</span>
  <h3 class="process-step-name">{name}</h3>
  <p class="process-step-desc">{description}</p>
  [arrow indicator — appears on hover]
</div>
```

Starts at `opacity: 0; transform: translateY(30px)`. Becomes `visible` via `IntersectionObserver`.

---

### `Process.astro`

Manufacturing process section. Composes `ProcessStep`.

**Layout:** Dark section (`--skrt-color-obsidian`) + `SectionHeader` (2-col, inverted) + 3×2 step grid.

Background decoration: Two radial gradient blobs via `::before` pseudo-element.

---

### `SustainCard.astro`

Sustainability pillar card. Used in 2×2 grid inside `Sustainability.astro`.

```astro
---
export interface Props {
  title: string;
  description: string;
  icon: string;  // SVG path data
}
---
```

Glass morphism: `rgba(255,255,255,0.82)`, `backdrop-filter: blur(12px)`.  
Hover: `translateY(-2px)` + green shadow.

---

### `GreenTicker.astro`

Scrolling ticker strip between Sustainability and About sections.

```astro
---
import { TICKER_ITEMS } from '@data/sustainability';
---
```

**Structure:**
```html
<div class="green-ticker" aria-hidden="true">
  <div class="green-ticker-track">
    {items.map(item => <><span class="item">{item}</span><span class="sep">·</span></>)}
    {/* Duplicate for seamless loop */}
    {items.map(item => <><span class="item">{item}</span><span class="sep">·</span></>)}
  </div>
</div>
```

`aria-hidden="true"` — decorative, not meaningful content.  
Pauses on `prefers-reduced-motion: reduce`.

---

### `MvvCard.astro`

Mission / Vision / Values card. Three of these in About section.

```astro
---
export interface Props {
  type: 'mission' | 'vision' | 'values';
  title: string;
  body: string;
  icon: string;
}
---
```

Each type has a distinct dark background:
- `mission`: `#1E1B4B` with violet glow
- `vision`: `#0C2340` with blue glow
- `values`: `#1A0F2E` with purple glow

Starts `opacity: 0; translateY(24px)`, animates via `IntersectionObserver`.

---

### `SectionHeader.astro`

Reusable 2-column section header. Used by Sectors, Process, Sustainability, About.

```astro
---
export interface Props {
  eyebrow: string;
  eyebrowTheme?: 'violet' | 'dark' | 'green';
  title: string;
  intro?: string;
  id: string;  // Used for aria-labelledby on the parent <section>
  theme?: 'light' | 'dark' | 'green';
}
---
```

**Structure:**
```
<div class="section-header">
  <div class="section-header-left">
    <Eyebrow text={eyebrow} theme={eyebrowTheme} />
    <h2 id={id} class="section-title">{title}</h2>
  </div>
  <div class="section-header-right">
    {intro && <p class="section-intro">{intro}</p>}
    <slot />  ← Optional extra content (e.g., a CTA in the header)
  </div>
</div>
```

On mobile: collapses to single column.

---

### `Container.astro`

Layout wrapper enforcing max-width and horizontal padding.

```astro
---
export interface Props {
  class?: string;
  as?: string;  // HTML element to render as, defaults to 'div'
}
---
```

```html
<{as} class={`container ${className}`}>
  <slot />
</{as}>
```

Applied via CSS:
```css
.container {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--skrt-space-16);
}
```

---

## Composition Strategy

### Pattern: Section as Orchestrator

Each section component is responsible for:
1. Defining its own visual context (background color, padding, overflow)
2. Importing and laying out sub-components
3. Importing its own data from `src/data/`
4. Providing layout-specific responsive behavior

The page (`index.astro`) only decides **order** and passes top-level props. It does not dictate internal layout.

```astro
<!-- index.astro -->
---
import Hero from '@components/sections/Hero.astro';
import Sectors from '@components/sections/Sectors.astro';
// ...
---
<Navbar links={NAV_LINKS} ctaLabel="Enquire Now" ctaHref="#contact" />
<Hero
  headline={"Textile\nExcellence,\nDelivered."}
  subtext="Full-chain textile manufacturing..."
  primaryCta={{ label: 'Enquire Now', href: '#contact' }}
  secondaryCta={{ label: 'Our Process', href: '#process' }}
  stats={HERO_STATS}
  heroImage={heroFabric}
  eyebrow="Sri Kalaram Textiles"
/>
<Sectors />
<Process />
<!-- etc. -->
```

### Pattern: Data Separation

Data is never authored inside a component. It lives in `src/data/`.

```ts
// src/data/process-steps.ts
export const PROCESS_STEPS = [
  {
    id: 'raw-material',
    name: 'Raw Material',
    description: 'Premium greige fabric sourced from trusted mills...',
    icon: '...',
  },
  // ...
];
```

The section component imports and maps:
```astro
---
import { PROCESS_STEPS } from '@data/process-steps';
---
{PROCESS_STEPS.map((step, i) => (
  <ProcessStep {...step} delay={i} />
))}
```

### Pattern: Variant via CSS Custom Properties

Variants are implemented using CSS custom properties set on the component root, not separate CSS classes per variant:

```astro
<!-- Button.astro -->
<a
  class={`btn btn--${variant} btn--${size}`}
  href={href}
  {...rest}
>
  <slot />
</a>
```

```css
/* Button.astro <style> */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: var(--skrt-radius-full);
  font-family: var(--skrt-font-body);
  font-weight: var(--skrt-weight-semibold);
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.2s, background 0.2s, border-color 0.2s;
}

.btn--primary {
  background: var(--skrt-color-violet);
  color: white;
  border: none;
}

.btn--ghost-dark {
  background: transparent;
  color: white;
  border: 1px solid rgba(255,255,255,0.20);
}

.btn--sm { padding: 10px 20px; font-size: var(--skrt-text-xs); }
.btn--md { padding: 15px 28px; font-size: var(--skrt-text-sm); }
.btn--lg { padding: 16px 36px; font-size: var(--skrt-text-sm); }
```

---

## Layout Abstractions

### Section Wrapper Pattern

Every section in the page follows this structure:

```astro
<section class="section-name" id="anchor-id" aria-labelledby="section-name-heading">
  <Container>
    <!-- section content -->
  </Container>
</section>
```

The section class handles:
- Background color
- Vertical padding (using `--skrt-section-py-*` tokens)
- Overflow hidden
- Decorative pseudo-element backgrounds

The container handles:
- Max-width constraint
- Horizontal padding

### Image + Fade Overlay Pattern

Used by Hero, Sustainability, About, Contact sections. Always three layers:

```html
<section class="hero">
  <img class="bg-image" alt="" aria-hidden="true" />  <!-- decorative -->
  <div class="bg-fade" aria-hidden="true"></div>       <!-- gradient fade -->
  <Container>                                          <!-- content above -->
    ...
  </Container>
</section>
```

The image is `position: absolute; inset: 0` (or partial coverage).  
The fade is `position: absolute; inset: 0` above the image.  
The container is `position: relative; z-index: 2` above both.

---

## Prop Conventions

1. **String content** — always a prop, never a slot unless the content is rich HTML
2. **Image data** — use Astro `ImageMetadata` type for processed images
3. **SVG icons** — pass as `string` (SVG path data), rendered via `set:html` or a wrapper component
4. **Theme/variant** — always a union type, always has a sensible default
5. **Optional props** — marked with `?`, always have defaults in destructuring
6. **HTML attributes** — spread via `...rest` or `class` forwarding for composability
7. **Boolean flags** — named as `is*` or `has*` (e.g., `isReversed`, `hasBackground`)

```astro
---
// Example: don't
export interface Props {
  type: string;  // too wide

// Do:
export interface Props {
  variant: 'light' | 'dark' | 'green';  // constrained union
---
```

---

## Data Interfaces Reference

```ts
// src/data/site.ts
export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  founded: number;
  location: string;
  email: string;
  phone: string;
  address: string;
}

// src/data/stats.ts
export interface HeroStat { value: string; label: string; icon: string; }
export interface AboutStat { value: string; unit?: string; label: string; icon: string; }
export interface SustainStat { value: string; label: string; }

// src/data/sectors.ts
export interface Sector { id: string; name: string; description: string; icon: string; }

// src/data/process-steps.ts
export interface ProcessStep { id: string; name: string; description: string; icon: string; }

// src/data/sustainability.ts
export interface SustainPillar { title: string; description: string; icon: string; }
export const TICKER_ITEMS: string[];

// src/data/about.ts
export interface MvvCard { type: 'mission' | 'vision' | 'values'; title: string; body: string; icon: string; }
export interface FounderCard { name: string; title: string; initials: string; quote: string; est: number; }
```

---

## Anti-Patterns to Avoid

| Anti-pattern | Why | What to do instead |
|---|---|---|
| Hardcoded colors in component styles | Breaks design system | Use CSS custom properties from `tokens.css` |
| Logic in `<style>` blocks (e.g., calculating values) | Not supported in CSS | Use `style` attribute with CSS var, or compute in frontmatter |
| Deeply nested component trees (4+ levels) | Hard to reason about | Keep sections flat; primitives max 2 levels deep |
| Passing entire data objects as props when only 2 fields are needed | Overly coupled | Destructure and pass only what the component uses |
| SVG images loaded via `<img src>` for icons | Uncontrollable via CSS | Use inline SVG for all icons |
| Bespoke one-off classes duplicating an existing pattern | Design drift | Extend the component or use the existing variant |
| `!important` in scoped styles | Specificity hack | Restructure the selector |
| Animation code inside section components | Hard to maintain | Put `@keyframes` in `animations.css`, trigger via class |
