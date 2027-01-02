Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2

## Integration Gaps

0. The joins checked between group 1 (Tasks 1 to 4) and group 2 (Tasks 5 and 6):

- **Pointer and list (Tasks 1 and 5):** Whenever `plans summary` prints the pointer to `bkit plans unreviewed`, that command lists the plan once its pause is counted. Both verbs call `planReviewed`.
- **Program word (Tasks 1, 3 and 6):** `plans unreviewed` and the `Owner command:` line print the same escaped bkit path. Both use `resolveBkitBinary(mainCheckoutRoot(…))` and `escapeDoubleQuoted`.
- **Prompts and engine (Tasks 2 and 3):** The five `manage` prompts take `{BKIT}` from the `Owner command:` line, and the engine prints one such line on every host. No prompt writes the `host` file, no engine code reads it, and `.bkit/core/.bkit/workflows.md` does not describe it.
- **Other reader (Task 5):** `bkit tips` counts waiting plans through `pendingPlanReviews`, and its count matched `plans unreviewed` at each step of the scratch run.
- **Guards:** The Claude and Codex `bkit-guardrails.cjs` hooks gave the same verdict (exit 0, no output) for a normal and an escaped owner line. No guard file changed.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS` with one group, before the challenge round added group 2.
- `build-plan-verify-1-1.md` and `build-plan-verify-2-1.md`: `PASS` for groups 1 and 2.
- There is no gaps-remediate log.

## Notes

- **Tests:** `pnpm bkit:test:file` on `plans.test.ts`, `decisions.test.ts`, `repo.test.ts`, `workflows.integration.test.ts` and `workflow-shape.test.ts` passed: 5 files, 937 tests. Each of the 12 `Derived Test Matrix` rows has its test in a task. Both test-first audits record every planned test as red first, then passed, with no gap.
- **Existing tests:** Since the start of group 2, no line was removed from any test file. In group 1, four unplanned tests changed because they expected the old comment or a bare `bkit`; they follow from the planned behaviour.
- **Run from start to finish:** The scratch repo's folder name held `$(…)`, double quotes, backticks and a space, and the plan waited in a linked worktree. The built CLI (`dist/cli.js`) ran behind a pinned `node_modules/.bin/bkit`, with no `bkit` on `PATH`.
  - The line from `plans unreviewed`, run by `/bin/sh -c` from `/`, exited 0 and recorded the answer. The plan then left the list.
  - After the plan gained a second sensitive file and a new pause, `plans summary` said `reviewed: false` with the pointer line, and `plans unreviewed` listed the new decision file.
  - `decisions counts` printed one `Owner command:` for `codex`, `claude`, an unknown host and no `host` file, with no `npx`. `handoverShow` held no command line.
  - The `Owner command:` line, run from `/`, exited 0, and the plan left the list.
  - The summary comment never held the scratch folder's path.
- **Drift:** `node dist/cli.js check` exited 0 with advisories and setup tips only. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 and reported nothing.
- **`dist/`:** Read against the source diff, the four built files carry the same changes. They were not rebuilt, because this step may not build.
- **Not run here:** typecheck, lint, the build, the capability register check and the holistic gate.
- **Leftover old form:** The remaining files with `bkit decisions apply --by=owner` are guard and permission tests, `decisions.test.ts`, the permission probe in `shell-permissions.ts` with its built copy, and `docs/testing.md`. The plan does not list them for change.
- **Sensitive files:** `build-decision-1-1.md` has a manager `Accept` that lists the files of group 1 (assumed, not the owner's acceptance). `build-decision-1-2.md` has eight `Fix now` answers by `manager`, not assumed, for `plans.ts`, `decisions.ts`, `repo.ts` and their `dist/` copies. The changes match the approved questions. `.bkit/core/engine/ledgers/telemetry.ts` is not on the list, but the accepted question names it, and only a comment changed.
- **Docs:** `docs/testing.md:823` now says when `plans unreviewed` leaves a plan out, and the text matches the code. This closes the proposal in `build-plan-verify-2-1.md`.
- **Outside the tasks, no gap:**
  - Two `OPEN` rows in `docs/deferrals.jsonl` describe problems that Task 6 changed. The row ending `plans-ts-552-f86c405b` (relative `PATH` entry) is fixed. The row ending `plans-ts-430-427b841f` (shell characters) is fixed except for its last condition, that a bkit path with a control character is never printed. The deferred sweep can update both.
  - In `docs/decisions.jsonl`, the row `1234-codex-standard-owner-command` stands beside the newer `1303-codex-shows-the-standard-owner-answer-form`, which decides the opposite. `@bkit-utility-update-decisions` can supersede the old row.
- **Side effect of this check:** CLI calls in this worktree can append `engine-call` rows to this run's `status.jsonl`. That file was already changed before this check began, and nothing in it was edited by hand.

## Identified Gaps Log

None
