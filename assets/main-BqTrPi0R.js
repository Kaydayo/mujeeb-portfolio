import{x as _,y as G,z as V,A as z,B as J,D as Y,E as K,F as Q,G as X,H as Z,s as ee,I as ae,K as te,N as se,f as oe,P as ne,j as ie,k as re,l as R,i as le,h as ce,m as de,n as pe,o as q,p as he,q as ue,t as ge,v as u,O as me,C as fe,J as O,R as be,g as i,S as $,r as m,L as ve,c as ye}from"./dom-C-1AwoR-.js";const we={TypeScript:ge,Go:ue,Python:he,"Node.js":q,Node:q,NestJS:pe,"Next.js":de,React:ce,GraphQL:le,PostgreSQL:R,"Postgres RLS":R,Redis:re,MongoDB:ie,Supabase:ne,Docker:oe,Cloudflare:se,Electron:te,Claude:ae,LangChain:ee,NATS:Z,TypeORM:X,Express:Q,MapLibre:K,ElevenLabs:Y,Telegram:J,WhatsApp:z,GitHub:V,Jest:G,Git:_},N={arrow:"M5 12h14M13 6l6 6-6 6",arrowUpRight:"M7 17 17 7M8 7h9v9",arrowLeft:"M19 12H5M11 6l-6 6 6 6",copy:"M9 9h11v11H9zM5 15H4V4h11v1",check:"M5 12.5 10 17l9-10",mail:"M3 6h18v12H3zM3 7l9 7 9-7",linkedin:"M4 9h3v11H4zM5.5 4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2M10 9h3v1.6c.6-1 1.8-1.8 3.4-1.8 2.6 0 3.6 1.6 3.6 4.4V20h-3v-6c0-1.5-.5-2.4-1.8-2.4S13 12.6 13 14v6h-3z",download:"M12 4v11M7 10l5 5 5-5M4 20h16",play:"M7 5v14l12-7z",close:"M6 6l12 12M18 6 6 18",aws:"M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.2 4.4 4.4 0 0 0 7 18z",vector:"M4 20 19 5m0 0h-6m6 0v6M4 20h15M4 20V5",queue:"M4 6h16M4 12h10M4 18h6",card:"M3 6h18v12H3zM3 10h18M6 15h4",refund:"M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3",transfer:"M4 8h15l-3-3M20 16H5l3 3",clock:"M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2",lock:"M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",test:"M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M8 12l3 3 5-6",shield:"M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z",retry:"M4 12a8 8 0 0 1 14-5.3M20 4v5h-5M20 12a8 8 0 0 1-14 5.3M4 20v-5h5",tool:"M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z",pin:"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",chat:"M4 5h16v11H9l-5 4z",sparkle:"M12 3v6M12 15v6M3 12h6M15 12h6"};function r(e,a="ic"){const t=we[e];if(t)return`<svg class="${a}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${t.path}"/></svg>`;const s=N[e]??N[{AWS:"aws",pgvector:"vector",BullMQ:"queue"}[e]??""];return s?`<svg class="${a}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${s}"/></svg>`:""}const E=[{href:"/work/",label:"Work",page:["work","project"]},{href:"/systems/",label:"Systems",page:["systems"]},{href:"/about/",label:"About",page:["about"]},{href:"/contact/",label:"Contact",page:["contact"]}],P=`https://wa.me/${u.whatsapp}`,S="/Mujeeb_Adebowale_Resume.pdf",h=(e="arrow")=>`<span class="arr" aria-hidden="true">${r(e)}${r(e)}</span>`;function $e(){return`
  <a class="skip" href="#main">Skip to content</a>
  <div class="pt" aria-hidden="true"><div class="pt-panel"><span class="pt-mark">MA</span><span class="pt-count" data-count-pre>0</span></div></div>
  <div class="progress" aria-hidden="true"><i></i></div>
  <div class="cursor" aria-hidden="true"><span class="cursor-label"></span></div>
  <div class="hover-img" aria-hidden="true"><img alt=""></div>
  <div class="lightbox" role="dialog" aria-modal="true" aria-label="Media viewer" hidden>
    <button class="lb-close" type="button" aria-label="Close">${r("close")}</button>
    <div class="lb-stage"></div>
    <p class="lb-cap"></p>
  </div>`}function ke(e){const a=E.map(s=>`<a class="nav-l${s.page.includes(e)?" on":""}" href="${s.href}"${s.page.includes(e)?' aria-current="page"':""}><span data-text="${s.label}">${s.label}</span></a>`).join(""),t=E.map((s,o)=>`<a class="menu-l" href="${s.href}"><small>0${o+1}</small><span>${s.label}</span></a>`).join("");return`
  <header class="hd${e==="home"?" hd-home":""}">
    <div class="wrap hd-in">
      <a class="brand" href="/" aria-label="Mujeeb Adebowale, home">
        <span class="brand-mark">MA</span>
        <span class="brand-name">Mujeeb Adebowale<small>Backend engineer · Lagos</small></span>
      </a>
      <nav class="nav" aria-label="Primary">${a}</nav>
      <div class="hd-right">
        <span class="status"><i class="dot"></i>Open to senior roles</span>
        <a class="btn btn-ink btn-sm magnetic" href="/contact/">Let's talk ${h()}</a>
        <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><i></i><i></i></button>
      </div>
    </div>
  </header>
  <div class="menu" id="menu" hidden>
    <div class="wrap menu-in">
      <nav class="menu-nav" aria-label="Menu">${t}</nav>
      <div class="menu-foot">
        <a href="mailto:${u.email}">${u.email}</a>
        <a href="${P}" target="_blank" rel="noopener">WhatsApp</a>
        <a href="${u.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${u.github}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </div>`}function xe(){const e="Mujeeb Adebowale".split("").map(a=>`<span>${a===" "?"&nbsp;":a}</span>`).join("");return`
  <footer class="ft">
    <div class="wrap ft-top">
      <p class="lbl lbl-light" data-fade>Got a hard problem?</p>
      <a class="ft-cta" href="/contact/" data-cursor="Say hello"><span data-split>Let's build something that <em>settles.</em></span></a>
      <div class="ft-cols">
        <div data-fade><p class="lbl lbl-light">Pages</p>${E.map(a=>`<a class="ft-l" href="${a.href}">${a.label}</a>`).join("")}<a class="ft-l" href="/">Home</a></div>
        <div data-fade><p class="lbl lbl-light">Elsewhere</p>
          <a class="ft-l" href="${u.linkedin}" target="_blank" rel="noopener">LinkedIn ${r("arrowUpRight")}</a>
          <a class="ft-l" href="${u.github}" target="_blank" rel="noopener">GitHub ${r("arrowUpRight")}</a>
          <a class="ft-l" href="${P}" target="_blank" rel="noopener">WhatsApp ${r("arrowUpRight")}</a>
          <a class="ft-l" href="${S}" download>Résumé (PDF) ${r("download")}</a></div>
        <div data-fade><p class="lbl lbl-light">Write to me</p>
          <button class="ft-mail copy" type="button" data-copy="${u.email}" data-cursor="Copy">${u.email}<span class="copy-ok">Copied</span></button>
          <p class="ft-note">Click to copy. For anything quick, WhatsApp works too.</p></div>
        <div data-fade><p class="lbl lbl-light">Local time</p><p class="ft-clock"><b data-clock>--:--</b> in Lagos</p><p class="ft-note">6.52°N, 3.38°E · WAT (UTC+1)</p></div>
      </div>
    </div>
    <div class="ft-giant" aria-hidden="true">${e}</div>
    <div class="wrap ft-bar">
      <span>© ${new Date().getFullYear()} Mujeeb Adebowale. Built in Lagos.</span>
      <a class="ft-term" href="/terminal/" data-cursor="ssh in">›_ open terminal mode</a>
      <a href="#main" class="totop">Back to top ↑</a>
    </div>
  </footer>`}function y(e,a,t="",s=""){return`<div class="sh ${s}">
    <div><p class="lbl" data-fade><span class="lbl-n">${e}</span></p><h2 class="h-l" data-split>${a}</h2></div>
    ${t?`<p class="sh-note" data-fade>${t}</p>`:""}
  </div>`}const b=[{slug:"peguin",name:"Peguin",tagline:"Your standup update, given for you.",year:"2026",status:"In beta",site:"https://www.peguin.co",color:"#E4572E",tint:"#FBE9DF",summary:"A Mac app that writes your standup update from your commits, PRs and Claude Code prompts, joins Google Meet or Zoom as “your name (AI)”, says it's an AI, gives the update out loud and answers follow-ups only from your notes.",problem:"Standups land in the middle of deep work, or clash with another meeting. Peguin reads what you actually shipped since yesterday and gives the update for you, so the team still hears it and nobody waits on you to unmute.",stack:["Electron","Node","Claude","ElevenLabs","BullMQ"],features:[{t:"Writes the update from real work",p:"Commits, pull requests and Claude Code prompts since the last standup are turned into a short spoken update, with the facts it used listed beside it."},{t:"Joins the call as “you (AI)”",p:"It enters Google Meet or Zoom under your name with an AI label, stays muted until it's your turn and says plainly that it's an assistant."},{t:"Answers only from facts",p:"Follow-up questions are answered from what Peguin prepared. If the answer isn't there, it says you'll follow up instead of guessing a date or a status."},{t:"Recaps you can trust",p:"After the call you get a recap: what was said, what you were asked, and what to follow up on, kept for 30 days on your Mac."}],flow:[{n:"Git · PRs · Claude Code",d:"what you shipped"},{n:"Node + BullMQ",d:"collects and schedules"},{n:"Claude",d:"writes the update"},{n:"ElevenLabs",d:"your update, spoken"},{n:"Meet / Zoom",d:"joins as you (AI)"}],cover:"/shots/penguin-web-1.jpg",clips:[{src:"/demos/penguin-web.mp4",label:"peguin.co",w:1280,h:800},{src:"/demos/penguin-app.mp4",label:"The Mac app",w:1280,h:800}],gallery:[{src:"/shots/penguin-web-1.jpg",alt:"Peguin website hero: Peguin gives your standup update when you can't be there"},{src:"/shots/penguin-app-1.jpg",alt:"Peguin app: today's update with the facts used for questions"},{src:"/shots/penguin-web-2.jpg",alt:"Peguin website: from yesterday's commits to a 40-second update"},{src:"/shots/penguin-app-5.jpg",alt:"Peguin in a live meeting answering a follow-up question"},{src:"/shots/penguin-web-5.jpg",alt:"Peguin website: it answers from facts, or says you'll follow up"},{src:"/shots/penguin-app-6.jpg",alt:"Peguin recaps: summary and follow-ups after the call"},{src:"/shots/penguin-web-3.jpg",alt:"Peguin website: send Peguin to standup, get on with your morning"},{src:"/shots/penguin-web-6.jpg",alt:"Peguin website: you're in the other meeting, your team still hears what you shipped"}]},{slug:"dopple",name:"Dopple",tagline:"A whole school, on one platform.",year:"2026",status:"v1",color:"#F2B705",tint:"#FDF3D2",summary:"A multi-tenant school platform. Every school gets its own address, its own data boundary and its own bank account for fees: live classes, timetables, exams, attendance and payments on shared infrastructure.",problem:"Schools run on WhatsApp groups, paper registers and fee receipts in a drawer. Dopple puts classes, records and fees in one place, while keeping each school's data strictly its own.",stack:["NestJS","Postgres RLS","React","Next.js","NATS"],features:[{t:"One school, one address",p:"Every school signs in at its own address. Students, teachers, parents and administrators each see only what's theirs."},{t:"A data boundary per tenant",p:"Row-level security in Postgres keeps each school's records apart on shared infrastructure, enforced by the database rather than by every query remembering to filter."},{t:"Fees straight to the school",p:"Each school has its own bank account for fees, so every naira is matched to the right student without chasing payment screenshots."},{t:"The school day, end to end",p:"Live classes with a whiteboard, timetables, attendance, exams that mark themselves, report cards, ID cards and bus tracking."}],flow:[{n:"school.dopple",d:"per-school address"},{n:"Next.js · React",d:"apps for each role"},{n:"NestJS API",d:"sets the tenant"},{n:"Postgres RLS",d:"one boundary per school"},{n:"NATS",d:"events between services"}],cover:"/shots/dopple-site-1.jpg",clips:[{src:"/demos/dopple-site.mp4",label:"Marketing site",w:1280,h:800},{src:"/demos/dopple-app.mp4",label:"School app",w:1280,h:800}],gallery:[{src:"/shots/dopple-site-1.jpg",alt:"Dopple website: your whole school, paid up"},{src:"/shots/dopple-app-1.jpg",alt:"Dopple school app home: today's classes"},{src:"/shots/dopple-site-2.jpg",alt:"Dopple website: running a school shouldn't feel like running six"},{src:"/shots/dopple-app-3.jpg",alt:"Dopple timetable editor for a class"},{src:"/shots/dopple-site-3.jpg",alt:"Dopple website: a classroom that never drops the lesson"},{src:"/shots/dopple-app-5.jpg",alt:"Dopple students list with search"},{src:"/shots/dopple-site-5.jpg",alt:"Dopple website: a school day on Dopple"},{src:"/shots/dopple-site-6.jpg",alt:"Dopple website: top 10 lessons this week"}]},{slug:"pennai",name:"Pennai",tagline:"Rentals with no agents and no fees.",year:"2026",status:"Live",site:"https://www.pennaihomes.com",color:"#2BB3A3",tint:"#DDF3EF",summary:"A rental platform for Nigeria with no agents and no fees. A bot pulls rentals from Telegram channels and forwarded WhatsApp flyers, a move-in cost check flags agent fees against Lagos tenancy law, and a 3D flood check models rain over real ground before you sign.",problem:"Renting in Lagos means agent fees, listings scattered across chat groups and finding out about flooding after you've moved in. Pennai gathers the listings, checks the costs and shows the flood risk up front.",stack:["Express","TypeORM","Next.js","Claude","MapLibre"],features:[{t:"Listings from where they already are",p:"A bot reads rental posts from Telegram channels and forwarded WhatsApp flyers and turns them into structured listings."},{t:"Move-in cost check",p:"The full move-in cost is broken down, and agent fees are flagged against Lagos tenancy law before you pay anything."},{t:"3D flood check",p:"Rain is modelled over the real ground around a home, so you can see where water collects before you sign."},{t:"No agents, no fees",p:"Renters deal with the listing directly. The platform doesn't take a cut."}],flow:[{n:"Telegram · WhatsApp",d:"rental posts and flyers"},{n:"Claude",d:"reads them into listings"},{n:"Express + TypeORM",d:"listings and cost checks"},{n:"Next.js",d:"search and listing pages"},{n:"MapLibre",d:"3D flood check"}],clips:[{src:"/demos/pennai-site.mp4",label:"pennaihomes.com",w:1280,h:800},{src:"/demos/pennai-flood.mp4",label:"3D flood check",w:1280,h:800}],gallery:[]}],je=e=>b.find(a=>a.slug===e),L=[{slug:"billing",n:"01",t:"Exactly-once billing",tags:["Billing","Idempotency","Scheduled jobs"],lede:"A scheduled charge should never run twice, even when a job retries across a boundary like midnight.",steps:[{k:"The problem",t:"Retries are normal. Double charges aren't.",p:"Billing jobs fail halfway, time out and get retried, sometimes after the clock has rolled into a new day. A naive retry charges the customer again."},{k:"The approach",t:"Key every charge to what it's for",p:"Each charge carries a key built from the account and the billing period it pays for, not from when the job happened to run. The ledger accepts a key once."},{k:"The edge",t:"Midnight, and other boundaries",p:"Because the key names the period, a retry that lands after midnight still maps to the same charge. A repeat run becomes a safe no-op instead of a second debit."},{k:"The result",t:"Safe to run again, any time",p:"Operators can re-run a failed batch without a spreadsheet of who was already charged. The job is correct by construction, not by care."}],rules:["Key by intent, not by time","Let the database enforce uniqueness","Make the second run boring"]},{slug:"lock",n:"02",t:"Five workers, one key",tags:["Redis","Distributed locks","Concurrency"],lede:"When several workers race for the same resource, only one should do the work.",steps:[{k:"The problem",t:"Concurrent requests, one resource",p:"Several workers can pick up the same card or the same account at the same moment. Without coordination they all do the work, and some of them fail or conflict."},{k:"The approach",t:"A short-lived lock in Redis",p:"The first worker takes a lock on the key with an expiry. The others see it's held, wait briefly and then reuse the winner's result instead of repeating the work."},{k:"The edge",t:"Locks that outlive their owner",p:"Every lock expires on its own, so a crashed worker can't block the key forever, and only the owner can release the lock it holds."},{k:"The result",t:"One piece of work, many happy callers",p:"Concurrent requests stop failing, the downstream system sees one call instead of five, and everyone gets the same answer."}],rules:["Always set an expiry","Release only what you own","Waiters reuse, they don't redo"]},{slug:"revoke",n:"03",t:"Bulk operations, safely",tags:["Ops tooling","Validation","Batching"],lede:"Operators often work from messy pasted lists. Good tooling makes the safe path the easy one.",steps:[{k:"The problem",t:"A spreadsheet, pasted into a box",p:"Bulk actions start as lists copied from spreadsheets and messages: stray spaces, duplicates, typos and IDs that don't belong."},{k:"The approach",t:"Clean, validate, then show your work",p:"Every entry is normalised and checked before anything runs. What doesn't belong is flagged with a reason, and the operator sees exactly what will change."},{k:"The edge",t:"Big lists and partial failure",p:"Work runs in small batches behind a confirmation step, so a failure stops a batch, not the whole list, and progress is visible as it goes."},{k:"The result",t:"Fast for operators, safe for customers",p:"The person running the action can move quickly without being the last line of defence."}],rules:["Validate everything up front","Confirm before you act","Fail one batch, not the run"]},{slug:"disputes",n:"04",t:"Deadline-aware queues",tags:["Queues","Internal tools","Prioritisation"],lede:"Some work has hard deadlines. The queue should make the most urgent item impossible to miss.",steps:[{k:"The problem",t:"Everything looks equally urgent",p:"Disputes and chargebacks arrive with deadlines set by the card networks. In a first-come list, the one due in two hours hides behind the one due next week."},{k:"The approach",t:"Sort by time left",p:"The queue is ordered by the time remaining before each deadline, so the most urgent item is always on top."},{k:"The edge",t:"Everything in one place",p:"Each item carries what's needed to act on it, so nobody has to open five tabs to respond."},{k:"The result",t:"Deadlines met by default",p:"The team works top to bottom and the deadlines take care of themselves."}],rules:["Sort by what's at stake","Bring the context to the work","Make urgency visible"]}],k=(e,a,t,s,o="",n="")=>`
  <g class="dg-node ${o}"><rect x="${e}" y="${a}" width="${t}" height="${n?58:44}" rx="10"/>
  <text x="${e+16}" y="${a+27}">${s}</text>${n?`<text class="dg-sub" x="${e+16}" y="${a+46}">${n}</text>`:""}</g>`,F=(e,a,t=0,s="dg-pkt",o=6)=>`<circle class="${s}" r="${o}"><animateMotion dur="${a}s" begin="${t}s" repeatCount="indefinite" path="${e}" keyPoints="0;1" keyTimes="0;1" calcMode="linear"/></circle>`;function Se(){return`
  <line class="dg-wire" x1="150" y1="200" x2="470" y2="200"/>
  <line class="dg-bound" x1="205" y1="70" x2="205" y2="330"/>
  <text class="dg-lab" x="213" y="86">00:00 · midnight</text>
  ${k(30,178,120,"scheduler")}
  ${k(250,171,150,"idempotency","dg-hi","acct · period")}
  ${k(470,178,130,"ledger","dg-ok")}
  ${F("M150 200 H470",3.2)}
  <circle class="dg-pkt dg-warn" r="6"><animateMotion dur="3.2s" begin="1.6s" repeatCount="indefinite" path="M150 200 H325 H325" keyPoints="0;1;1" keyTimes="0;.55;1" calcMode="linear"/>
    <animate attributeName="r" values="6;6;16;0" keyTimes="0;.55;.75;1" dur="3.2s" begin="1.6s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.55;.8;1" dur="3.2s" begin="1.6s" repeatCount="indefinite"/></circle>
  <text class="dg-lab dg-warn-t" x="250" y="150">retry after midnight → no-op</text>
  <text class="dg-lab dg-ok-t" x="470" y="262">charged exactly once</text>
  <g class="dg-tbl" transform="translate(250 280)">
    <rect width="350" height="70" rx="10"/>
    <text x="16" y="28">chg_acct42_2026-12</text><text class="dg-ok-t" x="250" y="28">settled</text>
    <text x="16" y="52" class="dg-dim">chg_acct42_2026-12</text><text class="dg-warn-t" x="250" y="52">skipped</text>
  </g>`}function Me(){const e=[50,115,180,245,310],a=e.map(t=>`M150 ${t+22} C 230 ${t+22}, 230 200, 300 200`);return`
  ${a.map((t,s)=>`<path class="dg-wire${s===2?" dg-wire-hi":""}" d="${t}"/>`).join("")}
  <line class="dg-wire dg-wire-hi" x1="440" y1="200" x2="490" y2="200"/>
  ${e.map((t,s)=>k(30,t,120,`worker-${s+1}`,s===2?"dg-hi":"dg-wait")).join("")}
  ${k(300,171,140,"redis lock","dg-lock","SET NX PX 5000")}
  ${k(490,178,120,"result","dg-ok")}
  ${F(`${a[2]} H600`,3.6)}
  ${[0,1,3,4].map(t=>`<circle class="dg-pkt dg-hold" r="5"><animateMotion dur="3.6s" repeatCount="indefinite" path="${a[t]}" keyPoints="0;.55;.55;0" keyTimes="0;.35;.8;1" calcMode="linear"/></circle>`).join("")}
  <text class="dg-lab" x="300" y="268">4 waiting · reuse the result</text>
  <text class="dg-lab dg-ok-t" x="490" y="160">one call downstream</text>`}function Te(){return`
  <g class="dg-tbl" transform="translate(30 40)">
    <rect width="300" height="320" rx="12"/>
    <text x="18" y="32" class="dg-dim">pasted list · 6 rows</text>
    ${[["card_4821","valid"],["card_48x1","flagged · bad id"],["card_5530","valid"],["card_5530","duplicate"],["card_6112","valid"],["card_7034","valid"]].map(([a,t],s)=>`<text x="18" y="${74+s*42}">${a}</text><text x="160" y="${74+s*42}" class="${t==="valid"?"dg-ok-t":"dg-warn-t"}">${t}</text>`).join("")}
    <rect class="dg-scan" x="8" y="52" width="284" height="32" rx="6"><animate attributeName="y" values="52;262;52" dur="4.8s" repeatCount="indefinite"/></rect>
  </g>
  <line class="dg-wire" x1="330" y1="200" x2="380" y2="200"/>
  ${k(380,80,220,"confirm · 4 of 6","dg-hi","2 flagged, not run")}
  ${[0,1,2].map(a=>`
    <g transform="translate(380 ${190+a*52})">
      <text class="dg-lab" x="0" y="0">batch ${a+1}</text>
      <rect class="dg-track" x="0" y="10" width="220" height="10" rx="5"/>
      <rect class="dg-fill" x="0" y="10" width="0" height="10" rx="5"><animate attributeName="width" values="0;220;220;0" keyTimes="0;.45;.9;1" dur="5s" begin="${a*1.1}s" repeatCount="indefinite"/></rect>
    </g>`).join("")}`}function Le(){return`
  <text class="dg-lab" x="30" y="52">disputes · sorted by time left</text>
  ${[["DSP-1042","2h left",.1,"dg-urgent"],["DSP-1038","1 day",.35,"dg-soon"],["DSP-1031","4 days",.62,""],["DSP-1027","9 days",.85,""],["DSP-1019","14 days",1,""]].map(([a,t,s,o],n)=>`
    <g transform="translate(30 ${76+n*60})" class="${o}">
      <rect class="dg-row" width="580" height="48" rx="10"/>
      <text x="16" y="30">${a}</text>
      <rect class="dg-track" x="130" y="19" width="340" height="10" rx="5"/>
      <rect class="dg-bar" x="130" y="19" width="${340*s}" height="10" rx="5"><animate attributeName="width" values="${340*s};${340*s*.55};${340*s}" dur="${6+n*2}s" repeatCount="indefinite"/></rect>
      <text class="dg-left" x="490" y="30">${t}</text>
      ${n===0?'<circle class="dg-alarm" cx="560" cy="24" r="5"><animate attributeName="r" values="5;9;5" dur="1.2s" repeatCount="indefinite"/></circle>':""}
    </g>`).join("")}`}const Ae={billing:Se,lock:Me,revoke:Te,disputes:Le},Ee={billing:"A scheduler sends a charge through an idempotency check to the ledger; a retry after midnight is stopped as a no-op.",lock:"Five workers race for one Redis lock; worker 3 wins and calls downstream once while the other four wait and reuse its result.",revoke:"A pasted list is scanned row by row; flagged rows are held back and the rest run in three batches after confirmation.",disputes:"A queue of disputes sorted by time left, with the one due in two hours on top."};function W(e){return`<svg class="dg" viewBox="0 0 640 400" role="img" aria-label="${Ee[e]}"><defs><pattern id="dg-grid-${e}" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" class="dg-gridpt"/></pattern></defs><rect width="640" height="400" fill="url(#dg-grid-${e})"/>${Ae[e]()}</svg>`}function Ce(e){return`<ol class="flow" style="--pc:${e.color}" aria-label="How ${e.name} fits together">
    ${e.flow.map((a,t)=>`<li class="flow-n" data-fade style="--i:${t}"><span class="flow-i">0${t+1}</span><b>${a.n}</b><small>${a.d}</small></li>`).join("")}
  </ol>`}const Pe=new Set(["penguin-app","penguin-web","dopple-app","dopple-site"]),Ie=e=>e.split("/").pop().replace(/\.\w+$/,"");function x(e,a=""){return`<div class="cover-art" style="--pc:${e.color};--pt:${e.tint}" aria-hidden="true">
    <div class="topo"></div>
    <span class="cover-name">${e.name}</span>
    ${a?`<span class="cover-lab">${a}</span>`:""}
  </div>`}function C(e,a,t=""){const s=Ie(e.src),o=Pe.has(s)?` poster="/shots/${s}-poster.jpg"`:"";return`<div class="media">
    ${x(a,"Demo coming soon")}
    <video ${t?`id="${t}" `:""}data-auto muted loop playsinline preload="metadata"${o} aria-label="${a.name} demo: ${e.label}">
      <source src="${e.src}" type="video/mp4"><source src="${e.src.replace(/\.mp4$/,".webm")}" type="video/webm">
    </video>
  </div>`}function T(e,a,t=""){return`<div class="bw ${t}"><div class="bw-bar"><i></i><i></i><i></i><span class="bw-url">${a}</span></div><div class="bw-body">${e}</div></div>`}const g=(e,a,t="",s=!1)=>`<img class="${t}" src="${e}" alt="${a.replace(/"/g,"&quot;")}" ${s?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;function v(e,a=56){const t=me[e];return`<span class="lg" style="--c:${t.c};--s:${a}px" title="${t.n}"><b>${t.m}</b><img src="/logos/${e}.png" alt="${t.n} logo" loading="lazy" onerror="this.remove()"></span>`}const I=(e,a="tag")=>`<span class="tags">${e.map(t=>`<span class="${a}">${r(t,"ic tag-ic")}${t}</span>`).join("")}</span>`;function De(e){const a=e.cover?g(e.cover,`${e.name}: ${e.tagline}`):x(e);return T(a,e.site?e.site.replace(/^https?:\/\/(www\.)?/,""):`${e.name.toLowerCase()} · demo`)}const Re=[...fe.map(([e,a])=>[e,a]),["decagon","Decagon"],["funaab","FUNAAB"],["anthropic","Anthropic Academy"],["scrumstudy","SCRUMstudy"]],qe=()=>`
<section class="hero">
  <div class="hero-bg" aria-hidden="true"><div class="hero-grid-lines"></div><div class="hero-glow"></div></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="lbl hero-k" data-fade="load"><i class="dot"></i>Senior backend engineer · Lagos, Nigeria</p>
      <h1 class="h-hero" data-split="load">I build payment systems that <em>settle</em> correctly.</h1>
      <p class="hero-p" data-fade="load">Card issuing, billing and settlement at Chipper Cash: the infrastructure behind card spending across Africa. If it has to be correct at three in the morning, it's my kind of problem.</p>
      <div class="hero-cta" data-fade="load">
        <a class="btn btn-ink magnetic" href="/work/">See my work ${h()}</a>
        <a class="btn btn-line magnetic" href="${S}" download>Download résumé ${r("download")}</a>
      </div>
    </div>
    <div class="hero-vis">
      <figure class="hero-photo" data-img="load">${g("/assets/portrait.jpg","Portrait of Mujeeb Adebowale","",!0)}</figure>
      <div class="badge-spin" aria-hidden="true" data-speed="-.25">
        <svg viewBox="0 0 120 120"><defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
        <text><textPath href="#circ">open to senior roles · lagos · remote · </textPath></text></svg>
        <span>${r("arrowUpRight")}</span>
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
        ${v("chipper",40)}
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
</section>`,Ne=()=>{const e=Re.map(([a,t])=>`<span class="mq-item">${v(a,40)}${t}</span><span class="mq-star" aria-hidden="true">✦</span>`).join("");return`<section class="mq" aria-label="Where I've worked and studied">
    <p class="lbl wrap">Where I've shipped and studied</p>
    <div class="mq-row"><div class="mq-track">${e}${e.replace(/<span class="mq-item">/g,'<span class="mq-item" aria-hidden="true">')}</div></div>
  </section>`},Be=()=>`
<section class="statement wrap">
  <p class="lbl" data-fade><span class="lbl-n">01</span> In short</p>
  <p class="st-text" data-scrub>For eight years I've built software in Lagos. Today I work on the systems behind card spending across Africa, where a retry at three in the morning has to be as safe as the first try. I care about money that balances, jobs that run exactly once and tools that make operators fast without making them nervous.</p>
  <div class="st-foot" data-fade>
    <a class="link-arrow" href="/about/">More about me ${h()}</a>
    <span class="st-sign">— Mujeeb</span>
  </div>
</section>`,Oe=()=>`
<section class="work-sec" id="work">
  <div class="wrap">${y("02 · Selected work","Products I <em>build</em> after hours.","Three products I design, build and run outside my day job. Each one has a page with demos, architecture and screens.")}</div>
  <div class="wrap stack-list" data-stack>
    ${b.map((e,a)=>`
    <article class="stk" style="--pc:${e.color};--pt:${e.tint}">
      <a class="stk-card" href="/work/${e.slug}/" data-cursor="View">
        <div class="stk-copy">
          <p class="stk-n mono">0${a+1} — ${e.year} · ${e.status}</p>
          <h3 class="stk-name">${e.name}</h3>
          <p class="stk-tag">${e.tagline}</p>
          <p class="stk-p">${e.summary}</p>
          ${I(e.stack)}
          <span class="link-arrow">Read the case study ${h()}</span>
        </div>
        <div class="stk-vis">
          ${De(e)}
          ${e.gallery[1]?`<div class="stk-float">${g(e.gallery[1].src,e.gallery[1].alt)}</div>`:""}
        </div>
      </a>
    </article>`).join("")}
  </div>
  <div class="wrap center-cta" data-fade><a class="btn btn-line magnetic" href="/work/">All work ${h()}</a></div>
</section>`,Fe=()=>`
<section class="dark sys-sec">
  <div class="wrap">
    ${y("03 · How I build","Backend work you can <em>see.</em>","Backend work is invisible when it's done right. Here are four problems I solve again and again, drawn as the systems they run on.","sh-dark")}
    <div class="sys-grid">
      ${L.map(e=>`
      <a class="sys-card" href="/systems/#${e.slug}" data-fade data-cursor="Read">
        <div class="sys-dg">${W(e.slug)}</div>
        <div class="sys-meta">
          <span class="mono sys-n">${e.n}</span>
          <div><h3>${e.t}</h3><p>${e.lede}</p></div>
          <span class="sys-go">${r("arrowUpRight")}</span>
        </div>
      </a>`).join("")}
    </div>
  </div>
</section>`,We=()=>`
<section class="xp-sec wrap" id="experience">
  ${y("04 · Experience","Eight years, <em>four teams.</em>","From full-stack product work to leading a fintech team, and now card issuing and payments infrastructure.")}
  <ol class="xp-list">
    ${O.map((e,a)=>`
    <li class="xp-row" data-fade>
      <span class="xp-i mono">0${a+1}</span>
      ${v(e.logo,64)}
      <div class="xp-who"><h3>${e.co}</h3><p>${e.role}</p></div>
      <ul class="xp-what">${e.body.map(t=>`<li>${t.replace(/(\d+%[^,]*)/,"<b>$1</b>")}</li>`).join("")}</ul>
      <div class="xp-when mono">${a===0?'<span class="now"><i class="dot"></i>Now</span>':""}${e.sub}<small>${e.area}</small></div>
    </li>`).join("")}
  </ol>
  <div class="center-cta" data-fade><a class="link-arrow" href="/about/#journey">The full story ${h()}</a></div>
</section>`,He=()=>`
<section class="nums">
  <div class="wrap nums-in">
    <p class="nums-big" data-split>Correct matters more than <em>clever.</em></p>
    <div class="nums-grid">
      <div data-fade>${r("retry","ic nums-ic")}<b>Safe to retry</b><p>Every payment path assumes it will run twice.</p></div>
      <div data-fade>${r("test","ic nums-ic")}<b>Tests first</b><p>I led TDD adoption that cut bugs by 30%.</p></div>
      <div data-fade>${r("shield","ic nums-ic")}<b>Boundaries in the database</b><p>Rules the data enforces can't be forgotten by code.</p></div>
      <div data-fade>${r("tool","ic nums-ic")}<b>Tools for operators</b><p>The safe path should also be the fast one.</p></div>
    </div>
  </div>
</section>`,Ue=[["Languages",["TypeScript","Go","Python"]],["Services",["Node.js","NestJS","GraphQL","Express","NATS"]],["Data",["PostgreSQL","Redis","MongoDB","Supabase","pgvector"]],["Frontend",["React","Next.js"]],["Infrastructure",["Docker","AWS","Cloudflare"]],["AI",["Claude","LangChain"]]],_e=()=>`
<section class="stack-sec wrap">
  ${y("05 · Stack","What I'm <em>built from.</em>","TypeScript and Go on Node and NestJS. Postgres for anything that has to balance, Redis for locks and idempotency, and LLM apps with embeddings, pgvector and function calling.")}
  <div class="stack-grid">
    ${Ue.map(([e,a])=>`
    <div class="stack-grp" data-fade>
      <p class="lbl">${e}</p>
      <div class="stack-icons">${a.map(t=>`<span class="stack-i">${r(t,"ic stack-ic")}<span>${t}</span></span>`).join("")}</div>
    </div>`).join("")}
    <div class="stack-grp stack-domain" data-fade>
      <p class="lbl lbl-light">Domain</p>
      <div class="stack-icons">${[["card","Card issuing"],["refund","Chargebacks"],["transfer","Settlement"],["clock","Billing jobs"],["lock","Idempotency"],["test","TDD"]].map(([e,a])=>`<span class="stack-i">${r(e,"ic stack-ic")}<span>${a}</span></span>`).join("")}</div>
    </div>
  </div>
</section>`,Ge=()=>`
<section class="hs dark" data-hscroll>
  <div class="hs-head wrap"><p class="lbl lbl-light"><span class="lbl-n">06</span> From the workbench</p><p class="hs-hint mono">scroll →</p></div>
  <div class="hs-track">
    <div class="hs-intro"><h2 class="h-l">Screens from things <em>I've shipped.</em></h2><p>Real frames from the Peguin and Dopple demos. Click any one to see it large.</p></div>
    ${b.flatMap(a=>a.gallery.slice(0,4).map(t=>({...t,p:a}))).map(a=>`<button class="hs-item" type="button" data-lightbox="${a.src}" data-alt="${a.alt.replace(/"/g,"&quot;")}" data-cursor="Open" style="--pc:${a.p.color}">
      ${g(a.src,a.alt)}<span class="hs-cap"><b>${a.p.name}</b>${a.alt.replace(/^[^:]+:\s*/,"")}</span></button>`).join("")}
    <a class="hs-end" href="/work/" data-cursor="View">${x(b[2])}<span>See all work ${h()}</span></a>
  </div>
</section>`,Ve=()=>`
<section class="cred-sec wrap">
  ${y("07 · On record","Studied, trained, <em>certified.</em>","A degree in mathematics with a focus on statistics, a software engineering diploma, a published paper and a few certificates I keep on file.")}
  <div class="cred-grid">
    <a class="cred cred-doc" href="/about/#credentials" data-fade data-tilt data-cursor="View">
      <div class="cred-img">${g("/certs/funaab-degree.jpg","Degree certificate from the Federal University of Agriculture, Abeokuta")}</div>
      <div class="cred-t">${v("funaab",40)}<div><b>BSc, Mathematical Science</b><small>FUNAAB · 2014–2019</small></div></div>
    </a>
    <a class="cred cred-doc" href="/about/#credentials" data-fade data-tilt data-cursor="View">
      <div class="cred-img">${g("/certs/scrum-sfc.jpg","Scrum Fundamentals Certified certificate from SCRUMstudy")}</div>
      <div class="cred-t">${v("scrumstudy",40)}<div><b>Scrum Fundamentals Certified</b><small>SCRUMstudy · 2021</small></div></div>
    </a>
    <div class="cred-list">
      ${[["decagon","Diploma, Software Engineering","Decagon Institute · 2019–2020"],["anthropic","Claude Code in Action · 101","Anthropic Skilljar"],["paper","Life expectancy in Nigeria","Published paper · 2018"],["nysc","National Youth Service Corps","Kusala, Kano · 2019–2020"]].map(([e,a,t])=>`
      <a class="cred-row" href="/about/#credentials" data-fade>${v(e,48)}<div><b>${a}</b><small>${t}</small></div>${r("arrowUpRight")}</a>`).join("")}
    </div>
  </div>
</section>`,ze=()=>qe()+Ne()+Be()+Oe()+Fe()+We()+He()+_e()+Ge()+Ve(),Je=[["2014","funaab","Mathematics in Abeokuta","Started a BSc in Mathematical Science at the Federal University of Agriculture, Abeokuta, with statistics as the focus."],["2018","paper","A published paper","A multivariate regression study of how income, healthcare access and education affect life expectancy in Nigeria."],["2018","tpp","First engineering job","Joined The People Practice in Lagos as a full-stack engineer, shipping application modules and internal tools."],["2019","decagon","Decagon, cohort SQ009","A software engineering diploma through Decagon's Software Engineering and Leadership Training Program."],["2019","nysc","Service year in Kano","Volunteered on skills, public health and education programmes in Kusala, Kano, during national service."],["2021","casha","Into fintech","Backend engineer at Casha, building services on Node.js, NestJS and MongoDB, tested end to end."],["2023","maxng","Leading a team","Senior Software Engineer III at Maxng. Led a fintech build and drove TDD adoption: 30% fewer bugs."],["2025","chipper","Card issuing at Chipper Cash","The services that authorise card transactions, move money to and from processors and keep settlement accurate."]],Ye=()=>`
<section class="ab-hero wrap">
  <div class="ab-hero-copy">
    <p class="lbl" data-fade="load"><span class="lbl-n">About</span> Senior backend engineer · Lagos</p>
    <h1 class="h-xl" data-split="load">Hi, I'm Mujeeb. I make money move <em>correctly.</em></h1>
  </div>
  <div class="ab-hero-grid">
    <figure class="ab-photo" data-img="load">${g("/assets/portrait.jpg","Portrait of Mujeeb Adebowale","",!0)}</figure>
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
        <a class="btn btn-ink magnetic" href="/contact/">Get in touch ${h()}</a>
        <a class="btn btn-line magnetic" href="${S}" download>Résumé ${r("download")}</a>
      </div>
    </div>
  </div>
</section>`,Ke=()=>`
<section class="jr dark" id="journey">
  <div class="wrap">
    ${y("01 · Journey","From statistics to <em>settlement.</em>","Twelve years, three cities and a lot of retries.","sh-dark")}
    <ol class="jr-list">
      <i class="jr-line" aria-hidden="true"><i data-draw></i></i>
      ${Je.map(([e,a,t,s])=>`
      <li class="jr-item" data-fade>
        <span class="jr-year">${e}</span>
        <span class="jr-dot" aria-hidden="true"></span>
        <div class="jr-card">${v(a,52)}<div><h3>${t}</h3><p>${s}</p></div></div>
      </li>`).join("")}
    </ol>
  </div>
</section>`,Qe=()=>`
<section class="roles wrap">
  ${y("02 · Experience","What I did, <em>where.</em>")}
  <div class="roles-grid">
    ${O.map((e,a)=>`
    <article class="role" data-fade data-tilt>
      <header>${v(e.logo,56)}<div><h3>${e.co}</h3><p class="mono">${e.sub}</p></div>${a===0?'<span class="now"><i class="dot"></i>Now</span>':""}</header>
      <p class="role-t">${e.role}</p>
      <p class="role-a">${e.area} · ${e.k}</p>
      <ul>${e.body.map(t=>`<li>${r("check","ic role-ic")}${t}</li>`).join("")}</ul>
    </article>`).join("")}
  </div>
</section>`,Xe=()=>`
<section class="creds-full" id="credentials">
  <div class="wrap">
    ${y("03 · On record","Education &amp; <em>credentials.</em>","Each record with what it is, where it's from and, where I have one on file, a copy of the certificate.")}
    ${be.map((e,a)=>`
    <article class="rec${a%2?" rec-flip":""}" style="--rc:${e.poster.bg};--ra:${e.poster.accent}">
      <div class="rec-vis" data-fade>
        ${e.doc?`<button class="rec-doc" type="button" data-lightbox="${e.doc.src}" data-alt="${e.doc.alt.replace(/"/g,"&quot;")}" data-cursor="Zoom">${g(e.doc.src,e.doc.alt)}</button>`:`<div class="rec-poster"><span class="rec-big">${e.poster.big}</span>${v(e.logo,72)}<span class="rec-motif rec-${e.poster.motif}" aria-hidden="true"></span></div>`}
      </div>
      <div class="rec-copy">
        <p class="lbl" data-fade>${e.k}</p>
        <h3 class="h-m" data-split>${e.t}</h3>
        <p class="rec-org" data-fade>${e.org}</p>
        <dl class="rec-meta" data-fade>${e.meta.map(([t,s])=>`<div><dt>${t}</dt><dd>${s}</dd></div>`).join("")}</dl>
        ${e.text.map(t=>`<p class="rec-text" data-fade>${t}</p>`).join("")}
        <ul class="rec-list" data-fade>${e.list.map(([t,s])=>`<li><b>${t}</b><span>${s}</span></li>`).join("")}</ul>
        ${e.doc?`<p class="rec-note" data-fade>${e.doc.note}</p>`:""}
      </div>
    </article>`).join("")}
  </div>
</section>`,Ze=()=>`
<section class="outside wrap">
  <div class="out-card" data-fade>
    <p class="lbl lbl-light">After hours</p>
    <h2 class="h-l" data-split>I also build <em>products.</em></h2>
    <p>Peguin gives your standup update for you. Dopple runs a whole school. Pennai finds a rental in Lagos without an agent.</p>
    <a class="btn btn-saffron magnetic" href="/work/">See the work ${h()}</a>
  </div>
</section>`,ea=()=>Ye()+Ke()+Qe()+Xe()+Ze(),aa=()=>`
<section class="pg-hero wrap">
  <p class="lbl" data-fade="load"><span class="lbl-n">Work</span> ${b.length} products · 2026</p>
  <h1 class="h-giant" data-split="load">Selected <em>work.</em></h1>
  <p class="pg-lede" data-fade="load">Products I design, build and run after hours, on the same principles as my day job: data boundaries the database enforces, jobs that are safe to retry and interfaces that tell the truth.</p>
</section>`,ta=()=>`
<section class="wk-index wrap" aria-label="Projects">
  ${b.map((e,a)=>`
  <a class="wk-row" href="/work/${e.slug}/" ${e.cover?`data-preview="${e.cover}"`:""} data-cursor="View" style="--pc:${e.color}">
    <span class="wk-n mono">0${a+1}</span>
    <span class="wk-name">${e.name}</span>
    <span class="wk-tag">${e.tagline}</span>
    <span class="wk-meta mono">${e.year} · ${e.status}</span>
    <span class="wk-go">${r("arrowUpRight")}</span>
  </a>`).join("")}
</section>`,sa=()=>`
<section class="wk-cards wrap">
  ${b.map((e,a)=>`
  <article class="wk-card${a%2?" wk-flip":""}" style="--pc:${e.color};--pt:${e.tint}">
    <a class="wk-media" href="/work/${e.slug}/" data-img data-cursor="View" aria-label="${e.name} case study">
      ${e.clips[0]?C(e.clips[0],e):x(e)}
    </a>
    <div class="wk-copy">
      <p class="mono wk-y" data-fade>0${a+1} — ${e.year} · ${e.status}</p>
      <h2 class="h-l" data-split>${e.name}</h2>
      <p class="wk-tl" data-fade>${e.tagline}</p>
      <p data-fade>${e.summary}</p>
      <div data-fade>${I(e.stack)}</div>
      <div class="wk-links" data-fade>
        <a class="link-arrow" href="/work/${e.slug}/">Case study ${h()}</a>
        ${e.site?`<a class="link-arrow" href="${e.site}" target="_blank" rel="noopener">${e.site.replace(/^https?:\/\/(www\.)?/,"")} ${h("arrowUpRight")}</a>`:""}
      </div>
    </div>
  </article>`).join("")}
</section>`,oa=()=>`
<section class="dark wk-day">
  <div class="wrap">
    ${y("By day","The systems I build <em>at work.</em>","Payments work rarely has screenshots. So I drew it: four case studies from card issuing and billing.","sh-dark")}
    <div class="wk-sys">
      ${L.map(e=>`<a class="wk-sys-i" href="/systems/#${e.slug}" data-fade><span class="mono">${e.n}</span><b>${e.t}</b><small>${e.tags.join(" · ")}</small>${r("arrowUpRight")}</a>`).join("")}
    </div>
  </div>
</section>`,na=()=>aa()+ta()+sa()+oa(),D=()=>`
<section class="nf wrap">
  <p class="lbl" data-fade="load">Error 404</p>
  <h1 class="h-giant" data-split="load">This page didn't <em>settle.</em></h1>
  <p class="pg-lede" data-fade="load">It doesn't exist, or it moved. Retrying is safe, but here's a better route.</p>
  <div class="hero-cta" data-fade="load"><a class="btn btn-ink magnetic" href="/">Back home ${h()}</a><a class="btn btn-line magnetic" href="/work/">See the work</a></div>
</section>`;function ia(e){const a=je(e);if(!a)return D();const t=b.indexOf(a),s=b[(t+1)%b.length],o=a.site?.replace(/^https?:\/\/(www\.)?/,""),[n,c]=a.clips,d=a.features.map((l,w)=>({...l,shot:a.gallery[w*2+1]??a.gallery[w]}));return`
<div class="pj" style="--pc:${a.color};--pt:${a.tint}">
<section class="pj-hero wrap">
  <a class="back mono" href="/work/" data-fade="load">${r("arrowLeft")} All work</a>
  <p class="lbl" data-fade="load"><span class="lbl-n">0${t+1}</span> ${a.year} · ${a.status}</p>
  <h1 class="h-giant pj-name" data-split="load">${a.name}</h1>
  <div class="pj-intro">
    <p class="pj-tl" data-fade="load">${a.tagline}</p>
    <dl class="pj-meta" data-fade="load">
      <div><dt>Year</dt><dd>${a.year}</dd></div>
      <div><dt>Status</dt><dd><i class="dot"></i>${a.status}</dd></div>
      <div><dt>Built with</dt><dd>${a.stack.join(", ")}</dd></div>
      ${a.site?`<div><dt>Live</dt><dd><a href="${a.site}" target="_blank" rel="noopener">${o} ${r("arrowUpRight")}</a></dd></div>`:""}
    </dl>
  </div>
</section>

<section class="pj-show wrap">
  <div class="pj-frame" data-grow>
    ${n?T(C(n,a,"pjVideo"),o??n.label):T(x(a),a.name)}
  </div>
  ${a.clips.length>1?`<div class="clip-tabs" data-clip-tabs="pjVideo" data-fade>${a.clips.map((l,w)=>`<button type="button" aria-pressed="${w===0}" data-src="${l.src}" data-label="${l.label}">${r("play")}${l.label}</button>`).join("")}</div>`:""}
</section>

<section class="pj-over wrap">
  <div class="pj-col">
    <p class="lbl" data-fade>The problem</p>
    <p class="pj-big" data-scrub>${a.problem}</p>
  </div>
  <div class="pj-col">
    <p class="lbl" data-fade>What it is</p>
    <p class="pj-p" data-fade>${a.summary}</p>
    <div data-fade>${I(a.stack)}</div>
  </div>
</section>

<section class="pj-feats">
  <div class="wrap">
    <p class="lbl" data-fade><span class="lbl-n">Features</span> What it does</p>
    ${d.map((l,w)=>`
    <article class="feat${w%2?" feat-flip":""}">
      <div class="feat-vis" data-img>
        ${l.shot?`<button type="button" class="feat-shot" data-lightbox="${l.shot.src}" data-alt="${l.shot.alt.replace(/"/g,"&quot;")}" data-cursor="Zoom">${g(l.shot.src,l.shot.alt)}</button>`:x(a,l.t)}
      </div>
      <div class="feat-copy">
        <span class="feat-n mono" data-fade>0${w+1}</span>
        <h2 class="h-m" data-split>${l.t}</h2>
        <p data-fade>${l.p}</p>
      </div>
    </article>`).join("")}
  </div>
</section>

<section class="pj-arch dark">
  <div class="wrap">
    <p class="lbl lbl-light" data-fade><span class="lbl-n">Architecture</span> How it fits together</p>
    <h2 class="h-l" data-split>From input to <em>outcome.</em></h2>
    ${Ce(a)}
  </div>
</section>

${c?`
<section class="pj-second wrap">
  <div class="pj-second-copy"><p class="lbl" data-fade>Also in the demo</p><h2 class="h-l" data-split>${c.label}</h2></div>
  <div data-fade data-tilt>${T(C(c,a),c.label)}</div>
</section>`:""}

${a.gallery.length?`
<section class="pj-gal wrap">
  <p class="lbl" data-fade><span class="lbl-n">Screens</span> ${a.gallery.length} frames from the demos</p>
  <div class="gal">
    ${a.gallery.map(l=>`<button type="button" class="gal-i" data-lightbox="${l.src}" data-alt="${l.alt.replace(/"/g,"&quot;")}" data-fade data-cursor="Zoom">${g(l.src,l.alt)}</button>`).join("")}
  </div>
</section>`:""}

<section class="pj-next" style="--nc:${s.color}">
  <a class="wrap pj-next-in" href="/work/${s.slug}/" data-cursor="Next">
    <span class="lbl">Next project</span>
    <span class="pj-next-name">${s.name} ${h()}</span>
    <span class="pj-next-tl">${s.tagline}</span>
  </a>
</section>
</div>`}const ra=()=>`
<section class="pg-hero wrap">
  <p class="lbl" data-fade="load"><span class="lbl-n">Systems</span> Four case studies from payments</p>
  <h1 class="h-giant" data-split="load">How I <em>build.</em></h1>
  <p class="pg-lede" data-fade="load">Backend work is invisible when it's done right: the charge that didn't run twice, the request that didn't fail, the deadline that wasn't missed. These are the patterns behind that, drawn as the systems they run on.</p>
  <nav class="sys-toc" aria-label="Case studies" data-fade="load">
    ${L.map(e=>`<a href="#${e.slug}"><span class="mono">${e.n}</span>${e.t}</a>`).join("")}
  </nav>
</section>`,la=(e,a)=>`
<section class="study${a%2?"":" dark"}" id="${e.slug}">
  <div class="wrap study-in">
    <div class="study-vis">
      <div class="study-sticky">
        <p class="study-n" aria-hidden="true">${e.n}</p>
        <div class="study-dg" data-fade>${W(e.slug)}</div>
        <p class="study-cap mono">${e.tags.join(" · ")}</p>
      </div>
    </div>
    <div class="study-copy">
      <p class="lbl${a%2?"":" lbl-light"}" data-fade>Case ${e.n}</p>
      <h2 class="h-l" data-split>${e.t}</h2>
      <p class="study-lede" data-fade>${e.lede}</p>
      <ol class="steps">
        ${e.steps.map(t=>`<li class="step" data-fade><span class="step-k mono">${t.k}</span><h3>${t.t}</h3><p>${t.p}</p></li>`).join("")}
      </ol>
      <div class="rules" data-fade>
        <p class="lbl${a%2?"":" lbl-light"}">Rules I keep</p>
        <ul>${e.rules.map(t=>`<li>${t}</li>`).join("")}</ul>
      </div>
    </div>
  </div>
</section>`,ca=()=>`
<section class="sys-cta wrap">
  <h2 class="h-l" data-split>Have a system that has to be <em>right?</em></h2>
  <div data-fade><a class="btn btn-ink magnetic" href="/contact/">Let's talk ${h()}</a></div>
</section>`,da=()=>ra()+L.map(la).join("")+ca(),pa=()=>`
<section class="ct-hero wrap">
  <div>
    <p class="lbl" data-fade="load"><span class="lbl-n">Contact</span><i class="dot"></i> Open to senior backend roles</p>
    <h1 class="h-giant" data-split="load">Let's <em>talk.</em></h1>
    <p class="pg-lede" data-fade="load">Send me the role and the hardest problem on your team. If it involves money moving correctly at scale, I'm interested.</p>
  </div>
  <figure class="ct-photo" data-img="load">${g("/assets/portrait.jpg","Portrait of Mujeeb Adebowale","",!0)}
    <figcaption class="ct-time"><b data-clock>--:--</b><span>in Lagos right now</span></figcaption>
  </figure>
</section>`,ha=()=>`
<section class="ct-grid wrap">
  <button class="ch ch-main copy" type="button" data-copy="${u.email}" data-fade data-cursor="Copy">
    <span class="ch-ic">${r("mail")}</span>
    <span class="lbl">Email · click to copy</span>
    <span class="ch-v">${u.email}</span>
    <span class="copy-ok">Copied to clipboard</span>
  </button>
  <a class="ch" href="${P}" target="_blank" rel="noopener" data-fade><span class="ch-ic">${r("WhatsApp")}</span><span class="lbl">WhatsApp</span><span class="ch-v">Message me</span>${r("arrowUpRight","ic ch-go")}</a>
  <a class="ch" href="${u.linkedin}" target="_blank" rel="noopener" data-fade><span class="ch-ic">${r("linkedin")}</span><span class="lbl">LinkedIn</span><span class="ch-v">Connect</span>${r("arrowUpRight","ic ch-go")}</a>
  <a class="ch" href="${u.github}" target="_blank" rel="noopener" data-fade><span class="ch-ic">${r("GitHub")}</span><span class="lbl">GitHub</span><span class="ch-v">kaydayo</span>${r("arrowUpRight","ic ch-go")}</a>
</section>`,ua=()=>`
<section class="ct-cv dark">
  <div class="wrap ct-cv-in">
    <div class="ct-cv-copy">
      <p class="lbl lbl-light" data-fade>Résumé</p>
      <h2 class="h-l" data-split>Everything, on <em>one page.</em></h2>
      <p data-fade>Experience, skills, projects, education and certifications. A PDF, 82 KB.</p>
      <div class="hero-cta" data-fade>
        <a class="btn btn-saffron magnetic" href="${S}" download>Download PDF ${r("download")}</a>
        <a class="btn btn-ghost magnetic" href="${S}" target="_blank" rel="noopener">Open in a tab ${h("arrowUpRight")}</a>
      </div>
    </div>
    <button class="ct-cv-page" type="button" data-lightbox="/assets/resume-preview.jpg" data-alt="Preview of Mujeeb Adebowale's one-page résumé" data-tilt data-cursor="Zoom" data-fade>
      ${g("/assets/resume-preview.jpg","Preview of Mujeeb Adebowale's one-page résumé")}
    </button>
  </div>
</section>`,ga=()=>`
<section class="ct-look wrap">
  <div><p class="lbl" data-fade>What I'm looking for</p><h2 class="h-l" data-split>Hard problems, <em>real stakes.</em></h2></div>
  <ul class="look">
    ${[["card","Payments & card issuing","Authorisation, settlement, disputes, ledgers: systems where money has to balance."],["retry","Reliability at scale","Idempotency, distributed locks, safe retries and scheduled jobs that run exactly once."],["tool","Internal tools","Operator tooling that makes the safe path the fast one."],["sparkle","Applied AI","LLM features built on embeddings, pgvector and function calling, held to the same standard."]].map(([e,a,t])=>`<li data-fade>${r(e,"ic look-ic")}<div><b>${a}</b><p>${t}</p></div></li>`).join("")}
  </ul>
</section>`,ma=()=>pa()+ha()+ua()+ga();i.registerPlugin($);const p=(e,a=document)=>[...a.querySelectorAll(e)],j="expo.out";let M=null;function H(e){const a=[],t=s=>{for(const o of[...s.childNodes])if(o.nodeType===Node.TEXT_NODE){const n=document.createDocumentFragment();for(const c of o.textContent.split(/(\s+)/)){if(!c)continue;if(/^\s+$/.test(c)){n.append(" ");continue}const d=document.createElement("span"),l=document.createElement("span");d.className="wm",l.className="w",l.textContent=c,d.append(l),n.append(d),a.push(l)}o.replaceWith(n)}else o.nodeType===Node.ELEMENT_NODE&&!["BR","IMG","SVG"].includes(o.tagName.toUpperCase())&&t(o)};return t(e),a}function B(){const e=document.querySelector(".pt"),a=e.querySelector(".pt-panel"),t=e.querySelector(".pt-count"),s=!sessionStorage.getItem("seen");sessionStorage.setItem("seen","1");const o=()=>i.to(a,{yPercent:-100,duration:1,ease:"expo.inOut",onComplete:()=>e.classList.add("done")});if(m)return e.classList.add("done"),Promise.resolve();let n;if(s){e.classList.add("first");const c={v:0};n=new Promise(d=>{i.to(c,{v:100,duration:1.4,ease:"power2.inOut",onUpdate:()=>t.textContent=String(Math.round(c.v)).padStart(3,"0"),onComplete:()=>d()})}),n=Promise.all([n,document.fonts?.ready]).then(()=>{})}else n=(document.fonts?.ready??Promise.resolve()).then(()=>{});return document.addEventListener("click",c=>{const d=c.target.closest?.("a");if(!d||c.defaultPrevented||c.metaKey||c.ctrlKey||c.shiftKey||d.target==="_blank"||d.hasAttribute("download"))return;const l=new URL(d.href,location.href);l.origin===location.origin&&(l.pathname===location.pathname&&l.hash||/\.(pdf|jpg|png|mp4)$/i.test(l.pathname)||(c.preventDefault(),e.classList.remove("done","first"),i.fromTo(a,{yPercent:100},{yPercent:0,duration:.7,ease:"expo.inOut",onComplete:()=>{location.href=l.href}})))}),addEventListener("pageshow",c=>{c.persisted&&(i.set(a,{yPercent:-100}),e.classList.add("done"))}),n.then(()=>{o()})}function fa(){m||(M=new ve({lerp:.09,smoothWheel:!0}),M.on("scroll",$.update),i.ticker.add(e=>M.raf(e*1e3)),i.ticker.lagSmoothing(0),document.addEventListener("click",e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;const t=a.getAttribute("href").slice(1),s=t?document.getElementById(t):null;s&&(e.preventDefault(),M.scrollTo(s,{offset:-80,duration:1.4}))}))}function ba(){const e=document.querySelector(".hd"),a=document.querySelector(".progress i");let t=0;const s=()=>{const o=scrollY,n=document.documentElement.scrollHeight-innerHeight;e.classList.toggle("scrolled",o>40),e.classList.toggle("hide",o>300&&o>t&&!document.body.classList.contains("menu-open")),t=o,a.style.transform=`scaleX(${n>0?o/n:0})`};addEventListener("scroll",s,{passive:!0}),s()}function va(e){for(const s of p("[data-split]")){const o=H(s),n={yPercent:110,rotate:4,duration:1.2,ease:j,stagger:.035};s.dataset.split==="load"?e.from(o,n,.05):i.from(o,{...n,scrollTrigger:{trigger:s,start:"top 88%"}})}const a=p("[data-fade]"),t=a.filter(s=>s.dataset.fade==="load");t.length&&e.from(t,{y:36,opacity:0,duration:1.1,ease:j,stagger:.08},.35),i.set(a.filter(s=>s.dataset.fade!=="load"),{y:40,opacity:0}),$.batch(a.filter(s=>s.dataset.fade!=="load"),{start:"top 92%",once:!0,onEnter:s=>i.to(s,{y:0,opacity:1,duration:1.1,ease:j,stagger:.08,overwrite:!0})});for(const s of p("[data-img]")){const o=s.querySelector("img, video"),n=i.timeline(s.dataset.img==="load"?{}:{scrollTrigger:{trigger:s,start:"top 90%"}});n.fromTo(s,{clipPath:"inset(100% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:1.4,ease:"expo.inOut"}),o&&n.from(o,{scale:1.35,duration:2,ease:j},.1),s.dataset.img==="load"&&e.add(n,.2)}for(const s of p("[data-count]")){const o=parseFloat(s.dataset.count),n={v:0};i.to(n,{v:o,duration:2,ease:"power3.out",scrollTrigger:{trigger:s,start:"top 92%"},onUpdate:()=>s.textContent=String(Math.round(n.v))})}}function ya(){for(const t of p("[data-speed]")){const s=parseFloat(t.dataset.speed);i.to(t,{yPercent:-100*s,ease:"none",scrollTrigger:{trigger:t.closest("section")??t,start:"top bottom",end:"bottom top",scrub:!0}})}for(const t of p("[data-scrub]")){const s=H(t);i.fromTo(s,{opacity:.14},{opacity:1,stagger:.05,ease:"none",scrollTrigger:{trigger:t,start:"top 80%",end:"bottom 45%",scrub:!0}})}for(const t of p("[data-hscroll]")){const s=t.querySelector(".hs-track"),o=()=>s.scrollWidth-innerWidth+80;i.to(s,{x:()=>-o(),ease:"none",scrollTrigger:{trigger:t,start:"top top",end:()=>`+=${o()}`,pin:!0,scrub:1,invalidateOnRefresh:!0,anticipatePin:1}})}for(const t of p("[data-stack]")){const s=p(".stk",t);s.forEach((o,n)=>{n!==s.length-1&&i.to(o.firstElementChild,{scale:.92,opacity:.45,ease:"none",scrollTrigger:{trigger:s[n+1],start:"top bottom",end:"top 18%",scrub:!0}})})}for(const t of p("[data-grow]"))i.fromTo(t,{scale:.86,borderRadius:32},{scale:1,borderRadius:16,ease:"none",scrollTrigger:{trigger:t,start:"top bottom",end:"top 20%",scrub:!0}});for(const t of p("[data-draw]"))i.fromTo(t,{scaleY:0},{scaleY:1,ease:"none",transformOrigin:"top",scrollTrigger:{trigger:t.parentElement,start:"top 70%",end:"bottom 70%",scrub:!0}});const e=p(".mq-track");if(e.length){const t=i.quickTo(e,"skewX",{duration:.5,ease:"power3"});let s=null;$.create({onUpdate:o=>{t(i.utils.clamp(-8,8,o.getVelocity()/-300)),s?.kill(),s=i.delayedCall(.12,()=>t(0))}})}const a=p(".ft-giant span");a.length&&i.from(a,{yPercent:100,stagger:.03,duration:1.2,ease:j,scrollTrigger:{trigger:".ft-giant",start:"top 98%"}})}function wa(e){if(fa(),ba(),m){for(const t of p("svg.dg"))t.pauseAnimations?.();B();return}const a=i.timeline({paused:!0});va(a),ya(),B().then(()=>{a.play(),$.refresh()});for(const t of p("img"))t.complete||t.addEventListener("load",()=>$.refresh(),{once:!0});addEventListener("load",()=>$.refresh())}const f=(e,a=document)=>[...a.querySelectorAll(e)],A=!ye&&matchMedia("(pointer: fine)").matches;function $a(){const e=document.querySelector(".cursor"),a=e.querySelector(".cursor-label");if(!A||m){e.remove();return}document.documentElement.classList.add("has-cursor");const t=i.quickTo(e,"x",{duration:.35,ease:"power3"}),s=i.quickTo(e,"y",{duration:.35,ease:"power3"});addEventListener("pointermove",o=>{t(o.clientX),s(o.clientY);const n=o.target.closest?.("[data-cursor], a, button"),c=n?.dataset.cursor??"";e.classList.toggle("big",!!c),e.classList.toggle("link",!!n&&!c),c&&(a.textContent=c),e.classList.toggle("on-dark",!!o.target.closest?.(".dark, .ft, .lightbox"))},{passive:!0}),document.addEventListener("pointerleave",()=>e.classList.add("gone")),document.addEventListener("pointerenter",()=>e.classList.remove("gone"))}function ka(){if(!(!A||m))for(const e of f(".magnetic")){const a=i.quickTo(e,"x",{duration:.6,ease:"elastic.out(1, .4)"}),t=i.quickTo(e,"y",{duration:.6,ease:"elastic.out(1, .4)"});e.addEventListener("pointermove",s=>{const o=e.getBoundingClientRect();a((s.clientX-o.left-o.width/2)*.3),t((s.clientY-o.top-o.height/2)*.4)}),e.addEventListener("pointerleave",()=>{a(0),t(0)})}}function xa(){if(!(!A||m))for(const e of f("[data-tilt]")){const a=i.quickTo(e,"rotateX",{duration:.6,ease:"power3"}),t=i.quickTo(e,"rotateY",{duration:.6,ease:"power3"});i.set(e,{transformPerspective:1e3}),e.addEventListener("pointermove",s=>{const o=e.getBoundingClientRect();t(((s.clientX-o.left)/o.width-.5)*8),a(-((s.clientY-o.top)/o.height-.5)*8)}),e.addEventListener("pointerleave",()=>{a(0),t(0)})}}function ja(){const e=document.querySelector(".burger"),a=document.querySelector(".menu"),t=s=>{e.setAttribute("aria-expanded",String(s)),e.setAttribute("aria-label",s?"Close menu":"Open menu"),document.body.classList.toggle("menu-open",s),s?(a.hidden=!1,m||(i.fromTo(a,{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:.8,ease:"expo.inOut"}),i.from(f(".menu-l span",a),{yPercent:110,duration:1,ease:"expo.out",stagger:.06,delay:.3}))):m?a.hidden=!0:i.to(a,{clipPath:"inset(0 0 100% 0)",duration:.6,ease:"expo.inOut",onComplete:()=>{a.hidden=!0}})};e.addEventListener("click",()=>t(e.getAttribute("aria-expanded")!=="true")),addEventListener("keydown",s=>{s.key==="Escape"&&!a.hidden&&t(!1)})}function Sa(){for(const e of f("[data-copy]"))e.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.dataset.copy)}catch{location.href=`mailto:${e.dataset.copy}`;return}e.classList.add("copied"),setTimeout(()=>e.classList.remove("copied"),1800)})}function Ma(){const e=f("[data-clock]");if(!e.length)return;const a=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Lagos"}),t=()=>e.forEach(s=>s.textContent=a.format(new Date));t(),setInterval(t,15e3)}function Ta(){const e=document.querySelector(".hover-img"),a=e.querySelector("img"),t=f("[data-preview]");if(!A||m||!t.length)return;const s=i.quickTo(e,"x",{duration:.6,ease:"power3"}),o=i.quickTo(e,"y",{duration:.6,ease:"power3"});addEventListener("pointermove",n=>{s(n.clientX),o(n.clientY)},{passive:!0});for(const n of t)n.addEventListener("pointerenter",()=>{a.src=n.dataset.preview,e.classList.add("on")}),n.addEventListener("pointerleave",()=>e.classList.remove("on"))}function La(){const e=document.querySelector(".lightbox"),a=e.querySelector(".lb-stage"),t=e.querySelector(".lb-cap");let s=null;const o=()=>{e.hidden=!0,a.innerHTML="",document.body.classList.remove("lb-open"),s?.focus()};document.addEventListener("click",n=>{const c=n.target.closest?.("[data-lightbox]");if(!c)return;n.preventDefault(),s=c;const d=c.dataset.lightbox,l=c.dataset.alt??"";a.innerHTML=/\.mp4$/.test(d)?`<video src="${d}" controls autoplay playsinline muted></video>`:`<img src="${d}" alt="${l.replace(/"/g,"&quot;")}">`,t.textContent=l,e.hidden=!1,document.body.classList.add("lb-open"),e.querySelector(".lb-close").focus(),m||i.from(a.firstElementChild,{scale:.9,opacity:0,duration:.6,ease:"expo.out"})}),e.addEventListener("click",n=>{(n.target===e||n.target.closest(".lb-close"))&&o()}),addEventListener("keydown",n=>{n.key==="Escape"&&!e.hidden&&o()})}function Aa(){const e=new IntersectionObserver(a=>a.forEach(t=>{const s=t.target;t.isIntersecting&&!m?s.play().catch(()=>{}):s.pause()}),{threshold:.25});for(const a of f("video[data-auto]")){const t=()=>a.closest(".media")?.classList.add("media-missing");a.addEventListener("error",t),a.querySelector("source:last-of-type")?.addEventListener("error",t),e.observe(a)}for(const a of f("[data-clip-tabs]")){const t=document.getElementById(a.dataset.clipTabs);for(const s of f("button",a))s.addEventListener("click",()=>{f("button",a).forEach(n=>n.setAttribute("aria-pressed",String(n===s))),t.closest(".media")?.classList.remove("media-missing"),t.src=s.dataset.src,t.play().catch(()=>{});const o=a.parentElement?.querySelector(".bw-url");o&&(o.textContent=s.dataset.label??"")})}}function Ea(){$a(),ka(),xa(),ja(),Sa(),Ma(),Ta(),La(),Aa()}const Ca={home:ze,about:ea,work:na,project:ia,systems:da,contact:ma,notfound:D},{page:U="home",slug:Pa=""}=document.body.dataset,Ia=Ca[U]??D;document.getElementById("app").innerHTML=`${$e()}${ke(U)}<main id="main">${Ia(Pa)}</main>${xe()}`;Ea();wa();
