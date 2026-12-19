import { JOBS } from "../../content/experience";
import { RECORDS } from "../../content/records";
import type { OrgKey } from "../../content/types";
import { arrow, sectionHead, RESUME } from "../layout";
import { icon } from "../icons";
import { img, logo } from "../parts";

const JOURNEY: [string, OrgKey, string, string][] = [
  ["2014", "funaab", "Mathematics in Abeokuta", "Started a BSc in Mathematical Science at the Federal University of Agriculture, Abeokuta, with statistics as the focus."],
  ["2018", "paper", "A published paper", "A multivariate regression study of how income, healthcare access and education affect life expectancy in Nigeria."],
  ["2018", "tpp", "First engineering job", "Joined The People Practice in Lagos as a full-stack engineer, shipping application modules and internal tools."],
  ["2019", "decagon", "Decagon, cohort SQ009", "A software engineering diploma through Decagon's Software Engineering and Leadership Training Program."],
  ["2019", "nysc", "Service year in Kano", "Volunteered on skills, public health and education programmes in Kusala, Kano, during national service."],
  ["2021", "casha", "Into fintech", "Backend engineer at Casha, building services on Node.js, NestJS and MongoDB, tested end to end."],
  ["2023", "maxng", "Leading a team", "Senior Software Engineer III at Maxng. Led a fintech build and drove TDD adoption: 30% fewer bugs."],
  ["2025", "chipper", "Card issuing at Chipper Cash", "The services that authorise card transactions, move money to and from processors and keep settlement accurate."],
];

const hero = () => `
<section class="ab-hero wrap">
  <div class="ab-hero-copy">
    <p class="lbl" data-fade="load"><span class="lbl-n">About</span> Senior backend engineer · Lagos</p>
    <h1 class="h-xl" data-split="load">Hi, I'm Mujeeb. I make money move <em>correctly.</em></h1>
  </div>
  <div class="ab-hero-grid">
    <figure class="ab-photo" data-img="load">${img("/assets/portrait.jpg", "Portrait of Mujeeb Adebowale", "", true)}</figure>
    <div class="ab-intro">
      <p class="ab-lead" data-fade="load">I'm a senior software engineer in Lagos. I build the card and payments systems that move money across Africa, where <em>correct</em> matters more than clever.</p>
      <p data-fade="load">At Chipper Cash I work on the services that authorise card transactions, move money to and from our card processors, and keep balances and settlement accurate. Before that I led a team at Maxng, built backend services at Casha and started full-stack at The People Practice.</p>
      <p data-fade="load">I studied mathematics with a focus on statistics, which still shapes how I think about systems: measure first, then trust the numbers. After hours I build products of my own.</p>
      <dl class="facts" data-fade="load">
        <div><dt>Based in</dt><dd>Lagos, Nigeria</dd></div>
        <div><dt>Speaks</dt><dd>English, Yoruba, Hausa</dd></div>
        <div><dt>Building since</dt><dd>2018</dd></div>
        <div><dt>Studied</dt><dd>Mathematical Science</dd></div>
      </dl>
      <div class="hero-cta" data-fade="load">
        <a class="btn btn-ink magnetic" href="/contact/">Get in touch ${arrow()}</a>
        <a class="btn btn-line magnetic" href="${RESUME}" download>Résumé ${icon("download")}</a>
      </div>
    </div>
  </div>
</section>`;

const journey = () => `
<section class="jr dark" id="journey">
  <div class="wrap">
    ${sectionHead("01 · Journey", "From statistics to <em>settlement.</em>", "Twelve years, three cities and a lot of retries.", "sh-dark")}
    <ol class="jr-list">
      <i class="jr-line" aria-hidden="true"><i data-draw></i></i>
      ${JOURNEY.map(([y, k, t, p]) => `
      <li class="jr-item" data-fade>
        <span class="jr-year">${y}</span>
        <span class="jr-dot" aria-hidden="true"></span>
        <div class="jr-card">${logo(k, 52)}<div><h3>${t}</h3><p>${p}</p></div></div>
      </li>`).join("")}
    </ol>
  </div>
</section>`;

const roles = () => `
<section class="roles wrap">
  ${sectionHead("02 · Experience", "What I did, <em>where.</em>")}
  <div class="roles-grid">
    ${JOBS.map((j, i) => `
    <article class="role" data-fade data-tilt>
      <header>${logo(j.logo, 56)}<div><h3>${j.co}</h3><p class="mono">${j.sub}</p></div>${i === 0 ? `<span class="now"><i class="dot"></i>Now</span>` : ""}</header>
      <p class="role-t">${j.role}</p>
      <p class="role-a">${j.area} · ${j.k}</p>
      <ul>${j.body.map((b) => `<li>${icon("check", "ic role-ic")}${b}</li>`).join("")}</ul>
    </article>`).join("")}
  </div>
</section>`;

const credentials = () => `
<section class="creds-full" id="credentials">
  <div class="wrap">
    ${sectionHead("03 · On record", "Education &amp; <em>credentials.</em>", "Each record with what it is, where it's from and, where I have one on file, a copy of the certificate.")}
    ${RECORDS.map((r, i) => `
    <article class="rec${i % 2 ? " rec-flip" : ""}" style="--rc:${r.poster.bg};--ra:${r.poster.accent}">
      <div class="rec-vis" data-fade>
        ${r.doc
          ? `<button class="rec-doc" type="button" data-lightbox="${r.doc.src}" data-alt="${r.doc.alt.replace(/"/g, "&quot;")}" data-cursor="Zoom">${img(r.doc.src, r.doc.alt)}</button>`
          : `<div class="rec-poster"><span class="rec-big">${r.poster.big}</span>${logo(r.logo, 72)}<span class="rec-motif rec-${r.poster.motif}" aria-hidden="true"></span></div>`}
      </div>
      <div class="rec-copy">
        <p class="lbl" data-fade>${r.k}</p>
        <h3 class="h-m" data-split>${r.t}</h3>
        <p class="rec-org" data-fade>${r.org}</p>
        <dl class="rec-meta" data-fade>${r.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        ${r.text.map((t) => `<p class="rec-text" data-fade>${t}</p>`).join("")}
        <ul class="rec-list" data-fade>${r.list.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join("")}</ul>
        ${r.doc ? `<p class="rec-note" data-fade>${r.doc.note}</p>` : ""}
      </div>
    </article>`).join("")}
  </div>
</section>`;

const outside = () => `
<section class="outside wrap">
  <div class="out-card" data-fade>
    <p class="lbl lbl-light">After hours</p>
    <h2 class="h-l" data-split>I also build <em>products.</em></h2>
    <p>Peguin gives your standup update for you. Dopple runs a whole school. Pennai finds a rental in Lagos without an agent.</p>
    <a class="btn btn-saffron magnetic" href="/work/">See the work ${arrow()}</a>
  </div>
</section>`;

export const about = () => hero() + journey() + roles() + credentials() + outside();
