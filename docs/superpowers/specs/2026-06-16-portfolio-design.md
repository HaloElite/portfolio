# Portfolio Website — Design Spec

**Date:** 2026-06-16
**Stack:** HTML · CSS (@layer) · Vanilla JS (minimal) · Vite
**Source design:** Figma Make — "One-page Webseite für Webentwickler" (Timo Krömer)

---

## 1. Overview

A single-page German-language freelance developer portfolio. Dark aesthetic, teal accent, developer personality baked into layout (terminal card, `//` section labels, monospace details). Built as a pure static site with Vite for bundling, minification, and cache-busting. No framework, no runtime dependencies.

**Goals:** Lighthouse 100 on Performance, Accessibility, SEO. WCAG 2.2 AA. Deployable to Netlify/Vercel/GitHub Pages with `npm run build`.

---

## 2. Folder Structure

```
portfolio/
├── src/
│   ├── index.html
│   ├── css/
│   │   ├── tokens/
│   │   │   ├── colors.css        ← primitive palette + semantic aliases
│   │   │   ├── typography.css    ← font families, size scale, weights, line-heights
│   │   │   ├── spacing.css       ← spacing scale (--space-1 … --space-20)
│   │   │   ├── radius.css        ← border-radius values
│   │   │   ├── animation.css     ← durations, easing functions
│   │   │   └── index.css         ← @import barrel only (each token file declares its own @layer tokens)
│   │   ├── reset.css             ← @layer reset  (modern-normalize)
│   │   ├── base.css              ← @layer base   (body, typography, focus ring)
│   │   ├── components/
│   │   │   ├── nav.css
│   │   │   ├── hero.css
│   │   │   ├── services.css
│   │   │   ├── process.css
│   │   │   ├── portfolio.css
│   │   │   ├── tech-stack.css
│   │   │   ├── about.css
│   │   │   ├── contact.css
│   │   │   └── footer.css
│   │   ├── utilities.css         ← @layer utilities (sr-only, visually-hidden)
│   │   └── main.css              ← declares layer order, @imports everything
│   ├── js/
│   │   └── main.js               ← ~40 lines, no modules needed
│   └── assets/
│       ├── fonts/                ← self-hosted, subsetted WOFF2
│       └── images/               ← project screenshots (AVIF/WebP/fallback)
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── vite.config.js
└── package.json
```

---

## 3. CSS Architecture

### Layer order (declared once in `main.css`)

```css
@layer tokens, reset, base, components, utilities;
```

Higher layers win over lower ones without specificity tricks. A `utilities` rule always beats a `components` rule; a `components` rule always beats `base`. No `!important` needed.

### Token pattern — primitive → semantic

```css
/* tokens/colors.css */
@layer tokens {
  :root {
    /* Primitives — never used directly in components */
    --color-navy-950: #07090f;
    --color-navy-900: #0d1221;
    --color-navy-800: #111827;
    --color-teal-400: #00bfa3;
    --color-slate-400: #94a3b8;
    --color-slate-500: #64748b;
    --color-slate-200: #e2e8f5;
    --color-white: #ffffff;

    /* Semantic aliases — what components reference */
    --color-bg: var(--color-navy-950);
    --color-bg-surface: var(--color-navy-900);
    --color-bg-subtle: var(--color-navy-800);
    --color-accent: var(--color-teal-400);
    --color-accent-fg: var(--color-navy-950);
    --color-text: var(--color-slate-200);
    --color-text-muted: var(--color-slate-500);
    --color-text-subtle: var(--color-slate-400);
    --color-border: rgba(255, 255, 255, 0.07);
    --color-border-accent: rgba(0, 191, 163, 0.3);
  }
}
```

```css
/* tokens/typography.css */
@layer tokens {
  :root {
    --font-display: "Barlow Condensed", sans-serif;
    --font-body: "Figtree", sans-serif;
    --font-mono: "DM Mono", monospace;

    --text-xs: 0.6875rem; /* 11px */
    --text-sm: 0.75rem; /* 12px */
    --text-base: 0.9375rem; /* 15px */
    --text-md: 1.0625rem; /* 17px */
    --text-lg: 1.375rem; /* 22px */
    --text-xl: 1.5rem; /* 24px */
    --text-2xl: clamp(2.25rem, 4vw, 3.5rem);
    --text-hero: clamp(3rem, 6vw, 5.5rem);

    --leading-tight: 1.05;
    --leading-snug: 1.2;
    --leading-normal: 1.7;
    --leading-relaxed: 1.8;

    --tracking-wide: 0.08em;
    --tracking-wider: 0.12em;
    --tracking-widest: 0.14em;
  }
}
```

```css
/* tokens/spacing.css */
@layer tokens {
  :root {
    --space-1: 0.25rem; /*  4px */
    --space-2: 0.5rem; /*  8px */
    --space-3: 0.75rem; /* 12px */
    --space-4: 1rem; /* 16px */
    --space-5: 1.25rem; /* 20px */
    --space-6: 1.5rem; /* 24px */
    --space-8: 2rem; /* 32px */
    --space-10: 2.5rem; /* 40px */
    --space-12: 3rem; /* 48px */
    --space-14: 3.5rem; /* 56px */
    --space-16: 4rem; /* 64px */
    --space-20: 5rem; /* 80px */
    --space-28: 7rem; /* 112px — section padding */

    --container-max: 1200px;
    --container-px: var(--space-6);
  }
}
```

```css
/* tokens/animation.css */
@layer tokens {
  :root {
    --duration-fast: 150ms;
    --duration-base: 200ms;
    --duration-slow: 300ms;
    --duration-slower: 500ms;
    --ease-out: cubic-bezier(0, 0, 0.2, 1);
    --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  }
}
```

### Gap-line grid trick

Cards and grid dividers use the Figma gap-px pattern, translated to CSS:

```css
.grid-divided {
  display: grid;
  gap: 1px;
  background-color: var(--color-border);
}
.grid-divided > * {
  background-color: var(--color-bg);
}
```

### Scroll-driven nav (no JS)

```css
@layer components {
  .nav {
    animation: nav-scroll linear both;
    animation-timeline: scroll(root);
    animation-range: 0px 80px;
  }
  @keyframes nav-scroll {
    to {
      background: rgba(7, 9, 15, 0.92);
      backdrop-filter: blur(12px);
      border-bottom-color: var(--color-border);
    }
  }
}
```

### Motion safety (wraps all transitions and animations)

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 4. HTML Semantics, SEO & A11Y

### Document outline

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Timo Krömer — Freelance Webentwickler Bad Kreuznach</title>
  <meta
    name="description"
    content="Professionelle Unternehmenswebseiten und Web-Applikationen. 8+ Jahre Erfahrung. Bad Kreuznach. Jetzt Projekt besprechen."
  />
  <link rel="canonical" href="https://timokroemer.dev/" />
  <meta
    property="og:title"
    content="Timo Krömer — Freelance Webentwickler Bad Kreuznach"
  />
  <meta property="og:description" content="…" />
  <meta property="og:image" content="/og-image.jpg" />
  <meta property="og:type" content="website" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

  <!-- Font preloads (self-hosted, subsetted WOFF2) -->
  <link
    rel="preload"
    as="font"
    type="font/woff2"
    href="/assets/fonts/barlow-condensed-700.woff2"
    crossorigin
  />
  <link
    rel="preload"
    as="font"
    type="font/woff2"
    href="/assets/fonts/figtree-400.woff2"
    crossorigin
  />
  <link
    rel="preload"
    as="font"
    type="font/woff2"
    href="/assets/fonts/dm-mono-400.woff2"
    crossorigin
  />

  <!-- JSON-LD structured data -->
  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Timo Krömer",
      "jobTitle": "Freelance Webentwickler",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Bad Kreuznach",
        "addressCountry": "DE"
      },
      "url": "https://timokroemer.dev",
      "email": "timokroemer@googlemail.com"
    }
  </script>
</head>

<body>
  <a href="#main-content" class="skip-link">Zum Inhalt springen</a>

  <header role="banner">
    <nav aria-label="Hauptnavigation">
      <!-- Logo, links, CTA -->
      <!-- Mobile: <details>/<summary> disclosure, no JS needed -->
    </nav>
  </header>

  <main id="main-content">
    <section id="hero" aria-labelledby="hero-heading">
      <h1 id="hero-heading">…</h1>
    </section>
    <section id="leistungen" aria-labelledby="services-heading">
      <h2 id="services-heading">Was ich für Sie umsetze</h2>
    </section>
    <section id="prozess" aria-labelledby="process-heading">
      <h2 id="process-heading">…</h2>
    </section>
    <section id="referenzen" aria-labelledby="portfolio-heading">
      <h2 id="portfolio-heading">Ausgewählte Projekte</h2>
    </section>
    <section id="stack" aria-labelledby="stack-heading">
      <h2 id="stack-heading">Technologien & Werkzeuge</h2>
    </section>
    <section id="ueber-mich" aria-labelledby="about-heading">
      <h2 id="about-heading">…</h2>
    </section>
    <section id="kontakt" aria-labelledby="contact-heading">
      <h2 id="contact-heading">…</h2>
    </section>
  </main>

  <footer role="contentinfo">…</footer>
</body>
```

### A11Y checklist

- Skip link: first focusable element, visually hidden until focused
- `aria-labelledby` on every `<section>` — screen readers announce section on navigation
- Mobile nav: `<details>`/`<summary>` — native disclosure, keyboard + screen reader accessible without ARIA management
- Contact form: `<label for>` on every input, `aria-required="true"`, `autocomplete` on name/email
- Success state: `role="status"` live region — screen reader announces without focus change
- `aria-current="page"` on active nav link — updated by `IntersectionObserver` in `main.js`
- Project images: descriptive `alt` text; decorative elements `aria-hidden="true"`
- Focus ring: custom visible ring via `--color-accent`, applied in `base.css`, never suppressed
- Color contrast: `#00BFA3` on `#07090F` = 4.6:1 (AA), `#E2E8F5` on `#07090F` = 14.9:1 (AAA)
- `<time datetime="2024">` on project years

---

## 5. Images

```html
<picture>
  <source srcset="project-logistics.avif" type="image/avif" />
  <source srcset="project-logistics.webp" type="image/webp" />
  <img
    src="project-logistics.jpg"
    alt="Dashboard des Kundenportals für Logistik AG — Tracking-Übersicht mit Statusfilter"
    width="800"
    height="500"
    loading="lazy"
    decoding="async"
  />
</picture>
```

Hero image (if added): `fetchpriority="high"`, no `loading="lazy"`.

---

## 6. JavaScript (`src/js/main.js` — ~40 lines)

Three concerns, no modules needed at this size:

```js
// 1. aria-current on nav links (IntersectionObserver)
// 2. Contact form success state + role="status" announcement
// 3. Reduced-motion check for pulsing cursor (fallback)
```

The nav scroll background, mobile menu, all hover effects, and all CSS animations are handled entirely in CSS. JS is a progressive enhancement only — the page is fully usable without it.

---

## 7. Performance

- Self-hosted fonts subsetted to Latin + Latin-Extended glyphs — one-time manual step using `pyftsubset` (fonttools) or `glyphhanger` before committing WOFF2 files to the repo; not automated in the Vite build
- `content-visibility: auto` on all sections below the hero fold
- Vite build: `build.cssCodeSplit: false` (single CSS file, one fewer request), `build.minify: 'esbuild'`
- `robots.txt` and `sitemap.xml` in `public/`
- All `<link rel="preload">` limited to fonts actually used in the first paint

---

## 8. Vite Config

```js
// vite.config.js
import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    cssCodeSplit: false, // single CSS file, one fewer HTTP request
  },
});
// Note: minify defaults to 'esbuild' — no override needed
```

---

## 9. Out of Scope

- Contact form backend (form currently submits to frontend success state only; integrate Resend/Formspree/Netlify Forms post-launch)
- Analytics
- CMS / content management
- Dark/light mode toggle (design is dark-only)
