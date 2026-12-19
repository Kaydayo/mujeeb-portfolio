import { CONTACT } from "../../content/profile";
import { arrow, wa, RESUME } from "../layout";
import { icon } from "../icons";
import { img } from "../parts";

const hero = () => `
<section class="ct-hero wrap">
  <div>
    <p class="lbl" data-fade="load"><span class="lbl-n">Contact</span><i class="dot"></i> Open to senior backend roles</p>
    <h1 class="h-giant" data-split="load">Let's <em>talk.</em></h1>
    <p class="pg-lede" data-fade="load">Send me the role and the hardest problem on your team. If it involves money moving correctly at scale, I'm interested.</p>
  </div>
  <figure class="ct-photo" data-img="load">${img("/assets/portrait.jpg", "Portrait of Mujeeb Adebowale", "", true)}
    <figcaption class="ct-time"><b data-clock>--:--</b><span>in Lagos right now</span></figcaption>
  </figure>
</section>`;

const channels = () => `
<section class="ct-grid wrap">
  <button class="ch ch-main copy" type="button" data-copy="${CONTACT.email}" data-fade data-cursor="Copy">
    <span class="ch-ic">${icon("mail")}</span>
    <span class="lbl">Email · click to copy</span>
    <span class="ch-v">${CONTACT.email}</span>
    <span class="copy-ok">Copied to clipboard</span>
  </button>
  <a class="ch" href="${wa}" target="_blank" rel="noopener" data-fade><span class="ch-ic">${icon("WhatsApp")}</span><span class="lbl">WhatsApp</span><span class="ch-v">Message me</span>${icon("arrowUpRight", "ic ch-go")}</a>
  <a class="ch" href="${CONTACT.linkedin}" target="_blank" rel="noopener" data-fade><span class="ch-ic">${icon("linkedin")}</span><span class="lbl">LinkedIn</span><span class="ch-v">Connect</span>${icon("arrowUpRight", "ic ch-go")}</a>
  <a class="ch" href="${CONTACT.github}" target="_blank" rel="noopener" data-fade><span class="ch-ic">${icon("GitHub")}</span><span class="lbl">GitHub</span><span class="ch-v">kaydayo</span>${icon("arrowUpRight", "ic ch-go")}</a>
</section>`;

const resume = () => `
<section class="ct-cv dark">
  <div class="wrap ct-cv-in">
    <div class="ct-cv-copy">
      <p class="lbl lbl-light" data-fade>Résumé</p>
      <h2 class="h-l" data-split>Everything, on <em>one page.</em></h2>
      <p data-fade>Experience, skills, projects, education and certifications. A PDF, 82 KB.</p>
      <div class="hero-cta" data-fade>
        <a class="btn btn-saffron magnetic" href="${RESUME}" download>Download PDF ${icon("download")}</a>
        <a class="btn btn-ghost magnetic" href="${RESUME}" target="_blank" rel="noopener">Open in a tab ${arrow("arrowUpRight")}</a>
      </div>
    </div>
    <button class="ct-cv-page" type="button" data-lightbox="/assets/resume-preview.jpg" data-alt="Preview of Mujeeb Adebowale's one-page résumé" data-tilt data-cursor="Zoom" data-fade>
      ${img("/assets/resume-preview.jpg", "Preview of Mujeeb Adebowale's one-page résumé")}
    </button>
  </div>
</section>`;

const looking = () => `
<section class="ct-look wrap">
  <div><p class="lbl" data-fade>What I'm looking for</p><h2 class="h-l" data-split>Hard problems, <em>real stakes.</em></h2></div>
  <ul class="look">
    ${[["card", "Payments & card issuing", "Authorisation, settlement, disputes, ledgers: systems where money has to balance."], ["retry", "Reliability at scale", "Idempotency, distributed locks, safe retries and scheduled jobs that run exactly once."], ["tool", "Internal tools", "Operator tooling that makes the safe path the fast one."], ["sparkle", "Applied AI", "LLM features built on embeddings, pgvector and function calling, held to the same standard."]]
      .map(([i, t, p]) => `<li data-fade>${icon(i, "ic look-ic")}<div><b>${t}</b><p>${p}</p></div></li>`).join("")}
  </ul>
</section>`;

export const contact = () => hero() + channels() + resume() + looking();
