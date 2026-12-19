// Animated system drawings for the case studies (SVG + SMIL, so they scale and need no JS loop).
// Colours come from CSS (.dg classes); motion is paused for visitors who prefer reduced motion (motion.ts).
import type { SystemStudy, Project } from "../content/types";

const node = (x: number, y: number, w: number, label: string, cls = "", sub = "") => `
  <g class="dg-node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="${sub ? 58 : 44}" rx="10"/>
  <text x="${x + 16}" y="${y + 27}">${label}</text>${sub ? `<text class="dg-sub" x="${x + 16}" y="${y + 46}">${sub}</text>` : ""}</g>`;

const dot = (path: string, dur: number, begin = 0, cls = "dg-pkt", r = 6) =>
  `<circle class="${cls}" r="${r}"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}" keyPoints="0;1" keyTimes="0;1" calcMode="linear"/></circle>`;

function billing(): string {
  const main = "M150 200 H470";
  return `
  <line class="dg-wire" x1="150" y1="200" x2="470" y2="200"/>
  <line class="dg-bound" x1="205" y1="70" x2="205" y2="330"/>
  <text class="dg-lab" x="213" y="86">00:00 · midnight</text>
  ${node(30, 178, 120, "scheduler")}
  ${node(250, 171, 150, "idempotency", "dg-hi", "acct · period")}
  ${node(470, 178, 130, "ledger", "dg-ok")}
  ${dot(main, 3.2)}
  <circle class="dg-pkt dg-warn" r="6"><animateMotion dur="3.2s" begin="1.6s" repeatCount="indefinite" path="M150 200 H325 H325" keyPoints="0;1;1" keyTimes="0;.55;1" calcMode="linear"/>
    <animate attributeName="r" values="6;6;16;0" keyTimes="0;.55;.75;1" dur="3.2s" begin="1.6s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.55;.8;1" dur="3.2s" begin="1.6s" repeatCount="indefinite"/></circle>
  <text class="dg-lab dg-warn-t" x="250" y="150">retry after midnight → no-op</text>
  <text class="dg-lab dg-ok-t" x="470" y="262">charged exactly once</text>
  <g class="dg-tbl" transform="translate(250 280)">
    <rect width="350" height="70" rx="10"/>
    <text x="16" y="28">chg_acct42_2026-12</text><text class="dg-ok-t" x="250" y="28">settled</text>
    <text x="16" y="52" class="dg-dim">chg_acct42_2026-12</text><text class="dg-warn-t" x="250" y="52">skipped</text>
  </g>`;
}

function lock(): string {
  const ys = [50, 115, 180, 245, 310];
  const paths = ys.map((y) => `M150 ${y + 22} C 230 ${y + 22}, 230 200, 300 200`);
  return `
  ${paths.map((p, i) => `<path class="dg-wire${i === 2 ? " dg-wire-hi" : ""}" d="${p}"/>`).join("")}
  <line class="dg-wire dg-wire-hi" x1="440" y1="200" x2="490" y2="200"/>
  ${ys.map((y, i) => node(30, y, 120, `worker-${i + 1}`, i === 2 ? "dg-hi" : "dg-wait")).join("")}
  ${node(300, 171, 140, "redis lock", "dg-lock", "SET NX PX 5000")}
  ${node(490, 178, 120, "result", "dg-ok")}
  ${dot(`${paths[2]} H600`, 3.6)}
  ${[0, 1, 3, 4].map((i) => `<circle class="dg-pkt dg-hold" r="5"><animateMotion dur="3.6s" repeatCount="indefinite" path="${paths[i]}" keyPoints="0;.55;.55;0" keyTimes="0;.35;.8;1" calcMode="linear"/></circle>`).join("")}
  <text class="dg-lab" x="300" y="268">4 waiting · reuse the result</text>
  <text class="dg-lab dg-ok-t" x="490" y="160">one call downstream</text>`;
}

function revoke(): string {
  const rows = [["card_4821", "valid"], ["card_48x1", "flagged · bad id"], ["card_5530", "valid"], ["card_5530", "duplicate"], ["card_6112", "valid"], ["card_7034", "valid"]];
  return `
  <g class="dg-tbl" transform="translate(30 40)">
    <rect width="300" height="320" rx="12"/>
    <text x="18" y="32" class="dg-dim">pasted list · 6 rows</text>
    ${rows.map(([id, s], i) => `<text x="18" y="${74 + i * 42}">${id}</text><text x="160" y="${74 + i * 42}" class="${s === "valid" ? "dg-ok-t" : "dg-warn-t"}">${s}</text>`).join("")}
    <rect class="dg-scan" x="8" y="52" width="284" height="32" rx="6"><animate attributeName="y" values="52;262;52" dur="4.8s" repeatCount="indefinite"/></rect>
  </g>
  <line class="dg-wire" x1="330" y1="200" x2="380" y2="200"/>
  ${node(380, 80, 220, "confirm · 4 of 6", "dg-hi", "2 flagged, not run")}
  ${[0, 1, 2].map((i) => `
    <g transform="translate(380 ${190 + i * 52})">
      <text class="dg-lab" x="0" y="0">batch ${i + 1}</text>
      <rect class="dg-track" x="0" y="10" width="220" height="10" rx="5"/>
      <rect class="dg-fill" x="0" y="10" width="0" height="10" rx="5"><animate attributeName="width" values="0;220;220;0" keyTimes="0;.45;.9;1" dur="5s" begin="${i * 1.1}s" repeatCount="indefinite"/></rect>
    </g>`).join("")}`;
}

function disputes(): string {
  const q = [["DSP-1042", "2h left", 0.1, "dg-urgent"], ["DSP-1038", "1 day", 0.35, "dg-soon"], ["DSP-1031", "4 days", 0.62, ""], ["DSP-1027", "9 days", 0.85, ""], ["DSP-1019", "14 days", 1, ""]] as const;
  return `
  <text class="dg-lab" x="30" y="52">disputes · sorted by time left</text>
  ${q.map(([id, left, f, cls], i) => `
    <g transform="translate(30 ${76 + i * 60})" class="${cls}">
      <rect class="dg-row" width="580" height="48" rx="10"/>
      <text x="16" y="30">${id}</text>
      <rect class="dg-track" x="130" y="19" width="340" height="10" rx="5"/>
      <rect class="dg-bar" x="130" y="19" width="${340 * f}" height="10" rx="5"><animate attributeName="width" values="${340 * f};${340 * f * 0.55};${340 * f}" dur="${6 + i * 2}s" repeatCount="indefinite"/></rect>
      <text class="dg-left" x="490" y="30">${left}</text>
      ${i === 0 ? `<circle class="dg-alarm" cx="560" cy="24" r="5"><animate attributeName="r" values="5;9;5" dur="1.2s" repeatCount="indefinite"/></circle>` : ""}
    </g>`).join("")}`;
}

const DRAW: Record<SystemStudy["slug"], () => string> = { billing, lock, revoke, disputes };
const LABEL: Record<SystemStudy["slug"], string> = {
  billing: "A scheduler sends a charge through an idempotency check to the ledger; a retry after midnight is stopped as a no-op.",
  lock: "Five workers race for one Redis lock; worker 3 wins and calls downstream once while the other four wait and reuse its result.",
  revoke: "A pasted list is scanned row by row; flagged rows are held back and the rest run in three batches after confirmation.",
  disputes: "A queue of disputes sorted by time left, with the one due in two hours on top.",
};

export function diagram(slug: SystemStudy["slug"]): string {
  return `<svg class="dg" viewBox="0 0 640 400" role="img" aria-label="${LABEL[slug]}"><defs><pattern id="dg-grid-${slug}" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" class="dg-gridpt"/></pattern></defs><rect width="640" height="400" fill="url(#dg-grid-${slug})"/>${DRAW[slug]()}</svg>`;
}

/** Left-to-right architecture strip for a product page, with packets running along it. */
export function flow(p: Project): string {
  return `<ol class="flow" style="--pc:${p.color}" aria-label="How ${p.name} fits together">
    ${p.flow.map((f, i) => `<li class="flow-n" data-fade style="--i:${i}"><span class="flow-i">0${i + 1}</span><b>${f.n}</b><small>${f.d}</small></li>`).join("")}
  </ol>`;
}
