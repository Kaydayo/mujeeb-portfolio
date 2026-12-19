import { SYSTEMS } from "../../content/systems";
import { arrow } from "../layout";
import { diagram } from "../diagrams";

const hero = () => `
<section class="pg-hero wrap">
  <p class="lbl" data-fade="load"><span class="lbl-n">Systems</span> Four case studies from payments</p>
  <h1 class="h-giant" data-split="load">How I <em>build.</em></h1>
  <p class="pg-lede" data-fade="load">Backend work is invisible when it's done right: the charge that didn't run twice, the request that didn't fail, the deadline that wasn't missed. These are the patterns behind that, drawn as the systems they run on.</p>
  <nav class="sys-toc" aria-label="Case studies" data-fade="load">
    ${SYSTEMS.map((s) => `<a href="#${s.slug}"><span class="mono">${s.n}</span>${s.t}</a>`).join("")}
  </nav>
</section>`;

const study = (s: (typeof SYSTEMS)[number], i: number) => `
<section class="study${i % 2 ? "" : " dark"}" id="${s.slug}">
  <div class="wrap study-in">
    <div class="study-vis">
      <div class="study-sticky">
        <p class="study-n" aria-hidden="true">${s.n}</p>
        <div class="study-dg" data-fade>${diagram(s.slug)}</div>
        <p class="study-cap mono">${s.tags.join(" · ")}</p>
      </div>
    </div>
    <div class="study-copy">
      <p class="lbl${i % 2 ? "" : " lbl-light"}" data-fade>Case ${s.n}</p>
      <h2 class="h-l" data-split>${s.t}</h2>
      <p class="study-lede" data-fade>${s.lede}</p>
      <ol class="steps">
        ${s.steps.map((st) => `<li class="step" data-fade><span class="step-k mono">${st.k}</span><h3>${st.t}</h3><p>${st.p}</p></li>`).join("")}
      </ol>
      <div class="rules" data-fade>
        <p class="lbl${i % 2 ? "" : " lbl-light"}">Rules I keep</p>
        <ul>${s.rules.map((r) => `<li>${r}</li>`).join("")}</ul>
      </div>
    </div>
  </div>
</section>`;

const cta = () => `
<section class="sys-cta wrap">
  <h2 class="h-l" data-split>Have a system that has to be <em>right?</em></h2>
  <div data-fade><a class="btn btn-ink magnetic" href="/contact/">Let's talk ${arrow()}</a></div>
</section>`;

export const systems = () => hero() + SYSTEMS.map(study).join("") + cta();
