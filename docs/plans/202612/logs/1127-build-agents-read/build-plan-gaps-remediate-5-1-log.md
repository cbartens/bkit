Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

BLOCKED — Gap 4 (TASK 18): decision row `1127-build-skills-read-by-path-via-brief` still says holistic reads `build-install-skills.md` — `bkit-build-plan-gaps-remediate` is not in `KIND_WRITERS.decision.subagents` (`.bkit/core/engine/ledgers/telemetry.ts:442`), so `bkit ledgers append` refuses its row, and a hand edit of `docs/decisions.jsonl` is forbidden by `.bkit/jsonl.md` § Write Idiom; the orchestrator or `bkit-plan-update` must append the revised row
