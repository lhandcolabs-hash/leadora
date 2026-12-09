# Development phases and gates
1. Foundation: inspect workspace, initialize Git locally if absent, pin compatible versions, create minimal npm workspace web/API, lint/typecheck/tests/build, local health endpoint, static export, .gitignore/.env.example, CI template, architecture decision record, threat model draft. No auth, feature implementations, deploy or remote push yet. Acceptance: actual install/build/test results, no secrets, no fabricated metrics, documented commands.
2. Design system and public pages: reviewed skill, design tokens, responsive shell, approved layouts, accessibility tests. Unimplemented features not advertised as working.
3. Auth/database/security: reviewed auth library and cookie/routing model; migrations, tenant isolation, authorization and security regression tests.
4. Real discovery: source-policy review, small live test of permitted providers, provenance, dedupe, budgets, truthful partial results.
5. Contacts/verification: permitted website enrichment with safe egress or disable arbitrary fetching; verification semantics.
6. Audit/scoring/matching: measured evidence, configurable rules, security tests.
7. Lead management/maps/history: access-controlled CRUD, map licensing and fallback.
8. Outreach/CRM/follow-ups: drafts only, accessible pipeline and reminders.
9. Analytics/import/export/integrations: actual metrics, safe imports and exports, optional free AI.
10. Admin/PWA: least privilege, quota controls, public shell cache only.
11. Security/quality: threat model review, test matrix, scans, authorized staging ZAP, responsive/accessibility, backup restore, quota and failure tests. No public deployment if critical/high exploitable findings remain.
12. Docs/release: license confirmation, policy accuracy, clean history, public repository review, staged deployment with owner permission, rollback plan, private beta then public access. OSS application only with truthful actual impact.
