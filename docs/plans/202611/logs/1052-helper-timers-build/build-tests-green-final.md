Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1052-gate-evidence-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "captures the original local gate generation at completion" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "isolates two overlapping executed gates sharing requested output paths" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps a queue-only contender from changing another gate's evidence" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "preserves the formal result when local evidence capture is unavailable" | red | passed |
| 1 | `.bkit/core/engine/ledgers/status.test.ts` "validates optional local evidence references without rejecting older rows" | changed | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "does not attribute a later report generation to the original suite" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "compares distinct classes in one file with one runner invocation" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "requires one proven observation for each original occurrence" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps formal counts when original evidence is incomplete or legacy" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "preserves pinned plain base numbers and nested-report case order" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "returns unknown for two formal failures sharing one journal and normalized log" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps gate generations separate across resume and reused log retries" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "recognizes passing reports and custom logs by captured provenance" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "recognizes an unchanged prior diagnostic output on the next invocation" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "rejects source edits and unsafe generated output claims" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "invalidates passing observations when source or capture changes during comparison" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "retries status append lock when a competing holder releases between stat and read" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses to append a test-run row unlocked when the status lock stays held past timeout" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "reports its own execution logBytes even when a concurrent run replaces the shared compatibility log" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "publishes compatibility reports atomically without mixing or crashing on a concurrent clear" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite symlink targets at log or artifact paths during tests run" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "does not match an original failure missing classname to a named rerun class" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "keeps source verified after a prior checkout-relative diagnostic output is removed" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress credits a verified lock wait when checkout is passed through a symlink" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/junit.test.ts` "inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/junit.test.ts` "checkoutRelPath resolves symlinked directories before checking checkout containment" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite a symlink target at --out" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to append to symlinked status file targets during tests run" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/junit.test.ts` "reportFailures skips live and dangling symlinked xml files while preserving recursive order" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "refuses to overwrite symlink targets under the base rerun log directory" | red | passed |

## Gaps

None.

## Unproven

- Task 1 `.bkit/core/engine/ledgers/status.test.ts` "validates optional local evidence references without rejecting older rows" — the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION; the owner answers it at the end of the build
