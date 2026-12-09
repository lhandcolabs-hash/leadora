# LEADORA · Phase 01 acceptance report

**9 December 2026 · Local implementation ready for owner review**

The foundation page displays “Discover. Qualify. Connect. Grow.” with the supplied LEADORA logo, LH & Co. Labs branding, the six approved colors, and self-hosted Outfit and Inter. The Worker exposes one local liveness resource. Shared packages own its HTTP contract and the design tokens. The implementation uses no customer data, provider account or paid service.

## Final owner review · 9 December 2026

**Ready for a GitHub pull request.** The review compared all 37 changed files in `f06859a` with their parent baseline `0b76b2b`. The starting tree was clean. Two Phase 01 defects were corrected. The local acceptance checks pass with those corrections.

- **Worker headers.** The approved security baseline includes a permissions policy. The Worker now disables camera, geolocation and microphone on its JSON responses. The health test asserts the policy.
- **Accessibility checks.** The smoke test included WCAG 2.1/2.2 AA tags but omitted their Level A tags. The original selection excluded axe’s label-in-name rule. The revised selection covers both levels across WCAG 2.0–2.2. Manual accessibility review remains due in Phase 02.

**Review changes (4 files):** `apps/api/src/http.ts`, `apps/api/src/health.test.ts`, `tests/foundation.spec.ts`, and this report. The manifests, lockfile and approved logo match the reviewed implementation.

### Independent verification

| Area                      | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Reproducibility and build | A fresh export of the commit installed 252 packages with `npm ci --ignore-scripts`. Formatting, ESLint, strict TypeScript, Vitest, both builds and Playwright passed on the original tree and after the fixes. The corrected Worker bundled to 131.74 KiB gzip in Wrangler dry-run.                                                                                                                                                                                                                                                                                                  |
| Tests and API boundary    | 11 unit and 5 smoke tests passed. Chromium exercised four widths from 320 to 1920 px with zero reported axe violations. Separate HTTP checks against local Wrangler verified missing/same-origin headers (200), foreign origin (403), request body (413), unknown resource (404), and invalid local binding (503). Security headers were present across those responses. The exception unit test verified a generic 500 and exactly one log containing only a fixed event and status.                                                                                                |
| Source and assets         | Reviewed all 45 tracked paths. The sole tracked environment example contains a placeholder. Gitleaks 8.24.2 found no secrets in local Git history, the tracked source snapshot or a separate lockfile scan. All 381 separately resolved registry archives have SHA-512 integrity and credential-free npm registry URLs. The other six third-party entries are bundled inside parent archives. Original baseline, current source and exported logo share the SHA-256 recorded below.                                                                                                  |
| Architecture and scope    | Static HTML for home and 404, locally resolved assets, and a separate Hono fetch handler fit the planned Pages/Worker split. The two shared packages have actual consumers. No application persistence, provider calls, metrics, auth or outreach actions are claimed. Same-origin routing, D1/Drizzle and the separate SQLite adapter remain design decisions for later implementation.                                                                                                                                                                                             |
| CI and cost               | Actionlint 1.7.7 passed. The workflow uses a read-only contents permission, immutable action references, disabled checkout credential persistence, full history, and a checksum-verified Gitleaks binary. It installs the lockfile with lifecycle scripts disabled, audits dependencies, and runs formatting, lint, types, unit tests, dry-run/static builds and Chromium smoke tests. It requires no paid integration, production credentials or Cloudflare account. Hosted runner usage is subject to the repository’s Actions allowance. The first hosted run remains a PR check. |

### Dependency warning

`npm explain node-domexception` traced the warning through the API development toolchain:

```text
wrangler@4.172.1 → cloudflare@5.2.0 → formdata-node@4.4.1 → node-domexception@1.0.0
```

The immediate parent pins the deprecated shim. On the tested Node version it exports the native DOMException. The Worker build’s source map contains no module from the shim, and the static page has no dependency on Wrangler. `npm audit --audit-level=high` reported zero vulnerabilities across all severities. **Low maintenance risk.** Track Wrangler’s upstream updates during routine dependency review. No immediate override or package replacement is warranted.

### Remaining risks and gates

Severity below describes the impact **if the corresponding capability is enabled before its controls**. No open high or critical finding was identified in the local Phase 01 surface.

| Severity | Remaining exposure                                                                                                                                                                                     | Gate                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Low      | Hosted CI, the Playwright-managed browser and other operating systems have separate runtime dependencies.                                                                                              | First hosted PR run; verify other supported platforms before self-hosted release.                                        |
| Low      | Automated Chromium checks cannot cover screen-reader behavior, zoom, or cross-browser rendering.                                                                                                       | Phase 02 design acceptance; repeat in Phase 11.                                                                          |
| High     | Private workspace data needs session security, CSRF, tenant authorization, scoped queries and tested migrations. Dev-server and host access logs need their own redaction and retention review.        | Phase 03 before storing private records; repeat isolation checks in Phases 07–11.                                        |
| High     | Provider jobs and site audits need quotas, validated provenance, bounded execution and safe egress. Imports, exports, optional AI and offline caches create additional disclosure or execution risks.  | Phases 04–06 before provider access, Phase 09 before data interchange, Phase 10 before admin or offline features.        |
| Medium   | Production TLS, web response headers, routing, dependency monitoring, broader static analysis, staging tests, backups, recovery, privacy and disclosure processes need operating-environment evidence. | Design routing before Phase 03 auth. Verify technical and operational controls in Phases 11–12 before public deployment. |

## Scope and decisions

The starting repository was `lhandcolabs-hash/leadora`, checked out at `0b76b2b` on the local `work` branch. Git and the planning pack were already present. The review covered AGENTS.md, START_HERE.md, PHASE_01_PROMPT.md, all four baseline documents, the 25-module roadmap and the original PNG. The upload adds explicit shared-package, formatting, logging and request-boundary requirements. The original skill review and any final public layouts belong to Phase 02. No conflict required an owner override.

Next exports public assets. Hono handles HTTP. Zod validates the server binding and the shared health contract. Storage remains behind the future Worker repository interface. D1/Drizzle migrations, a separate SQLite runtime, auth, workspace isolation, discovery and PWA caching each require their own later acceptance gate. See the [decision log](ADR-001-foundation.md) and [threat model](THREAT_MODEL.md).

## Source tree and change inventory

The tree covers every version-controlled deliverable. Markers identify this change set. Generated dependency trees, local tool state, browser results, static export and dry-run bundles are reproducible and ignored.

```text
leadora/
├── .env.example  [new]
├── .github/
│   └── workflows/
│       └── foundation.yml  [new]
├── .gitignore  [new]
├── .npmrc  [new]
├── .nvmrc  [new]
├── .prettierignore  [new]
├── AGENTS.md
├── PHASE_01_PROMPT.md
├── README.md  [modified]
├── START_HERE.md
├── apps/
│   ├── api/
│   │   ├── package.json  [new]
│   │   ├── src/
│   │   │   ├── health.test.ts  [new]
│   │   │   ├── http.ts  [new]
│   │   │   └── index.ts  [new]
│   │   ├── tsconfig.json  [new]
│   │   └── wrangler.jsonc  [new]
│   └── web/
│       ├── app/
│       │   ├── globals.css  [new]
│       │   ├── layout.tsx  [new]
│       │   └── page.tsx  [new]
│       ├── next.config.mjs  [new]
│       ├── package.json  [new]
│       ├── postcss.config.mjs  [new]
│       ├── public/
│       │   └── licenses/
│       │       ├── inter.txt  [new]
│       │       └── outfit.txt  [new]
│       └── tsconfig.json  [new]
├── assets/
│   └── leadora-logo.png
├── docs/
│   ├── ADR-001-foundation.md  [new]
│   ├── BLUEPRINT.md
│   ├── DESIGN.md
│   ├── PHASE_01_REPORT.md  [new]
│   ├── ROADMAP.md
│   ├── SECURITY.md
│   └── THREAT_MODEL.md  [new]
├── eslint.config.mjs  [new]
├── package-lock.json  [new]
├── package.json  [new]
├── packages/
│   ├── core/
│   │   ├── package.json  [new]
│   │   ├── src/
│   │   │   └── contracts.ts  [new]
│   │   └── tsconfig.json  [new]
│   └── ui/
│       ├── package.json  [new]
│       └── tokens.css  [new]
├── playwright.config.ts  [new]
├── tests/
│   ├── foundation.spec.ts  [new]
│   └── tsconfig.json  [new]
└── tsconfig.base.json  [new]
```

## Dependency selection

Installed tools were Node 24.22.3, npm 11.19.1, Git 2.56.1 and Python 3.12.14. The four private workspace packages are version 0.1.0. The lockfile records transitive packages, resolved archives and integrity values. Direct third-party pins follow.

| Package                       | Exact version | Published license |
| ----------------------------- | ------------- | ----------------- |
| `@axe-core/playwright`        | 4.14.1        | MPL-2.0           |
| `@eslint/js`                  | 10.0.1        | MIT               |
| `@fontsource-variable/inter`  | 5.3.1         | OFL-1.1           |
| `@fontsource-variable/outfit` | 5.3.1         | OFL-1.1           |
| `@playwright/test`            | 1.65.2        | Apache-2.0        |
| `@tailwindcss/postcss`        | 4.3.5         | MIT               |
| `@types/node`                 | 24.19.4       | MIT               |
| `@types/react`                | 19.3.3        | MIT               |
| `@types/react-dom`            | 19.3.0        | MIT               |
| `eslint`                      | 10.16.0       | MIT               |
| `hono`                        | 5.0.0         | MIT               |
| `next`                        | 16.5.1        | MIT               |
| `postcss`                     | 8.5.34        | MIT               |
| `prettier`                    | 3.10.2        | MIT               |
| `react`                       | 19.3.1        | MIT               |
| `react-dom`                   | 19.3.1        | MIT               |
| `tailwindcss`                 | 4.3.5         | MIT               |
| `typescript`                  | 5.9.3         | Apache-2.0        |
| `typescript-eslint`           | 8.75.0        | MIT               |
| `vitest`                      | 5.1.2         | MIT               |
| `wrangler`                    | 4.172.1       | MIT OR Apache-2.0 |
| `zod`                         | 4.6.7         | MIT               |

The local secret scanner was Gitleaks 8.24.2, verified against its published Linux archive SHA-256. The CI checkout and Node setup actions use immutable commit SHAs corresponding to v6.0.2 and v6.2.0. The project software license remains an owner decision. Font notices are included in the exported site.

## Verification and control evidence

| Command or check                                                         | Observed result                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm install --ignore-scripts`, then `npm ci --ignore-scripts --no-fund` | Lockfile generated. Clean install succeeded with 252 packages added. npm warned that transitive node-domexception 1.0.0 is deprecated. Dependency lifecycle scripts stayed disabled.                                                                                                                        |
| `npm run format:check` and `npm run lint`                                | All matched files passed formatting. ESLint exited 0 with a zero-warning threshold.                                                                                                                                                                                                                         |
| `npm run typecheck`                                                      | Next route generation and strict compilation passed for the API, web, core and test configuration. The UI package contains CSS.                                                                                                                                                                             |
| `npm test`                                                               | 11 tests passed. The suite exercises health, configuration failure, headers, unsupported route/method, same-origin access, foreign and opaque origins, body rejection, generic errors and sanitized application logs.                                                                                       |
| `npm run build`                                                          | Next produced static home and not-found routes. Wrangler bundled the Worker in dry-run mode. See `apps/web/out/` and `apps/api/dist/` locally.                                                                                                                                                              |
| `npm run dev:web`                                                        | The local development entry point served the expected page at HTTP 200.                                                                                                                                                                                                                                     |
| `npm run test:smoke`                                                     | 5 tests passed with Debian Chromium 156.0.8078.79. One tested the actual local Worker over HTTP. Four checked the static export at 320, 768, 1440 and 1920 pixels, including logo loading, horizontal overflow, skip navigation, keyboard disclosure and axe checks. Zero violations for the enabled rules. |
| `npm audit --audit-level=high`                                           | npm reported zero known vulnerabilities against the resolved dependencies on the verification date.                                                                                                                                                                                                         |
| `gitleaks git --redact --log-opts=--all` and `gitleaks dir --redact`     | Scanned the available local history and a source-only snapshot of the review tree, including the lockfile. No findings.                                                                                                                                                                                     |
| Logo integrity                                                           | Original and exported PNG SHA-256 both matched `57f5af81ab908648c692a6e64535d9469df637a37a66dfdf8772ba809b454754`.                                                                                                                                                                                          |
| Git ignores                                                              | Checked that local Worker bindings, frontend env files, generated state and logs stay outside source control. The example is a placeholder.                                                                                                                                                                 |

During setup the default npm metadata cache was unwritable. A workspace-local cache resolved it. The initially selected Fontsource CSS path was absent and was corrected to the package entry point. An early typecheck ran before the smoke test existed and reported an empty test-config include. The completed suite passes. Starting Next in development generated an agent-instructions file. The project config disables that generation to preserve the owner's instructions.

## Security boundaries and remaining work

- API request bodies have a zero-byte limit for this phase. Requests with a body stream or nonzero length get a 413 before application code reads the payload. Foreign and opaque browser origins get a 403. A missing Origin is valid for local tools. Origin checks are independent of future authentication.
- The server accepts only the local environment binding. Clients receive stable error codes and fixed messages. Application logs contain only a fixed event and HTTP status. Runtime, proxy and hosting access logs require separate review before sensitive traffic.
- API responses set no-store, nosniff, no-referrer and a restrictive CSP. The web shell holds public material only. Production headers, TLS, domain routing, cookie policy and deployment permissions require verification against the actual host.
- Hosted GitHub Actions, hosted Workers/D1, alternate operating systems, Firefox, WebKit, screen-reader and manual zoom testing were not exercised. Browser automation and dependency/secret scans cover their tested inputs and rules. The detailed release gates in SECURITY.md remain open.
- No deployment, remote push, registration, billing activation or merge occurred. UI UX Pro Max was unavailable and was not installed. The local toolchain warning remains for upstream dependency review.

## Local startup

From the repository root, run `npm ci`, then `npm run dev:web` and `npm run dev:api` in separate terminals. Open `http://127.0.0.1:3000/`. Run `curl --fail http://127.0.0.1:8787/api/health` to check the Worker. Successful output is `{"data":{"status":"ok","service":"leadora-api"}}`. A fresh checkout uses the nonsecret local default. Example environment overrides and browser prerequisites are documented in the [README](../README.md).

## Owner review before Phase 02

- Review the local diff, shared response contract, error boundary, evidence matrix and architecture decisions.
- Open the foundation page on desktop and at a narrow width. Confirm the tagline, logo treatment, colors, and typography.
- Review and pin UI UX Pro Max before integration. Approve the design tokens, responsive shell, accessibility coverage and proposed public layouts before expanding the UI.
- Record acceptance of Phase 01 and explicit authorization for Phase 02. Confirm the proposed software license before public distribution.
