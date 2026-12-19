// Detail pages for the products in /work/<slug>/. Everything here is shown on the site:
// keep it true to what each product does. Images live in public/shots (frames from the demo clips).
import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    slug: "peguin",
    name: "Peguin",
    tagline: "Your standup update, given for you.",
    year: "2026",
    status: "In beta",
    site: "https://www.peguin.co",
    color: "#E4572E",
    tint: "#FBE9DF",
    summary:
      "A Mac app that writes your standup update from your commits, PRs and Claude Code prompts, joins Google Meet or Zoom as “your name (AI)”, says it's an AI, gives the update out loud and answers follow-ups only from your notes.",
    problem:
      "Standups land in the middle of deep work, or clash with another meeting. Peguin reads what you actually shipped since yesterday and gives the update for you, so the team still hears it and nobody waits on you to unmute.",
    stack: ["Electron", "Node", "Claude", "ElevenLabs", "BullMQ"],
    features: [
      { t: "Writes the update from real work", p: "Commits, pull requests and Claude Code prompts since the last standup are turned into a short spoken update, with the facts it used listed beside it." },
      { t: "Joins the call as “you (AI)”", p: "It enters Google Meet or Zoom under your name with an AI label, stays muted until it's your turn and says plainly that it's an assistant." },
      { t: "Answers only from facts", p: "Follow-up questions are answered from what Peguin prepared. If the answer isn't there, it says you'll follow up instead of guessing a date or a status." },
      { t: "Recaps you can trust", p: "After the call you get a recap: what was said, what you were asked, and what to follow up on, kept for 30 days on your Mac." },
    ],
    flow: [
      { n: "Git · PRs · Claude Code", d: "what you shipped" },
      { n: "Node + BullMQ", d: "collects and schedules" },
      { n: "Claude", d: "writes the update" },
      { n: "ElevenLabs", d: "your update, spoken" },
      { n: "Meet / Zoom", d: "joins as you (AI)" },
    ],
    cover: "/shots/penguin-web-1.jpg",
    clips: [
      { src: "/demos/penguin-web.mp4", label: "peguin.co", w: 1280, h: 800 },
      { src: "/demos/penguin-app.mp4", label: "The Mac app", w: 1280, h: 800 },
    ],
    gallery: [
      { src: "/shots/penguin-web-1.jpg", alt: "Peguin website hero: Peguin gives your standup update when you can't be there" },
      { src: "/shots/penguin-app-1.jpg", alt: "Peguin app: today's update with the facts used for questions" },
      { src: "/shots/penguin-web-2.jpg", alt: "Peguin website: from yesterday's commits to a 40-second update" },
      { src: "/shots/penguin-app-5.jpg", alt: "Peguin in a live meeting answering a follow-up question" },
      { src: "/shots/penguin-web-5.jpg", alt: "Peguin website: it answers from facts, or says you'll follow up" },
      { src: "/shots/penguin-app-6.jpg", alt: "Peguin recaps: summary and follow-ups after the call" },
      { src: "/shots/penguin-web-3.jpg", alt: "Peguin website: send Peguin to standup, get on with your morning" },
      { src: "/shots/penguin-web-6.jpg", alt: "Peguin website: you're in the other meeting, your team still hears what you shipped" },
    ],
  },
  {
    slug: "dopple",
    name: "Dopple",
    tagline: "A whole school, on one platform.",
    year: "2026",
    status: "v1",
    color: "#F2B705",
    tint: "#FDF3D2",
    summary:
      "A multi-tenant school platform. Every school gets its own address, its own data boundary and its own bank account for fees: live classes, timetables, exams, attendance and payments on shared infrastructure.",
    problem:
      "Schools run on WhatsApp groups, paper registers and fee receipts in a drawer. Dopple puts classes, records and fees in one place, while keeping each school's data strictly its own.",
    stack: ["NestJS", "Postgres RLS", "React", "Next.js", "NATS"],
    features: [
      { t: "One school, one address", p: "Every school signs in at its own address. Students, teachers, parents and administrators each see only what's theirs." },
      { t: "A data boundary per tenant", p: "Row-level security in Postgres keeps each school's records apart on shared infrastructure, enforced by the database rather than by every query remembering to filter." },
      { t: "Fees straight to the school", p: "Each school has its own bank account for fees, so every naira is matched to the right student without chasing payment screenshots." },
      { t: "The school day, end to end", p: "Live classes with a whiteboard, timetables, attendance, exams that mark themselves, report cards, ID cards and bus tracking." },
    ],
    flow: [
      { n: "school.dopple", d: "per-school address" },
      { n: "Next.js · React", d: "apps for each role" },
      { n: "NestJS API", d: "sets the tenant" },
      { n: "Postgres RLS", d: "one boundary per school" },
      { n: "NATS", d: "events between services" },
    ],
    cover: "/shots/dopple-site-1.jpg",
    clips: [
      { src: "/demos/dopple-site.mp4", label: "Marketing site", w: 1280, h: 800 },
      { src: "/demos/dopple-app.mp4", label: "School app", w: 1280, h: 800 },
    ],
    gallery: [
      { src: "/shots/dopple-site-1.jpg", alt: "Dopple website: your whole school, paid up" },
      { src: "/shots/dopple-app-1.jpg", alt: "Dopple school app home: today's classes" },
      { src: "/shots/dopple-site-2.jpg", alt: "Dopple website: running a school shouldn't feel like running six" },
      { src: "/shots/dopple-app-3.jpg", alt: "Dopple timetable editor for a class" },
      { src: "/shots/dopple-site-3.jpg", alt: "Dopple website: a classroom that never drops the lesson" },
      { src: "/shots/dopple-app-5.jpg", alt: "Dopple students list with search" },
      { src: "/shots/dopple-site-5.jpg", alt: "Dopple website: a school day on Dopple" },
      { src: "/shots/dopple-site-6.jpg", alt: "Dopple website: top 10 lessons this week" },
    ],
  },
  {
    slug: "pennai",
    name: "Pennai",
    tagline: "Rentals with no agents and no fees.",
    year: "2026",
    status: "Live",
    site: "https://www.pennaihomes.com",
    color: "#2BB3A3",
    tint: "#DDF3EF",
    summary:
      "A rental platform for Nigeria with no agents and no fees. A bot pulls rentals from Telegram channels and forwarded WhatsApp flyers, a move-in cost check flags agent fees against Lagos tenancy law, and a 3D flood check models rain over real ground before you sign.",
    problem:
      "Renting in Lagos means agent fees, listings scattered across chat groups and finding out about flooding after you've moved in. Pennai gathers the listings, checks the costs and shows the flood risk up front.",
    stack: ["Express", "TypeORM", "Next.js", "Claude", "MapLibre"],
    features: [
      { t: "Listings from where they already are", p: "A bot reads rental posts from Telegram channels and forwarded WhatsApp flyers and turns them into structured listings." },
      { t: "Move-in cost check", p: "The full move-in cost is broken down, and agent fees are flagged against Lagos tenancy law before you pay anything." },
      { t: "3D flood check", p: "Rain is modelled over the real ground around a home, so you can see where water collects before you sign." },
      { t: "No agents, no fees", p: "Renters deal with the listing directly. The platform doesn't take a cut." },
    ],
    flow: [
      { n: "Telegram · WhatsApp", d: "rental posts and flyers" },
      { n: "Claude", d: "reads them into listings" },
      { n: "Express + TypeORM", d: "listings and cost checks" },
      { n: "Next.js", d: "search and listing pages" },
      { n: "MapLibre", d: "3D flood check" },
    ],
    clips: [
      { src: "/demos/pennai-site.mp4", label: "pennaihomes.com", w: 1280, h: 800 },
      { src: "/demos/pennai-flood.mp4", label: "3D flood check", w: 1280, h: 800 },
    ],
    gallery: [],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
