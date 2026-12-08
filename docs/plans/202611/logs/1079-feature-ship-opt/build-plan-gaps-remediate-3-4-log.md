Verdict: FAIL
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: `updates in-tree map links and registers one canonical index row` — repo-scoped rewriteMapHref (origin slug match) applied in .bkit/core/engine/install/project-docs.ts; test passes (48/48 in project-docs.test.ts)
DONE — Gap 2: `rejects symlink escape unreadable and concurrently changed migration inputs` — `skipped` list plus warning for symlinked, non-regular or unreadable Markdown files applied; test passes; dist/install/project-docs.js regenerated with `pnpm build` (patch dist hunk not applied by hand); DETAILS.md and docs/capabilities.md hunks already present, no edit
BLOCKED — Gap 3: tsc `project-docs.test.ts(1267,27): Property 'skipped' does not exist on type 'AreaMapMigrationReport'` — the error is in the locked test: its local `interface AreaMapMigrationReport` (project-docs.test.ts:823) lacks `skipped`, and `runAreaMigration` returns that local type. No source change can fix it; the planned test needs a rewrite (add `skipped: string[]` to the interface) by the tests step or group 4 takeover.
