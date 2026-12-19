import { PROJECTS, projectBySlug } from "../../content/projects";
import { arrow } from "../layout";
import { icon } from "../icons";
import { flow } from "../diagrams";
import { video, browser, img, tags, coverArt } from "../parts";
import { notFound } from "./not-found";

export function project(slug: string): string {
  const p = projectBySlug(slug);
  if (!p) return notFound();
  const i = PROJECTS.indexOf(p), next = PROJECTS[(i + 1) % PROJECTS.length];
  const host = p.site?.replace(/^https?:\/\/(www\.)?/, "");
  const [main, second] = p.clips;
  const feats = p.features.map((f, k) => ({ ...f, shot: p.gallery[k * 2 + 1] ?? p.gallery[k] }));

  return `
<div class="pj" style="--pc:${p.color};--pt:${p.tint}">
<section class="pj-hero wrap">
  <a class="back mono" href="/work/" data-fade="load">${icon("arrowLeft")} All work</a>
  <p class="lbl" data-fade="load"><span class="lbl-n">0${i + 1}</span> ${p.year} · ${p.status}</p>
  <h1 class="h-giant pj-name" data-split="load">${p.name}</h1>
  <div class="pj-intro">
    <p class="pj-tl" data-fade="load">${p.tagline}</p>
    <dl class="pj-meta" data-fade="load">
      <div><dt>Year</dt><dd>${p.year}</dd></div>
      <div><dt>Status</dt><dd><i class="dot"></i>${p.status}</dd></div>
      <div><dt>Built with</dt><dd>${p.stack.join(", ")}</dd></div>
      ${p.site ? `<div><dt>Live</dt><dd><a href="${p.site}" target="_blank" rel="noopener">${host} ${icon("arrowUpRight")}</a></dd></div>` : ""}
    </dl>
  </div>
</section>

<section class="pj-show wrap">
  <div class="pj-frame" data-grow>
    ${main ? browser(video(main, p, "pjVideo"), host ?? main.label) : browser(coverArt(p), p.name)}
  </div>
  ${p.clips.length > 1 ? `<div class="clip-tabs" data-clip-tabs="pjVideo" data-fade>${p.clips.map((c, k) => `<button type="button" aria-pressed="${k === 0}" data-src="${c.src}" data-label="${c.label}">${icon("play")}${c.label}</button>`).join("")}</div>` : ""}
</section>

<section class="pj-over wrap">
  <div class="pj-col">
    <p class="lbl" data-fade>The problem</p>
    <p class="pj-big" data-scrub>${p.problem}</p>
  </div>
  <div class="pj-col">
    <p class="lbl" data-fade>What it is</p>
    <p class="pj-p" data-fade>${p.summary}</p>
    <div data-fade>${tags(p.stack)}</div>
  </div>
</section>

<section class="pj-feats">
  <div class="wrap">
    <p class="lbl" data-fade><span class="lbl-n">Features</span> What it does</p>
    ${feats.map((f, k) => `
    <article class="feat${k % 2 ? " feat-flip" : ""}">
      <div class="feat-vis" data-img>
        ${f.shot ? `<button type="button" class="feat-shot" data-lightbox="${f.shot.src}" data-alt="${f.shot.alt.replace(/"/g, "&quot;")}" data-cursor="Zoom">${img(f.shot.src, f.shot.alt)}</button>` : coverArt(p, f.t)}
      </div>
      <div class="feat-copy">
        <span class="feat-n mono" data-fade>0${k + 1}</span>
        <h2 class="h-m" data-split>${f.t}</h2>
        <p data-fade>${f.p}</p>
      </div>
    </article>`).join("")}
  </div>
</section>

<section class="pj-arch dark">
  <div class="wrap">
    <p class="lbl lbl-light" data-fade><span class="lbl-n">Architecture</span> How it fits together</p>
    <h2 class="h-l" data-split>From input to <em>outcome.</em></h2>
    ${flow(p)}
  </div>
</section>

${second ? `
<section class="pj-second wrap">
  <div class="pj-second-copy"><p class="lbl" data-fade>Also in the demo</p><h2 class="h-l" data-split>${second.label}</h2></div>
  <div data-fade data-tilt>${browser(video(second, p), second.label)}</div>
</section>` : ""}

${p.gallery.length ? `
<section class="pj-gal wrap">
  <p class="lbl" data-fade><span class="lbl-n">Screens</span> ${p.gallery.length} frames from the demos</p>
  <div class="gal">
    ${p.gallery.map((g) => `<button type="button" class="gal-i" data-lightbox="${g.src}" data-alt="${g.alt.replace(/"/g, "&quot;")}" data-fade data-cursor="Zoom">${img(g.src, g.alt)}</button>`).join("")}
  </div>
</section>` : ""}

<section class="pj-next" style="--nc:${next.color}">
  <a class="wrap pj-next-in" href="/work/${next.slug}/" data-cursor="Next">
    <span class="lbl">Next project</span>
    <span class="pj-next-name">${next.name} ${arrow()}</span>
    <span class="pj-next-tl">${next.tagline}</span>
  </a>
</section>
</div>`;
}
