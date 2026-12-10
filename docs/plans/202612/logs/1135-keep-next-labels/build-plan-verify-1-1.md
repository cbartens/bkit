Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None in this fresh run. The brief identifies a separately preserved earlier attempt; its work is not verification evidence for this group.

## Notes

Reviewed the five task blocks in `build-brief-1-1.md` against `build-diff-1-1.md` and the current checkout at `e3770dfac9fdbb2e1e3c51e3d00704c63e7e3b69`. Read the test-author and implementation logs and the enforced `build-tests-green-1-1.md` audit. The plan's Derived Test Matrix maps to Tasks 1–4 and their named suites; Task 5 covers generated output and scratch-consumer verification. The supplied plan has no separate Documentation Updates table; its documentation requirements are in Tasks 3–5.

Task 1's transition arithmetic, flag validation, GitHub/Linear writes and real CLI integration are present. Its three-provider test is still red: the supplied audit reports `jira: expected [ 'next:build' ] to deeply equal [ 'customer', 'bkit:plan', …(2) ]`. In `issues.test.ts`, `checkNextProviderWrites` returns existing `fields.labels` only for `executeRead`; `tracker.ts` `readLabels` calls `getJiraIssue` with `view: "evidence"` and reads that response's `fields.labels`. The fixture therefore supplies an empty existing-label set. This is a test-fixture defect, not evidence that the existing provider read contract should change. Correct it through the supported test-author route, retaining the named test and every preservation assertion, then establish genuine baseline-red and implementation-green evidence. A code-only remediation must not rewrite the immutable planned test or switch production reads to the fixture's unsupported contract.

The audit's non-null `Fixable: true` classification is retained as required. This report neither authorizes a test rewrite nor treats the owner's authorization as completed work or acceptance of a failing test. Task 5's gap is the same root cause affecting a separate DONE WHEN criterion, not a second independent defect. Both tasks remain off the Tasks line.

Task 2 is satisfied by the exact debug-command target predicate, clearing stale queue labels on other failures, the real Auto failed-on route, merged-ship ordering and the real dispatcher/filesystem integration. `tmp/1135-code-task2.log` records 258 passing workflow unit/integration tests; the supplied green audit separately records the Auto case passed. Existing failure logging, lock release and provider error handling remain in their existing paths, consistent with `docs/observability.md`.

Task 3 is satisfied by design's emitted-plan count, plan's build queue, both build endings' ship queue, PR/direct-dev debug distinction, merged clearing, and build's explicit post-code versus prerequisite failure routing. Tracker fallbacks retain the full printed label set; Linear retains create-before-write and separate state writes. Task 4's rules, instruction store, workflow headers, catalogs and reconciliation prompt implement independent queue labels, preserve review state and leave bare Auto routing precedence unchanged. The new tests use Rules and Clauses through their respective parsers. `tmp/1135-docs-verified.log` records 550 passing instruction/source/workflow tests; the audit records all four planned Task 3/4 cases passed. `tmp/1135-generate-final.log` records 304 passing render tests and one updated snapshot matching the build workflow changes.

Task 5's compiled issue/workflow modules and host mirrors are present in the group diff. Its generation log includes the build; `tmp/1135-source-upgrade-last.log` reports zero conflicts and zero pending writes, and `tmp/1135-check-last.log` reports `0 write(s) would occur.` The check also emits 14 advisories; zero drift is not a claim of zero advisories. `tmp/1135-dogfood.log` records phase/next handoff and phase-start clearing persisted on disk with auto and unrelated labels preserved. These successful portions do not satisfy the required all-affected-suites-pass condition.

The changed-file gate remains FAIL. Its earlier related batch included a workflow-header failure subsequently covered by the passing targeted run; its final named batch and the green audit still include the Jira failure. No retry-only success or gate failure is silently treated as passing. Tests and gates were not rerun by this verifier, as directed; the results above are attributed to the supplied actual execution evidence, not new executions.

Test-first audit: enforced; one not-green gap, no unproven tests, no taken-over section, no updated-tests section and no test-loosened finding. Already landed: `tracker.test.ts` `writeLabels creates missing next:* label on linear before updating issue labels and state` passed at red because the existing adapter already creates missing labels before separate label/state writes; the test author accepted that existing behavior and green records it passed. The implementation's changed existing failed-on expectation reflects the planned stale-next clearing behavior, rather than loosening the immutable new provider test.

Language-server retrieval was attempted, but activation was unavailable and the configured project's server rejected the ignored worktree path; focused text reads supplied the source evidence. Review was limited to the assigned group and relevant source/test/doc diff sections; repeated generated mirrors were corroborated through generation and zero-drift evidence. No code, plan, ledger or unrelated file was edited, and no build, install, gate, commit or publication was run. The known fixture defect is retained in the gaps below for the caller's normal failure-ledger handling; searches found no matching existing ledger row.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` — not-green — Fixable: true
TASK 5: Affected unit/integration suites do not all pass: the Task 1 three-provider case remains red for Jira, so its required passing-suite criterion is unmet despite successful generation, upgrade, zero-drift check and scratch-consumer evidence. Resolve the same fixture gap through the supported test-author route and obtain passing affected-suite evidence — Fixable: true
