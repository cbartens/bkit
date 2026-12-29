Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 22: unmerged paths error message from scripts/graphify/bkit-graphify.sh:475
WROTE — TASK 22: `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched`
SOURCE — TASK 23: RULES_FILES and AUDIT_DIRS/AUDIT_FILE corpus definitions from .bkit/core/engine/tools/instructions.ts:234-237
SOURCE — TASK 23: canonicalHashes root and installed mirror entries from .bkit/version:3-11
SOURCE — TASK 23: planChanged instructions and bkitCheck fields from scripts/gate/bkit-gate-changed.mjs:260-264
WROTE — TASK 23: `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md`
SOURCE — TASK 24: CAPABILITIES_DOC, DRIFT_RULES, EAGER_RULES and GRAPH_EMBED_DOCS from scripts/graphify/bkit-graphify.sh:50-89
SOURCE — TASK 24: planChanged graphCheck field from scripts/gate/bkit-gate-changed.mjs:264
WROTE — TASK 24: `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs`
