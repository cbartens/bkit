Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 1, 2, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 plan groups verified.

## Integration Gaps

0. The groups work together as found in holistic attempt 1: Task 6 (group 2) fixes the Task 2 test from group 1, and Tasks 7 and 8 (group 2) supply Task 5's read-back and scratch-consumer receipts. Since attempt 1 (`4e9c487cd`), only `.bkit/core/.bkit/workflows.md` and its rendered copies (`.bkit/workflows.md`, `.bkit/instructions.md` § cross-step-invariants, `.bkit/version` hash), `ship-invariants.test.ts` and ledgers changed; no engine source, so the `build.plan` ask-only reader, the ship `decisions pending --defer` route, the authority table, the summary wording and the posted #260 prompts still describe the same behaviour.

## Previously Attempted

`build-plan-verify-holistic-1-1.md` (CONCERNS, 1 gap: stale `Confirm Assumed Items` in `workflows.md` § Cross-step invariants). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it and edited `ship-invariants.test.ts` (the gap below). Group verifies: `build-plan-verify-1-1.md` (FAIL, closed by `build-decision-1-2.md` and Tasks 6-8), `build-plan-verify-2-1.md` (PASS).

## Notes

- Feature diff `tmp/bkit-diff-1335-plan-review-ignores.md`: shown whole (no `partial diff coverage` line).
- Attempt-1 gap is closed: `.bkit/core/.bkit/workflows.md:271` now reads "debug's Loop Question and ship's Merge Question offer no answer", and both rendered copies match.
- Runs by this verify, under the private TMPDIR:
  - `pnpm bkit:test:file` over `ship-invariants.test.ts`, `settings.test.ts`, `counters.test.ts`, `workflows.test.ts`, `summary.test.ts`, `question-option-format.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `render/trackers.test.ts`, `tools/instructions.test.ts`: 10 files, 1451 passed.
  - `workflows.integration.test.ts`, `core.integration.test.ts`, `ship-verdict.integration.test.ts`: exit 0, 3 files, 216 passed.
  - `node dist/cli.js check` exit 0 (16 advisories); `pnpm bkit:check:dist` exit 0; `tsx .bkit/core/engine/tools/instructions.ts` (dry run) exit 0 with no output; `pnpm bkit:graph:check` exit 0 ("docs/capabilities.md matches a rebuild at d2bf5bafd"). None left a tracked change.
- Holistic gate: `build-holistic-gate-1-1.md` failed 1 unit test (`ship-invariants.test.ts`); the remediation's gate log `.git/bkit-outbox/1335-plan-review-ignores/build-plan-gaps-remediate-holistic-1-1-gate.log` ends "every stage passed" (204 files, 10563 passed, 3 skipped).
- New friction row: `bkit:generate failed` at the remediation's finish. The checks above show the generated outputs in sync, so no stale output remains.
- Task 3 is left off `Tasks` only for the gap below; its DONE WHEN otherwise holds and its tests pass. Its `bkit-ship.md` Merge Question sentence stays owner-accepted (Q138 A in `build-decision-1-2.md`).
- Tasks 1, 2, 4, 5, 6, 7, 8: satisfied, as in holistic attempt 1; nothing in their scope changed since. Q135 A keeps `bkit.workflows.build.plan.maxAttempts` on the branch.
- `scripts/gate/bkit-text-ceiling.json`: unchanged since attempt 1; `rules` 5751 to 5745 and `workflows` 58512 to 58207 are lowered ceilings with unchanged reasons, so no gap.
- `DETAILS.md` and `docs/capabilities.md` change only the generated graph edge count, as earlier verifies noted; they are docs, not check-controlling files.
- Test-first audit: no holistic audit report supplied.
- Derived Test Matrix: every row maps to a task whose tests exist and pass; the @live row is Task 7's receipt.
- Documentation Updates: every row is done. No `docs/observability.md` logging duty applies.
- Outside scope, as before: `decisions.ts:508` and `:523` still name provenance step `ship-confirm-decisions`.

## Identified Gaps Log

1 gap, needs the owner.
TASK 3: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `ship merge limit follows the Decision order when ask is false` — sensitive-file change outside the approved `Sensitive-file changes` list: holistic remediation attempt 1 (`d2bf5bafd`) replaced the two expectations `Recommended: none — only you can accept it` and `Default if unanswered: written as a needs-decision deferral` (text of the Confirm Assumed Items question Task 3 removed, which turned the holistic gate red at `build-holistic-gate-1-1.md`) with `Ask nothing and wait for nothing` and `/decisions pending[^\n]*--defer/`. The file is a workflow audit test, the same kind as the listed `question-option-format.test.ts` and `workflow-shape.test.ts`, but it has no row; the plan says to stop before any change outside the exact list, and the owner's Breaking Changes tick says any further protected change needs separate approval. The replacement matches the approved ship list-and-defer behaviour and the file passes, so only the owner's approval of this exact change (or a different fix he chooses) closes it — Fixable: false
