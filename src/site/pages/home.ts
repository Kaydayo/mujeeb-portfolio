import { JOBS } from "../../content/experience";
import { PROJECTS } from "../../content/projects";
import { SYSTEMS } from "../../content/systems";
import { COMPANIES } from "../../content/profile";
import type { OrgKey } from "../../content/types";
import { arrow, sectionHead, RESUME } from "../layout";
import { icon } from "../icons";
import { diagram } from "../diagrams";
import { img, logo, tags, projectVisual, coverArt } from "../parts";

const MARQUEE: [OrgKey, string][] = [...COMPANIES.map(([k, n]) => [k, n] as [OrgKey, string]), ["decagon", "Decagon"], ["funaab", "FUNAAB"], ["anthropic", "Anthropic Academy"], ["scrumstudy", "SCRUMstudy"]];

const hero = () => `
<section class="hero">
  <div class="hero-bg" aria-hidden="true"><div class="hero-grid-lines"></div><div class="hero-glow"></div></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="lbl hero-k" data-fade="load"><i class="dot"></i>Senior backend engineer · Lagos, Nigeria</p>
      <h1 class="h-hero" data-split="load">I build payment systems that <em>settle</em> correctly.</h1>
      <p class="hero-p" data-fade="load">Card issuing, billing and settlement at Chipper Cash: the infrastructure behind card spending across Africa. If it has to be correct at three in the morning, it's my kind of problem.</p>
      <div class="hero-cta" data-fade="load">
        <a class="btn btn-ink magnetic" href="/work/">See my work ${arrow()}</a>
        <a class="btn btn-line magnetic" href="${RESUME}" download>Download résumé ${icon("download")}</a>
      </div>
    </div>
    <div class="hero-vis">
      <figure class="hero-photo" data-img="load">${img("/assets/portrait.jpg", "Portrait of Mujeeb Adebowale", "", true)}</figure>
      <div class="badge-spin" aria-hidden="true" data-speed="-.25">
        <svg viewBox="0 0 120 120"><defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
        <text><textPath href="#circ">open to senior roles · lagos · remote · </textPath></text></svg>
        <span>${icon("arrowUpRight")}</span>
      </div>
      <div class="fc fc-1" data-speed=".35" data-fade="load">
        <p class="fc-k"><i class="dot"></i>live · card auth</p>
        <p class="mono"><b>POST</b> /v1/cards/authorize</p>
        <p class="mono fc-ok">200 OK · 41 ms</p>
      </div>
      <div class="fc fc-2" data-speed=".6" data-fade="load">
        <p class="fc-k">idempotency-key</p>
        <p class="mono">chg_acct42_2026-12</p>
        <span class="fc-pill">duplicate → no-op</span>
      </div>
      <div class="fc fc-3" data-speed=".2" data-fade="load">
        ${logo("chipper", 40)}
        <div><b>Chipper Cash</b><small>Senior Software Engineer · now</small></div>
      </div>
    </div>
  </div>
  <div class="wrap hero-stats">
    <div data-fade="load"><b><span data-count="8">8</span><em>+</em></b><span>years shipping software</span></div>
    <div data-fade="load"><b><span data-count="4">4</span></b><span>teams, three of them fintech</span></div>
    <div data-fade="load"><b><span data-count="3">3</span></b><span>products built after hours</span></div>
    <div data-fade="load"><b><span data-count="30">30</span><em>%</em></b><span>fewer bugs after leading TDD</span></div>
  </div>
</section>`;

const marquee = () => {
  const row = MARQUEE.map(([k, n]) => `<span class="mq-item">${logo(k, 40)}${n}</span><span class="mq-star" aria-hidden="true">✦</span>`).join("");
  return `<section class="mq" aria-label="Where I've worked and studied">
    <p class="lbl wrap">Where I've shipped and studied</p>
    <div class="mq-row"><div class="mq-track">${row}${row.replace(/<span class="mq-item">/g, '<span class="mq-item" aria-hidden="true">')}</div></div>
  </section>`;
};

const statement = () => `
<section class="statement wrap">
  <p class="lbl" data-fade><span class="lbl-n">01</span> In short</p>
  <p class="st-text" data-scrub>For eight years I've built software in Lagos. Today I work on the systems behind card spending across Africa, where a retry at three in the morning has to be as safe as the first try. I care about money that balances, jobs that run exactly once and tools that make operators fast without making them nervous.</p>
  <div class="st-foot" data-fade>
    <a class="link-arrow" href="/about/">More about me ${arrow()}</a>
    <span class="st-sign">— Mujeeb</span>
  </div>
</section>`;

const work = () => `
<section class="work-sec" id="work">
  <div class="wrap">${sectionHead("02 · Selected work", "Products I <em>build</em> after hours.", "Three products I design, build and run outside my day job. Each one has a page with demos, architecture and screens.")}</div>
  <div class="wrap stack-list" data-stack>
    ${PROJECTS.map((p, i) => `
    <article class="stk" style="--pc:${p.color};--pt:${p.tint}">
      <a class="stk-card" href="/work/${p.slug}/" data-cursor="View">
        <div class="stk-copy">
          <p class="stk-n mono">0${i + 1} — ${p.year} · ${p.status}</p>
          <h3 class="stk-name">${p.name}</h3>
          <p class="stk-tag">${p.tagline}</p>
          <p class="stk-p">${p.summary}</p>
          ${tags(p.stack)}
          <span class="link-arrow">Read the case study ${arrow()}</span>
        </div>
        <div class="stk-vis">
          ${projectVisual(p)}
          ${p.gallery[1] ? `<div class="stk-float">${img(p.gallery[1].src, p.gallery[1].alt)}</div>` : ""}
        </div>
      </a>
    </article>`).join("")}
  </div>
  <div class="wrap center-cta" data-fade><a class="btn btn-line magnetic" href="/work/">All work ${arrow()}</a></div>
</section>`;

const systems = () => `
<section class="dark sys-sec">
  <div class="wrap">
    ${sectionHead("03 · How I build", "Backend work you can <em>see.</em>", "Backend work is invisible when it's done right. Here are four problems I solve again and again, drawn as the systems they run on.", "sh-dark")}
    <div class="sys-grid">
      ${SYSTEMS.map((s) => `
      <a class="sys-card" href="/systems/#${s.slug}" data-fade data-cursor="Read">
        <div class="sys-dg">${diagram(s.slug)}</div>
        <div class="sys-meta">
          <span class="mono sys-n">${s.n}</span>
          <div><h3>${s.t}</h3><p>${s.lede}</p></div>
          <span class="sys-go">${icon("arrowUpRight")}</span>
        </div>
      </a>`).join("")}
    </div>
  </div>
</section>`;

const experience = () => `
<section class="xp-sec wrap" id="experience">
  ${sectionHead("04 · Experience", "Eight years, <em>four teams.</em>", "From full-stack product work to leading a fintech team, and now card issuing and payments infrastructure.")}
  <ol class="xp-list">
    ${JOBS.map((j, i) => `
    <li class="xp-row" data-fade>
      <span class="xp-i mono">0${i + 1}</span>
      ${logo(j.logo, 64)}
      <div class="xp-who"><h3>${j.co}</h3><p>${j.role}</p></div>
      <ul class="xp-what">${j.body.map((b) => `<li>${b.replace(/(\d+%[^,]*)/, "<b>$1</b>")}</li>`).join("")}</ul>
      <div class="xp-when mono">${i === 0 ? `<span class="now"><i class="dot"></i>Now</span>` : ""}${j.sub}<small>${j.area}</small></div>
    </li>`).join("")}
  </ol>
  <div class="center-cta" data-fade><a class="link-arrow" href="/about/#journey">The full story ${arrow()}</a></div>
</section>`;

const numbers = () => `
<section class="nums">
  <div class="wrap nums-in">
    <p class="nums-big" data-split>Correct matters more than <em>clever.</em></p>
    <div class="nums-grid">
      <div data-fade>${icon("retry", "ic nums-ic")}<b>Safe to retry</b><p>Every payment path assumes it will run twice.</p></div>
      <div data-fade>${icon("test", "ic nums-ic")}<b>Tests first</b><p>I led TDD adoption that cut bugs by 30%.</p></div>
      <div data-fade>${icon("shield", "ic nums-ic")}<b>Boundaries in the database</b><p>Rules the data enforces can't be forgotten by code.</p></div>
      <div data-fade>${icon("tool", "ic nums-ic")}<b>Tools for operators</b><p>The safe path should also be the fast one.</p></div>
    </div>
  </div>
</section>`;

const STACK: [string, string[]][] = [
  ["Languages", ["TypeScript", "Go", "Python"]],
  ["Services", ["Node.js", "NestJS", "GraphQL", "Express", "NATS"]],
  ["Data", ["PostgreSQL", "Redis", "MongoDB", "Supabase", "pgvector"]],
  ["Frontend", ["React", "Next.js"]],
  ["Infrastructure", ["Docker", "AWS", "Cloudflare"]],
  ["AI", ["Claude", "LangChain"]],
];

const stack = () => `
<section class="stack-sec wrap">
  ${sectionHead("05 · Stack", "What I'm <em>built from.</em>", "TypeScript and Go on Node and NestJS. Postgres for anything that has to balance, Redis for locks and idempotency, and LLM apps with embeddings, pgvector and function calling.")}
  <div class="stack-grid">
    ${STACK.map(([g, list]) => `
    <div class="stack-grp" data-fade>
      <p class="lbl">${g}</p>
      <div class="stack-icons">${list.map((t) => `<span class="stack-i">${icon(t, "ic stack-ic")}<span>${t}</span></span>`).join("")}</div>
    </div>`).join("")}
    <div class="stack-grp stack-domain" data-fade>
      <p class="lbl lbl-light">Domain</p>
      <div class="stack-icons">${[["card", "Card issuing"], ["refund", "Chargebacks"], ["transfer", "Settlement"], ["clock", "Billing jobs"], ["lock", "Idempotency"], ["test", "TDD"]].map(([i, t]) => `<span class="stack-i">${icon(i, "ic stack-ic")}<span>${t}</span></span>`).join("")}</div>
    </div>
  </div>
</section>`;

const gallery = () => {
  const shots = PROJECTS.flatMap((p) => p.gallery.slice(0, 4).map((g) => ({ ...g, p })));
  return `
<section class="hs dark" data-hscroll>
  <div class="hs-head wrap"><p class="lbl lbl-light"><span class="lbl-n">06</span> From the workbench</p><p class="hs-hint mono">scroll →</p></div>
  <div class="hs-track">
    <div class="hs-intro"><h2 class="h-l">Screens from things <em>I've shipped.</em></h2><p>Real frames from the Peguin and Dopple demos. Click any one to see it large.</p></div>
    ${shots.map((s) => `<button class="hs-item" type="button" data-lightbox="${s.src}" data-alt="${s.alt.replace(/"/g, "&quot;")}" data-cursor="Open" style="--pc:${s.p.color}">
      ${img(s.src, s.alt)}<span class="hs-cap"><b>${s.p.name}</b>${s.alt.replace(/^[^:]+:\s*/, "")}</span></button>`).join("")}
    <a class="hs-end" href="/work/" data-cursor="View">${coverArt(PROJECTS[2])}<span>See all work ${arrow()}</span></a>
  </div>
</section>`;
};

const creds = () => `
<section class="cred-sec wrap">
  ${sectionHead("07 · On record", "Studied, trained, <em>certified.</em>", "A degree in mathematics with a focus on statistics, a software engineering diploma, a published paper and a few certificates I keep on file.")}
  <div class="cred-grid">
    <a class="cred cred-doc" href="/about/#credentials" data-fade data-tilt data-cursor="View">
      <div class="cred-img">${img("/certs/funaab-degree.jpg", "Degree certificate from the Federal University of Agriculture, Abeokuta")}</div>
      <div class="cred-t">${logo("funaab", 40)}<div><b>BSc, Mathematical Science</b><small>FUNAAB · 2014–2019</small></div></div>
    </a>
    <a class="cred cred-doc" href="/about/#credentials" data-fade data-tilt data-cursor="View">
      <div class="cred-img">${img("/certs/scrum-sfc.jpg", "Scrum Fundamentals Certified certificate from SCRUMstudy")}</div>
      <div class="cred-t">${logo("scrumstudy", 40)}<div><b>Scrum Fundamentals Certified</b><small>SCRUMstudy · 2021</small></div></div>
    </a>
    <div class="cred-list">
      ${[["decagon", "Diploma, Software Engineering", "Decagon Institute · 2019–2020"], ["anthropic", "Claude Code in Action · 101", "Anthropic Skilljar"], ["paper", "Life expectancy in Nigeria", "Published paper · 2018"], ["nysc", "National Youth Service Corps", "Kusala, Kano · 2019–2020"]].map(([k, t, s]) => `
      <a class="cred-row" href="/about/#credentials" data-fade>${logo(k as OrgKey, 48)}<div><b>${t}</b><small>${s}</small></div>${icon("arrowUpRight")}</a>`).join("")}
    </div>
  </div>
</section>`;

export const home = () => hero() + marquee() + statement() + work() + systems() + experience() + numbers() + stack() + gallery() + creds();
