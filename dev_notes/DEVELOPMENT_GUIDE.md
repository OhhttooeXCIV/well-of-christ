# Development guide

## Architecture and canonical ownership

- `src/`: existing React/Vite dashboard; lesson reader, layout, shared UI and Context.
- `src/data/manual-data.js`: existing public lesson content; `translations.js` owns interface translations.
- `formation_service/`: local Python service adapted from private Living Word v9.2 formation workflows. SQLite stores personal entries, return dates, weekly reflections and prayer intentions; generic comparison works on user-supplied paragraphs.
- `dev_notes/`: canonical documentation; do not introduce duplicate README copies or parallel frontend snapshots.
- `.github/`: contribution and quality gates.

The React app currently persists UI preferences and study state in localStorage. The Python service is independent. Do not describe it as integrated or migrate data until an explicit migration and rollback path is tested. See [roadmap](ROADMAP.md).

## Local commands

From the root, `npm ci`, `npm run dev`, `npm run lint`, `npm run build`. Python: `python -m unittest discover -s formation_service -v`; `python -m formation_service.server`. Use `KINGSMEN_DB` to select a local SQLite path; never point tests at a real database. The server accepts same-origin requests with X-Atlas-Token and does not enable cross-origin access. It serves JSON only. Session tokens must not be committed or logged outside the terminal.

## Engineering rules

Reuse existing React components and design tokens, support keyboard controls and responsive reflow, bound long readers, and keep draft input intact when opening a source. Avoid new dependencies without a clear reason. Document API changes and write regression tests; preserve existing data and avoid destructive migrations. Public hosting of the React build does not imply hosting the local Python service.

CI runs lint, build and Python unit tests. Existing lint/build failures must be corrected rather than suppressed. Branch changes through a reviewable PR; require successful checks before merge. Branch protection is an administrator task until verified.

The local formation DB is plaintext. Keep it on a private machine; back it up securely before changing versions. Never run the development service on a public interface.
