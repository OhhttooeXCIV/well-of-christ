# Well of Christ | Kingdom Dashboard

> John 4:14 — The Well of Christ.

A digital discipleship and theological research workspace. The existing React dashboard is the public-facing learning experience; Living Word provides the foundation for a private, local-first formation and research service.

## Run the dashboard

Requires Node.js 22 (or another version supported by Vite 7).

```sh
npm ci
npm run dev
```

Use `npm run build` and `npm run lint` for engineering checks.

## Local formation service

Python 3.10+, standard library only. From the repository root:

```sh
python -m unittest discover -s formation_service -v
python -m formation_service.server
```

The service binds to 127.0.0.1:8765 and prints a session token. It is a separate local API, not yet connected to the React dashboard. Do not expose it to the internet. Private data is stored locally and is not encrypted. Start with synthetic fixtures or locally supplied material; do not commit personal notes, manuscripts or unlicensed content.

## Documentation

- [Vision and theological principles](dev_notes/THEOLOGY_AND_VISION.md)
- [Architecture, setup and development](dev_notes/DEVELOPMENT_GUIDE.md)
- [Content and evidence governance](dev_notes/CONTENT_GUIDE.md)
- [Implementation plan and readiness](dev_notes/ROADMAP.md)
- [Contributing](CONTRIBUTING.md), [Security](SECURITY.md), [Support](SUPPORT.md)

The public repository does not confer a licence to redistribute ministry content. Licensing is pending owner approval. Existing offline, translation completeness and accessibility claims require acceptance testing.
