Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — Gap 2: lint-staged test under `pnpm -s` — env() drops npm_config_reporter; `pnpm -s bkit:test:file` passes 3 of 3; ledger row lint-staged-test-unstaged-case-fails-under-pnpm-silent corrected and closed (.bkit/core/engine/audits/repo/lint-staged.integration.test.ts, docs/failures.jsonl)
DONE — Gap 3: lint-staged test under a Corepack pnpm shim (manager's landing review) — beforeEach copies packageManager into the scratch package.json; 2 failed and 1 passed before, 3 of 3 passed after (.bkit/core/engine/audits/repo/lint-staged.integration.test.ts, docs/failures.jsonl)
BLOCKED — Gap 1: `no test file sets a bare numeric test or hook limit` — the manager limited edits to beforeEach and env(), and the limits are in the three recorded planned it() cases, so this needs a tests-step rewrite: `{ timeout: 120_000 }` to `{ timeout: localLimit(120_000) }` with `import { localLimit } from "../../../../../vitest.timeout-budget";` (docs/failures.jsonl lint-staged-test-sets-bare-test-limits)
BLOCKED — Holistic gate: the one run (.git/bkit-outbox/1321-commit-lint-staged/build-holistic-gate-1-fix.log, taken before the Gap 3 edit) failed on stage unit, 1 failed and 11217 passed, the Gap 1 test; not rerun, on the manager's instruction
