// All scroll and entrance motion, declared in markup with data attributes:
//   data-split     heading rises in word by word        data-fade     fades up (siblings stagger)
//   data-img       image unmasks from below + settles    data-speed    parallax (fraction of scroll)
//   data-count     number counts up                      data-scrub    words light up as you scroll
//   data-hscroll   pinned horizontal gallery             data-stack    sticky cards that shrink behind the next
// "load" as the value (e.g. data-split="load") plays on page load instead of on scroll.
// With prefers-reduced-motion everything is simply shown in place.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { reduceMotion } from "../lib/dom";

gsap.registerPlugin(ScrollTrigger);

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)] as T[];
const EASE = "expo.out";
export let lenis: Lenis | null = null;

/** Wrap every word of `el` in a mask so it can rise into view. Inline elements (em, a) keep their styling. */
function splitWords(el: Element): HTMLElement[] {
  const out: HTMLElement[] = [];
  const walk = (n: Node) => {
    for (const c of [...n.childNodes]) {
      if (c.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of c.textContent!.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(" "); continue; }
          const m = document.createElement("span"), w = document.createElement("span");
          m.className = "wm"; w.className = "w"; w.textContent = part;
          m.append(w); frag.append(m); out.push(w);
        }
        c.replaceWith(frag);
      } else if (c.nodeType === Node.ELEMENT_NODE && !["BR", "IMG", "SVG"].includes((c as Element).tagName.toUpperCase())) walk(c);
    }
  };
  walk(el);
  return out;
}

function pageTransition() {
  const pt = document.querySelector<HTMLElement>(".pt")!;
  const panel = pt.querySelector<HTMLElement>(".pt-panel")!;
  const count = pt.querySelector<HTMLElement>(".pt-count")!;
  const first = !sessionStorage.getItem("seen");
  sessionStorage.setItem("seen", "1");

  const reveal = () => gsap.to(panel, { yPercent: -100, duration: 1, ease: "expo.inOut", onComplete: () => pt.classList.add("done") });
  if (reduceMotion) { pt.classList.add("done"); return Promise.resolve(); }

  let ready: Promise<void>;
  if (first) {
    // first visit: a short counter while fonts and the hero image load
    pt.classList.add("first");
    const o = { v: 0 };
    ready = new Promise((res) => {
      gsap.to(o, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => (count.textContent = String(Math.round(o.v)).padStart(3, "0")), onComplete: () => res() });
    });
    ready = Promise.all([ready, document.fonts?.ready]).then(() => void 0);
  } else ready = (document.fonts?.ready ?? Promise.resolve()).then(() => void 0);

  // leaving: cover the page, then navigate
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.("a") as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return; // in-page anchor: handled by Lenis
    if (/\.(pdf|jpg|png|mp4)$/i.test(url.pathname)) return;
    e.preventDefault();
    pt.classList.remove("done", "first");
    gsap.fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", onComplete: () => { location.href = url.href; } });
  });
  // coming back via the back button restores a covered page from cache: uncover it
  addEventListener("pageshow", (e) => { if (e.persisted) { gsap.set(panel, { yPercent: -100 }); pt.classList.add("done"); } });

  return ready.then(() => { reveal(); });
}

function smoothScroll() {
  if (reduceMotion) return;
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    const id = a.getAttribute("href")!.slice(1);
    const t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    lenis!.scrollTo(t, { offset: -80, duration: 1.4 });
  });
}

function chromeOnScroll() {
  const hd = document.querySelector<HTMLElement>(".hd")!;
  const bar = document.querySelector<HTMLElement>(".progress i")!;
  let last = 0;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    hd.classList.toggle("scrolled", y > 40);
    hd.classList.toggle("hide", y > 300 && y > last && !document.body.classList.contains("menu-open"));
    last = y;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function reveals(onLoad: gsap.core.Timeline) {
  // headings, word by word
  for (const el of $$("[data-split]")) {
    const words = splitWords(el);
    const tw = { yPercent: 110, rotate: 4, duration: 1.2, ease: EASE, stagger: 0.035 };
    if (el.dataset.split === "load") onLoad.from(words, tw, 0.05);
    else gsap.from(words, { ...tw, scrollTrigger: { trigger: el, start: "top 88%" } });
  }
  // fades: stagger siblings that enter together
  const fades = $$("[data-fade]");
  const loadFades = fades.filter((f) => f.dataset.fade === "load");
  if (loadFades.length) onLoad.from(loadFades, { y: 36, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.08 }, 0.35);
  gsap.set(fades.filter((f) => f.dataset.fade !== "load"), { y: 40, opacity: 0 });
  ScrollTrigger.batch(fades.filter((f) => f.dataset.fade !== "load"), {
    start: "top 92%", once: true,
    onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: true }),
  });
  // images: unmask from below while the picture settles from a zoom
  for (const el of $$("[data-img]")) {
    const img = el.querySelector("img, video");
    const tl = gsap.timeline(el.dataset.img === "load" ? {} : { scrollTrigger: { trigger: el, start: "top 90%" } });
    tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
    if (img) tl.from(img, { scale: 1.35, duration: 2, ease: EASE }, 0.1);
    if (el.dataset.img === "load") onLoad.add(tl, 0.2);
  }
  // counters
  for (const el of $$("[data-count]")) {
    const end = parseFloat(el.dataset.count!), o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" }, onUpdate: () => (el.textContent = String(Math.round(o.v))) });
  }
}

function scrollEffects() {
  // parallax
  for (const el of $$("[data-speed]")) {
    const s = parseFloat(el.dataset.speed!);
    gsap.to(el, { yPercent: -100 * s, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true } });
  }
  // statement text that lights up word by word
  for (const el of $$("[data-scrub]")) {
    const words = splitWords(el);
    gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
  }
  // pinned horizontal gallery
  for (const sec of $$("[data-hscroll]")) {
    const track = sec.querySelector<HTMLElement>(".hs-track")!;
    const dist = () => track.scrollWidth - innerWidth + 80;
    gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
  }
  // stacked cards: each card shrinks and dims as the next slides over it
  for (const wrap of $$("[data-stack]")) {
    const cards = $$<HTMLElement>(".stk", wrap);
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c.firstElementChild, { scale: 0.92, opacity: 0.45, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 18%", scrub: true } });
    });
  }
  // scale-up showcase (a framed video that grows to full width)
  for (const el of $$("[data-grow]")) {
    gsap.fromTo(el, { scale: 0.86, borderRadius: 32 }, { scale: 1, borderRadius: 16, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true } });
  }
  // a line that draws itself down a timeline
  for (const el of $$("[data-draw]")) {
    gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: el.parentElement, start: "top 70%", end: "bottom 70%", scrub: true } });
  }
  // marquees speed up and lean with scroll velocity
  const marqs = $$(".mq-track");
  if (marqs.length) {
    const skew = gsap.quickTo(marqs, "skewX", { duration: 0.5, ease: "power3" });
    let settle: gsap.core.Tween | null = null;
    ScrollTrigger.create({
      onUpdate: (s) => {
        skew(gsap.utils.clamp(-8, 8, s.getVelocity() / -300));
        settle?.kill(); settle = gsap.delayedCall(0.12, () => skew(0)); // straighten once scrolling stops
      },
    });
  }
  // footer: the giant name rises letter by letter
  const giant = $$(".ft-giant span");
  if (giant.length) gsap.from(giant, { yPercent: 100, stagger: 0.03, duration: 1.2, ease: EASE, scrollTrigger: { trigger: ".ft-giant", start: "top 98%" } });
}

export function initMotion(_page: string) {
  smoothScroll();
  chromeOnScroll();
  if (reduceMotion) {
    for (const svg of $$<SVGSVGElement>("svg.dg")) svg.pauseAnimations?.();
    pageTransition();
    return;
  }
  const onLoad = gsap.timeline({ paused: true });
  reveals(onLoad);
  scrollEffects();
  pageTransition().then(() => { onLoad.play(); ScrollTrigger.refresh(); });
  // images that load late change the page height
  for (const img of $$<HTMLImageElement>("img")) if (!img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  addEventListener("load", () => ScrollTrigger.refresh());
}
