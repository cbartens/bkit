Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: ASK_POINTS from .bkit/core/engine/shared/settings.ts:88
SOURCE — TASK 1: PRE_STATUS_WAIT from .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:27
SOURCE — TASK 1: catalogSection from .bkit/core/engine/tools/instructions-sources.ts:643
SOURCE — TASK 1: parseRuleEntries from .bkit/core/engine/tools/instructions-sources.ts:150
SOURCE — TASK 1: ruleBullets from .bkit/core/engine/tools/instructions-sources.ts:124
SOURCE — TASK 1: tableRowsUnder pattern from .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts:267
SOURCE — TASK 1: Q1 — CI run and Q1 — Sensitive file from .bkit/core/workflows/bkit-debug.md:388,628
SOURCE — TASK 1: Sensitive files, UNPROVEN, CHECK_HARM, UNSETTLED pauses from .bkit/core/workflows/bkit-build.md:218,228-231
SOURCE — TASK 1: reason=draft wait from .bkit/core/workflows/bkit-design.md:307
SOURCE — TASK 2: Sensitive files, Tracker issue creation, Commit only your files, Fix code not gates, Decide or ask, Auto-apply from .bkit/core/.agents/rules.md:54,85,101,125,165-166
SOURCE — TASK 2: decision-record-owner-words, gate-opt-out-forbidden, sensitive-file-blocked, sensitive-file-fix-now from .bkit/instructions.md:4320,9228,9248,9263
WROTE — TASK 1: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose`
WROTE — TASK 1: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ASK_POINTS entry and workflow wait maps to a classified row`
WROTE — TASK 1: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager`
WROTE — TASK 2: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 rules and prompts never delegate authority to the manager`

## Notes

- `pnpm exec prettier --check .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` passed.
- `pnpm bkit:lint:file .bkit/core/engine/audits/workflows/ask-point-authority.test.ts` passed (0 warnings, 0 errors).
- Skipped local `pnpm bkit:test:file` run because 1-minute `sysctl -n vm.loadavg` was `13.78` (>= 10); Step 7 `bkit tests red` will run it.
