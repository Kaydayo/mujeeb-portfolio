# Mujeeb Adebowale — portfolio

My personal portfolio. I'm a senior backend engineer in Lagos, working on card issuing and payments.

## Pages

- **/** home: hero, selected work, animated system diagrams, experience, stack, a screen gallery and credentials
- **/work/** all products, with a page each for [Peguin](https://www.peguin.co), Dopple and [Pennai](https://www.pennaihomes.com)
- **/systems/** four engineering case studies, each drawn as an animated diagram
- **/about/** my story, a timeline, experience and every record with its certificate
- **/contact/** email, WhatsApp, LinkedIn, GitHub and the résumé
- **/terminal/** the original site: an SSH boot and a Rust/WebAssembly hologram

## Editing

- Words and data live in `src/content/` (`projects.ts`, `systems.ts`, `experience.ts`, `records.ts`, `profile.ts`).
- Colours and fonts are the variables at the top of `src/site/styles/base.css`.
- Screens for galleries are in `public/shots/`; demo clips in `public/demos/` (an `.mp4` and a `.webm` of each).
  A clip that's missing shows a drawn cover instead, so Pennai's page works before its demos exist.

Built with TypeScript, GSAP, Lenis and Vite; the terminal page adds Three.js and a little Rust.
