Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3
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

Attempts 1 to 7 (`build-plan-verify-1-1.md` to `build-plan-verify-1-7.md`). Attempt 7 judged `fdf77a62a` and left one gap: guide line 898 said that debug rebases. It is closed at `477dfb67a`. The TASK 4 gap below was there in the earlier attempts and none of them reported it. The TASK 5 gap is new in `477dfb67a`.

## Notes

- **Judged:** the whole group at `477dfb67a`, against base `484b6f278`. The line-by-line review of older test changes is carried over from the earlier attempts; this round read the whole diff of `477dfb67a` outside the generated copies.
- **Code changes of `477dfb67a`:** both are correct. `resume.step` is now `null` instead of missing when the step has no row name (ship Step 3), with a new assertion in `workflows.test.ts`. The render rule removed from `render/hosts.ts` matched no text in any workflow source.
- **Sentences of `477dfb67a`:** checked against the code; the only untrue one found is `docs/testing.md` line 1037.
- **Protected edits:** the three edits match what the manager approved in https://github.com/cbartens/bkit/issues/1004#issuecomment-8278570068, and nothing wider is in the diff. The approval is in that comment only: `approvedSensitive` is `null` in all three decision files.
- **Sentences left as older than this build:** every left entry of the fix log was compared with the base. None was written or made untrue by this build. Two remarks, no gap:
  - Guide line 1477 says that design and plan also cut from local `dev`. That was wrong at the base (sentence check C1, second place), but neither the fix log nor the ledger row `guide-and-help-sentences-wrong-before-1004` names it.
  - Guide line 175 leaves out a rare case: a design, plan or build session in a host-made worktree with a detached HEAD is adopted in place. Incomplete, not false.
- **Tests run:** 46 named files, all exit 0: the 33 changed test files and 13 others, among them every file the `DONE WHEN` fields name. Five cases in `workflow-lock-snippet.integration.test.ts` were skipped because `zsh` is not installed here.
- **Static checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `bkit:graph:check`, `tools/instructions.ts` (report only), `dist/cli.js help`, `dist/cli.js workflows start --help`, `dist/cli.js check`. The `DONE WHEN` searches find only what the plan allows. Step 1 condition lines: design 8, plan 8, build 10, debug 9, ship 10.
- **Not run:** the full suite, the group gate, `pnpm build` and `upgrade`.
- **Text ceiling:** workflows lowered from 59108 to 55255, `reason` unchanged. No gap.
- **Test-first audit (`build-tests-green-1-8.md`):** enforced, PASS, 0 gaps. Unproven tests, for the owner at the end of the build:
  - `workflows.test.ts` `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
  - `workflows.test.ts` `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
  - `workflows.test.ts` `workflows start releases the lock before the run opens and keeps it with its token after`
  - `workflows.test.ts` `workflows start resumes the open run and prints the step to continue at`
  - `workflows.integration.test.ts` `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`
- **Decision records:** 1-1 is an `Accept` by the manager with `assumed: true` (assumed, not the owner's acceptance). 1-2 and 1-3 are `Try again` answers by the manager. None accepts a gap.

## Identified Gaps Log


TASK 4: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` line 4 — the list `workflows` holds only `bkit-build`, `bkit-debug` and `bkit-ship`, so the Step 1 / Step 2 switch assertions never read `bkit-design.md` and `bkit-plan.md`, while the UPDATE field (plan line 619) and the Derived Test Matrix row (plan line 146) ask for all five workflows. Both files meet every assertion of that loop today, so only the test is missing: run that loop over all five, and keep the three-file list where a test reads `workflows close` or the restore clause unless the other two meet it — Fixable: true
TASK 5: `docs/testing.md` line 1037 — "Build, debug and ship may switch the language server to the worktree in Step 1", written by `477dfb67a`, is untrue for the workflows: `bkit-design.md` lines 168-169 and `bkit-plan.md` lines 170-171 carry the same Step 1 switch under the same condition. Say "Every phase workflow may switch …, only with verified per-chat isolation and …" together with the TASK 4 test change — Fixable: true
