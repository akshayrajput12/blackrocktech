# Bushkoppies Reference Analysis (`https://bushkoppies.com/`)

> Exhaustive technical, visual, and motion audit of `https://bushkoppies.com/` (GSAP `3.12.5` + `ScrollTrigger`, Lenis `1.1.13`, custom WebGL shaders) documenting its preloader, custom cursor UI, typography, color system, pill CTAs, pinned horizontal scrolling reel, and minute scroll choreography—and how each pattern is translated into **BlackRock Tech**'s root design token system.

---

## 1. Runtime Stack & Global Atmosphere

| Feature | Implementation on `bushkoppies.com` | BlackRock Tech Translation |
| :--- | :--- | :--- |
| **Smooth Scroll** | Lenis `1.1.13` (`lerp: 0.1`, `wheelMultiplier: 0.95`) synced via `gsap.ticker` with `lagSmoothing(0)`. | Locomotive Scroll v5 (Lenis core) synced to GSAP `ScrollTrigger.update()` + debounced `ResizeObserver`. |
| **Film Grain Overlay** | `.grain` (`position: fixed; inset: -50%; z-index: 90; pointer-events: none; opacity: 0.07`) SVG `feTurbulence` stepped noise. | Optional ultra-subtle texture layer respecting `prefers-reduced-motion`. |
| **Scroll-Locking** | `body.is-loading` locks overflow during preloader boot. | `html.brt-scroll-locked` + `SmoothScrollProvider.setScrollLocked(true)` locks Lenis cleanly during preloader. |

---

## 2. Preloader Choreography (`.loader`)

1. **Full-Viewport Dark Curtain (`z-index: 200`):** Solid dark surface (`#161615` on Bushkoppies → `bg-forest` `#06281A` on BlackRock Tech).
2. **Rapid Hard-Cut Monogram Frames (`.loader__marks`):** Centered square emblem stage (`width: min(28vw, 220px); aspect-ratio: 1`) hard-cutting rapidly (`~0.18s` per frame, no crossfade) through distinct geometric brand glyphs before revealing the full wordmark via left-to-right `clip-path: inset(0 100% 0 0) → inset(0 0% 0 0)` (`expo.out`).
3. **Giant Bottom-Left Tabular Counter (`.loader__count`):** Oversized display numerals (`clamp(72px, 14vw, 220px)`, `line-height: 0.85`), counting smoothly `000` → `100` over `~2.1s`.
4. **Bottom-Right Status Tag (`.loader__tag`):** Uppercase tracked metadata (`12px`, `letter-spacing: 0.14em`, `opacity: 0.7`).
5. **Upward Polygon Curtain Exit:** Fullscreen overlay wipes upward from bottom to top via `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%) → polygon(0 0, 100% 0, 100% 0, 0 0)` (`expo.inOut`), unlocking scroll and removing from DOM.

---

## 3. Custom Cursor UI (`.cursor`)

- **Device Guard:** Enabled exclusively on `@media (hover: hover) and (pointer: fine)`; disabled on touch devices.
- **Smooth Lag Tracking:** `gsap.quickTo(cursor, "x" | "y", { duration: 0.35, ease: "power3" })`.
- **Two-State Geometry:**
  1. **Default Dot:** `10px × 10px` precision circle (`border-radius: 50%`) visible across the page.
  2. **Contextual Label Bubble (`[data-cursor]`):** `90px × 90px` circular pill (`scale(0) → scale(1)` with `cubic-bezier(0.16, 1, 0.3, 1)`) displaying uppercase contextual verbs (`EXPLORE`, `VIEW`, `CYCLE`, `INSPECT`) while shrinking the dot to `0`.

---

## 4. Pill CTAs & Badge Contrast Standards

| Component | Bushkoppies Pattern | BlackRock Tech Root Implementation |
| :--- | :--- | :--- |
| **Primary Pill CTA (`.btn`)** | `height: 60px`, `padding: 0 30px`, `border-radius: 60px`, `border: 1.5px solid currentColor`, `font-size: 13px`, `letter-spacing: 0.12em`, `overflow: hidden`. | `rounded-full` pill (`h-12` / `h-14`, `px-7`, `border-[1.5px]`), uppercase/tracked label + diagonal arrow (`NorthEastArrow`). |
| **Upward Hover Fill Sweep** | `::before` curtain slides upward (`translateY(101%) → translateY(0)`, `0.5s cubic-bezier(.16,1,.3,1)`), inverting text color smoothly. | `::before` / inner layer slides `translate-y-[102%] → translate-y-0` (`420ms cubic-bezier(0.22, 1, 0.36, 1)`), switching `#0B2417` → `#D9F99D` (`text-on-lime`) or `#D9F99D` → `#0B2417` (`text-on-primary`). |
| **Skill/Topic Chips (`.brief__chips`)** | `height: 36px`, `border-radius: 36px`, crisp border & high-contrast fill/ink inversion. | `Badge` (`rounded-full`, `bg-lime text-on-lime border border-on-lime/15`), protected from `tailwind-merge` class stripping via `extendTailwindMerge`. |

---

## 5. Pinned Horizontal Scrolling Section (`.reel`)

1. **Desktop Architecture (`min-width: 768px`):**
   - Full-viewport pinned stage (`height: 100svh`, `overflow: hidden`, `bg-surface-dark`).
   - `.reel__track` (`display: flex; width: max-content; height: 100svh`) containing **5 full-bleed cards** (`width: 100vw; flex-shrink: 0`).
   - GSAP `ScrollTrigger`: `pin: true`, `scrub: 1`, `end: "+=" + (track.scrollWidth - innerWidth)`, translating `.reel__track` along `x`.
2. **Card Interior Motion & Progress:**
   - **Top Hairline Progress Bar:** `2px` `bg-lime` indicator scaling `scaleX(progress)`.
   - **Live Index Counter:** Updates dynamically `01 / 05` through `05 / 05`.
   - **Outlined Display Numeral:** Oversized `clamp(72px, 12vw, 200px)` number rendered with `-webkit-text-stroke: 1.5px var(--palette-lime)` and transparent fill.
   - **Image Horizontal Scrub:** Card photography/renders (`width: 116%`, `margin-left: -8%`) scrub `xPercent: -6 → 6` tied to the horizontal `containerAnimation`.
   - **Title Entry Reveal:** Card headings reveal smoothly (`yPercent: 40, opacity: 0 → 0, 1`) as each card enters the viewport.
3. **Mobile Fallback (`max-width: 767px`):**
   - `gsap.matchMedia` disables horizontal pinning; cards stack vertically with generous padding and zero horizontal overflow.

---

## 6. Minute Scroll, Hover & City/Time Details Applied to BlackRock Tech

- **Word-by-Word Scroll Scrub:** `ScrollWordReveal` scrubs opacity per word across editorial statements (`AboutSection`, `FinalCtaSection`).
- **Interactive Hero Focus Card:** Auto-cycles service highlights (`01 / 04`–`04 / 04`) while dynamically rotating palette surface/typography contrast (`lime`, `primary`, `surface-alt`, `forest`), pausing on hover, and supporting click-to-advance (`data-cursor="Cycle"`).
- **Services Left-to-Right Sweep + Accordion:** Full-row `bg-lime` sweep (`origin-left scale-x-0 → scale-x-100`) with inverted dark ink (`text-on-lime`) and dark-forest tags (`bg-primary text-on-primary`).
- **Real-Time Global Office Clocks:** Live IST (Bangalore / Hyderabad) and EST/EDT (Devon, PA / Cincinnati, OH) timestamps in the Hero/Contact metadata inspired by Bushkoppies' live studio clock (`SAST HH:MM`).
- **Margins & Layout Rail:** Unified `.site-container` (`max-width: 1380px`, `padding-inline: clamp(20px, 4vw, 64px)`) keeping every vertical section aligned from top to bottom.
