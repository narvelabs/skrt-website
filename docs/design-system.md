# Design System — SKRT Website

Complete design token reference. All values here become CSS custom properties in `src/styles/tokens.css`.

---

## Colors

### Brand Palette

| Token | Value | Usage |
|---|---|---|
| `--skrt-color-violet` | `#6B3FF3` | Primary brand, CTAs, accents, eyebrow lines |
| `--skrt-color-purple` | `#A855F7` | Secondary brand, gradient partner, MVV highlights |
| `--skrt-color-cyan` | `#22D3EE` | Accent, gradient terminus, hover glows |
| `--skrt-color-pink` | `#EC4899` | Accent, badge highlights, interactive states |

### Dark Surface Colors

| Token | Value | Description |
|---|---|---|
| `--skrt-color-obsidian` | `#0E0D1A` | Process section background |
| `--skrt-color-midnight` | `#08080F` | Contact / deepest dark background |
| `--skrt-color-deep-dark` | `#0F1018` | About section background |
| `--skrt-color-near-black` | `#0e0e0e` | Body text on light backgrounds |

### Light Surface Colors

| Token | Value | Description |
|---|---|---|
| `--skrt-color-bg` | `#EEEEF0` | Default page background / hero bg |
| `--skrt-color-surface` | `#F5F5F8` | Sectors section, light card bg |
| `--skrt-color-white` | `#FFFFFF` | Cards, high-contrast surfaces |

### Sustainability Palette (Section-specific)

| Token | Value | Description |
|---|---|---|
| `--skrt-color-green-dark` | `#1A5C26` | Ticker bg, CTA button, footer icon |
| `--skrt-color-green-mid` | `#2D7A3A` | Eyebrow, stats, icons |
| `--skrt-color-green-bg` | `#F0F5F0` | Sustainability section background |
| `--skrt-color-green-text` | `#0D2B12` | Headings on green section |

### UI / Text Colors

| Token | Value | Description |
|---|---|---|
| `--skrt-color-text-primary` | `#0E0E0E` | Main headings on light bg |
| `--skrt-color-text-body` | `#555555` | Body text on light bg |
| `--skrt-color-text-muted` | `#888888` | Secondary text, labels |
| `--skrt-color-text-subtle` | `#999999` | Stat labels, timestamps |
| `--skrt-color-text-on-dark` | `#FFFFFF` | Primary text on dark sections |
| `--skrt-color-text-on-dark-muted` | `rgba(255,255,255,0.45)` | Secondary text on dark |
| `--skrt-color-text-on-dark-subtle` | `rgba(255,255,255,0.25)` | Tertiary text on dark |

### Semantic / Functional Colors

| Token | Value | Usage |
|---|---|---|
| `--skrt-color-border-light` | `rgba(0,0,0,0.05)` | Cards on light bg |
| `--skrt-color-border-dark` | `rgba(255,255,255,0.08)` | Cards on dark bg |
| `--skrt-color-border-violet` | `rgba(107,63,243,0.25)` | Violet accent borders |

---

## Gradients

### Hero Full Gradient (Signature)

The primary brand gradient. Used for hero sections, key CTA moments, gradient badges.

```css
background: linear-gradient(135deg, #6B3FF3 0%, #A855F7 50%, #22D3EE 100%);
```

Token: `--skrt-gradient-hero`

### Deep Section Gradient

Industrial/dark feel. Used for dark section backgrounds, premium overlay moments.

```css
background: linear-gradient(135deg, #0E0D1A 0%, #2D1B69 50%, #6B3FF3 100%);
```

Token: `--skrt-gradient-deep`

### Hero Image Fade (Light Background)

Used to blend the right-side hero image into the light background.

```css
background:
  linear-gradient(to right,
    #EEEEF0 18%, #EEEEF0 22%,
    rgba(238,238,240,0.98) 32%,
    rgba(238,238,240,0.88) 42%,
    rgba(238,238,240,0.55) 54%,
    rgba(238,238,240,0.20) 65%,
    rgba(238,238,240,0.05) 75%,
    transparent 84%
  ),
  linear-gradient(to bottom,
    rgba(238,238,240,0.65) 0%,
    transparent 10%,
    transparent 62%,
    rgba(238,238,240,0.75) 100%
  );
```

Token: `--skrt-gradient-hero-fade`

### Contact Image Fade (Dark Background)

Used to blend the right-side contact/about background images into dark backgrounds.

```css
background: linear-gradient(to right,
  #08080F 28%, #08080F 32%,
  rgba(8,8,15,0.98) 42%,
  rgba(8,8,15,0.88) 54%,
  rgba(8,8,15,0.60) 68%,
  rgba(8,8,15,0.35) 80%,
  transparent 100%
);
```

Token: `--skrt-gradient-dark-fade`

### Sustainability Image Fade (Green Background)

```css
background: linear-gradient(to right,
  #F0F5F0 32%, #F0F5F0 36%,
  rgba(240,245,240,0.97) 44%,
  rgba(240,245,240,0.85) 54%,
  rgba(240,245,240,0.40) 66%,
  transparent 88%
);
```

Token: `--skrt-gradient-green-fade`

### Icon Glow (Violet)

Subtle radial glow behind accent icons and decorative elements.

```css
background: radial-gradient(ellipse at center, rgba(107,63,243,0.12) 0%, transparent 70%);
```

---

## Typography

### Font Families

```css
--skrt-font-display: 'Syne', system-ui, sans-serif;
--skrt-font-body: 'DM Sans', system-ui, sans-serif;
```

**Syne** — Headings, hero text, section titles, large statements  
Load weights: 400, 500, 600, 700, 800

**DM Sans** — Body copy, navigation, buttons, labels, UI text  
Load weights: 300, 400, 500, 600, 700

Both fonts loaded from Google Fonts with `display=swap` and `preconnect`.

### Type Scale

All heading sizes use `clamp()` for fluid scaling.

| Token | Value | Usage |
|---|---|---|
| `--skrt-text-hero` | `clamp(52px, 6vw, 78px)` | Hero H1 |
| `--skrt-text-display` | `clamp(32px, 4vw, 54px)` | Section H2 titles |
| `--skrt-text-xl` | `clamp(28px, 3.5vw, 42px)` | Sub-section headings |
| `--skrt-text-lg` | `22px` | Card titles, stat values |
| `--skrt-text-md` | `18px` | Step names, MVV titles |
| `--skrt-text-base` | `16px` | Body copy, hero sub |
| `--skrt-text-sm` | `15px` | CTA buttons, nav links |
| `--skrt-text-xs` | `13.5px` | Card descriptions, sector desc |
| `--skrt-text-2xs` | `13px` | Eyebrow labels |
| `--skrt-text-3xs` | `11px` | Step numbers, uppercase labels |

### Font Weights

```css
--skrt-weight-light: 300;
--skrt-weight-regular: 400;
--skrt-weight-medium: 500;
--skrt-weight-semibold: 600;
--skrt-weight-bold: 700;
--skrt-weight-extrabold: 800;
--skrt-weight-black: 900;
```

### Letter Spacing

| Token | Value | Usage |
|---|---|---|
| `--skrt-tracking-tight-3` | `-3px` | Hero title |
| `--skrt-tracking-tight-2` | `-2px` | Section titles |
| `--skrt-tracking-tight-1` | `-1px` | Large stat values |
| `--skrt-tracking-normal` | `0` | Body text |
| `--skrt-tracking-wide-1` | `2px` | Step labels, uppercase |
| `--skrt-tracking-wide-2` | `2.5px` | Ticker items |
| `--skrt-tracking-wide-3` | `3px` | About eyebrow |

### Line Heights

```css
--skrt-leading-tight: 1;       /* Hero titles */
--skrt-leading-snug: 1.2;      /* Card headings */
--skrt-leading-normal: 1.5;    /* Stat labels */
--skrt-leading-relaxed: 1.65;  /* Card descriptions */
--skrt-leading-loose: 1.75;    /* Body intro text */
--skrt-leading-spacious: 1.8;  /* Small descriptive text */
```

---

## Spacing

Base unit: `4px`. All spacing is a multiple of 4.

| Token | Value | Usage |
|---|---|---|
| `--skrt-space-1` | `4px` | Micro gaps |
| `--skrt-space-2` | `8px` | Tight gaps |
| `--skrt-space-3` | `12px` | Small gaps |
| `--skrt-space-4` | `16px` | Default gap |
| `--skrt-space-5` | `20px` | Component padding |
| `--skrt-space-6` | `24px` | Card padding mobile |
| `--skrt-space-7` | `28px` | Card padding |
| `--skrt-space-8` | `32px` | Card padding desktop |
| `--skrt-space-10` | `40px` | Section padding mobile |
| `--skrt-space-12` | `48px` | Section sub-padding |
| `--skrt-space-14` | `56px` | Section bottom margin |
| `--skrt-space-16` | `64px` | Section padding desktop |
| `--skrt-space-20` | `80px` | Section padding tablet |
| `--skrt-space-24` | `96px` | Large section separation |
| `--skrt-space-30` | `120px` | Section padding (dark sections) |

---

## Border Radius

```css
--skrt-radius-sm:   10px;   /* Small icons, small badges */
--skrt-radius-md:   14px;   /* Mobile stat cards, cred bar */
--skrt-radius-lg:   18px;   /* Sustain cards, stat cards */
--skrt-radius-xl:   20px;   /* Sector cards, founder card */
--skrt-radius-2xl:  24px;   /* Large featured cards */
--skrt-radius-full: 9999px; /* Pill buttons, icon circles */
```

---

## Shadows

```css
--skrt-shadow-sm:     0 2px 12px rgba(0,0,0,0.04);
--skrt-shadow-md:     0 2px 20px rgba(0,0,0,0.04);
--skrt-shadow-lg:     0 8px 32px rgba(107,63,243,0.10);
--skrt-shadow-green:  0 8px 28px rgba(45,122,58,0.10);
--skrt-shadow-glass:  0 2px 20px rgba(0,0,0,0.04);
```

---

## Layout System

### Container

```css
.container {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--skrt-space-16); /* 64px */
}

@media (max-width: 1024px) {
  .container { padding-inline: var(--skrt-space-10); } /* 40px */
}

@media (max-width: 768px) {
  .container { padding-inline: var(--skrt-space-6); } /* 24px */
}

@media (max-width: 480px) {
  .container { padding-inline: var(--skrt-space-5); } /* 20px */
}
```

### Section Padding

```css
--skrt-section-py-desktop: 120px;
--skrt-section-py-tablet:  80px;
--skrt-section-py-mobile:  72px;
--skrt-section-py-sm:      60px;
```

### Grid System

The project uses CSS Grid natively. Common grid patterns:

| Pattern | Desktop | Tablet | Mobile |
|---|---|---|---|
| 3-col card grid | `repeat(3,1fr)` | `repeat(2,1fr)` | `1fr` |
| 2-col header | `1fr 1fr` | `1fr` | `1fr` |
| 4-col stats | `repeat(4,1fr)` | `repeat(2,1fr)` | `repeat(2,1fr)` |
| 3-col MVV | `repeat(3,1fr)` | `1fr 1fr` | `1fr` |
| Content + aside | `1fr 340px` | `1fr` | `1fr` |

---

## Section System

The page alternates between four section types. This rhythm is intentional and must be preserved.

### Type 1: Light / White Sections

Background: `--skrt-color-bg` or `--skrt-color-surface`  
Text: Dark (`--skrt-color-text-primary`, `--skrt-color-text-body`)  
Cards: White with subtle border and shadow  
Used for: Hero, Who We Serve

### Type 2: Deep Dark Sections

Background: `--skrt-color-obsidian`, `--skrt-color-deep-dark`, or `--skrt-color-midnight`  
Text: White with alpha variants for hierarchy  
Cards: `rgba(255,255,255,0.03)` glass cards with `rgba(255,255,255,0.06)` borders  
Accent: Violet at reduced opacity  
Used for: Process, About, Contact

### Type 3: Green / Sustainability Sections

Background: `--skrt-color-green-bg`  
Text: `--skrt-color-green-text`  
Accent: `--skrt-color-green-mid`  
Cards: Glass white with green shadow  
Used for: Sustainability

### Type 4: Accent Strips

Full-bleed, high-contrast strips that act as transitions between sections.  
Example: Green ticker between Sustainability and About  
Background: Solid dark green `--skrt-color-green-dark`  
Used for: ticker/marquee strip

---

## Component Variants

### Buttons

**Primary (Violet)** — Main CTA
```css
background: var(--skrt-color-violet);
color: white;
border-radius: var(--skrt-radius-full);
padding: 15px 28px;
```

**Secondary (Outlined)** — Secondary action on light bg
```css
background: transparent;
border: 1.5px solid rgba(0,0,0,0.15);
color: #333;
```

**Ghost Dark** — Secondary action on dark bg
```css
background: transparent;
border: 1px solid rgba(255,255,255,0.20);
color: white;
```

**Green** — Sustainability section CTA
```css
background: var(--skrt-color-green-dark);
color: white;
```

**Nav CTA** — Compact pill for navigation
```css
background: var(--skrt-color-violet);
padding: 10px 20px;
font-size: var(--skrt-text-xs);
```

### Eyebrow Labels

Small section labels appearing above headings. Always a flex row with a short line and text.

```
[28px line] [LABEL TEXT]
```

Light bg variant: violet line, violet text  
Dark bg variant: `rgba(255,255,255,0.3)` line, `rgba(255,255,255,0.3)` text, letter-spacing: 3px, uppercase  
Green bg variant: green line, green text

### Icon Containers

Circular containers for section icons.

| Size | Dimensions | Usage |
|---|---|---|
| XS | 26px | Arrow indicators |
| SM | 34px | Credibility bar icons |
| MD | 40px | Stat card icons |
| LG | 48px | Sustainability cards |
| XL | 52px | Sector cards |
| 2XL | 64px | Process step icons |

Background: `rgba(107,63,243,0.07–0.12)` on light bg, `rgba(107,63,243,0.12)` on dark bg

---

## Animation Philosophy

### Scroll Reveal
Elements that animate on scroll start at:
- `opacity: 0`
- `transform: translateY(24–30px)`

They transition to:
- `opacity: 1`
- `transform: translateY(0)`

Duration: `0.6s`, easing: `ease`  
Stagger delay: `0.08s` per child element

### Hover Interactions
- Cards: `transform: translateY(-2px)` + shadow deepens — duration `0.25s`
- Icon circles: `transform: scale(1.06)` — duration `0.3s`
- Arrow indicators: slide in from `translateX(-6px)` with fade — duration `0.3s`
- Buttons: `opacity: 0.88` or background shift — duration `0.2s`

### Marquee / Ticker
Continuous horizontal scroll using `translateX(0)` → `translateX(-50%)` loop.  
Duration: `30s linear infinite`  
Track is duplicated so the loop is seamless.

### Ripple Rings
Concentric rings expanding outward from a center point.  
Each ring: `scale(0.9)` → `scale(1.08)`, `opacity(0.55)` → `opacity(0)`  
Duration: `3.5s ease-out infinite`, staggered by `0.7s` per ring.

### Parallax
Background images on About and Contact sections shift on scroll.  
Implementation: `requestAnimationFrame`-throttled scroll handler setting `transform: translateY(Xpx)`.  
Use `will-change: transform` on the image element.

### Reduced Motion
All animations must be gated:
```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```
And in JS:
```js
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

---

## Visual Rhythm

The page follows a deliberate alternation:

```
1. HERO         → Light (#EEEEF0) — breathable, brand entry
2. WHO WE SERVE → Light gray (#F5F5F8) — content-focused
3. PROCESS      → Dark obsidian (#0E0D1A) — industrial, cinematic
4. SUSTAIN      → Light green (#F0F5F0) — fresh, responsible
5. TICKER       → Deep green (#1A5C26) — accent transition strip
6. ABOUT        → Deep dark (#0F1018) — cinematic, story-driven
7. CONTACT      → Deepest dark (#08080F) — premium close
```

No two adjacent sections share the same type. This contrast-driven rhythm is the visual identity of the page.
