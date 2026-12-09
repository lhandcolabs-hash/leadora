# LEADORA

## Phase 02 · Public site and design system

Discover. Qualify. Connect. Grow.

LEADORA is a business lead intelligence project by LH & Co. Labs. The public site explains the planned product, links to project documentation and includes a labeled workspace concept. The separate Worker provides a local liveness endpoint. Both can run on one machine without an account, API key or database.

### Local development

Use Node 24.22.3 and npm 11.19.1. Run these commands from the repository root.

```sh
npm ci
npm run dev:web
```

Open `http://127.0.0.1:3000/`. In a second terminal, run `npm run dev:api`. Visit `http://127.0.0.1:8787/api/health` or run the following command.

```sh
curl --fail http://127.0.0.1:8787/api/health
```

A configured local Worker returns `{"data":{"status":"ok","service":"leadora-api"}}`. Wrangler supplies the nonsecret `APP_ENV=local` binding. For an override, copy the root `.env.example` to `apps/api/.dev.vars` and replace the placeholder with `local`. Other values return HTTP 503.

### Production preview

Run `npm run build` and then `npm run preview -w @leadora/web`. Open `http://127.0.0.1:4173/` for the public site or `http://127.0.0.1:4173/docs/` for documentation. This server applies the static export headers and returns the branded 404 with HTTP status 404.

### Verification

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx --no-install playwright install chromium
npm run test:smoke
```

The build writes the exported website to `apps/web/out/` and the dry-run Worker bundle to `apps/api/dist/`. To serve the export locally, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory apps/web/out`. The smoke tests start their own servers and need Python 3, Chromium and free ports 4173 and 8787. Stop any local servers using those ports first. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium installation.

See the [architecture decisions](docs/ADR-001-foundation.md), [threat model](docs/THREAT_MODEL.md) and [acceptance report](docs/PHASE_01_REPORT.md). The proposed AGPL-3.0 license awaits owner confirmation before publication.

See the [Phase 02 report](docs/PHASE_02_REPORT.md) for browser captures and the owner review checklist.
