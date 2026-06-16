# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the "Markus Klein" one-page developer portfolio as a pure HTML/CSS/Vanilla JS static site powered by Vite, faithfully implementing the Figma design with full SEO, A11Y (WCAG 2.2 AA), and Lighthouse 100 targets.

**Architecture:** Single `index.html` entry point; CSS @layer cascade with split design-token files (primitive → semantic); scroll-driven nav via CSS `animation-timeline`; mobile menu via `<details>`/`<summary>`; ~40-line progressive-enhancement JS for `aria-current`, form success state, and mobile menu link closure.

**Tech Stack:** HTML5, CSS (custom properties + @layer + scroll-driven animations), Vanilla JS ES2022, Vite 6

---

## File Map

| File | Responsibility |
|---|---|
| `src/index.html` | Document structure, all section HTML, SEO meta, JSON-LD, SVG sprite |
| `src/css/tokens/colors.css` | Color primitives + semantic aliases (`@layer tokens`) |
| `src/css/tokens/typography.css` | Font families, size scale, leading, tracking (`@layer tokens`) |
| `src/css/tokens/spacing.css` | Spacing scale, container config (`@layer tokens`) |
| `src/css/tokens/radius.css` | Border-radius values (`@layer tokens`) |
| `src/css/tokens/animation.css` | Durations, easing functions (`@layer tokens`) |
| `src/css/tokens/index.css` | `@import` barrel — pulls all token files |
| `src/css/reset.css` | Modern normalize (`@layer reset`) |
| `src/css/base.css` | `@font-face`, body, typography, focus ring (`@layer base`) |
| `src/css/utilities.css` | `.sr-only`, `.skip-link`, `.container` (`@layer utilities`) |
| `src/css/components/nav.css` | Fixed nav, scroll-driven bg, mobile menu (`@layer components`) |
| `src/css/components/hero.css` | Full-height hero, grid bg, terminal card, stats (`@layer components`) |
| `src/css/components/services.css` | 3-col divided grid, hover bottom-border (`@layer components`) |
| `src/css/components/process.css` | 4-col steps with connectors (`@layer components`) |
| `src/css/components/portfolio.css` | Asymmetric project grid, image hover (`@layer components`) |
| `src/css/components/tech-stack.css` | 4-col stack grid (`@layer components`) |
| `src/css/components/about.css` | 2-col layout, photo, info grid (`@layer components`) |
| `src/css/components/contact.css` | 2-col form layout, success state (`@layer components`) |
| `src/css/components/footer.css` | Footer bar, social icons (`@layer components`) |
| `src/css/main.css` | Layer order declaration + `@import` barrel |
| `src/js/main.js` | `aria-current` observer, form success state, mobile close |
| `public/favicon.svg` | SVG favicon (MK mark) |
| `public/robots.txt` | Search engine directives |
| `public/sitemap.xml` | URL sitemap |

---

## Task 1: Project Bootstrap

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `.gitignore`
- Create: all directories in the file map above

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "portfolio",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^6.0.0"
  }
}
```

- [ ] **Step 2: Create `vite.config.js`**

```js
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    cssCodeSplit: false,
  },
});
```

- [ ] **Step 3: Create `.gitignore`**

```
node_modules/
dist/
.DS_Store
```

- [ ] **Step 4: Create all directories**

```bash
mkdir -p src/css/tokens src/css/components src/js src/assets/fonts src/assets/images public
```

- [ ] **Step 5: Install dependencies**

```bash
npm install
```

Expected: `node_modules/` appears, no errors.

- [ ] **Step 6: Create empty placeholder `src/index.html` to verify dev server starts**

```html
<!doctype html>
<html lang="de">
  <head><meta charset="UTF-8"><title>Dev</title></head>
  <body><p>Bootstrap OK</p></body>
</html>
```

- [ ] **Step 7: Verify dev server starts**

```bash
npm run dev
```

Expected: terminal prints `Local: http://localhost:5173/`, browser shows "Bootstrap OK".

---

## Task 2: Font Preparation (Manual Step)

**Files:**
- Place manually: `src/assets/fonts/barlow-condensed-700.woff2`
- Place manually: `src/assets/fonts/figtree-400.woff2`
- Place manually: `src/assets/fonts/figtree-500.woff2`
- Place manually: `src/assets/fonts/dm-mono-400.woff2`

- [ ] **Step 1: Download subsetted WOFF2 files**

Visit https://gwfh.mranftl.com/fonts (google-webfonts-helper).

Download each font with **Latin + Latin-Extended** subset only, WOFF2 format:

| Font | Weight | Filename |
|---|---|---|
| Barlow Condensed | 700 | `barlow-condensed-700.woff2` |
| Figtree | 400 | `figtree-400.woff2` |
| Figtree | 500 | `figtree-500.woff2` |
| DM Mono | 400 | `dm-mono-400.woff2` |

Place all files in `src/assets/fonts/`.

- [ ] **Step 2: Verify files exist**

```bash
ls src/assets/fonts/
```

Expected: four `.woff2` files listed.

---

## Task 3: CSS Tokens

**Files:**
- Create: `src/css/tokens/colors.css`
- Create: `src/css/tokens/typography.css`
- Create: `src/css/tokens/spacing.css`
- Create: `src/css/tokens/radius.css`
- Create: `src/css/tokens/animation.css`
- Create: `src/css/tokens/index.css`

- [ ] **Step 1: Create `src/css/tokens/colors.css`**

```css
@layer tokens {
  :root {
    /* Primitives */
    --color-navy-950:  #07090F;
    --color-navy-900:  #0D1221;
    --color-navy-800:  #111827;
    --color-teal-400:  #00BFA3;
    --color-slate-200: #E2E8F5;
    --color-slate-400: #94A3B8;
    --color-slate-500: #64748B;
    --color-white:     #ffffff;

    /* Semantic aliases */
    --color-bg:            var(--color-navy-950);
    --color-bg-surface:    var(--color-navy-900);
    --color-bg-subtle:     var(--color-navy-800);
    --color-accent:        var(--color-teal-400);
    --color-accent-fg:     var(--color-navy-950);
    --color-text:          var(--color-slate-200);
    --color-text-muted:    var(--color-slate-500);
    --color-text-subtle:   var(--color-slate-400);
    --color-border:        rgba(255, 255, 255, 0.07);
    --color-border-accent: rgba(0, 191, 163, 0.3);
    --color-border-focus:  rgba(0, 191, 163, 0.5);
  }
}
```

- [ ] **Step 2: Create `src/css/tokens/typography.css`**

```css
@layer tokens {
  :root {
    --font-display: 'Barlow Condensed', sans-serif;
    --font-body:    'Figtree', sans-serif;
    --font-mono:    'DM Mono', monospace;

    --text-xs:   0.6875rem;
    --text-sm:   0.75rem;
    --text-base: 0.9375rem;
    --text-md:   1.0625rem;
    --text-lg:   1.375rem;
    --text-xl:   1.5rem;
    --text-2xl:  clamp(2.25rem, 4vw, 3.5rem);
    --text-hero: clamp(3rem, 6vw, 5.5rem);

    --leading-tight:   1.05;
    --leading-snug:    1.2;
    --leading-normal:  1.7;
    --leading-relaxed: 1.8;

    --tracking-wide:   0.08em;
    --tracking-wider:  0.12em;
    --tracking-widest: 0.14em;
  }
}
```

- [ ] **Step 3: Create `src/css/tokens/spacing.css`**

```css
@layer tokens {
  :root {
    --space-1:  0.25rem;
    --space-2:  0.5rem;
    --space-3:  0.75rem;
    --space-4:  1rem;
    --space-5:  1.25rem;
    --space-6:  1.5rem;
    --space-8:  2rem;
    --space-10: 2.5rem;
    --space-12: 3rem;
    --space-14: 3.5rem;
    --space-16: 4rem;
    --space-20: 5rem;
    --space-28: 7rem;

    --container-max: 1200px;
    --container-px:  var(--space-6);
  }
}
```

- [ ] **Step 4: Create `src/css/tokens/radius.css`**

```css
@layer tokens {
  :root {
    --radius-none: 0;
    --radius-sm:   0.125rem;
    --radius-md:   0.25rem;
    --radius-full: 9999px;
  }
}
```

- [ ] **Step 5: Create `src/css/tokens/animation.css`**

```css
@layer tokens {
  :root {
    --duration-fast:   150ms;
    --duration-base:   200ms;
    --duration-slow:   300ms;
    --duration-slower: 500ms;
    --duration-pulse:  2s;
    --ease-out:   cubic-bezier(0.0, 0.0, 0.2, 1);
    --ease-in-out:cubic-bezier(0.4, 0.0, 0.2, 1);
  }
}
```

- [ ] **Step 6: Create `src/css/tokens/index.css`**

```css
@import './colors.css';
@import './typography.css';
@import './spacing.css';
@import './radius.css';
@import './animation.css';
```

---

## Task 4: Reset, Base, Utilities & Main CSS

**Files:**
- Create: `src/css/reset.css`
- Create: `src/css/base.css`
- Create: `src/css/utilities.css`
- Create: `src/css/main.css`

- [ ] **Step 1: Create `src/css/reset.css`**

```css
@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  * { margin: 0; }
  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }
  body { line-height: 1.5; -webkit-font-smoothing: antialiased; }
  img, video { display: block; max-width: 100%; }
  input, button, textarea, select { font: inherit; }
  p, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }
  ul[role='list'], ol[role='list'] { list-style: none; padding: 0; }
}
```

- [ ] **Step 2: Create `src/css/base.css`**

```css
@layer base {
  @font-face {
    font-family: 'Barlow Condensed';
    src: url('/assets/fonts/barlow-condensed-700.woff2') format('woff2');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Figtree';
    src: url('/assets/fonts/figtree-400.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Figtree';
    src: url('/assets/fonts/figtree-500.woff2') format('woff2');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'DM Mono';
    src: url('/assets/fonts/dm-mono-400.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  html {
    font-size: 16px;
    color-scheme: dark;
  }

  body {
    font-family: var(--font-body);
    background-color: var(--color-bg);
    color: var(--color-text);
    min-height: 100vh;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--color-bg); }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

  /* Focus ring — never suppress, always visible */
  :focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
```

- [ ] **Step 3: Create `src/css/utilities.css`**

```css
@layer utilities {
  /* Screen-reader only */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }

  /* Skip navigation link */
  .skip-link {
    position: fixed;
    top: var(--space-4);
    left: var(--space-4);
    z-index: 9999;
    padding: var(--space-2) var(--space-4);
    background: var(--color-accent);
    color: var(--color-accent-fg);
    font-family: var(--font-body);
    font-weight: 500;
    font-size: var(--text-base);
    text-decoration: none;
    transform: translateY(-200%);
    transition: transform var(--duration-base);
  }
  .skip-link:focus { transform: translateY(0); }

  /* Layout container */
  .container {
    max-width: var(--container-max);
    margin-inline: auto;
    padding-inline: var(--container-px);
  }

  /* Section label pattern: // Label */
  .section-label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-accent);
    letter-spacing: var(--tracking-widest);
    display: inline-block;
    margin-bottom: var(--space-4);
  }

  /* Section heading */
  .section-heading {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-2xl);
    line-height: var(--leading-tight);
    color: var(--color-text);
  }

  /* Divided grid: 1px separator lines via background trick */
  .grid-divided {
    display: grid;
    gap: 1px;
    background-color: var(--color-border);
  }
  .grid-divided > * {
    background-color: var(--color-bg);
  }

  /* Icon wrapper */
  .icon {
    display: inline-block;
    width: 1.25em;
    height: 1.25em;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    vertical-align: middle;
    flex-shrink: 0;
  }
}
```

- [ ] **Step 4: Create `src/css/main.css`**

```css
/* Declare layer order — first declaration wins */
@layer tokens, reset, base, components, utilities;

/* Tokens */
@import './tokens/index.css';

/* Foundation */
@import './reset.css';
@import './base.css';
@import './utilities.css';

/* Components */
@import './components/nav.css';
@import './components/hero.css';
@import './components/services.css';
@import './components/process.css';
@import './components/portfolio.css';
@import './components/tech-stack.css';
@import './components/about.css';
@import './components/contact.css';
@import './components/footer.css';
```

- [ ] **Step 5: Create empty stubs for all component CSS files (so main.css imports don't error)**

```bash
touch src/css/components/nav.css \
      src/css/components/hero.css \
      src/css/components/services.css \
      src/css/components/process.css \
      src/css/components/portfolio.css \
      src/css/components/tech-stack.css \
      src/css/components/about.css \
      src/css/components/contact.css \
      src/css/components/footer.css
```

---

## Task 5: `index.html` — Document Shell & SVG Sprite

**Files:**
- Modify: `src/index.html`

- [ ] **Step 1: Replace `src/index.html` with the full document shell**

```html
<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Markus Klein — Freelance Webentwickler Hamburg</title>
    <meta name="description" content="Professionelle Unternehmenswebseiten und maßgeschneiderte Web-Applikationen. 8+ Jahre Erfahrung. Hamburg. Jetzt Projekt besprechen." />
    <link rel="canonical" href="https://markusklein.dev/" />

    <!-- Open Graph -->
    <meta property="og:type"        content="website" />
    <meta property="og:url"         content="https://markusklein.dev/" />
    <meta property="og:title"       content="Markus Klein — Freelance Webentwickler Hamburg" />
    <meta property="og:description" content="Professionelle Unternehmenswebseiten und Web-Applikationen. Hamburg." />
    <meta property="og:image"       content="https://markusklein.dev/og-image.jpg" />

    <!-- Favicon -->
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

    <!-- Font preloads (self-hosted WOFF2) -->
    <link rel="preload" as="font" type="font/woff2"
          href="/assets/fonts/barlow-condensed-700.woff2" crossorigin />
    <link rel="preload" as="font" type="font/woff2"
          href="/assets/fonts/figtree-400.woff2" crossorigin />
    <link rel="preload" as="font" type="font/woff2"
          href="/assets/fonts/dm-mono-400.woff2" crossorigin />

    <!-- Styles -->
    <link rel="stylesheet" href="/css/main.css" />

    <!-- JSON-LD structured data -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Markus Klein",
      "jobTitle": "Freelance Webentwickler",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Hamburg",
        "addressCountry": "DE"
      },
      "url": "https://markusklein.dev",
      "email": "hallo@markusklein.dev",
      "telephone": "+4940123456789"
    }
    </script>
  </head>

  <body>
    <!-- Skip link -->
    <a href="#main-content" class="skip-link">Zum Inhalt springen</a>

    <!-- SVG icon sprite (hidden) -->
    <svg aria-hidden="true" focusable="false" style="display:none">
      <defs>
        <symbol id="icon-globe" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          <path d="M2 12h20"/>
        </symbol>
        <symbol id="icon-dashboard" viewBox="0 0 24 24">
          <rect width="7" height="9" x="3" y="3" rx="1"/>
          <rect width="7" height="5" x="14" y="3" rx="1"/>
          <rect width="7" height="9" x="14" y="12" rx="1"/>
          <rect width="7" height="5" x="3" y="16" rx="1"/>
        </symbol>
        <symbol id="icon-puzzle" viewBox="0 0 24 24">
          <path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02z"/>
        </symbol>
        <symbol id="icon-arrow-up-right" viewBox="0 0 24 24">
          <line x1="7" y1="17" x2="17" y2="7"/>
          <polyline points="7 7 17 7 17 17"/>
        </symbol>
        <symbol id="icon-send" viewBox="0 0 24 24">
          <path d="m22 2-7 20-4-9-9-4Z"/>
          <path d="M22 2 11 13"/>
        </symbol>
        <symbol id="icon-check-circle" viewBox="0 0 24 24">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </symbol>
        <symbol id="icon-github" viewBox="0 0 24 24">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
          <path d="M9 18c-4.51 2-5-2-7-2"/>
        </symbol>
        <symbol id="icon-linkedin" viewBox="0 0 24 24">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect width="4" height="12" x="2" y="9"/>
          <circle cx="4" cy="4" r="2"/>
        </symbol>
        <symbol id="icon-mail" viewBox="0 0 24 24">
          <rect width="20" height="16" x="2" y="4" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </symbol>
        <symbol id="icon-menu" viewBox="0 0 24 24">
          <line x1="4" y1="6" x2="20" y2="6"/>
          <line x1="4" y1="12" x2="20" y2="12"/>
          <line x1="4" y1="18" x2="20" y2="18"/>
        </symbol>
      </defs>
    </svg>

    <!-- ============================================================
         HEADER / NAV
    ============================================================ -->
    <header role="banner">
      <nav class="nav" aria-label="Hauptnavigation">
        <div class="container nav__inner">

          <a href="#" class="nav__logo">
            <span class="nav__logo-badge" aria-hidden="true">MK</span>
            <span class="nav__logo-name">Markus Klein</span>
          </a>

          <!-- Desktop links -->
          <div class="nav__desktop" role="list">
            <a href="#leistungen" class="nav__link" role="listitem">Leistungen</a>
            <a href="#referenzen" class="nav__link" role="listitem">Referenzen</a>
            <a href="#stack"      class="nav__link" role="listitem">Stack</a>
            <a href="#ueber-mich" class="nav__link" role="listitem">Über mich</a>
            <a href="#kontakt"    class="nav__cta"  role="listitem">Projekt starten</a>
          </div>

          <!-- Mobile menu (CSS-only disclosure) -->
          <details class="nav__mobile">
            <summary class="nav__hamburger" aria-label="Menü">
              <svg class="icon" aria-hidden="true"><use href="#icon-menu"/></svg>
            </summary>
            <div class="nav__mobile-panel">
              <a href="#leistungen" class="nav__mobile-link">Leistungen</a>
              <a href="#referenzen" class="nav__mobile-link">Referenzen</a>
              <a href="#stack"      class="nav__mobile-link">Stack</a>
              <a href="#ueber-mich" class="nav__mobile-link">Über mich</a>
              <a href="#kontakt"    class="nav__mobile-cta">Projekt starten</a>
            </div>
          </details>

        </div>
      </nav>
    </header>

    <!-- ============================================================
         MAIN CONTENT
    ============================================================ -->
    <main id="main-content">

      <!-- HERO -->
      <section id="hero" aria-labelledby="hero-heading" class="hero">
        <div class="hero__glow" aria-hidden="true"></div>

        <div class="container hero__inner">
          <div class="hero__content">
            <!-- Badge -->
            <div class="hero__badge" aria-label="Verfügbarkeitsstatus">
              <span class="hero__pulse" aria-hidden="true"></span>
              Verfügbar für neue Projekte · Hamburg
            </div>

            <!-- Headline -->
            <h1 id="hero-heading" class="hero__headline">
              Digitale<br />
              Lösungen für<br />
              <span class="hero__headline-accent">Ihr Unternehmen</span>
            </h1>

            <p class="hero__subtext">
              Ich entwickle professionelle Unternehmenswebseiten und maßgeschneiderte
              Online-Softwarelösungen — präzise, skalierbar und auf Ihre Geschäftsziele ausgerichtet.
            </p>

            <!-- CTAs -->
            <div class="hero__ctas">
              <a href="#kontakt"    class="btn btn--primary">Projekt besprechen</a>
              <a href="#referenzen" class="btn btn--ghost">Referenzen ansehen</a>
            </div>

            <!-- Stats -->
            <dl class="hero__stats">
              <div class="hero__stat">
                <dt class="sr-only">Jahre Erfahrung</dt>
                <dd class="hero__stat-value">8+</dd>
                <span class="hero__stat-label" aria-hidden="true">Jahre Erfahrung</span>
              </div>
              <div class="hero__stat">
                <dt class="sr-only">Projekte umgesetzt</dt>
                <dd class="hero__stat-value">42</dd>
                <span class="hero__stat-label" aria-hidden="true">Projekte umgesetzt</span>
              </div>
              <div class="hero__stat">
                <dt class="sr-only">Kundenzufriedenheit</dt>
                <dd class="hero__stat-value">100%</dd>
                <span class="hero__stat-label" aria-hidden="true">Kundenzufriedenheit</span>
              </div>
            </dl>
          </div>

          <!-- Terminal card (decorative, desktop only) -->
          <aside class="hero__terminal" aria-hidden="true">
            <div class="hero__terminal-card">
              <div class="hero__terminal-bar">
                <span class="hero__dot hero__dot--red"></span>
                <span class="hero__dot hero__dot--yellow"></span>
                <span class="hero__dot hero__dot--green"></span>
                <span class="hero__terminal-filename">~/projekt/konfiguration.ts</span>
              </div>
              <pre class="hero__terminal-code"><code><span class="tc-default">const projekt = {</span>
  <span class="tc-muted">  typ: "Unternehmenswebseite",</span>
  <span class="tc-muted">  stack: ["Next.js", "TypeScript"],</span>
  <span class="tc-muted">  design: "custom",</span>
  <span class="tc-muted">  cms: "headless",</span>
  <span class="tc-muted">  hosting: "AWS",</span>
  <span class="tc-accent">  seo: true,</span>
  <span class="tc-accent">  performance: 99,</span>
  <span class="tc-muted">  support: "24 Monate",</span>
<span class="tc-default">};</span></code></pre>
              <span class="hero__cursor"></span>
              <div class="hero__terminal-corner"></div>
            </div>
            <div class="hero__badges">
              <span class="hero__tech-badge">React</span>
              <span class="hero__tech-badge">TypeScript</span>
              <span class="hero__tech-badge">Next.js</span>
              <span class="hero__tech-badge">Node.js</span>
              <span class="hero__tech-badge">PostgreSQL</span>
              <span class="hero__tech-badge">AWS</span>
            </div>
          </aside>
        </div>

        <div class="hero__fade" aria-hidden="true"></div>
      </section>

      <!-- SERVICES -->
      <section id="leistungen" aria-labelledby="services-heading" class="services">
        <div class="container">
          <div class="services__header">
            <span class="section-label">// Leistungen</span>
            <h2 id="services-heading" class="section-heading">Was ich für Sie umsetze</h2>
          </div>

          <ul class="grid-divided services__grid" role="list">
            <li class="service-card">
              <span class="service-card__number" aria-hidden="true">01</span>
              <svg class="icon service-card__icon" aria-hidden="true"><use href="#icon-globe"/></svg>
              <h3 class="service-card__title">Unternehmenswebseiten</h3>
              <p class="service-card__desc">
                Professionelle Webauftritte, die Vertrauen schaffen. Von der Konzeption über das
                Design bis zur Entwicklung — performant, barrierefrei und für Suchmaschinen optimiert.
              </p>
              <ul class="service-card__features" aria-label="Leistungsmerkmale">
                <li>CMS-Integration</li>
                <li>SEO-Optimierung</li>
                <li>Performance Audit</li>
                <li>DSGVO-konform</li>
              </ul>
            </li>

            <li class="service-card">
              <span class="service-card__number" aria-hidden="true">02</span>
              <svg class="icon service-card__icon" aria-hidden="true"><use href="#icon-dashboard"/></svg>
              <h3 class="service-card__title">Web-Applikationen</h3>
              <p class="service-card__desc">
                Maßgeschneiderte Software-Lösungen für Ihre spezifischen Geschäftsprozesse.
                Von internen Tools bis zu kundenorientierten Plattformen mit hoher Skalierbarkeit.
              </p>
              <ul class="service-card__features" aria-label="Leistungsmerkmale">
                <li>React / Next.js</li>
                <li>Dashboards</li>
                <li>Rollenbasierte Rechte</li>
                <li>Echtzeit-Daten</li>
              </ul>
            </li>

            <li class="service-card">
              <span class="service-card__number" aria-hidden="true">03</span>
              <svg class="icon service-card__icon" aria-hidden="true"><use href="#icon-puzzle"/></svg>
              <h3 class="service-card__title">API &amp; Backend-Integration</h3>
              <p class="service-card__desc">
                Nahtlose Verbindung bestehender Systeme und Dienste. REST- und GraphQL-APIs,
                Datenbank-Design und Cloud-Infrastruktur für robuste Anwendungen.
              </p>
              <ul class="service-card__features" aria-label="Leistungsmerkmale">
                <li>REST / GraphQL</li>
                <li>PostgreSQL / MySQL</li>
                <li>AWS / Docker</li>
                <li>CI/CD Pipelines</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <!-- PROCESS -->
      <section id="arbeitsweise" aria-labelledby="process-heading" class="process">
        <div class="container">
          <div class="process__header">
            <span class="section-label">// Arbeitsweise</span>
            <h2 id="process-heading" class="section-heading">Vom Briefing zur fertigen Lösung</h2>
          </div>

          <ol class="process__steps" aria-label="Arbeitsprozess in vier Schritten">
            <li class="process__step">
              <span class="process__num" aria-hidden="true">01</span>
              <h3 class="process__title">Analyse</h3>
              <p class="process__desc">
                Wir klären Ihre Ziele, Zielgruppe und technischen Anforderungen in einem
                strukturierten Discovery-Workshop.
              </p>
            </li>
            <li class="process__step">
              <span class="process__num" aria-hidden="true">02</span>
              <h3 class="process__title">Konzept</h3>
              <p class="process__desc">
                Architekturentwurf, Informationsstruktur und Wireframes — erst denken, dann bauen.
              </p>
            </li>
            <li class="process__step">
              <span class="process__num" aria-hidden="true">03</span>
              <h3 class="process__title">Entwicklung</h3>
              <p class="process__desc">
                Agile Entwicklung mit regelmäßigen Reviews. Sie behalten jederzeit den
                Überblick über den Fortschritt.
              </p>
            </li>
            <li class="process__step">
              <span class="process__num" aria-hidden="true">04</span>
              <h3 class="process__title">Launch &amp; Support</h3>
              <p class="process__desc">
                Deployment, QA, Performance-Test. Danach stehe ich Ihnen für Wartung
                und Weiterentwicklung zur Verfügung.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <!-- PORTFOLIO -->
      <section id="referenzen" aria-labelledby="portfolio-heading" class="portfolio">
        <div class="container">
          <div class="portfolio__header">
            <span class="section-label">// Referenzen</span>
            <div class="portfolio__header-row">
              <h2 id="portfolio-heading" class="section-heading">Ausgewählte Projekte</h2>
              <a href="#kontakt" class="portfolio__all-link">
                Alle anfragen
                <svg class="icon" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
              </a>
            </div>
          </div>

          <div class="portfolio__grid grid-divided">
            <!-- Large card -->
            <article class="portfolio-card portfolio-card--large">
              <div class="portfolio-card__img-wrap">
                <picture>
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format"
                    alt="Dashboard des Kundenportals für Logistik AG — Tracking-Übersicht mit Statusfilter"
                    width="800" height="500"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <div class="portfolio-card__body">
                <div class="portfolio-card__meta">
                  <span class="portfolio-card__category">Web-Applikation · <time datetime="2024">2024</time></span>
                  <svg class="icon portfolio-card__arrow" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
                </div>
                <h3 class="portfolio-card__title">Kundenportal — Logistik AG</h3>
                <p class="portfolio-card__desc">
                  Internes Tracking- und Verwaltungsportal für 300+ Mitarbeiter.
                  Rollenbasierte Rechteverwaltung, Echtzeit-Updates, PDF-Export.
                </p>
                <ul class="portfolio-card__tags" aria-label="Technologien">
                  <li>React</li><li>Node.js</li><li>PostgreSQL</li>
                </ul>
              </div>
            </article>

            <!-- Small cards -->
            <article class="portfolio-card">
              <div class="portfolio-card__img-wrap">
                <picture>
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&auto=format"
                    alt="Unternehmenswebseite für Brandt Consulting — modernes Corporate Design"
                    width="800" height="500"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <div class="portfolio-card__body">
                <div class="portfolio-card__meta">
                  <span class="portfolio-card__category">Unternehmenswebseite · <time datetime="2024">2024</time></span>
                  <svg class="icon portfolio-card__arrow" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
                </div>
                <h3 class="portfolio-card__title">Unternehmenswebseite — Brandt Consulting</h3>
                <p class="portfolio-card__desc">
                  Kompletter Neuauftritt mit Headless CMS, mehrsprachig, Core Web Vitals Score 98.
                </p>
                <ul class="portfolio-card__tags" aria-label="Technologien">
                  <li>Next.js</li><li>Sanity CMS</li><li>i18n</li>
                </ul>
              </div>
            </article>

            <article class="portfolio-card">
              <div class="portfolio-card__img-wrap">
                <picture>
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop&auto=format"
                    alt="B2B-Bestellplattform für MedTech GmbH — Produktkatalog mit ERP-Anbindung"
                    width="800" height="500"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
              <div class="portfolio-card__body">
                <div class="portfolio-card__meta">
                  <span class="portfolio-card__category">E-Commerce / API · <time datetime="2023">2023</time></span>
                  <svg class="icon portfolio-card__arrow" aria-hidden="true"><use href="#icon-arrow-up-right"/></svg>
                </div>
                <h3 class="portfolio-card__title">B2B-Bestellplattform — MedTech GmbH</h3>
                <p class="portfolio-card__desc">
                  Maßgeschneiderte Bestellplattform mit ERP-Anbindung und
                  automatisierter Auftragsverarbeitung.
                </p>
                <ul class="portfolio-card__tags" aria-label="Technologien">
                  <li>Next.js</li><li>GraphQL</li><li>AWS</li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- TECH STACK -->
      <section id="stack" aria-labelledby="stack-heading" class="tech-stack">
        <div class="container">
          <div class="tech-stack__header">
            <span class="section-label">// Tech-Stack</span>
            <h2 id="stack-heading" class="section-heading">Technologien &amp; Werkzeuge</h2>
          </div>

          <div class="grid-divided tech-stack__grid">
            <div class="tech-stack__col">
              <h3 class="tech-stack__cat">Frontend</h3>
              <ul class="tech-stack__list" aria-label="Frontend-Technologien">
                <li>React</li><li>Next.js</li><li>TypeScript</li>
                <li>Tailwind CSS</li><li>Vite</li>
              </ul>
            </div>
            <div class="tech-stack__col">
              <h3 class="tech-stack__cat">Backend</h3>
              <ul class="tech-stack__list" aria-label="Backend-Technologien">
                <li>Node.js</li><li>Python</li><li>REST API</li>
                <li>GraphQL</li><li>tRPC</li>
              </ul>
            </div>
            <div class="tech-stack__col">
              <h3 class="tech-stack__cat">Datenbank</h3>
              <ul class="tech-stack__list" aria-label="Datenbank-Technologien">
                <li>PostgreSQL</li><li>MySQL</li><li>Redis</li>
                <li>Prisma ORM</li><li>Supabase</li>
              </ul>
            </div>
            <div class="tech-stack__col">
              <h3 class="tech-stack__cat">Cloud</h3>
              <ul class="tech-stack__list" aria-label="Cloud-Technologien">
                <li>AWS</li><li>Docker</li><li>GitHub Actions</li>
                <li>Vercel</li><li>Nginx</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT -->
      <section id="ueber-mich" aria-labelledby="about-heading" class="about">
        <div class="container">
          <div class="about__grid">

            <div class="about__left">
              <span class="section-label">// Über mich</span>
              <h2 id="about-heading" class="section-heading">
                Entwickler mit Fokus auf das Wesentliche
              </h2>
              <figure class="about__photo-wrap">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=530&fit=crop&auto=format&q=80"
                  alt="Markus Klein, Freelance Webentwickler aus Hamburg"
                  width="400" height="530"
                  loading="lazy"
                  decoding="async"
                  class="about__photo"
                />
                <figcaption class="about__photo-caption">Markus Klein · Hamburg</figcaption>
              </figure>
            </div>

            <div class="about__right">
              <p class="about__text">
                Ich bin freiberuflicher Webentwickler mit über acht Jahren Erfahrung in der
                Entwicklung digitaler Produkte für Unternehmen. Mein Schwerpunkt liegt auf der
                Schnittstelle von technischer Exzellenz und unternehmerischem Mehrwert — ich
                entwickle keine Features um ihrer selbst willen, sondern Lösungen, die messbar wirken.
              </p>
              <p class="about__text">
                Ich arbeite direkt mit Inhabern, Geschäftsführern und Produktverantwortlichen
                zusammen — ohne Agentur-Overhead, mit direkter Kommunikation und klaren Timelines.
                Jedes Projekt begleite ich von der ersten Idee bis zum Go-live.
              </p>

              <dl class="grid-divided about__info-grid">
                <div class="about__info-item">
                  <dt>Standort</dt>
                  <dd>Hamburg, DE</dd>
                </div>
                <div class="about__info-item">
                  <dt>Verfügbar ab</dt>
                  <dd>sofort</dd>
                </div>
                <div class="about__info-item">
                  <dt>Sprachen</dt>
                  <dd>DE / EN</dd>
                </div>
                <div class="about__info-item">
                  <dt>Arbeitsweise</dt>
                  <dd>Remote / vor Ort</dd>
                </div>
              </dl>
            </div>

          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section id="kontakt" aria-labelledby="contact-heading" class="contact">
        <div class="container">
          <div class="contact__grid">

            <div class="contact__info">
              <span class="section-label">// Kontakt</span>
              <h2 id="contact-heading" class="section-heading">
                Ihr Projekt — mein nächstes Vorhaben
              </h2>
              <p class="contact__intro">
                Schildern Sie mir kurz Ihr Vorhaben. Ich melde mich innerhalb von 24 Stunden
                mit einer ersten Einschätzung — unverbindlich und kostenlos.
              </p>

              <dl class="contact__details">
                <div class="contact__detail">
                  <dt>E-Mail</dt>
                  <dd><a href="mailto:hallo@markusklein.dev">hallo@markusklein.dev</a></dd>
                </div>
                <div class="contact__detail">
                  <dt>Telefon</dt>
                  <dd><a href="tel:+4940123456789">+49 40 123 456 78</a></dd>
                </div>
                <div class="contact__detail">
                  <dt>Verfügbarkeit</dt>
                  <dd>Mo – Fr, 09:00 – 18:00 Uhr</dd>
                </div>
              </dl>
            </div>

            <div class="contact__form-wrap">
              <!-- Success state (hidden by default, shown via JS) -->
              <div class="contact__success" role="status" aria-live="polite" hidden>
                <svg class="icon contact__success-icon" aria-hidden="true">
                  <use href="#icon-check-circle"/>
                </svg>
                <h3 class="contact__success-title">Nachricht gesendet!</h3>
                <p class="contact__success-text">
                  Ich melde mich innerhalb von 24 Stunden bei Ihnen. Vielen Dank für Ihre Anfrage.
                </p>
              </div>

              <!-- Contact form -->
              <form class="contact__form" id="contact-form" novalidate>
                <div class="contact__row">
                  <div class="contact__field">
                    <label for="contact-name">Name <span aria-hidden="true">*</span></label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      aria-required="true"
                      autocomplete="name"
                      placeholder="Max Mustermann"
                    />
                  </div>
                  <div class="contact__field">
                    <label for="contact-email">E-Mail <span aria-hidden="true">*</span></label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      aria-required="true"
                      autocomplete="email"
                      placeholder="max@beispiel.de"
                    />
                  </div>
                </div>

                <div class="contact__field">
                  <label for="contact-type">Projekttyp</label>
                  <select id="contact-type" name="type" autocomplete="off">
                    <option value="">Bitte wählen…</option>
                    <option value="web">Unternehmenswebseite</option>
                    <option value="app">Web-Applikation</option>
                    <option value="api">API / Backend</option>
                    <option value="other">Sonstiges</option>
                  </select>
                </div>

                <div class="contact__field">
                  <label for="contact-message">Nachricht <span aria-hidden="true">*</span></label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    aria-required="true"
                    rows="5"
                    placeholder="Beschreiben Sie kurz Ihr Projekt und Ihre Anforderungen…"
                  ></textarea>
                </div>

                <button type="submit" class="btn btn--primary contact__submit">
                  Nachricht senden
                  <svg class="icon" aria-hidden="true"><use href="#icon-send"/></svg>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>

    <!-- ============================================================
         FOOTER
    ============================================================ -->
    <footer role="contentinfo" class="footer">
      <div class="container footer__inner">

        <div class="footer__brand">
          <span class="footer__logo-badge" aria-hidden="true">MK</span>
          <span class="footer__copyright">© 2025 Markus Klein — Webentwicklung</span>
        </div>

        <nav class="footer__social" aria-label="Social Media">
          <a href="https://github.com/" class="footer__social-link" aria-label="GitHub">
            <svg class="icon" aria-hidden="true"><use href="#icon-github"/></svg>
          </a>
          <a href="https://linkedin.com/" class="footer__social-link" aria-label="LinkedIn">
            <svg class="icon" aria-hidden="true"><use href="#icon-linkedin"/></svg>
          </a>
          <a href="mailto:hallo@markusklein.dev" class="footer__social-link" aria-label="E-Mail">
            <svg class="icon" aria-hidden="true"><use href="#icon-mail"/></svg>
          </a>
        </nav>

        <nav class="footer__legal" aria-label="Rechtliches">
          <a href="/impressum" class="footer__legal-link">Impressum</a>
          <a href="/datenschutz" class="footer__legal-link">Datenschutz</a>
        </nav>

      </div>
    </footer>

    <script type="module" src="/js/main.js"></script>
  </body>
</html>
```

- [ ] **Step 2: Verify dev server renders the unstyled HTML without errors**

```bash
npm run dev
```

Open browser. Expected: all sections visible as unstyled text, no console errors.

---

## Task 6: Nav CSS

**Files:**
- Modify: `src/css/components/nav.css`

- [ ] **Step 1: Write `src/css/components/nav.css`**

```css
@layer components {
  /* ── Base ── */
  .nav {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    z-index: 100;
    border-bottom: 1px solid transparent;

    /* Scroll-driven background — no JS */
    animation: nav-scroll linear both;
    animation-timeline: scroll(root block);
    animation-range: 0px 80px;
  }

  /* Fallback for browsers without scroll-timeline (uses JS class instead) */
  @supports not (animation-timeline: scroll()) {
    .nav { transition: background var(--duration-slow), border-color var(--duration-slow); }
    .nav.is-scrolled {
      background: rgba(7, 9, 15, 0.92);
      backdrop-filter: blur(12px);
      border-bottom-color: var(--color-border);
    }
  }

  @keyframes nav-scroll {
    to {
      background: rgba(7, 9, 15, 0.92);
      backdrop-filter: blur(12px);
      border-bottom-color: var(--color-border);
    }
  }

  /* ── Inner layout ── */
  .nav__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 4rem;
  }

  /* ── Logo ── */
  .nav__logo {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    text-decoration: none;
  }

  .nav__logo-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    background: var(--color-accent);
    color: var(--color-accent-fg);
    font-family: var(--font-mono);
    font-weight: 500;
    font-size: 0.625rem;
    letter-spacing: 0.1em;
  }

  .nav__logo-name {
    font-family: var(--font-body);
    font-weight: 500;
    font-size: var(--text-base);
    color: var(--color-text);
    letter-spacing: 0.01em;
  }

  /* ── Desktop links ── */
  .nav__desktop {
    display: none;
    align-items: center;
    gap: var(--space-8);
  }

  @media (min-width: 768px) {
    .nav__desktop { display: flex; }
  }

  .nav__link {
    font-family: var(--font-body);
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--color-text-muted);
    text-decoration: none;
    transition: color var(--duration-base);
  }

  .nav__link:hover,
  .nav__link[aria-current="true"] {
    color: var(--color-text);
  }

  .nav__cta {
    font-family: var(--font-body);
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-accent-fg);
    background: var(--color-accent);
    padding: var(--space-2) var(--space-5);
    letter-spacing: 0.02em;
    text-decoration: none;
    transition: opacity var(--duration-base);
  }

  .nav__cta:hover { opacity: 0.8; }

  /* ── Mobile details/summary ── */
  .nav__mobile {
    display: block;
  }

  @media (min-width: 768px) {
    .nav__mobile { display: none; }
  }

  .nav__hamburger {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    color: var(--color-text);
    cursor: pointer;
    list-style: none;
  }

  /* Remove default triangle marker */
  .nav__hamburger::-webkit-details-marker { display: none; }
  .nav__hamburger::marker { display: none; }

  .nav__mobile-panel {
    position: absolute;
    inset-inline: 0;
    background: rgba(7, 9, 15, 0.97);
    border-top: 1px solid var(--color-border);
    padding: var(--space-4) var(--space-6) var(--space-6);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .nav__mobile-link {
    font-family: var(--font-body);
    font-size: var(--text-base);
    color: var(--color-text);
    font-weight: 400;
    text-decoration: none;
  }

  .nav__mobile-cta {
    font-family: var(--font-body);
    font-size: var(--text-base);
    font-weight: 500;
    color: var(--color-accent-fg);
    background: var(--color-accent);
    padding: 0.625rem var(--space-5);
    text-align: center;
    text-decoration: none;
  }

  /* Shared button styles used across sections */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-family: var(--font-body);
    font-weight: 500;
    font-size: var(--text-base);
    letter-spacing: 0.02em;
    text-decoration: none;
    padding: 0.875rem var(--space-8);
    transition: opacity var(--duration-base);
    cursor: pointer;
    border: none;
  }

  .btn--primary {
    background: var(--color-accent);
    color: var(--color-accent-fg);
  }

  .btn--primary:hover { opacity: 0.8; }

  .btn--ghost {
    background: transparent;
    color: var(--color-text);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .btn--ghost:hover { border-color: rgba(255, 255, 255, 0.3); }
}
```

- [ ] **Step 2: Verify in browser**

Open `http://localhost:5173/`. Expected: fixed nav bar visible, logo "MK" badge teal, desktop links appear at ≥768px, hamburger menu appears below 768px. Scrolling down triggers frosted glass background.

---

## Task 7: Hero CSS

**Files:**
- Modify: `src/css/components/hero.css`

- [ ] **Step 1: Write `src/css/components/hero.css`**

```css
@layer components {
  .hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    overflow: hidden;
    background: var(--color-bg);

    /* Subtle grid lines */
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  /* Teal radial glow */
  .hero__glow {
    position: absolute;
    top: 50%;
    right: -10%;
    transform: translateY(-50%);
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,191,163,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero__inner {
    position: relative;
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-16);
    align-items: center;
    padding-block: 6rem var(--space-16);
    width: 100%;
  }

  @media (min-width: 1024px) {
    .hero__inner { grid-template-columns: 1fr 1fr; }
  }

  /* ── Content (left) ── */
  .hero__badge {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--color-accent);
    letter-spacing: var(--tracking-wider);
    border: 1px solid var(--color-border-accent);
    padding: 0.375rem var(--space-3);
    margin-bottom: var(--space-8);
  }

  .hero__pulse {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: var(--radius-full);
    background: var(--color-accent);
    animation: pulse var(--duration-pulse) ease-in-out infinite;
    flex-shrink: 0;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.3; }
  }

  .hero__headline {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-hero);
    line-height: var(--leading-tight);
    letter-spacing: -0.01em;
    color: var(--color-text);
  }

  .hero__headline-accent { color: var(--color-accent); }

  .hero__subtext {
    font-family: var(--font-body);
    font-size: var(--text-md);
    line-height: var(--leading-normal);
    color: var(--color-text-muted);
    max-width: 28rem;
    margin-top: var(--space-6);
  }

  .hero__ctas {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    margin-top: var(--space-10);
  }

  /* ── Stats ── */
  .hero__stats {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-10);
    margin-top: var(--space-14);
  }

  .hero__stat { display: flex; flex-direction: column; }

  .hero__stat-value {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 2rem;
    color: var(--color-text);
    line-height: 1;
  }

  .hero__stat-label {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--color-text-muted);
    letter-spacing: var(--tracking-wide);
    margin-top: var(--space-1);
  }

  /* ── Terminal card (right) ── */
  .hero__terminal {
    display: none;
  }

  @media (min-width: 1024px) {
    .hero__terminal { display: block; }
  }

  .hero__terminal-card {
    position: relative;
    background: var(--color-bg-surface);
    border: 1px solid var(--color-border);
    padding: var(--space-8);
  }

  .hero__terminal-bar {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding-bottom: var(--space-4);
    margin-bottom: var(--space-5);
    border-bottom: 1px solid var(--color-border);
  }

  .hero__dot {
    width: 12px;
    height: 12px;
    border-radius: var(--radius-full);
    flex-shrink: 0;
  }

  .hero__dot--red    { background: #FF5F57; }
  .hero__dot--yellow { background: #FEBC2E; }
  .hero__dot--green  { background: #28C840; }

  .hero__terminal-filename {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    margin-left: var(--space-3);
  }

  .hero__terminal-code {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    line-height: 2;
    white-space: pre;
    margin: 0;
  }

  .tc-default { color: var(--color-text); }
  .tc-muted   { color: var(--color-text-muted); }
  .tc-accent  { color: var(--color-accent); }

  .hero__cursor {
    display: inline-block;
    width: 8px;
    height: 16px;
    background: var(--color-accent);
    margin-top: var(--space-1);
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }

  /* Corner accent */
  .hero__terminal-corner {
    position: absolute;
    top: 0;
    right: 0;
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, transparent 50%, rgba(0,191,163,0.15) 50%);
    pointer-events: none;
  }

  /* Floating tech badges */
  .hero__badges {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-top: var(--space-4);
  }

  .hero__tech-badge {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    padding: 0.25rem 0.625rem;
    letter-spacing: 0.06em;
  }

  /* Bottom fade */
  .hero__fade {
    position: absolute;
    bottom: 0;
    inset-inline: 0;
    height: 6rem;
    background: linear-gradient(to bottom, transparent, var(--color-bg));
    pointer-events: none;
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: full-viewport hero with grid background, teal headline accent, availability badge with pulsing dot, two CTAs, stats row. Terminal card visible on ≥1024px.

---

## Task 8: Services CSS

**Files:**
- Modify: `src/css/components/services.css`

- [ ] **Step 1: Write `src/css/components/services.css`**

```css
@layer components {
  .services {
    padding-block: var(--space-28);
    background: var(--color-bg);
    content-visibility: auto;
    contain-intrinsic-size: auto 600px;
  }

  .services__header { margin-bottom: var(--space-14); }

  .services__grid {
    grid-template-columns: 1fr;
  }

  @media (min-width: 768px) {
    .services__grid { grid-template-columns: repeat(3, 1fr); }
  }

  /* ── Service card ── */
  .service-card {
    position: relative;
    padding: var(--space-8);
    list-style: none;
    background: var(--color-bg);
    transition: background var(--duration-slow);
    overflow: hidden;
  }

  .service-card:hover { background: var(--color-bg-surface); }

  /* Animated bottom accent line */
  .service-card::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    width: 0;
    background: var(--color-accent);
    transition: width var(--duration-slower) var(--ease-out);
  }

  .service-card:hover::after { width: 100%; }

  .service-card__number {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--color-accent);
    letter-spacing: 0.1em;
    margin-bottom: var(--space-6);
  }

  .service-card__icon {
    display: block;
    width: 20px;
    height: 20px;
    color: var(--color-accent);
    margin-bottom: var(--space-5);
  }

  .service-card__title {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: var(--text-lg);
    color: var(--color-text);
    line-height: var(--leading-snug);
    letter-spacing: 0.01em;
    margin-bottom: var(--space-4);
  }

  .service-card__desc {
    font-family: var(--font-body);
    font-size: 0.9rem;
    color: var(--color-text-muted);
    line-height: var(--leading-normal);
    margin-bottom: var(--space-6);
  }

  .service-card__features {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .service-card__features li {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--color-text-muted);
    letter-spacing: 0.05em;
    padding-left: var(--space-4);
    position: relative;
  }

  .service-card__features li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--color-accent);
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: 3-column grid (1-col on mobile), numbered cards with icons, hover triggers `#0D1221` background + teal bottom border animation.

---

## Task 9: Process CSS

**Files:**
- Modify: `src/css/components/process.css`

- [ ] **Step 1: Write `src/css/components/process.css`**

```css
@layer components {
  .process {
    padding-block: var(--space-28);
    background: var(--color-bg-surface);
    border-top: 1px solid var(--color-border);
    border-bottom: 1px solid var(--color-border);
    content-visibility: auto;
    contain-intrinsic-size: auto 400px;
  }

  .process__header { margin-bottom: var(--space-14); }

  .process__steps {
    display: grid;
    grid-template-columns: 1fr;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  @media (min-width: 768px) {
    .process__steps { grid-template-columns: repeat(2, 1fr); }
  }

  @media (min-width: 1024px) {
    .process__steps { grid-template-columns: repeat(4, 1fr); }
  }

  .process__step {
    position: relative;
    padding: var(--space-8);
    border-right: 1px solid var(--color-border);
  }

  /* Remove right border on last item and on wrapping items */
  .process__step:last-child { border-right: none; }

  @media (min-width: 768px) {
    .process__step:nth-child(2n) { border-right: none; }
    .process__step:nth-child(2n+1):not(:nth-last-child(-n+2)) {
      border-bottom: 1px solid var(--color-border);
    }
  }

  @media (min-width: 1024px) {
    .process__step:nth-child(2n)   { border-right: 1px solid var(--color-border); }
    .process__step:nth-child(4n)   { border-right: none; }
    .process__step                 { border-bottom: none; }
  }

  /* Connector dot at border midpoint (desktop) */
  .process__step:not(:last-child)::after {
    content: '';
    display: none;
    position: absolute;
    top: calc(3.25rem);
    right: -1px;
    width: 2px;
    height: 1rem;
    background: var(--color-accent);
  }

  @media (min-width: 1024px) {
    .process__step:not(:last-child)::after { display: block; }
  }

  .process__num {
    display: block;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 3.5rem;
    color: rgba(0,191,163,0.12);
    line-height: 1;
    margin-bottom: var(--space-3);
  }

  .process__title {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.25rem;
    color: var(--color-text);
    letter-spacing: 0.01em;
    margin-bottom: var(--space-3);
  }

  .process__desc {
    font-family: var(--font-body);
    font-size: 0.875rem;
    color: var(--color-text-muted);
    line-height: var(--leading-normal);
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: slightly lighter background (`#0D1221`), 4 numbered steps in a row on desktop (2 cols tablet, 1 col mobile), large ghost number behind each step title.

---

## Task 10: Portfolio CSS

**Files:**
- Modify: `src/css/components/portfolio.css`

- [ ] **Step 1: Write `src/css/components/portfolio.css`**

```css
@layer components {
  .portfolio {
    padding-block: var(--space-28);
    background: var(--color-bg);
    content-visibility: auto;
    contain-intrinsic-size: auto 700px;
  }

  .portfolio__header { margin-bottom: var(--space-14); }

  .portfolio__header-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--space-4);
  }

  .portfolio__all-link {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--color-accent);
    letter-spacing: var(--tracking-wide);
    text-decoration: none;
    transition: opacity var(--duration-base);
  }

  .portfolio__all-link:hover { opacity: 0.7; }

  /* ── Grid ── */
  .portfolio__grid {
    grid-template-columns: 1fr;
  }

  @media (min-width: 1024px) {
    .portfolio__grid {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto auto;
    }
    .portfolio-card--large {
      grid-row: span 2;
    }
  }

  /* ── Card ── */
  .portfolio-card {
    display: flex;
    flex-direction: column;
    background: var(--color-bg);
    overflow: hidden;
  }

  .portfolio-card__img-wrap {
    overflow: hidden;
    background: var(--color-bg-surface);
    height: 200px;
  }

  .portfolio-card--large .portfolio-card__img-wrap {
    height: 340px;
  }

  .portfolio-card__img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.7;
    transition:
      transform var(--duration-slower) var(--ease-out),
      opacity var(--duration-base);
  }

  .portfolio-card:hover .portfolio-card__img-wrap img {
    transform: scale(1.05);
    opacity: 0.9;
  }

  .portfolio-card__body {
    padding: var(--space-7);
    flex: 1;
  }

  .portfolio-card__meta {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: var(--space-3);
  }

  .portfolio-card__category {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-accent);
    letter-spacing: 0.1em;
  }

  .portfolio-card__arrow {
    opacity: 0;
    color: var(--color-accent);
    flex-shrink: 0;
    margin-left: var(--space-4);
    transition: opacity var(--duration-base);
  }

  .portfolio-card:hover .portfolio-card__arrow { opacity: 1; }

  .portfolio-card__title {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 1.25rem;
    color: var(--color-text);
    line-height: var(--leading-snug);
    margin-bottom: var(--space-4);
  }

  .portfolio-card__desc {
    font-family: var(--font-body);
    font-size: 0.875rem;
    color: var(--color-text-muted);
    line-height: var(--leading-normal);
    margin-bottom: var(--space-4);
  }

  .portfolio-card__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .portfolio-card__tags li {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    padding: 0.2rem 0.5rem;
    letter-spacing: 0.05em;
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: large card spans full height on desktop (left column), two small cards stack right. Images scale + brighten on hover. Arrow icon appears on hover.

---

## Task 11: Tech Stack CSS

**Files:**
- Modify: `src/css/components/tech-stack.css`

- [ ] **Step 1: Write `src/css/components/tech-stack.css`**

```css
@layer components {
  .tech-stack {
    padding-block: var(--space-28);
    background: var(--color-bg-surface);
    border-top: 1px solid var(--color-border);
    border-bottom: 1px solid var(--color-border);
    content-visibility: auto;
    contain-intrinsic-size: auto 400px;
  }

  .tech-stack__header { margin-bottom: var(--space-14); }

  .tech-stack__grid {
    grid-template-columns: 1fr;
  }

  @media (min-width: 640px)  { .tech-stack__grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .tech-stack__grid { grid-template-columns: repeat(4, 1fr); } }

  .tech-stack__col {
    background: var(--color-bg-surface);
    padding: var(--space-8);
  }

  .tech-stack__cat {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--color-accent);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    padding-bottom: var(--space-3);
    border-bottom: 1px solid var(--color-border-accent);
    margin-bottom: var(--space-5);
  }

  .tech-stack__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }

  .tech-stack__list li {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--color-text-subtle);
    letter-spacing: 0.02em;
  }

  .tech-stack__list li::before {
    content: '';
    display: inline-block;
    width: 4px;
    height: 4px;
    background: rgba(0, 191, 163, 0.4);
    flex-shrink: 0;
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: slightly lighter background, 4 columns on desktop, each with a teal underlined category heading and monospace list with teal dot bullets.

---

## Task 12: About CSS

**Files:**
- Modify: `src/css/components/about.css`

- [ ] **Step 1: Write `src/css/components/about.css`**

```css
@layer components {
  .about {
    padding-block: var(--space-28);
    background: var(--color-bg);
    content-visibility: auto;
    contain-intrinsic-size: auto 600px;
  }

  .about__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-16);
    align-items: start;
  }

  @media (min-width: 1024px) {
    .about__grid { grid-template-columns: 1fr 1.4fr; }
  }

  /* ── Left ── */
  .about__left .section-label { margin-bottom: var(--space-4); }
  .about__left .section-heading { margin-bottom: var(--space-8); }

  .about__photo-wrap {
    position: relative;
    width: 100%;
    max-width: 340px;
    aspect-ratio: 3 / 4;
    background: var(--color-bg-surface);
    border: 1px solid var(--color-border);
    overflow: hidden;
    margin: 0;
  }

  .about__photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.8;
    display: block;
  }

  .about__photo-caption {
    position: absolute;
    bottom: 0;
    inset-inline: 0;
    padding: var(--space-4);
    background: linear-gradient(to top, rgba(7,9,15,0.9) 0%, transparent 100%);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--color-accent);
    letter-spacing: 0.1em;
  }

  /* ── Right ── */
  .about__right {
    padding-top: 0;
  }

  @media (min-width: 1024px) {
    .about__right { padding-top: var(--space-16); }
  }

  .about__text {
    font-family: var(--font-body);
    font-size: var(--text-md);
    line-height: var(--leading-relaxed);
    color: var(--color-text-subtle);
    margin-bottom: var(--space-6);
  }

  .about__text:last-of-type { margin-bottom: var(--space-10); }

  /* Info grid */
  .about__info-grid {
    grid-template-columns: repeat(2, 1fr);
    border: 1px solid var(--color-border);
  }

  .about__info-item {
    background: var(--color-bg-surface);
    padding: var(--space-5);
  }

  .about__info-item dt {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-text-muted);
    letter-spacing: 0.1em;
    margin-bottom: 0.375rem;
  }

  .about__info-item dd {
    font-family: var(--font-body);
    font-size: var(--text-base);
    color: var(--color-text);
    font-weight: 500;
    margin: 0;
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: 2-column layout on desktop (1-col mobile), portrait photo with gradient caption overlay, 2×2 info grid.

---

## Task 13: Contact CSS

**Files:**
- Modify: `src/css/components/contact.css`

- [ ] **Step 1: Write `src/css/components/contact.css`**

```css
@layer components {
  .contact {
    padding-block: var(--space-28);
    background: var(--color-bg-surface);
    border-top: 1px solid var(--color-border);
    content-visibility: auto;
    contain-intrinsic-size: auto 600px;
  }

  .contact__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-16);
  }

  @media (min-width: 1024px) {
    .contact__grid { grid-template-columns: 1fr 1fr; }
  }

  /* ── Info column ── */
  .contact__info .section-label { margin-bottom: var(--space-4); }
  .contact__info .section-heading { margin-bottom: var(--space-6); }

  .contact__intro {
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.75;
    color: var(--color-text-muted);
    max-width: 26rem;
    margin-bottom: var(--space-10);
  }

  .contact__details {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }

  .contact__detail {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
  }

  .contact__detail dt {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-text-muted);
    letter-spacing: 0.1em;
    min-width: 6rem;
    padding-top: 0.1rem;
  }

  .contact__detail dd {
    font-family: var(--font-body);
    font-size: var(--text-base);
    color: var(--color-text);
    margin: 0;
  }

  .contact__detail a {
    color: var(--color-text);
    text-decoration: none;
    transition: color var(--duration-base);
  }

  .contact__detail a:hover { color: var(--color-accent); }

  /* ── Success state ── */
  .contact__success {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-5);
    padding: var(--space-12) var(--space-8);
    background: var(--color-bg);
    border: 1px solid var(--color-border-accent);
    text-align: center;
  }

  /* hidden attribute support */
  [hidden] { display: none !important; }

  .contact__success-icon {
    width: 40px;
    height: 40px;
    color: var(--color-accent);
  }

  .contact__success-title {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: var(--text-xl);
    color: var(--color-text);
  }

  .contact__success-text {
    font-family: var(--font-body);
    color: var(--color-text-muted);
    font-size: var(--text-base);
    max-width: 18rem;
  }

  /* ── Form ── */
  .contact__form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .contact__row {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  @media (min-width: 480px) {
    .contact__row { grid-template-columns: 1fr 1fr; }
  }

  .contact__field {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .contact__field label {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-text-muted);
    letter-spacing: 0.1em;
  }

  .contact__field input,
  .contact__field select,
  .contact__field textarea {
    width: 100%;
    background: var(--color-bg-surface);
    border: 1px solid rgba(255, 255, 255, 0.09);
    color: var(--color-text);
    padding: 0.875rem var(--space-4);
    font-family: var(--font-body);
    font-size: var(--text-base);
    outline: none;
    transition: border-color var(--duration-base);
    appearance: none;
  }

  .contact__field input:focus,
  .contact__field select:focus,
  .contact__field textarea:focus {
    border-color: var(--color-border-focus);
  }

  .contact__field textarea { resize: vertical; }

  .contact__field select { cursor: pointer; }

  /* Placeholder color */
  .contact__field input::placeholder,
  .contact__field textarea::placeholder {
    color: rgba(255,255,255,0.2);
  }

  .contact__submit {
    margin-top: var(--space-2);
    align-self: flex-start;
  }
}
```

- [ ] **Step 2: Verify in browser**

Expected: 2-column on desktop. Form with mono labels, dark inputs, teal focus border. Submit button is teal. Success state hidden by default.

---

## Task 14: Footer CSS

**Files:**
- Modify: `src/css/components/footer.css`

- [ ] **Step 1: Write `src/css/components/footer.css`**

```css
@layer components {
  .footer {
    background: var(--color-bg);
    border-top: 1px solid var(--color-border);
    padding-block: var(--space-10);
  }

  .footer__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-5);
    text-align: center;
  }

  @media (min-width: 640px) {
    .footer__inner {
      flex-direction: row;
      justify-content: space-between;
      text-align: left;
    }
  }

  .footer__brand {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  .footer__logo-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    background: var(--color-accent);
    color: var(--color-accent-fg);
    font-family: var(--font-mono);
    font-weight: 500;
    font-size: 0.5625rem;
    letter-spacing: 0.1em;
    flex-shrink: 0;
  }

  .footer__copyright {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--color-text-muted);
    letter-spacing: 0.06em;
  }

  .footer__social {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  .footer__social-link {
    color: var(--color-text-muted);
    transition: color var(--duration-base);
  }

  .footer__social-link:hover { color: var(--color-text); }

  .footer__social-link .icon {
    width: 16px;
    height: 16px;
  }

  .footer__legal {
    display: flex;
    align-items: center;
    gap: var(--space-6);
  }

  .footer__legal-link {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-text-muted);
    letter-spacing: 0.06em;
    text-decoration: none;
    transition: color var(--duration-base);
  }

  .footer__legal-link:hover { color: var(--color-text); }
}
```

- [ ] **Step 2: Verify full page in browser**

Expected: complete page renders correctly. All sections visible, correct backgrounds alternate, footer shows MK badge, social icons, legal links.

---

## Task 15: JavaScript — Progressive Enhancements

**Files:**
- Create: `src/js/main.js`

- [ ] **Step 1: Write `src/js/main.js`**

```js
// 1. aria-current on nav links as sections scroll into view
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('main > section[id]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
        link.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      });
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((s) => observer.observe(s));

// 2. Contact form — show success state
const form = document.getElementById('contact-form');
const success = document.querySelector('.contact__success');

if (form && success) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
}

// 3. Mobile menu — close panel when a link is clicked
document.querySelectorAll('.nav__mobile-link, .nav__mobile-cta').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.querySelector('.nav__mobile');
    if (menu) menu.removeAttribute('open');
  });
});

// 4. Scroll-driven animation fallback for Safari < 18
if (!CSS.supports('animation-timeline', 'scroll()')) {
  const nav = document.querySelector('.nav');
  const updateNav = () =>
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
}
```

- [ ] **Step 2: Verify JS behavior in browser**

- Scroll slowly: nav link for the visible section gets `aria-current="true"`
- Fill form and submit: form disappears, success message appears
- On mobile (<768px): open menu, click a link — menu closes

---

## Task 16: Public Files

**Files:**
- Create: `public/favicon.svg`
- Create: `public/robots.txt`
- Create: `public/sitemap.xml`

- [ ] **Step 1: Create `public/favicon.svg`**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#00BFA3"/>
  <text
    x="16" y="22"
    font-family="monospace"
    font-size="12"
    font-weight="bold"
    fill="#07090F"
    text-anchor="middle"
    letter-spacing="1"
  >MK</text>
</svg>
```

- [ ] **Step 2: Create `public/robots.txt`**

```
User-agent: *
Allow: /

Sitemap: https://markusklein.dev/sitemap.xml
```

- [ ] **Step 3: Create `public/sitemap.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://markusklein.dev/</loc>
    <lastmod>2026-06-16</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

- [ ] **Step 4: Verify favicon appears in browser tab**

Hard-refresh `http://localhost:5173/`. Expected: teal square with "MK" in browser tab.

---

## Task 17: Production Build Verification

**Files:** none (verification only)

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: `dist/` directory created, no errors.

- [ ] **Step 2: Preview production build**

```bash
npm run preview
```

Open `http://localhost:4173/`. Expected: identical to dev build.

- [ ] **Step 3: Verify asset hashing**

```bash
ls dist/assets/
```

Expected: filenames include content hash, e.g. `index-BxK3mP2q.css`, `index-Cf9aR3wT.js`.

- [ ] **Step 4: Check no broken links in HTML**

```bash
grep -n 'href="/\|src="/' dist/index.html
```

Expected: all paths use Vite-hashed `/assets/…` paths or `/favicon.svg`.

- [ ] **Step 5: Validate HTML**

Open https://validator.w3.org/nu/ (W3C validator), paste the content of `dist/index.html`. Expected: 0 errors, warnings only for acceptable patterns.

- [ ] **Step 6: Check mobile layout manually**

Open DevTools → Toggle device toolbar → iPhone SE (375px). Verify:
- Nav shows hamburger (no desktop links)
- Hero headline is readable (clamp font size)
- Services stack to 1 column
- Process steps stack to 1 column
- Portfolio cards stack to 1 column
- Tech stack stacks to 2 columns (640px) then 1 col (< 640px)
- Contact form full width

- [ ] **Step 7: Verify skip link**

Tab to the page with keyboard (no click). First focused element should be the skip link "Zum Inhalt springen", visible with teal background. Pressing Enter should jump to `#main-content`.

- [ ] **Step 8: Verify reduced-motion**

In DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`. Verify all animations (pulsing dot, cursor blink, hover transitions) are suppressed.
