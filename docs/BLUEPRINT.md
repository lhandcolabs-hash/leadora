# LEADORA — product blueprint v1.0
Product: LEADORA, The Product Of LH & Co. Labs. AI Lead Intelligence SaaS, Web App + PWA. Domain target leadora.lhandcolabs.com. USA first; worldwide later. Initial user LH & Co. Labs; private beta before public hosted registration. Open-source and free core, cloud + self-hosted distribution. AGPL-3.0 is the proposed license baseline; owner must confirm before publication. No mandatory paid providers, no Ollama. 100 leads/day is a target, not a guarantee. Existing Codex entitlement has usage limits. Hosted quotas and availability vary. Never auto-upgrade billing.

## Scope: 25 modules
1. Authentication: Google/GitHub OAuth, account/profile/session management, logout/deletion, personal workspace; team roles later.
2. Dashboard: real counts, recent activity, daily goal, conversion metrics, contact availability, no-website opportunities; empty states on new accounts.
3. Discovery: US states/city/ZIP/radius, multiple categories, website/contact/social availability, verifiable age, target 10/25/50/100, priority, search progress/cancel, partial results and quota errors.
4. Business profile: name/category/address/city/state/ZIP/country, description/opening date only if sourced, website and public business phone/email/social/WhatsApp, source URL and timestamp per field.
5. Website finder: available, no website found, social only, inaccessible during check, needs review; absence is not proof.
6. Audit: HTTPS, viewport/meta/headings, contact page, bounded broken link checks; actual browser performance/accessibility only when measured, report method and date; downloadable report.
7. Contact finder: permitted public business contacts from sources/official sites, syntax/domain/MX checks where available, no personal data harvesting or guessed contacts.
8. Verification: provenance, freshness, syntax, reachability, manual confirmation, dedupe; no guarantee of deliverability or ownership.
9. Scoring: explainable configurable 0–100 opportunity score, default bands 90–100 hot, 70–89 high, 50–69 medium, 30–49 low, below 30 weak; not purchase probability.
10. Service matching: website development/redesign, landing pages, responsive/performance, UI/UX, SEO, graphic/logo/branding, software; subjective needs require manual evidence.
11. Lead management: table search/sort/filter, bulk select, CRUD, notes, custom fields, tags, favorites, archive, duplicate merge, details.
12. Map: geographic markers/filter/clustering, accessible list fallback, attribution, permitted tiles only; no tile service assumed unlimited.
13. Outreach: editable email/IG/FB/LinkedIn/WhatsApp/call/proposal/follow-up drafts, tone/language/length; free template engine; optional AI; never auto-send spam.
14. CRM: new, qualified, contacted, replied, interested, proposal, negotiation, won/lost; history, deal values, accessible drag/drop alternative.
15. Follow-ups: tasks/dates/overdue/in-app reminders; external reminders only if feasible without paid dependency.
16. Saved searches/history: reusable filters, rerun, compare, new businesses; respect quota.
17. Import: CSV/XLSX/JSON/manual, preview, mapping, validation, dedupe, errors.
18. Export: CSV/XLSX/JSON/PDF audits, selected/filtered/custom columns, workspace backup/restore, safe spreadsheet cells.
19. Analytics: actual discovery, category/location, contacts, website opportunities, response and conversion metrics; define denominators.
20. Business profile: organization/logo/services/market/goals/templates/scoring preferences.
21. Integrations: permitted OSM/Overpass/open government datasets/official sites; optional user-configured free AI; source health and quota status.
22. PWA: manifest/icons/standalone/install/update, offline public shell only initially; discovery online; no private cache by default.
23. Admin: protected user/usage/job/provider/error/abuse/feature flags/maintenance/config/security events; no unrestricted private lead access.
24. Security/privacy: see SECURITY.md; account/data export/deletion, policy pages, audit, backups.
25. Developer center: README, installation/self-hosting/API docs, contributions, issues, changelog, releases, roadmap, license/third-party notices/security disclosure.

## Architecture baseline
TypeScript npm workspaces: apps/web (Next.js static export, React, Tailwind, shadcn/ui, Lucide, Motion sparingly, TanStack Table, Recharts); apps/api (Hono Cloudflare Worker); packages/core, database, discovery, intelligence, security, exports, ui as needed, not empty shells. D1 + Drizzle cloud; SQLite self-hosted via explicit adapter and separate runtime, verify compatibility rather than assuming D1 runs everywhere. Zod schemas shared across trust boundaries. Cloudflare Pages frontend with same-origin /api routing to Worker preferred; document actual routing and cookie/CSRF model before auth. No server-only Next features in static export. Choose supported stable package versions and pin lockfile; review upstream compatibility before coding. Vitest, Playwright, axe-core; CI. Leaflet or MapLibre selected after source policy review. PWA service worker never caches authenticated API responses. No local LLMs. Cloud processing for optional AI, explicit opt-in, redact sensitive information, no automatic AI actions.

## Data design
Users, identities, sessions, workspaces, workspace_members, leads, lead_sources, lead_contacts, lead_scores, search_jobs, saved_searches, website_audits, crm_activities, outreach_drafts, follow_ups, audit_logs, usage_limits, user_settings. Workspace scope on every private entity; foreign keys, unique constraints, indexes, timestamps, migration tests. Define API contracts and pagination/error shapes before implementation. Provider adapter returns records + field provenance, status, timestamp and licensing; bounded retries, timeouts, pagination, per-provider budgets, caching permitted by terms. OSM ODbL attribution and downstream database obligations separate from software license. Public Nominatim not for bulk discovery; public Overpass not unlimited production infrastructure. No Google Maps/social scraping or circumventing platform restrictions. Validate actual data coverage before public promise. CSV/manual import always available. No SMTP mailbox probing or fake verification. Establish deletion/retention and suppression workflows before public launch.
