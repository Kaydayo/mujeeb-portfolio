// Entry for every page except /terminal/. Each HTML shell names its page in <body data-page>;
// the page renders into #app between the shared header and footer, then the motion system wires itself up.
import "./styles/index.css";
import { header, footer, chrome } from "./layout";
import { home } from "./pages/home";
import { about } from "./pages/about";
import { work } from "./pages/work";
import { project } from "./pages/project";
import { systems } from "./pages/systems";
import { contact } from "./pages/contact";
import { notFound } from "./pages/not-found";
import { initMotion } from "./motion";
import { initInteractions } from "./interact";

const PAGES: Record<string, (slug: string) => string> = { home, about, work, project, systems, contact, notfound: notFound };

const { page = "home", slug = "" } = document.body.dataset;
const render = PAGES[page] ?? notFound;

document.getElementById("app")!.innerHTML = `${chrome()}${header(page)}<main id="main">${render(slug)}</main>${footer()}`;

initInteractions();
initMotion(page);
