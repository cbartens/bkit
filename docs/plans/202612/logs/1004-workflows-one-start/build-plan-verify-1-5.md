Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4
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

- `build-plan-verify-1-1.md` (at `6ac72ccad`): CONCERNS, 19 gaps.
- `build-plan-verify-1-2.md` (at `bac4cfdcc`): CONCERNS, 7 gaps.
- `build-plan-verify-1-3.md` (at `98a0c8fea`): CONCERNS, 1 gap.
- `build-plan-verify-1-4.md` (at `16ba8b388`): CONCERNS, 2 gaps. Both are closed at `cf9fdfed1`: `docs/observability.md` line 215, and `.bkit/core/.bkit/workflows.md` line 232 with the exit-80 list.

## Notes

**Result:** Tasks 1 to 4 are satisfied. Task 5 has one text gap. It was already there at attempt 4, which missed it; `cf9fdfed1` did not cause it.

**Checked fresh at `cf9fdfed1`:**

- All 52 named test files passed through `bkit-test-powers.mjs`. `workflow-lock-snippet.integration.test.ts` has 48 passed and 5 skipped; the tests step log calls these the zsh cases.
- Exit 0: `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, `pnpm bkit:graph:check`, `node dist/cli.js check` (12 advisories), `node dist/cli.js help`, `node dist/cli.js workflows start --help`, `tools/instructions.ts` and `tools/cli-doc.ts`.
- The new sentences of `cf9fdfed1` were compared with the engine and with Steps 1 and 2 of the five workflows. None was found false. In `.bkit/core/engine`, that commit changes only comments.
- Task 3 and Task 4 searches: `--lock-held` is left only in two tests that prove it is refused, `serena-check` is in no non-test file, and `Worktree Setup` is left only as sample data in `issues.test.ts`. Step 1 holds 8 to 10 condition lines per file (limit 10).

**Not run or not repeated:** `pnpm build` and `node dist/cli.js upgrade` were not run, because they write files; the `dist/` check and a comparison of six `.bkit/*.md` copies with their sources stand in for them. The line-by-line review of the changed tests is kept from attempts 1 and 2. `build-diff-1-5.md` has partial diff coverage, so git was used instead.

**Test audit (`build-tests-green-1-5.md`):** `Enforced: true`, `Verdict: PASS`, 0 gaps.

**Unproven tests (no gap; the owner answers once, at the end of the build):**

- `workflows.test.ts` `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
- `workflows.test.ts` `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
- `workflows.test.ts` `workflows start releases the lock before the run opens and keeps it with its token after`
- `workflows.test.ts` `workflows start resumes the open run and prints the step to continue at`
- `workflows.integration.test.ts` `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`

**Decision records:** neither accepts a gap.

- `build-decision-1-1.md`: the manager accepted the plan review. It shows `assumed: true`: assumed, not the owner's acceptance.
- `build-decision-1-2.md`: the manager answered `Try again` (`assumed: false`). Questions 2 and 3 have no answer.

**`bkit-text-ceiling.json`:** `workflows.ceiling` goes down from 59108 to 55281, with no `reason` change. No gap.

**Other old wording, no gap because no `DONE WHEN` names it (proposals):**

- `.bkit/core/workflows/bkit-build.md` line 194 (Failure Path) says "before `status route` resolves `publish`". The condition is still right; only the command name is old. This is a sensitive workflow file, and the line is not among those the approved edits name.
- `.bkit/core/engine/commands/workflow/status.ts` line 575: an error message says "Step 2 never recorded the runtime". Step 1 records it now.
- `.bkit/core/engine/render/hosts.ts` line 726: a render rule matches text that no workflow holds any more.
- `.bkit/core/.bkit/trackers.md` line 217 names `bkit fids design` for plan Step 1, which now gets the parent design from `workflows start`.

## Identified Gaps Log

TASK 5: `.bkit/core/.bkit/workflows.md` line 1015 (with its copy `.bkit/workflows.md`) and `docs/testing.md` line 1034 do not match `workflows start`: they still name commands that Steps 1 and 2 no longer run. `workflows.md` § `/bkit-build`, **Publish resolution**, says "`bkit status route` resolves `PUBLISH`"; the build workflow now holds `PUBLISH` from `workflows start` in Step 1, and none of its `status route` calls passes `--prompt-file`. The row for `workflow-shape.test.ts` in `docs/testing.md` says that the file checks plan `fids design` with files, debug Step 1 decided by one `status route --prompt-file`, the `fids parse` Route with its exit 3 STOP for a non-slug branch, `fids resolve` carrying `--issue`, and `publish` resolved through `status route`; those cases now check the outputs of `workflows start`, and several require the old call to be absent (test file lines 800, 843, 3041 and 3492). Name `workflows start` in both places (a non-slug branch gives `route` = `ask`), then re-render the copy. No test needed — Fixable: true
