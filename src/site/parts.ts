// Reusable markup: browser frames, demo videos, drawn covers, logo tiles and tags.
import type { Clip, Project, OrgKey } from "../content/types";
import { ORGS } from "../content/orgs";
import { icon } from "./icons";

const POSTERS = new Set(["penguin-app", "penguin-web", "dopple-app", "dopple-site"]);
const base = (src: string) => src.split("/").pop()!.replace(/\.\w+$/, "");

/** A drawn cover in the product's colour: contour lines and the name. Shown when there's no screenshot or video. */
export function coverArt(p: Project, label = ""): string {
  return `<div class="cover-art" style="--pc:${p.color};--pt:${p.tint}" aria-hidden="true">
    <div class="topo"></div>
    <span class="cover-name">${p.name}</span>
    ${label ? `<span class="cover-lab">${label}</span>` : ""}
  </div>`;
}

/** An autoplaying, muted demo clip (plays only while on screen) with the drawn cover behind it as a fallback. */
export function video(clip: Clip, p: Project, id = ""): string {
  const b = base(clip.src), poster = POSTERS.has(b) ? ` poster="/shots/${b}-poster.jpg"` : "";
  return `<div class="media">
    ${coverArt(p, "Demo coming soon")}
    <video ${id ? `id="${id}" ` : ""}data-auto muted loop playsinline preload="metadata"${poster} aria-label="${p.name} demo: ${clip.label}">
      <source src="${clip.src}" type="video/mp4"><source src="${clip.src.replace(/\.mp4$/, ".webm")}" type="video/webm">
    </video>
  </div>`;
}

/** A desktop browser window around an image, a video or any markup. */
export function browser(inner: string, url: string, cls = ""): string {
  return `<div class="bw ${cls}"><div class="bw-bar"><i></i><i></i><i></i><span class="bw-url">${url}</span></div><div class="bw-body">${inner}</div></div>`;
}

export const img = (src: string, alt: string, cls = "", eager = false) =>
  `<img class="${cls}" src="${src}" alt="${alt.replace(/"/g, "&quot;")}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

/** Square logo tile: the PNG over a monogram in the brand colour (shown if the PNG is missing). */
export function logo(key: OrgKey, size = 56): string {
  const o = ORGS[key];
  return `<span class="lg" style="--c:${o.c};--s:${size}px" title="${o.n}"><b>${o.m}</b><img src="/logos/${key}.png" alt="${o.n} logo" loading="lazy" onerror="this.remove()"></span>`;
}

export const tags = (list: string[], cls = "tag") => `<span class="tags">${list.map((t) => `<span class="${cls}">${icon(t, "ic tag-ic")}${t}</span>`).join("")}</span>`;

/** A project's visual: its cover screenshot in a browser frame, or the drawn cover. */
export function projectVisual(p: Project): string {
  const inner = p.cover ? img(p.cover, `${p.name}: ${p.tagline}`) : coverArt(p);
  return browser(inner, p.site ? p.site.replace(/^https?:\/\/(www\.)?/, "") : `${p.name.toLowerCase()} · demo`);
}
