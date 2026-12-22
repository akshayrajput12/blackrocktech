"use client";

import * as React from "react";
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "@/data/home";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { cn } from "@/lib/utils";

// Center portrait and curved orbit tile assets preserved from OrbitHero.
const IMG = {
  man: "https://cdn.21st.dev/video-assets/user_301d0tM3ttjC11Mt7h14MfjnxiI/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp",
  m: "/images/fullstack-engineering-studio.jpg",
  n: "/images/uiux-design-systems.jpg",
  h: "/images/hero-panel-analytics.jpg",
};

const CARD_AVATARS = [
  "/images/hero-panel-analytics.jpg",
  "/images/uiux-design-systems.jpg",
  "/images/tech-team-collaboration.jpg",
];

const TRUST_AVATARS = [
  "/images/fullstack-engineering-studio.jpg",
  "/images/hero-panel-dna.jpg",
  "/images/lab-team-collaboration.jpg",
  "/images/clinical-data-pipeline.jpg",
];

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(880px * var(--oh-s,1));overflow:hidden;background:var(--palette-surface);border-bottom:1px solid var(--palette-outline)}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:880px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:var(--font-sans);color:var(--palette-on-surface);-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* headline */
.oh .eyebrow{left:0;right:0;top:36px;text-align:center;font-size:13px;font-weight:500;letter-spacing:.04em;text-transform:uppercase;color:var(--palette-secondary-text)}
.oh .h1{left:0;right:0;top:68px;text-align:center;font-family:var(--font-display);color:var(--palette-on-surface)}
.oh .h1 .l1{display:block;font-weight:500;font-size:94px;line-height:84px;letter-spacing:-.045em}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:90px;line-height:84px;letter-spacing:-.04em;color:var(--palette-secondary-text)}
.oh .sub{left:0;right:0;top:250px;margin:0 auto;max-width:620px;text-align:center;font-size:16.5px;line-height:23px;color:var(--palette-secondary-text);letter-spacing:-.01em}
.oh .proof{left:0;right:0;top:372px;text-align:center;font-size:13px;letter-spacing:.01em;color:var(--palette-secondary-text)}
.oh .btn{top:314px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;letter-spacing:-.015em;cursor:pointer;transition:transform .25s ease,background-color .2s ease,color .2s ease}
.oh .go{left:532px;width:190px;background:var(--palette-primary);color:var(--palette-on-primary);box-shadow:0 10px 24px -12px rgba(11,36,23,.5)}
.oh .go:hover{background:var(--palette-forest)}
.oh .go svg,.oh .watch svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{left:738px;width:170px;background:var(--palette-surface-alt);color:var(--palette-on-surface);box-shadow:inset 0 0 0 1px var(--palette-outline),0 6px 18px -12px rgba(11,36,23,.18)}
.oh .watch:hover{background:var(--palette-lime);color:var(--palette-on-lime)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:var(--palette-primary);color:var(--palette-lime);display:grid;place-items:center}
.oh .watch i svg{width:9px;height:9px}

/* centre: the head in its orbit of cards */
.oh .scene{left:0;top:-92px;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(11,36,23,.16);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,var(--palette-surface-alt),var(--palette-surface) 42%,var(--palette-outline));box-shadow:inset 0 0 0 1px var(--palette-surface),inset 0 -14px 24px rgba(11,36,23,.05)}
.oh .pn.tile{background:var(--palette-forest) center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(217,249,157,.55)}
.oh .pn.drk{background:linear-gradient(90deg,var(--palette-surface-dark),var(--palette-forest) 65%,var(--palette-emerald-glow))}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:var(--palette-surface-alt)!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:18.5px;font-weight:500;letter-spacing:-.025em;color:var(--palette-on-surface);line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:10.4px;color:var(--palette-secondary-text);letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,var(--palette-lime-bright),var(--palette-lime))}
.oh .ic-p{background:linear-gradient(150deg,var(--palette-emerald-glow),var(--palette-forest))}
.oh .ic-o{background:linear-gradient(150deg,var(--palette-lime),var(--palette-emerald-glow))}
.oh .ic-b{background:linear-gradient(150deg,var(--palette-lime-soft),var(--palette-lime))}
.oh .ic-k{background:linear-gradient(150deg,var(--palette-forest),var(--palette-primary))}
.oh .ic-t{background:linear-gradient(150deg,var(--palette-lime-bright),var(--palette-primary))}
.oh .lines{left:0;top:-92px;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:var(--palette-outline);stroke-width:1.2}
.oh .lines .pulse{stroke:var(--palette-primary);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:var(--palette-surface);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px var(--palette-outline),0 22px 40px -22px rgba(11,36,23,.25)}
.oh .cardL{left:110px;top:172px;width:208px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1132px;top:274px;width:196px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:28px;top:28px;width:33px;height:33px;border-radius:50%;background:var(--palette-lime);display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:var(--palette-primary);animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20.5px;font-weight:500;letter-spacing:-.025em;color:var(--palette-on-surface)}
.oh .card p{position:absolute;font-size:13px;line-height:17px;color:var(--palette-secondary-text);letter-spacing:-.01em}
.oh .cardL h4{left:28px;top:78px}.oh .cardL p{left:28px;top:125px}
.oh .cardR h4{left:26px;top:78px}.oh .cardR p{left:26px;top:126px}
.oh .stack{position:absolute;left:26px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:var(--palette-forest) center/cover;box-shadow:0 0 0 2px var(--palette-surface);margin-right:-8px}
.oh .stack i.plus{background:var(--palette-lime);display:grid;place-items:center;font-style:normal;font-size:16px;font-weight:500;color:var(--palette-on-lime);box-shadow:0 4px 12px -4px rgba(11,36,23,.2),0 0 0 2px var(--palette-surface)}

/* badge */
.oh .badge{left:1265px;top:74px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:var(--font-sans);font-size:8.2px;font-weight:600;letter-spacing:.18em;fill:var(--palette-primary)}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:639px;width:29px;height:2px;background:var(--palette-primary);border-radius:1px}
.oh .trusted{left:84px;top:655px;font-size:15px;line-height:19.5px;color:var(--palette-secondary-text);letter-spacing:-.01em}
.oh .avs{left:84px;top:711px;display:flex}
.oh .avs i{width:32px;height:32px;border-radius:50%;background:var(--palette-forest) center/cover;box-shadow:0 0 0 2.5px var(--palette-surface);margin-right:-8px}
.oh .avs i.plus{background:var(--palette-lime);display:grid;place-items:center;font-style:normal;font-size:18px;font-weight:500;color:var(--palette-on-lime);box-shadow:0 6px 16px -6px rgba(11,36,23,.22),0 0 0 2.5px var(--palette-surface)}
.oh .br-star{left:1271px;top:679px;width:22px;height:24px}
.oh .br-line{left:1224px;top:722px;width:28px;height:2px;background:var(--palette-primary);border-radius:1px}
.oh .calm{left:1270px;top:718px;font-size:15.5px;line-height:19px;color:var(--palette-secondary-text);letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .eyebrow{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .12s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .86s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.4s}.oh .avs i:nth-child(2){animation-delay:1.48s}.oh .avs i:nth-child(3){animation-delay:1.56s}.oh .avs i:nth-child(4){animation-delay:1.64s}.oh .avs i:nth-child(5){animation-delay:1.74s}

.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const CHAT =
  '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="currentColor"/></svg>';

type Panel = [
  number,
  number,
  number,
  number,
  "card" | "tile" | "glass" | "drk",
  string | [string, string, string, string?] | undefined
];

// [angle, arc, y, height, kind, extra]
const P: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", ["ic-g", "Full-Stack", "Next.js & TypeScript.", "h"]],
  [-4.9, 29.2, 102, 74.5, "card", ["ic-p", "UI/UX", "Design systems & motion.", undefined]],
  [47.3, 38.9, 43.6, 74.1, "card", ["ic-o", "Data & AI", "Applied ML pipelines.", undefined]],
  [-41.5, 29.6, 86.4, 89.7, "tile", "m"],
  [44.3, 29, 157.6, 75.6, "tile", "n"],
  [-103.8, 24, -30, 92, "card", ["ic-b", "Cloud", "Resilient DevOps.", undefined]],
  [112.6, 20.8, -22, 90, "drk", undefined],
  [-105.2, 21, 90.9, 73, "tile", "h"],
  [-127.3, 16, 72.5, 78, "glass", undefined],
  [115.5, 25, 120, 70, "card", ["ic-k", "Mobile", "iOS & Android sync.", undefined]],
  [150, 22, -30, 92, "card", ["ic-t", "BioClinPharm", "Life sciences tech.", undefined]],
  [178, 26, 70, 84, "tile", "m"],
  [-150, 22, -25, 100, "glass", undefined],
  [-175, 18, 150, 50, "glass", undefined],
];

function inner(
  k: Panel[4],
  x: Panel[5],
  W: string,
  H: number
): string {
  if (k === "card" && Array.isArray(x)) {
    const hz = x[3]
      ? `background:linear-gradient(90deg,rgba(255,255,255,.94) 38%,rgba(255,255,255,.3)),url(${IMG.h}) center/cover;`
      : "";
    const iconColor = x[0] === "ic-p" || x[0] === "ic-k" ? "color:#fff;" : "color:var(--palette-primary);";
    return `<div class="pn glass" style="width:${W}px;height:${H}px;${hz}"><div class="ct"><i class="${x[0]}" style="${iconColor}">${CHAT}</i><b style="top:${H / 2 - 21}px">${x[1]}</b><small style="top:${H / 2 + 4}px">${x[2]}</small></div></div>`;
  }
  if (k === "tile" && typeof x === "string") {
    const src = IMG[x as keyof typeof IMG] ?? IMG.m;
    return `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:url(${src});background-position:${x === "n" ? "70% 100%" : "50% 40%"}"></div>`;
  }
  return `<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
}

const Arrow = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      el.style.setProperty("--oh-s", String(entry.contentRect.width / 1440));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rootEl = root.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;

    const isStatic =
      shouldReduceMotion ||
      window.innerWidth < 768 ||
      navigator.webdriver ||
      /[?&]still/.test(window.location.search);

    if (isStatic) rootEl.classList.add("still");
    else rootEl.classList.remove("still");

    const R = 339;
    const MAXSTEP = 3.4;
    const SPEED = 360 / 46;
    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const panels = P.map((p) => {
      const [phi, arc, y, H, k, extra] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${inner(k, extra, W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };

    place(0);
    if (isStatic) return () => path.remove();

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [shouldReduceMotion]);

  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      scrollTo(href);
    }
  };

  return (
    <section id="home" ref={root} className="bg-surface border-b border-outline">
      {/* Dedicated Mobile Hero (< 768px): crisp typography, zero scaled stage, zero 3D RAF overhead */}
      <div className="md:hidden pt-10 pb-14">
        <PageContainer className="flex flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-outline bg-surface-alt px-3.5 py-1.5 font-mono text-label-sm text-secondary-text">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span>{HERO_DATA.eyebrow}</span>
          </div>

          <h1 className="font-display text-[clamp(36px,10vw,52px)] leading-[1.02] tracking-[-0.04em] text-on-surface text-balance">
            {HERO_DATA.headlinePrimary}{" "}
            <span className="font-serif italic font-normal text-secondary-text">
              {HERO_DATA.headlineSecondary}
            </span>
          </h1>

          <p className="font-body text-body-md text-secondary-text max-w-[38ch] text-pretty">
            {HERO_DATA.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={HERO_DATA.secondaryCta.href}
              onClick={(e) => handleAnchor(e, HERO_DATA.secondaryCta.href)}
              className="inline-flex h-12 flex-1 min-w-[160px] items-center justify-center gap-2 rounded-full bg-primary px-6 font-label text-label-md text-on-primary shadow-sm transition-transform duration-state-change active:scale-[0.98]"
            >
              <span>{HERO_DATA.secondaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={HERO_DATA.primaryCta.href}
              onClick={(e) => handleAnchor(e, HERO_DATA.primaryCta.href)}
              className="inline-flex h-12 flex-1 min-w-[160px] items-center justify-center gap-2 rounded-full border border-outline bg-surface-alt px-6 font-label text-label-md text-on-surface transition-colors duration-state-change hover:bg-lime active:scale-[0.98]"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="font-mono text-label-sm text-secondary-text">
            11–50 specialists · US &amp; India hubs · Reply within 1 business day
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {HERO_DATA.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-outline bg-surface-alt px-4 py-3.5"
              >
                <div className="font-display text-title-md text-primary">{stat.value}</div>
                <div className="font-body text-label-sm text-secondary-text mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </PageContainer>
      </div>

      {/* Desktop 3D Orbit Hero (>= 768px) */}
      <div className={cn("oh hidden md:block")}>
        <style>{CSS}</style>
        <div className="oh-stage">
        <p className="abs eyebrow">
          {HERO_DATA.eyebrow} · {HERO_DATA.collaboration}
        </p>

        <h1 className="abs h1">
          <span className="l1">{HERO_DATA.headlinePrimary}</span>
          <span className="l2">{HERO_DATA.headlineSecondary}</span>
        </h1>

        <p className="abs sub">{HERO_DATA.description}</p>

        <a
          href={HERO_DATA.secondaryCta.href}
          onClick={(e) => handleAnchor(e, HERO_DATA.secondaryCta.href)}
          className="abs btn go"
        >
          <span>{HERO_DATA.secondaryCta.label}</span>
          <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
        </a>

        <a
          href={HERO_DATA.primaryCta.href}
          onClick={(e) => handleAnchor(e, HERO_DATA.primaryCta.href)}
          className="abs btn watch"
        >
          <i>
            <Arrow d="M3 9L9 3M4 3h5v5" />
          </i>
          <span>{HERO_DATA.primaryCta.label}</span>
        </a>

        <p className="abs proof">
          11–50 specialists · US &amp; India hubs · Reply within 1 business day
        </p>

        <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
          <path
            className="base"
            style={{ "--len": "240" } as CSSProperties}
            d="M219 446C219 520 262 598 420 612"
          />
          <path
            className="base"
            style={{ "--len": "230" } as CSSProperties}
            d="M1216 548C1214 604 1176 646 1016 662"
          />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>

        <div className="abs scene" aria-hidden="true">
          <div className="world">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="man" src={IMG.man} alt="" />
            <div className="ringwrap">
              <div className="orb">
                <div className="spin" ref={spinRef} />
              </div>
            </div>
          </div>
        </div>

        <div className="card cardL">
          <div
            className="float card"
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "none",
              background: "transparent",
            }}
          >
            <span className="wave" aria-hidden="true">
              <b />
              <b />
              <b />
              <b />
              <b />
            </span>
            <p className="font-display text-[17px] leading-[1.15] font-medium text-on-surface">
              Cloud &amp;
              <br />
              DevOps Systems.
            </p>
            <p>
              AWS, Azure, K8s
              <br />
              &amp; Terraform.
            </p>
          </div>
        </div>

        <div className="card cardR">
          <div
            className="float card"
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "none",
              background: "transparent",
            }}
          >
            <span className="stack" aria-hidden="true">
              {CARD_AVATARS.map((a) => (
                <i key={a} style={{ backgroundImage: `url(${a})` }} />
              ))}
              <i className="plus">+</i>
            </span>
            <p className="font-display text-[17px] leading-[1.15] font-medium text-on-surface">
              Data, AI &amp;
              <br />
              App Engineering.
            </p>
            <p>
              ETL, BI &amp; IT Staff
              <br />
              Augmentation.
            </p>
          </div>
        </div>

        <div className="abs badge" aria-hidden="true">
          <svg className="orb" viewBox="0 0 90 90">
            <defs>
              <path
                id="oh-circ"
                d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
              />
            </defs>
            <text>
              <textPath href="#oh-circ" startOffset="0" textLength="222">
                BLACKROCK TECH LLC • LANSDALE PA —
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path
              d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
              fill="var(--palette-primary)"
            />
          </svg>
        </div>

        <span className="abs tl-line corner" />
        <p className="abs trusted corner">
          11–50 Specialists
          <br />
          US &amp; India Delivery Hubs
        </p>
        <div className="abs avs" aria-hidden="true">
          {TRUST_AVATARS.map((a) => (
            <i key={a} style={{ backgroundImage: `url(${a})` }} />
          ))}
          <i className="plus">+</i>
        </div>

        <svg
          className="abs br-star"
          viewBox="-11 -12 22 24"
          aria-hidden="true"
        >
          <path
            d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
            fill="var(--palette-primary)"
          />
        </svg>
        <span className="abs br-line corner" />
        <p className="abs calm corner">
          Trust &amp; Transparency.
          <br />
          Built to Scale.
        </p>
      </div>
      </div>
    </section>
  );
}

export default HeroSection;
