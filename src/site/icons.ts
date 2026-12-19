// Icons. Brand marks come from Simple Icons (filled); UI icons are simple line drawings in currentColor.
import {
  siTypescript, siGo, siPython, siNodedotjs, siNestjs, siNextdotjs, siReact, siGraphql, siPostgresql, siRedis,
  siMongodb, siSupabase, siDocker, siCloudflare, siElectron, siClaude, siLangchain, siNatsdotio, siTypeorm,
  siExpress, siMaplibre, siElevenlabs, siTelegram, siWhatsapp, siGithub, siJest, siGit,
} from "simple-icons";

const BRAND: Record<string, { path: string; hex: string }> = {
  TypeScript: siTypescript, Go: siGo, Python: siPython, "Node.js": siNodedotjs, Node: siNodedotjs, NestJS: siNestjs,
  "Next.js": siNextdotjs, React: siReact, GraphQL: siGraphql, PostgreSQL: siPostgresql, "Postgres RLS": siPostgresql,
  Redis: siRedis, MongoDB: siMongodb, Supabase: siSupabase, Docker: siDocker, Cloudflare: siCloudflare,
  Electron: siElectron, Claude: siClaude, LangChain: siLangchain, NATS: siNatsdotio, TypeORM: siTypeorm,
  Express: siExpress, MapLibre: siMaplibre, ElevenLabs: siElevenlabs, Telegram: siTelegram, WhatsApp: siWhatsapp,
  GitHub: siGithub, Jest: siJest, Git: siGit,
};

const LINE: Record<string, string> = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  arrowUpRight: "M7 17 17 7M8 7h9v9",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "M5 12.5 10 17l9-10",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  linkedin: "M4 9h3v11H4zM5.5 4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2M10 9h3v1.6c.6-1 1.8-1.8 3.4-1.8 2.6 0 3.6 1.6 3.6 4.4V20h-3v-6c0-1.5-.5-2.4-1.8-2.4S13 12.6 13 14v6h-3z",
  download: "M12 4v11M7 10l5 5 5-5M4 20h16",
  play: "M7 5v14l12-7z",
  close: "M6 6l12 12M18 6 6 18",
  aws: "M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.2 4.4 4.4 0 0 0 7 18z",
  vector: "M4 20 19 5m0 0h-6m6 0v6M4 20h15M4 20V5",
  queue: "M4 6h16M4 12h10M4 18h6",
  card: "M3 6h18v12H3zM3 10h18M6 15h4",
  refund: "M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3",
  transfer: "M4 8h15l-3-3M20 16H5l3 3",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  test: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M8 12l3 3 5-6",
  shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z",
  retry: "M4 12a8 8 0 0 1 14-5.3M20 4v5h-5M20 12a8 8 0 0 1-14 5.3M4 20v-5h5",
  tool: "M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",
  chat: "M4 5h16v11H9l-5 4z",
  sparkle: "M12 3v6M12 15v6M3 12h6M15 12h6",
};

/** A brand mark (Simple Icons) or a line icon, sized by CSS. Unknown names render nothing. */
export function icon(name: string, cls = "ic"): string {
  const b = BRAND[name];
  if (b) return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${b.path}"/></svg>`;
  const l = LINE[name] ?? LINE[{ AWS: "aws", pgvector: "vector", BullMQ: "queue" }[name] ?? ""];
  if (l) return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${l}"/></svg>`;
  return "";
}

/** The brand's own colour for a mark, for hover states. */
export const brandHex = (name: string) => (BRAND[name] ? `#${BRAND[name].hex}` : "currentColor");
