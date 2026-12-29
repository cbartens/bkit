Verdict: PASS
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: Task 17 matrix rows added: refuse-once recoverable (stash pop and filter-branch refuse-once on every row; reset --soft like stash push), skipCi (allow), limits.depth (deny on every row), lost-work cleanup (git reset like stash push in refuse-once.json); MATRIX_LISTS accepts dotted list paths; verdicts derived by running all five hosts, 25 matrix tests pass, oxlint clean. limits.deadline stays out: a test row cannot reliably trigger a parse timeout (.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts)
DONE — Gap 2: Task 14 settings-ask-rules.test.ts passes now (2 tests passed) with the ask key removed from .claude/settings.json (.bkit/core/engine/audits/templates/settings-ask-rules.test.ts)
DONE — Static gate: exit 0 (node dist/cli.js tests changed --base=32527dc6b --fallback=bkit:gate:static; no rerun needed)
