import { PROJECTS } from "../../content/projects";
import { SYSTEMS } from "../../content/systems";
import { arrow, sectionHead } from "../layout";
import { icon } from "../icons";
import { video, tags, coverArt } from "../parts";

const hero = () => `
<section class="pg-hero wrap">
  <p class="lbl" data-fade="load"><span class="lbl-n">Work</span> ${PROJECTS.length} products · 2026</p>
  <h1 class="h-giant" data-split="load">Selected <em>work.</em></h1>
  <p class="pg-lede" data-fade="load">Products I design, build and run after hours, on the same principles as my day job: data boundaries the database enforces, jobs that are safe to retry and interfaces that tell the truth.</p>
</section>`;

const index = () => `
<section class="wk-index wrap" aria-label="Projects">
  ${PROJECTS.map((p, i) => `
  <a class="wk-row" href="/work/${p.slug}/" ${p.cover ? `data-preview="${p.cover}"` : ""} data-cursor="View" style="--pc:${p.color}">
    <span class="wk-n mono">0${i + 1}</span>
    <span class="wk-name">${p.name}</span>
    <span class="wk-tag">${p.tagline}</span>
    <span class="wk-meta mono">${p.year} · ${p.status}</span>
    <span class="wk-go">${icon("arrowUpRight")}</span>
  </a>`).join("")}
</section>`;

const cards = () => `
<section class="wk-cards wrap">
  ${PROJECTS.map((p, i) => `
  <article class="wk-card${i % 2 ? " wk-flip" : ""}" style="--pc:${p.color};--pt:${p.tint}">
    <a class="wk-media" href="/work/${p.slug}/" data-img data-cursor="View" aria-label="${p.name} case study">
      ${p.clips[0] ? video(p.clips[0], p) : coverArt(p)}
    </a>
    <div class="wk-copy">
      <p class="mono wk-y" data-fade>0${i + 1} — ${p.year} · ${p.status}</p>
      <h2 class="h-l" data-split>${p.name}</h2>
      <p class="wk-tl" data-fade>${p.tagline}</p>
      <p data-fade>${p.summary}</p>
      <div data-fade>${tags(p.stack)}</div>
      <div class="wk-links" data-fade>
        <a class="link-arrow" href="/work/${p.slug}/">Case study ${arrow()}</a>
        ${p.site ? `<a class="link-arrow" href="${p.site}" target="_blank" rel="noopener">${p.site.replace(/^https?:\/\/(www\.)?/, "")} ${arrow("arrowUpRight")}</a>` : ""}
      </div>
    </div>
  </article>`).join("")}
</section>`;

const day = () => `
<section class="dark wk-day">
  <div class="wrap">
    ${sectionHead("By day", "The systems I build <em>at work.</em>", "Payments work rarely has screenshots. So I drew it: four case studies from card issuing and billing.", "sh-dark")}
    <div class="wk-sys">
      ${SYSTEMS.map((s) => `<a class="wk-sys-i" href="/systems/#${s.slug}" data-fade><span class="mono">${s.n}</span><b>${s.t}</b><small>${s.tags.join(" · ")}</small>${icon("arrowUpRight")}</a>`).join("")}
    </div>
  </div>
</section>`;

export const work = () => hero() + index() + cards() + day();
