// Shared chrome: header, full-screen menu, footer, cursor, scroll progress and the page-transition curtain.
import { CONTACT } from "../content/profile";
import { icon } from "./icons";

export const NAV = [
  { href: "/work/", label: "Work", page: ["work", "project"] },
  { href: "/systems/", label: "Systems", page: ["systems"] },
  { href: "/about/", label: "About", page: ["about"] },
  { href: "/contact/", label: "Contact", page: ["contact"] },
];

export const wa = `https://wa.me/${CONTACT.whatsapp}`;
export const RESUME = "/Mujeeb_Adebowale_Resume.pdf";

/** Arrow-in-a-circle used on links and buttons. */
export const arrow = (name = "arrow") => `<span class="arr" aria-hidden="true">${icon(name)}${icon(name)}</span>`;

export function chrome(): string {
  return `
  <a class="skip" href="#main">Skip to content</a>
  <div class="pt" aria-hidden="true"><div class="pt-panel"><span class="pt-mark">MA</span><span class="pt-count" data-count-pre>0</span></div></div>
  <div class="progress" aria-hidden="true"><i></i></div>
  <div class="cursor" aria-hidden="true"><span class="cursor-label"></span></div>
  <div class="hover-img" aria-hidden="true"><img alt=""></div>
  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Media viewer" hidden>
    <button class="lb-close" type="button" aria-label="Close">${icon("close")}</button>
    <div class="lb-stage"></div>
    <p class="lb-cap"></p>
  </div>`;
}

export function header(page: string): string {
  const links = NAV.map((n) => `<a class="nav-l${n.page.includes(page) ? " on" : ""}" href="${n.href}"${n.page.includes(page) ? ' aria-current="page"' : ""}><span data-text="${n.label}">${n.label}</span></a>`).join("");
  const menu = NAV.map((n, i) => `<a class="menu-l" href="${n.href}"><small>0${i + 1}</small><span>${n.label}</span></a>`).join("");
  return `
  <header class="hd${page === "home" ? " hd-home" : ""}">
    <div class="wrap hd-in">
      <a class="brand" href="/" aria-label="Mujeeb Adebowale, home">
        <span class="brand-mark">MA</span>
        <span class="brand-name">Mujeeb Adebowale<small>Backend engineer · Lagos</small></span>
      </a>
      <nav class="nav" aria-label="Primary">${links}</nav>
      <div class="hd-right">
        <span class="status"><i class="dot"></i>Open to senior roles</span>
        <a class="btn btn-ink btn-sm magnetic" href="/contact/">Let's talk ${arrow()}</a>
        <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><i></i><i></i></button>
      </div>
    </div>
  </header>
  <div class="menu" id="menu" hidden>
    <div class="wrap menu-in">
      <nav class="menu-nav" aria-label="Menu">${menu}</nav>
      <div class="menu-foot">
        <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
        <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${CONTACT.github}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </div>`;
}

export function footer(): string {
  const giant = "Mujeeb Adebowale".split("").map((c) => `<span>${c === " " ? "&nbsp;" : c}</span>`).join("");
  return `
  <footer class="ft">
    <div class="wrap ft-top">
      <p class="lbl lbl-light" data-fade>Got a hard problem?</p>
      <a class="ft-cta" href="/contact/" data-cursor="Say hello"><span data-split>Let's build something that <em>settles.</em></span></a>
      <div class="ft-cols">
        <div data-fade><p class="lbl lbl-light">Pages</p>${NAV.map((n) => `<a class="ft-l" href="${n.href}">${n.label}</a>`).join("")}<a class="ft-l" href="/">Home</a></div>
        <div data-fade><p class="lbl lbl-light">Elsewhere</p>
          <a class="ft-l" href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn ${icon("arrowUpRight")}</a>
          <a class="ft-l" href="${CONTACT.github}" target="_blank" rel="noopener">GitHub ${icon("arrowUpRight")}</a>
          <a class="ft-l" href="${wa}" target="_blank" rel="noopener">WhatsApp ${icon("arrowUpRight")}</a>
          <a class="ft-l" href="${RESUME}" download>Résumé (PDF) ${icon("download")}</a></div>
        <div data-fade><p class="lbl lbl-light">Write to me</p>
          <button class="ft-mail copy" type="button" data-copy="${CONTACT.email}" data-cursor="Copy">${CONTACT.email}<span class="copy-ok">Copied</span></button>
          <p class="ft-note">Click to copy. For anything quick, WhatsApp works too.</p></div>
        <div data-fade><p class="lbl lbl-light">Local time</p><p class="ft-clock"><b data-clock>--:--</b> in Lagos</p><p class="ft-note">6.52°N, 3.38°E · WAT (UTC+1)</p></div>
      </div>
    </div>
    <div class="ft-giant" aria-hidden="true">${giant}</div>
    <div class="wrap ft-bar">
      <span>© ${new Date().getFullYear()} Mujeeb Adebowale. Built in Lagos.</span>
      <a class="ft-term" href="/terminal/" data-cursor="ssh in">›_ open terminal mode</a>
      <a href="#main" class="totop">Back to top ↑</a>
    </div>
  </footer>`;
}

/** Section heading used across pages: small index label, big title and an optional side note. */
export function sectionHead(k: string, title: string, note = "", cls = ""): string {
  return `<div class="sh ${cls}">
    <div><p class="lbl" data-fade><span class="lbl-n">${k}</span></p><h2 class="h-l" data-split>${title}</h2></div>
    ${note ? `<p class="sh-note" data-fade>${note}</p>` : ""}
  </div>`;
}
