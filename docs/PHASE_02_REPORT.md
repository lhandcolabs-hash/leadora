# LEADORA · Phase 02 owner review

## Current polish revision · 9 December 2026

**Status: visual refinements and regression verification complete. Website logo correction pending.** This revision extends the approved `f632c7ef011be5004c9f6eff319bbcba83ac571d` commit directly on `feat/phase-02-public-site`. The owner-only review Page includes the SHA of the packaged revision, the Windows preview ZIP and six full-page captures.

The navbar uses responsive header height and more consistent link spacing. The hero has tighter spacing below its headline, a slightly more open letter spacing and equal-width actions on narrow phones. Dividers group the workflow steps. Footer spacing scales with screen width. The primary action's 2px hover movement follows the reduced-motion preference. The approved palette, Outfit and Inter, static homepage, local font preload and Phase 01 Worker are preserved.

### Website logo status

The owner approved separate website artwork for the navbar and footer in both themes. The dark theme requires the supplied white wordmark and the light theme requires a transparent dark wordmark with the same monogram, proportions and attribution. The inline rendition was visible. The source PNG was unavailable in the workspace, so its alpha channel and source pixels could not be verified. The current screenshots and export still show the previous white logo plate. Completing this item requires the original website PNG. The original brand asset and its exported copy retain SHA-256 `57f5af81ab908648c692a6e64535d9469df637a37a66dfdf8772ba809b454754`.

### Verification of this revision

- All 15 unit tests and 27 Chromium browser tests passed. The suite retains all 24 baseline browser tests and adds three regressions. Tooltip content remained visible under the pointer and dismissed with Escape for pointer and keyboard users. The named theme control's computed focus indicator reached at least 3:1 contrast against the header in both themes.
- Browser checks covered 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels in both themes. Axe reported zero violations under the selected WCAG 2.0–2.2 A/AA rules in the scanned states. Physical devices, manual screen-reader use, Firefox and WebKit remain outside the verified coverage.
- Prettier, ESLint, strict TypeScript, the production static export, the Worker dry run and workflow validation passed. npm audit reported zero known vulnerabilities. Gitleaks found no secrets in available Git history or the source snapshot. No package or lockfile changed.
- PR readiness awaits the logo correction and owner review. Hosted CI and production behavior remain unverified. The proposed AGPL-3.0 license and the private vulnerability reporting channel still need owner confirmation. Keep sensitive reports out of public issues.

### Lighthouse on the polished export

Six cold production-homepage navigations used Lighthouse 13.4.0, Chromium 156.0.8078.79, the stock mobile and desktop profiles, simulated throttling and the same loopback preview server. Metrics are per navigation. Medians are computed per column.

| Profile | Run        | Performance |     LCP |  TBT |    CLS |
| ------- | ---------- | ----------: | ------: | ---: | -----: |
| Mobile  | 1          |          99 | 1.961 s | 0 ms | 0.0000 |
| Mobile  | 2          |          99 | 1.966 s | 0 ms | 0.0000 |
| Mobile  | 3          |          99 | 1.959 s | 0 ms | 0.0000 |
| Mobile  | **Median** |          99 | 1.961 s | 0 ms | 0.0000 |
| Desktop | 1          |         100 | 0.451 s | 0 ms | 0.0005 |
| Desktop | 2          |         100 | 0.455 s | 0 ms | 0.0005 |
| Desktop | 3          |         100 | 0.447 s | 0 ms | 0.0005 |
| Desktop | **Median** |         100 | 0.451 s | 0 ms | 0.0005 |

Lighthouse identified `p.hero-summary` as the LCP element on mobile and `h1` on desktop. Both are hero text. Cold transfer was approximately 337 KiB. Accessibility, Best Practices and SEO each scored 100 on every run. These measurements apply to this build with the existing logo. Repeat after integrating the supplied artwork.

## Approved baseline and reconciliation record

The following sections document the earlier acceptance build at `f632c7e`. The current results and review status appear above. The linked screenshot paths now contain this revision's captures.

**9 December 2026 · Local development branch `feat/phase-02-public-site`**

The public site covers project status, nine planned capabilities, the six-step workflow, open-source direction, documentation, and frequently asked questions. The workspace concept contains workflow labels and descriptions. It is visibly marked as planned and contains no sample businesses or statistics. The local Hono Worker remains the Phase 01 liveness service.

Baseline review matched both the original worktree HEAD and live GitHub `main` to `1c1124c9e809dc7d768991ff50673097bd179d18`. Read the owner instructions, `START_HERE.md`, approved documents, and the Phase 01 report. Reviewed the frontend and logo assets, Worker contract, security middleware, tests and CI workflow before editing. All changes are local to the Phase 02 development branch.

## Branch reconciliation

The canonical branch is `feat/phase-02-public-site`. Its reflog shows it was created from the Cloud checkout’s `work` branch at the approved Phase 01 merge, `1c1124c9e809dc7d768991ff50673097bd179d18`. The prior Phase 02 report for this checkout described working-tree changes. At the start of final reconciliation, branch HEAD was still that Phase 01 merge. The acceptance commit records the reconciled tree directly on that parent. The merge’s parents are `0b76b2bee77d8024bca50599b4cba34f6a9085a7` and `bf270f3540964dfc31a227cdaab0e4966a943d7d`.

The owner reported an earlier `feat/phase-02-public-website` at `76074d3`. This Cloud checkout had one LEADORA worktree, with no matching local ref, object, or reflog entry. The remote advertised only Phase 01 heads and its Phase 01 pull request, and the earlier commit URL returned 404. The visible Phase 02 tree was independently implemented from Phase 01 in the prior Cloud turn. The reflog shows branch creation and provides no evidence of a rename or import from the earlier implementation. This final pass optimized the visible tree on the same branch.

The earlier tree and its test and benchmark artifacts were inaccessible. A direct feature diff, explanation of its exact test counts, and confirmation of any fixes unique to it require that tree. Against the approved baseline, the Worker, shared API contracts, and original logo are byte-identical. The current comparison used the approved design and security documents, the nine planned capabilities and status labels, documentation and review links, all public routes, confirmed keyboard behavior, theme persistence, the existing and new tests, and browser captures in both themes.

## UI UX Pro Max installation and use

- Reviewed the upstream README, MIT license, npm maintainer and publish metadata, shipped manifest, platform templates, bundled Node installer paths, and Python script imports and write paths. The npm tarball integrity matched `sha512-D0J/C40xrzzi5si6ZLtRGbEE5v3QjL7d4wJNnasmP3yfDSrGiuqVCdwQiqCNnIkbqOuVoA/uonR2o1WKXh3urw==`. The npm `gitHead` is `a38d04c3d5c298c851dbe5e6ee1965ee3de42cb5`. The upstream manifest at that commit matched the npm manifest apart from the version field, which was 2.5.0 in source and 2.15.0 on npm. The reviewed tarball supplied the executable. [Upstream project](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [npm package](https://www.npmjs.com/package/ui-ux-pro-max-cli/v/2.15.0)
- Installed the reviewed tarball with `npm install --prefix project --no-save --ignore-scripts ./ui-ux-pro-max-cli-2.15.0.tgz` in `/workspace/work/uipro`. Ran `env -i PATH="$PATH" ./node_modules/.bin/uipro init --ai codex --offline` from that project directory. This used the bundled templates and isolated generated agent instructions from the application checkout. The installer ran with no inherited secrets or global install. Reviewed the resulting `SKILL.md` before executing the design search. Python 3.12.14 was already available.
- Ran the command below in the isolated project. It returned Product Demo + Features, Flat Design, density 4, motion 2 and variance 4. Recorded the LEADORA adaptation in [DESIGN.md](DESIGN.md) before page implementation. The generated recommendation is available in the task workspace at `/workspace/work/uipro/leadora-recommendations.md`. The tool is an MIT-licensed review aid outside the runtime and lockfile. No premium tool or asset was used.

```sh
python3 -B .agents/skills/ui-ux-pro-max/scripts/search.py \
  "B2B AI lead intelligence SaaS business discovery lead qualification CRM open source product landing page" \
  --design-system -p LEADORA -f markdown --density 4 --motion 2 --variance 4
```

## Files and decisions

| Area                                   | Files                                                                                                                                                                                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design system and reusable UI          | `docs/DESIGN.md`, `packages/ui/tokens.css`, `components.css`, `components.tsx`, `interactive.tsx`, `components.test.tsx`, and `package.json`                                                                                                   |
| Marketing, documentation, and fallback | `apps/web/app/page.tsx`, `globals.css`, `layout.tsx`, `content.ts`, `components/{site,concept}.tsx`, `docs/page.tsx`, and `not-found.tsx`                                                                                                      |
| Metadata and local assets              | `apps/web/app/{metadata,robots,sitemap}.ts`, `apps/web/public/{icon.png,social.png,theme.js,licenses/lucide.txt}`                                                                                                                              |
| Export, local preview and verification | `apps/web/{next.config.mjs,package.json,scripts/static-headers.mjs,scripts/preview.mjs,scripts/preview.cmd}`, root `package.json`, `package-lock.json`, `playwright.config.ts`, `tests/foundation.spec.ts`, `.github/workflows/foundation.yml` |
| Review and evidence                    | `README.md`, this report, and `docs/phase-02/screenshots/`                                                                                                                                                                                     |

- Used a static HTML/CSS workspace concept and a restrained wine panel. The approved white-background logo sits on white in both themes. The favicon crops the monogram from that PNG. The original and exported full logo files have the same SHA-256 `57f5af81ab908648c692a6e64535d9469df637a37a66dfdf8772ba809b454754`.
- Extended the existing UI workspace with native semantic foundations and React components compatible with the approved shadcn/ui strategy. Used native disclosure and dialog behaviors to limit dependencies. Visual review tightened the desktop headline wrap, aligned the open-source and documentation calls to action, and removed arrows from static preview rows.
- Added one pinned application dependency, `lucide-react@0.577.0`, after reviewing upstream repository provenance, peer requirements, and the packaged ISC and Feather MIT notices. Exported the notice alongside the existing OFL font notices. The project’s proposed AGPL-3.0 license remains pending owner confirmation. [Lucide upstream](https://github.com/lucide-icons/lucide)
- Configured canonical metadata and sitemap entries for the two public routes. Robots excludes future private areas and the branded 404 advertises `noindex`. Global HTTP response headers are provided as a Cloudflare Pages `_headers` file. The export step moves generated Next hydration scripts to same-origin files so a strict CSP can run the static site. The local server applies the same header rules. Review the target host’s error routing, generated assets, TLS and response headers before publishing.

## Browser captures

Full-page Chromium screenshots at 1440 × 1000, 768 × 1024 and 390 × 844 CSS pixels. Browser motion was reduced to capture a stable state.

| Viewport | Light                                             | Dark                                             |
| -------- | ------------------------------------------------- | ------------------------------------------------ |
| Desktop  | [1440 px](phase-02/screenshots/desktop-light.png) | [1440 px](phase-02/screenshots/desktop-dark.png) |
| Tablet   | [768 px](phase-02/screenshots/tablet-light.png)   | [768 px](phase-02/screenshots/tablet-dark.png)   |
| Mobile   | [390 px](phase-02/screenshots/mobile-light.png)   | [390 px](phase-02/screenshots/mobile-dark.png)   |

## Verification

| Check                                                       | Observed result                                                                                                                                                                         |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci --ignore-scripts --no-fund`                         | Clean install, 253 packages. npm reported a deprecation for transitive `node-domexception@1.0.0`.                                                                                       |
| `npm run format:check`, `npm run lint`, `npm run typecheck` | Prettier, zero-warning ESLint, strict workspace TypeScript, and smoke test type checks passed.                                                                                          |
| `npm test`                                                  | 15 passed, comprising the 11 Phase 01 Worker checks and four new component tests.                                                                                                       |
| `npm run build`                                             | Next.js 16.5.1 exported the homepage, docs, branded 404, robots, sitemap and local assets. Wrangler 4.172.1 completed the Worker dry run at 815.49 KiB, 131.74 KiB gzip.                |
| Playwright and axe                                          | 24 passed on Chromium 156.0.8078.79. Zero axe violations for the selected WCAG 2.0–2.2 A and AA rules on the scanned states.                                                            |
| Local and external links                                    | Local routes, asset links and page fragments passed the browser request checks. All nine distinct GitHub destinations returned HTTP 200.                                                |
| Dependency and secret scans                                 | `npm audit --audit-level=high` reported zero known vulnerabilities at all severities. Gitleaks 8.24.2 reported no findings in the available Git history or the current source snapshot. |
| Workflow                                                    | `actionlint` 1.7.11 and `git diff --check` passed locally. Hosted GitHub Actions execution remains unverified.                                                                          |

The browser checked the skip link, mobile menu with Tab, Enter and Escape, FAQ disclosure, tab switching, dialog focus and restoration, reduced motion, persisted and invalid theme choices, and responsive layouts at all seven requested widths. Reflow checks exercised a 320 CSS px viewport and separately doubled base text size at 640 CSS px. A separate Chromium profile test verified actual 200% and 400% browser zoom from a 1280px window. The homepage and documentation reflowed to 640px and 320px without horizontal overflow. The homepage menu and documentation tabs and dialog remained keyboard operable at both zoom levels. The 23 existing browser checks were retained and a static-export performance regression check was added. Physical devices, screen readers, Firefox, and WebKit remain unverified.

Static responses were checked for CSP, frame protection, no-sniff, referrer and permissions policies. Browser runs checked for same-origin requests and runtime or CSP errors on the homepage. The site uses fixed static content and allowlisted string values for its theme key. It has no cookie or tracker code. The security report leaves the release and disclosure-contact decisions with the owner.

### Mobile performance investigation

The actual mobile LCP element was the hero H1, “Discover. Qualify. Connect. Grow.” Lighthouse identified render-blocking CSS and the theme script, late discovery of the Outfit WOFF2, and unused JavaScript in the two main framework chunks. The hero concept is CSS and local Lucide SVG markup. It has no raster hero image. The supplied 2048 × 2048 logo is 200,114 bytes. The masthead logo still loads eagerly with low fetch priority and asynchronous decoding. The repeated footer logo is lazy, and both retain the original PNG.

The homepage and 404 now ship HTML and the small theme and navigation script without Next hydration requests. The hash-authorized pre-paint script applies the stored theme without a blocking fetch, and native disclosures retain keyboard access. The build preloads the same self-hosted Outfit Latin WOFF2 used by CSS. Inter remains locally loaded with its existing font-display policy. Documentation retains React hydration for tabs and its dialog. The limited CSS entrance animation and reduced-motion rules are unchanged. Fingerprinted static files are served with immutable caching and local HTML remains revalidatable. No new runtime dependencies were added.

The previous local mobile run scored 74 with 5.6 s LCP and 220 ms TBT. The optimized homepage transferred 336 KiB per cold run, down from approximately 842 KiB in the earlier measurement. Neither preview used transport compression. The six final measurements used fresh Lighthouse runs, the default simulated Lighthouse 13.4.0 mobile and desktop presets, local Chromium 156.0.8078.79, and the production export on loopback. No throttling, CPU, or viewport parameters were overridden.

| Profile | Run        | Performance |         LCP |      TBT |        CLS |
| ------- | ---------- | ----------: | ----------: | -------: | ---------: |
| Mobile  | 1          |          99 |     1.973 s |     0 ms |     0.0000 |
| Mobile  | 2          |          99 |     1.958 s |     0 ms |     0.0000 |
| Mobile  | 3          |          99 |     1.964 s |     0 ms |     0.0000 |
| Mobile  | **Median** |      **99** | **1.964 s** | **0 ms** | **0.0000** |
| Desktop | 1          |         100 |     0.436 s |     0 ms |     0.0005 |
| Desktop | 2          |         100 |     0.434 s |     0 ms |     0.0005 |
| Desktop | 3          |         100 |     0.424 s |     0 ms |     0.0005 |
| Desktop | **Median** |     **100** | **0.434 s** | **0 ms** | **0.0005** |

Accessibility, Best Practices, and SEO scored 100 on every run. The lab medians meet all requested targets. Real-user mobile performance, host routing and response headers, and production cache behavior require validation on the eventual host. Raw Lighthouse JSON is preserved in the task workspace under `/workspace/work/reconciliation/bench/`.

### Review status

The branch is ready for a pull request once the owner authorizes it. The comparison with the older report remains limited by the missing tree. Phase 02 remains a static public site plus the existing independent Worker. The software license and private vulnerability intake channel still need owner approval before publication. Until intake is set up, the site points to the repository Security page and tells readers to keep sensitive details out of public issues. GitHub-hosted CI and the deployment configuration remain unverified.

## Local preview

For Windows review, extract `LEADORA_Phase_02_Preview.zip`, install Node.js 24 LTS if needed, and double-click `scripts\preview.cmd`. It uses the included `out` files and Node built-ins, with no npm installation. Open the loopback URL shown in the command window on the same Windows PC. The extracted Node server is tested on Linux. The Windows launcher has received source review only.

Use Node 24.22.3 and npm 11.19.1. Run `npm ci --ignore-scripts`, `npm run build`, and `npm run preview -w @leadora/web` from the project root. Open `http://127.0.0.1:4173/` or `http://127.0.0.1:4173/docs/`. Use `npm run dev:web` for the Next development server on port 3000. In a second terminal, `npm run dev:api` serves the original local health resource on port 8787. For a restricted Cloud workspace, point npm's cache and Wrangler’s XDG configuration directory at writable task paths.

## Owner review checklist

- [ ] Review the homepage, workspace concept, documentation, 404, and all six captures.
- [ ] Confirm the brand treatment, wording, and planned-feature status.
- [ ] Review the component API, verification evidence, security headers, and measured performance.
- [ ] Confirm the project license and approve a private security reporting channel before publication.
- [ ] Confirm Phase 02 acceptance before starting Phase 03.
