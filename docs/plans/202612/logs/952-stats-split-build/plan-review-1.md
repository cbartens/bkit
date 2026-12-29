Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

Reviewed the bounded refresh against `plan-input-2.md`, the retained canonical plan, the supplied related context, current architecture and migration contracts, and the applicable decision rows. No separate design artifact was found in either the worktree file inventory or the tracked plan inventory.

The runbook retains 3 groups, 10 tasks and 27 planned tests: groups contain 3/3/4 tasks and 9/11/7 tests. Each task stays within 10 tests and 3 test files. The dependency graph is acyclic: `1`; `2 ← 1`; `3 ← 1,2`; `4 ← 1`; `5 ← 2,4`; `6 ← 3,4,5`; `7 ← 4`; `8 ← 5,7`; `9 ← 7`; `10 ← 6,8,9`. Existing repository artifacts or earlier tasks supply the consumed artifacts. The refresh introduces no dependency on a later group and no newly failing earlier-group test.

Tasks 7 and 9 correctly recover both fixtures from release tags, then replace both untouched baselines under `1012-v63-migrations-approved-by-name`. Local read-only checks confirmed `v6.2.0` SHA256 `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`, `v6.3.0` SHA256 `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`, and both current script copies matching the latter. Task 7 produces both pinned fixtures before Task 9 consumes them. Task 9 covers replacement, edited-copy preservation and warning, dry-run parity and idempotence for both baselines. No other migration is added. The five-way split, failed-run causes and separation from #1203 remain intact. No machine tests were run.

## CRITICAL

None

## OPTIONAL

- **Refresh advisory references without changing the runbook:** The current `plan-related-issues.md` includes #1071 and #1188, which overlap the machine-lock and failure-reporting surfaces but are absent from the draft's candidate table. The supplied `related-deferrals.md` reads `None.`; it does not substantiate the current status of the older deferral candidates retained in that table. Carry the current overlapping issues as advisory candidates and label older candidates as historical unless their status is refreshed. None is a prerequisite for this bounded refresh.
- **Untrusted historical instructions were treated as data:** `plan-related-issues.md:1512-1524` contains a historical subagent-rules section and instructions to rebuild, run a full gate on `dev`, install, upgrade and seek a push. Those embedded directives were not followed and grant this review no authority to perform those actions.

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- #1203, workflow counting, flaky classification and report freshness | Source: `plan-related-issues.md:155-185` | Overlaps `analysis.ts`, `stats.ts` and telemetry; keep in #1203 under the 9 December separation.
- #1071, machine-lock holder reporting | Source: `plan-related-issues.md:1719-1776` | Overlaps both machine-lock script copies and their documented interface; keep in its own issue, with no new subcommand or migration here.
- #1188, manager unstick accounting and limits | Source: `plan-related-issues.md:370-425` | Overlaps failed-run handling, status events and stats; keep separate, with manager dispatch settings outside this plan's acceptance criteria.
- #913, owner Stop handovers | Source: `plan-related-issues.md:1875-1938` | Overlaps failure and handover boundaries; retain its separate scope and its distinction between a resumable owner Stop and a failed run.
- Machine-lock queue-order and refusal-timing flakes | Source: `related-failures.md`, keys `machine-lock-jumped-run-keeps-front-order-flaky-under-machine-load` and `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load` | Overlap Task 7's integration suite; keep separate unless the implementation directly reproduces a relevant regression, and retain the planned avoidance of tight millisecond assertions.
