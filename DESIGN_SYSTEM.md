# BlackRock Tech — Design System Specification

> Root-token-driven visual, typographic, spacing, and motion system for **BLACKROCK TECH** (in collaboration with **BioClinPharm**).  
> **Rule:** Never hardcode raw hex color values or ad-hoc pixel metrics inside components. All styling must consume `:root` CSS tokens exposed via `@theme inline` in `src/app/globals.css`.

---

## 1. Root Color Palette System

All palette colors are declared in `:root` (`src/app/globals.css`) and mapped to Tailwind CSS semantic utilities.

| CSS Root Variable | Tailwind Utility Tokens | Hex Value | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--palette-surface` | `bg-surface`, `text-surface` | `#FFFFFF` | Primary light canvas, header, cards on lime |
| `--palette-on-surface` | `text-on-surface`, `border-on-surface` | `#0A0A0A` | Primary ink on light surfaces |
| `--palette-surface-alt` | `bg-surface-alt` | `#FAFAF8` | Warm off-white alternating band (marquee, process cards, career, form container) |
| `--palette-on-surface-alt` | `text-on-surface-alt` | `#0A0A0A` | Primary ink on off-white surfaces |
| `--palette-surface-dark` | `bg-surface-dark`, `from-surface-dark` | `#041A11` | Preloader & pinned horizontal reel cinema stage |
| `--palette-primary` | `bg-primary`, `focus:border-primary` | `#0B2417` | Primary interactive CTA fill & pipeline card surface |
| `--palette-on-primary` | `text-on-primary` | `#FFFFFF` | Text/icon color inside primary CTAs |
| `--palette-forest` | `bg-forest`, `hover:bg-forest` | `#06281A` | Deep forest green section surfaces & mega-footer |
| `--palette-on-forest` | `text-on-forest` | `#FFFFFF` | Primary ink on dark forest green surfaces |
| `--palette-emerald-glow` | `bg-emerald-glow` | `#1B4332` | Subtle elevated dark-emerald border & surface accent |
| `--palette-lime` | `bg-lime`, `text-lime`, `selection:bg-lime` | `#D9F99D` | Signature accent band, focus hero card, pills, dark-surface headings |
| `--palette-on-lime` | `text-on-lime`, `selection:text-on-lime` | `#0A0A0A` | Ink on lime surfaces |
| `--palette-lime-bright` | `hover:bg-lime-bright` | `#D8FF9E` | Hover highlight on lime interactive controls |
| `--palette-on-lime-bright` | `text-on-lime-bright` | `#0A0A0A` | Ink on bright lime hover state |
| `--palette-lime-soft` | `bg-lime-soft` | `#ECFCCB` | Soft tinted lime surface accent |
| `--palette-muted` | `text-muted`, `placeholder:text-muted` | `#8A8A8A` | Secondary hero headline contrast & muted separators |
| `--palette-secondary-text` | `text-secondary-text` | `#525252` | Supporting body copy, metadata, form labels |
| `--palette-outline` | `border-outline` | `#E5E5E0` | Hairline borders on light and lime surfaces |
| `--palette-outline-dark` | `border-outline-dark` | `#1B4332` | Hairline borders on dark forest green surfaces |

---

## 2. Typography System

**Font Family:** `Inter` loaded via `next/font/google` (`weights: 400, 500`, CSS variable `--font-inter`).  
Mapped across semantic roles: `font-display`, `font-headline`, `font-title`, `font-body`, `font-label`.

| Token Class | Font Size | Line Height | Letter Spacing | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-display-xl` | `80px` | `1.02` | `-0.04em` | `500` | Desktop Hero `h1` |
| `text-display-xl-mobile` | `32px` | `1.08` | `-0.03em` | `500` | Mobile Hero `h1` |
| `text-display-lg` | `64px` | `1.05` | `-0.04em` | `500` | Desktop section `h2` & mega-footer wordmark |
| `text-display-lg-mobile` | `30px` | `1.1` | `-0.03em` | `500` | Mobile section `h2` & mega-footer wordmark |
| `text-headline-lg` | `48px` | `1.08` | `-0.03em` | `500` | Hero metric numbers (`100+`, `50K+`, `25+`) |
| `text-headline-lg-mobile` | `28px` | `1.15` | `-0.025em` | `500` | Mobile large headline |
| `text-headline-md` | `32px` | `1.15` | `-0.025em` | `500` | Focus panel heading & service accordion titles |
| `text-title-lg` | `24px` | `1.25` | `-0.02em` | `500` | Header brand mark, capability & process titles |
| `text-title-md` | `18px` | `1.35` | `-0.015em` | `500` | Value chip headings, career role titles, pipeline title |
| `text-body-lg` | `18px` | `1.5` | `-0.01em` | `400` | Section lead paragraphs |
| `text-body-md` | `16px` | `1.5` | `-0.005em` | `400` | Standard body copy, accordion descriptions, form controls |
| `text-label-lg` | `15px` | `1.3` | `-0.01em` | `500` | Navigation links, buttons, stat labels |
| `text-label-md` | `14px` | `1.3` | `0em` | `500` | Section eyebrows (`• About`), badges, step numbers |
| `text-label-sm` | `12px` | `1.3` | `0.01em` | `500` | Collaboration badge, captions, field labels |

---

## 3. Spacing, Container & Border Radius System

### Container & Grid
- **Unified Shell (`PageContainer` / `.site-container`):** `width: 100%`, `max-width: var(--token-container-max)` (`1380px`), `margin-inline: auto`, `padding-inline: var(--token-page-margin)` (`clamp(20px, 4vw, 64px)`) across **all** sections from Header to Mega-Footer.
- **Section Vertical Padding:** `py-section` (`clamp(72px, 8vw, 112px)`) / `section-lg` (`clamp(96px, 10vw, 140px)`)
- **Gutter Scale:** `gutter-xs` (`4px`), `gutter-sm` (`8px`), `gutter-md` (`16px`), `gutter-lg` (`24px`), `gutter-xl` (`32px`)

### Border Radii
- `rounded-sm`: `6px`
- `rounded`: `10px` (buttons, inputs, floating CTA)
- `rounded-md`: `16px`
- `rounded-lg`: `24px` (cards, image containers, form shell)
- `rounded-xl` / `rounded-t-xl`: `44px` (Kernly 4-panel hero strip top arch)
- `rounded-full`: `9999px` (pills, expertise chips, pipeline action circle)

---

## 4. Motion & Interaction System

Implemented via **Locomotive Scroll v5** (Lenis smooth wheel + `ResizeObserver`), **GSAP + ScrollTrigger**, **Framer Motion** (`framer-motion`), and **`motion`**:

| Token | Duration | Easing Curve | Usage |
| :--- | :--- | :--- | :--- |
| `state-change` | `180ms` | `ease-out` | Color shifts, link underlines, button arrows, hover elevations |
| `surface-enter` | `450ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Section reveals, staggered card entrances |
| `accordion-expand` | `320ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Service accordion chevron rotation & content reveal |
| `image-reveal` | `600ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero panel hover zoom & GSAP scroll-driven image scale reveal (`1.08 → 1.0`) |

**Accessibility:** Every motion component respects `prefers-reduced-motion: reduce` via `MotionConfig reducedMotion="user"`, `useReducedMotion()`, and CSS `@media (prefers-reduced-motion: reduce)`.

---

## 5. Architecture & Data Separation

- `src/data/` — All brand copy (`site.ts`), homepage section payloads (`home.ts`), and centralized image paths (`assets.ts`).
- `src/types/` — Strict TypeScript interfaces (`site.ts`).
- `src/components/ui/` — Reusable Shadcn-style primitives (`Button`, `Badge`, `Input`, `Textarea`, `Select`, `Accordion`).
- `src/components/global/` — Cross-page shells (`Navbar`, `Footer`, `FloatingContactButton`, `SmoothScrollProvider`, `MotionPrimitives`).
- `src/components/home/` — Modular homepage sections assembled in `Home.tsx`.
