# Brikken Reference Analysis (`https://www.brikken.co/`)

> Technical & visual audit of `https://www.brikken.co/` (Next.js, Tailwind CSS, Lenis, Framer Motion, Lottie) documenting its preloader, layout geometry, typography, hover mechanics, and minute scroll choreography—and how each pattern maps cleanly onto **BlackRock Tech**'s root design token system.

---

## 1. Preloader Architecture & Motion Choreography

| Layer | Implementation on `brikken.co` | Adaptation for BlackRock Tech |
| :--- | :--- | :--- |
| **Overlay & Curtains** | `fixed inset-0 z-[99999] overflow-hidden` with two `bg-brand-blue` (`#0009F2`) horizontal panels (`top-0 h-[calc(50%+1px)]` and `bottom-0 h-[calc(50%+1px)]`). | Two split horizontal curtains in `bg-forest` (`--palette-forest`), ensuring seamless seam overlap (`h-[calc(50%+1px)]`). |
| **Centered Emblem** | Base `/loader.svg` at `opacity-30` layered beneath a full-opacity `/loader.svg` inside an `overflow-hidden` clip wrapper. | Base `BLACKROCK TECH` + `BioClinPharm` lockup at `opacity-25` in `text-on-forest`, revealed by an overlaid `text-lime` (`--palette-lime`) lockup. |
| **Wipe Animation** | Left-to-right `clip-path`: `inset(0 100% 0 0)` → `inset(0 0% 0 0)`. | Left-to-right `clip-path` wipe paired with a hairline `bg-lime` progress indicator and tabular `00–100` step readout. |
| **Scroll Lock & Exit** | `<html>` carries `lenis lenis-stopped` during load; badge fades to `opacity: 0`, then top curtain translates `-100%` upward and bottom curtain translates `+100%` downward. | `SmoothScrollProvider` exposes preloader lock state; curtains split cleanly (`y: -100%` / `y: 100%`, `cubic-bezier(0.76, 0, 0.24, 1)`) and skip immediately under `prefers-reduced-motion: reduce`. |

---

## 2. Container Geometry, Margins, Padding & Structural Grid

### Measured Layout Metrics on `brikken.co`
- **Desktop `1920×1080`:** `.max-w-content` caps width at `1480px`, leaving `~212px` centered breathing space on each side; inner editorial bands (`#faq`, `#about`, `#work`) align to a `901px` inner grid rail with subtle `1px` `rgba(0,0,0,0.07)` column guides.
- **Laptop `1440×900`:** Outer `px-4` (`16px`) constrains content; footer widens horizontal padding to `px-4 lg:px-10` (`40px` at `≥1024px`).
- **Mobile `390×844`:** Outer `px-4` (`16px`) guarantees consistent edge clearance on small viewports.
- **Section Vertical Rhythm:**
  - Generous section breathing room: `80px–112px` (`py-20 lg:py-28`) on standard sections, `120px–168px` top spacing on showcase sections, and `min-h-screen` on the mega-footer.

### BlackRock Tech Unified Container Rule
To prevent edge-to-edge crowding on both mobile (`375px`) and desktop/ultrawide (`1440px–2560px`) viewports, **every section** (Header, Hero, Marquee wrapper, About, Lab Banner, Why Choose, Services, Process, Career, Contact, Final CTA, Mega-Footer) shares one unified `<PageContainer>` rail:
- **`max-width`:** `var(--token-container-max)` (`1380px`), centered (`mx-auto w-full`).
- **Horizontal Padding (`px-page-margin`):** `clamp(20px, 4vw, 64px)` (`20px` minimum on 375px phones, scaling fluidly through `32px–56px` on laptops, capping cleanly at `64px` on large displays).
- **Vertical Section Padding (`py-section`):** `clamp(72px, 8vw, 112px)` so mobile vertical rhythm stays proportional while desktop preserves `112px` editorial cadence.

---

## 3. Typography & Hierarchy Standards

| Role | `brikken.co` Pattern | BlackRock Tech Token Implementation |
| :--- | :--- | :--- |
| **Display / Headlines** | Tight tracking (`-0.02em`), tight leading (`1.0–1.1`), medium weight (`500`), crisp ink contrast. | `font-display` (`Inter` `500`), `tracking: -0.04em` / `-0.03em`, `leading: 1.02–1.08`. |
| **Eyebrows & Metadata** | Uppercase / tracked small labels (`12px–18px`, `letter-spacing: 0.1em`), clean tabular numbers. | `font-label` (`text-label-md`, `text-label-sm`, `tabular-nums`), tracked dot-prefixed eyebrows (`• About`, `• Our services`). |
| **Two-Tone Editorial Contrast** | Lead statement in full ink (`#000000`), supporting/secondary phrases in muted tone (`#787878`). | Primary headline/lead in `text-on-surface` / `text-on-lime`, secondary contrast in `text-muted` / `text-secondary-text`. |
| **Service Stack & Numbering** | Bold sequential hierarchy with dimmed inactive rows and bright active highlight. | Indexed `(01)`–`(07)` in `text-lime` with `text-headline-md` titles and lime/forest contrast swap on hover. |

---

## 4. Hover Effects & Micro-Interactions

1. **Primary CTA Color Shift (`150ms–180ms`):** Solid fill shifts cleanly on hover (`#0009F2 → #0008d0` on Brikken; `bg-primary → hover:bg-forest` and `bg-lime → hover:bg-lime-bright` on BlackRock Tech) paired with diagonal arrow translation.
2. **Nav Link Opacity & Underline Precision:** Minimal `150ms` opacity/underline sweep without layout shift.
3. **Media Container Zoom (`scale(1.0) → scale(1.06)`):** Smooth GPU scale inside `overflow-hidden` rounded containers (`duration-image-reveal`, `cubic-bezier(0.16, 1, 0.3, 1)`).
4. **Services Left-to-Right Highlight Sweep (BlackRock Tech Enhancement):**
   - Each service row (`(01)`–`(07)`) features a GPU-accelerated `bg-lime` highlight layer anchored to `origin-left` (`scale-x-0 group-hover/service:scale-x-100`, `420ms cubic-bezier(0.22, 1, 0.36, 1)`).
   - As the lime sweep travels left-to-right across the row, the row text, index number, chevron, and service tag pills smoothly invert to `text-on-lime` and `bg-primary text-on-primary`, giving immediate visual confirmation of the active hovered service.
5. **Interactive Accordion Toggle:** Single/multi-open expand/collapse with smooth height & opacity transition and rotating chevron indicator.
6. **Global Cities / Offices Hover Highlight:** Interactive office/city rows (`Bangalore`, `Hyderabad`, `Devon, PA`, `Cincinnati, OH`) with subtle left-to-right hairline/surface highlight and crisp tabular phone/address alignment.

---

## 5. Minute Scroll Choreography

| Scroll Effect on `brikken.co` | Behavior | BlackRock Tech Implementation |
| :--- | :--- | :--- |
| **Smooth Inertial Wheel** | Lenis (`html.lenis`) smooth scroll synced with animations. | Locomotive Scroll v5 (built on Lenis) synced to GSAP `ScrollTrigger.update()` + `ResizeObserver`. |
| **Scroll-Aware Header Elevation** | Header state adapts smoothly once scrolled past the hero fold. | Sticky header transitions cleanly into elevated frosted surface (`backdrop-blur-md shadow-xs`) past `y > 24px`. |
| **Word-by-Word Scroll Scrub (`#about`)** | Individual word `<span>` elements scrub smoothly from muted (`rgba(195,194,191,1)`) to full contrast (`rgb(0,0,0)`) tied to scroll progress. | `ScrollWordReveal` component splits target statements into word tokens driven by Framer Motion `useScroll` + `useTransform` (opacity `0.24 → 1`). |
| **Scroll-Linked Image Scale & Parallax** | Media containers gently scale (`1.0 → 1.06`) and offset vertically across scroll progress. | GSAP `ScrollTrigger` (`scrub: 0.7`) on `LabBannerSection`, `WhyChooseSection` pipeline card, and staggered vertical parallax across the 4-panel Hero strip. |
| **Staggered Grid Rhythm** | Asymmetric vertical offsets (`md:mt-20`) with scroll-triggered reveal. | Process steps (`02`, `04` `lg:mt-8`), asymmetric `8/4` capabilities grid, and staggered Framer Motion entrances. |
| **Ambient Section & Footer Handoff** | Smooth background color transitions leading into full-contrast footer. | Alternating `surface` → `surface-alt` → `lime` → `forest` → `surface` → `lime` → `forest` bands with `600ms` surface transitions. |
