// Pointer and UI behaviour: cursor, magnetic buttons, tilt cards, menu, copy buttons, the Lagos clock,
// cursor-following previews, the lightbox and demo videos (play only while visible, fall back if missing).
import gsap from "gsap";
import { reduceMotion, coarsePointer } from "../lib/dom";

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)] as T[];
const fine = !coarsePointer && matchMedia("(pointer: fine)").matches;

function cursor() {
  const c = document.querySelector<HTMLElement>(".cursor")!, label = c.querySelector<HTMLElement>(".cursor-label")!;
  if (!fine || reduceMotion) { c.remove(); return; }
  document.documentElement.classList.add("has-cursor");
  const x = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" }), y = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
  addEventListener("pointermove", (e) => {
    x(e.clientX); y(e.clientY);
    const t = (e.target as Element).closest?.("[data-cursor], a, button") as HTMLElement | null;
    const text = t?.dataset.cursor ?? "";
    c.classList.toggle("big", !!text); c.classList.toggle("link", !!t && !text);
    if (text) label.textContent = text;
    c.classList.toggle("on-dark", !!(e.target as Element).closest?.(".dark, .ft, .lightbox"));
  }, { passive: true });
  document.addEventListener("pointerleave", () => c.classList.add("gone"));
  document.addEventListener("pointerenter", () => c.classList.remove("gone"));
}

function magnetic() {
  if (!fine || reduceMotion) return;
  for (const el of $$(".magnetic")) {
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, .4)" }), y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, .4)" });
    el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.4); });
    el.addEventListener("pointerleave", () => { x(0); y(0); });
  }
}

function tilt() {
  if (!fine || reduceMotion) return;
  for (const el of $$("[data-tilt]")) {
    const rx = gsap.quickTo(el, "rotateX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(el, "rotateY", { duration: 0.6, ease: "power3" });
    gsap.set(el, { transformPerspective: 1000 });
    el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 8); rx(-((e.clientY - r.top) / r.height - 0.5) * 8); });
    el.addEventListener("pointerleave", () => { rx(0); ry(0); });
  }
}

function menu() {
  const btn = document.querySelector<HTMLButtonElement>(".burger")!, m = document.querySelector<HTMLElement>(".menu")!;
  const set = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open)); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    if (open) {
      m.hidden = false;
      if (!reduceMotion) {
        gsap.fromTo(m, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" });
        gsap.from($$(".menu-l span", m), { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06, delay: 0.3 });
      }
    } else if (reduceMotion) m.hidden = true;
    else gsap.to(m, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "expo.inOut", onComplete: () => { m.hidden = true; } });
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !m.hidden) set(false); });
}

function copyButtons() {
  for (const b of $$<HTMLButtonElement>("[data-copy]")) {
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy!); } catch { location.href = `mailto:${b.dataset.copy}`; return; }
      b.classList.add("copied"); setTimeout(() => b.classList.remove("copied"), 1800);
    });
  }
}

function clock() {
  const els = $$("[data-clock]");
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
  const tick = () => els.forEach((e) => (e.textContent = fmt.format(new Date())));
  tick(); setInterval(tick, 15000);
}

/** Rows with data-preview show that image next to the cursor while hovered. */
function hoverPreview() {
  const box = document.querySelector<HTMLElement>(".hover-img")!, img = box.querySelector("img")!;
  const rows = $$("[data-preview]");
  if (!fine || reduceMotion || !rows.length) return;
  const x = gsap.quickTo(box, "x", { duration: 0.6, ease: "power3" }), y = gsap.quickTo(box, "y", { duration: 0.6, ease: "power3" });
  addEventListener("pointermove", (e) => { x(e.clientX); y(e.clientY); }, { passive: true });
  for (const r of rows) {
    r.addEventListener("pointerenter", () => { img.src = r.dataset.preview!; box.classList.add("on"); });
    r.addEventListener("pointerleave", () => box.classList.remove("on"));
  }
}

function lightbox() {
  const lb = document.querySelector<HTMLElement>(".lightbox")!, stage = lb.querySelector<HTMLElement>(".lb-stage")!, cap = lb.querySelector<HTMLElement>(".lb-cap")!;
  let opener: HTMLElement | null = null;
  const close = () => { lb.hidden = true; stage.innerHTML = ""; document.body.classList.remove("lb-open"); opener?.focus(); };
  document.addEventListener("click", (e) => {
    const t = (e.target as Element).closest?.("[data-lightbox]") as HTMLElement | null;
    if (!t) return;
    e.preventDefault(); opener = t;
    const src = t.dataset.lightbox!, alt = t.dataset.alt ?? "";
    stage.innerHTML = /\.mp4$/.test(src)
      ? `<video src="${src}" controls autoplay playsinline muted></video>`
      : `<img src="${src}" alt="${alt.replace(/"/g, "&quot;")}">`;
    cap.textContent = alt; lb.hidden = false; document.body.classList.add("lb-open");
    lb.querySelector<HTMLButtonElement>(".lb-close")!.focus();
    if (!reduceMotion) gsap.from(stage.firstElementChild, { scale: 0.9, opacity: 0, duration: 0.6, ease: "expo.out" });
  });
  lb.addEventListener("click", (e) => { if (e.target === lb || (e.target as Element).closest(".lb-close")) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) close(); });
}

/** Demo videos play only on screen. A missing file swaps in the drawn cover so nothing looks broken. */
function videos() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting && !reduceMotion) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.25 });
  for (const v of $$<HTMLVideoElement>("video[data-auto]")) {
    const fail = () => v.closest(".media")?.classList.add("media-missing");
    v.addEventListener("error", fail);                                       // a src attribute that failed
    v.querySelector("source:last-of-type")?.addEventListener("error", fail); // every <source> failed
    io.observe(v);
  }
  // clip tabs on project pages
  for (const tabs of $$("[data-clip-tabs]")) {
    const v = document.getElementById(tabs.dataset.clipTabs!) as HTMLVideoElement;
    for (const b of $$<HTMLButtonElement>("button", tabs)) {
      b.addEventListener("click", () => {
        $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        v.closest(".media")?.classList.remove("media-missing");
        v.src = b.dataset.src!; v.play().catch(() => {});
        const label = tabs.parentElement?.querySelector(".bw-url");
        if (label) label.textContent = b.dataset.label ?? "";
      });
    }
  }
}

export function initInteractions() {
  cursor(); magnetic(); tilt(); menu(); copyButtons(); clock(); hoverPreview(); lightbox(); videos();
}
