# Development guide

## Two editions, separate boundaries

The public Kingsmen experience uses Vite as a build tool, vanilla HTML/CSS/JS in `src/kingsmen/`, and a public-safe JSON dataset. The original React Kingdom Manual remains at `ministry.html`; its existing components and content are preserved. Both are static build entries. No Python or SQLite is required for the public repository. The private Living Word v9.2 remains a separate local application, with private data and independent release history.

## Build and tests

Use Node 22, `npm ci`, `npm run dev`, `npm run lint`, `npm run build` and `node --test tests/kingsmen-data.test.mjs`. Vite emits static files to dist. A build is not evidence of browser usability; verify desktop/mobile layouts, navigation, filters, local persistence and keyboard interaction.

## Canonical ownership

`index.html` is the Kingsmen entry; `src/kingsmen/app.js` controls views, `style.css` owns the public design system, `study-data.json` holds the public reference projection; `well-guide.json` owns source-derived guide metadata, and `well.js` renders the guided journey using canonical theme IDs. `ministry.html` and the existing React src components retain the manual. Do not add archived HTML snapshots, private DBs or duplicate docs. LocalStorage is device-only, plaintext and not a backup. No automatic upload or sync. Avoid entering sensitive personal information.

## Quality gates

CI runs dataset tests, syntax, React lint and Vite build. Do not suppress failures. Use reviewable PRs, verify deployed output before release, and keep independent private edition changes out of this public repo.
