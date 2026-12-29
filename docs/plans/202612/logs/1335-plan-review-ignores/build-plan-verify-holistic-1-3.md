Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 plan groups verified.

## Integration Gaps

0. The four groups work together:

- Group 2 closes group 1's gaps: Task 6 fixes Task 2's resume test, and Tasks 7 and 8 supply Task 5's read-back and scratch-consumer receipts.
- Group 3's Task 9 changes only the order of writes in `decisions pending --defer` (`decisions.ts`, `dist/commands/workflow/decisions.js`). Ship's List and Defer step (Task 3) still calls it with the same flags, and every group 1 `ship-verdict.integration.test.ts` case still passes with that order.
- Group 3's Task 10 landing sentence (`.bkit/core/.bkit/workflows.md:1156`) and Group 4's Group `2` bullet name the same command. Task 4's `ship and local landing report assumptions without another question` still passes next to Task 10's `local landing claims a deferral only where a command writes it`.
- Group 4's Task 11 reverses Task 4's "only the owner answers an enabled plan review" on purpose, under owner answer Q157 A (decision row `manager-answers-ask-true-points-escalates-only-when-unsure`). Task 11 took over Task 4's test, so the source table, the rendered `.bkit/workflows.md`, the `Owner-only questions` clause in both `rules.md` copies, `docs/testing.md:813` and the test all describe the same Group `2` `manager` row.
- Task 12's summary rule and the Group `2` CONCERNS sentence agree, and `docs/observability.md` states the same rule.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 gap (stale `Confirm Assumed Items` wording in `workflows.md` § Cross-step invariants). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it.
- `build-plan-verify-holistic-1-2.md`: FAIL, 1 `Fixable: false` gap (the unlisted `ship-invariants.test.ts` change in `d2bf5bafd`). `build-decision-1-3.md` Q1 settles it: `bkit decisions answers` shows `Accept`, `by: owner`, `assumed: false`, 2026-12-26. The branch diff of that file still holds exactly the two accepted expectations.
- Group verifies since then: `build-plan-verify-3-1.md` (FAIL) → `build-plan-verify-3-2.md` (PASS, Tasks 9, 10, 14), and `build-plan-verify-4-1.md` (CONCERNS) → `build-plan-verify-4-2.md` (PASS, Tasks 11, 12, 13).

## Notes

- Feature diff `tmp/bkit-diff-1335-plan-review-ignores.md`: shown whole, with no `partial diff coverage` line. It has 60 files, and they match `git diff $(git merge-base HEAD dev) HEAD`. The merge-base is `d55144b4a`.
- Runs by this verify in the worktree:
  - `pnpm build`: exit 0, and it left no tracked change, so `dist/` matches the source.
  - `pnpm exec vitest run` over 11 files: `settings.test.ts`, `counters.test.ts`, `workflows.test.ts`, `summary.test.ts`, `decisions.test.ts`, `question-option-format.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `ship-invariants.test.ts`, `render/trackers.test.ts`, `tools/instructions.test.ts`. Result: 11 files, 1559 passed.
  - `workflows.integration.test.ts`, `core.integration.test.ts` and `ship-verdict.integration.test.ts`: 3 files, 219 passed.
  - `node dist/cli.js check` exit 0 (16 advisories). `pnpm bkit:check:dist` exit 0. `tsc --noEmit` exit 0. `tools/cli-doc.ts` exit 0 with no file change. The `tools/instructions.ts` dry run exited 0 with no output. `pnpm bkit:text:ceiling check` printed `ok — rules 5838, prompts 86558, workflows 58207`. `pnpm bkit:lint:prose` reported `passed: true`.
  - `pnpm bkit:graph:check` exit 1: "[graph] DRIFT: docs/capabilities.md is not what this tree produces". Every changed line is a `scripts/harvest` node or edge (for example `178 symbols · 4 files` → `177 symbols · 4 files`, edge `20` → `8` to `n_bkit_core_engine_commands`). This branch does not change `scripts/harvest`, and no task or `DONE WHEN` covers the graph register, so this is not a plan gap. The `Landing chores` rule (`pnpm bkit:graph:refresh` on the staged files) fixes it at the landing commit.
- All 21 `TEST FIRST` tests named in Tasks 1–4, 6, 9–12 and 14 exist in their named files, once each, and those files pass. No added line in the branch's `*.test.ts` diff uses `.skip`, `.only` or `.todo`.
- Task 3 is satisfied: the owner accepted the `ship-invariants.test.ts` change in `build-decision-1-3.md` Q1, and the owner accepted the `bkit-ship.md` Merge Question sentence in `build-decision-1-2.md` Q2 (relayed as Q138 A). Neither is `assumed: true`.
- Task 4 is satisfied. Its "rejects manager substitution for an enabled owner question" clause was replaced on purpose by Task 11 under owner answer Q157 A (decision row `manager-answers-ask-true-points-escalates-only-when-unsure`), and Task 11 took over the test. In the same way, Task 5's prompt text ("relay enabled asks to the owner") and the posted #260 versions (Task 7) predate Q157 A and Q156 B.1. Success Criterion 5 gives the later #260 version to the manager, so this build is not expected to publish it.
- Task 10: the approved wording `bkit decisions pending --defer --root=<worktree>` leaves out `--fid` and `--month`, which `decisions pending --help` marks as required. If an agent runs the sentence exactly as written, the command exits 2 with a usage error. The exact text is owner-approved (Q159 B, Q160 A), and Task 10's `DONE WHEN` requires that string, so this is not a gap. Proposed separately: give the full command in the docs and the manager prompt.
- Task 12: `bkit decisions apply --by` accepts only `headless | owner | rerun` today, so the engine writes no `by: manager` `decision-answer` row yet. The summary's manager branch is proven by `summary.test.ts`, but it fires only once #1300 (manager-answer attribution, out of scope, deferral `1335-other-ask-authority-and-attribution`) lands. The Group `2` "record `by: manager`" wording was already on `dev`. Note only.
- Task 13: a fixed-string search for the other consumer's checkout prefix (taken from the removed lines of `5be2e60be`) found 0 hits, both in the branch's changed files and in the untracked plan logs. The known-hit search on this repo's own path found 10 files. The deferral key's latest row is `status: CLOSED`.
- Task 2 / Q135 A: the branch keeps `bkit.workflows.build.plan.maxAttempts`. The manager deletes it on `dev` after landing, so it does not gate the branch. The `package.json` change is the Q72-approved `build.comments` text only. `build-plan-current.md` (FAIL, Task 2) predates the Q72 row, which now resolves it.
- `scripts/gate/bkit-text-ceiling.json`: `rules` goes from 5844 to 5838 and `workflows` from 58512 to 58207. Both are lowered ceilings with unchanged reasons, so neither is a gap.
- Test-first audit: no holistic audit report was supplied. In the group audits, `build-tests-green-3-2.md` lists Task 9's `ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry` as Unproven (`vacuous`). The owner answers it once, at the end of the build. Takeovers (Task 14 of Task 9's test, Task 11 of Task 4's test, and Task 6 of Task 2's test) match their tasks' `DONE WHEN` and matrix rows, as the group verifies found.
- Decision records `build-decision-1-1.md` to `1-5.md` are all `DECIDED`. None has an item with `assumed: true`.
- Derived Test Matrix: every row maps to a task whose tests exist and pass. The @live row is Task 7's `manager-prompt-readback.md`.
- Documentation Updates: every row is done. Out of scope, to propose separately: the `docs/testing.md:813` authority row does not describe Task 10's command-naming assertion, and `.bkit/core/.bkit/README.md:41` says only that ship writes the deferral, not that local landing does too. Neither is a `DONE WHEN`, and Task 10's approved rows cover only `workflows.md` and `observability.md`.
- No `docs/observability.md` logging duty applies. Task 9's failed deferral still exits non-zero with the error on stderr.

## Identified Gaps Log

None
