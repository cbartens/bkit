Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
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

Attempts 1 to 8 (`build-plan-verify-1-1.md` to `build-plan-verify-1-8.md`). Attempt 8 judged `477dfb67a` and left two gaps. Both are closed in `075725b64`:

- TASK 4: the Step 1 / Step 2 loop of `language-server-switch.test.ts` now runs over all five workflows.
- TASK 5: `docs/testing.md` line 1037 now says that every phase workflow may switch.

## Notes

- **Judged:** the whole group at `a6b6e71cd`, against base `484b6f278` and the current plan file. Since `477dfb67a` only tests, `docs/testing.md`, the plan, ledgers and this run's logs changed: no engine code, workflow, guide or `dist/` file. The review of the unchanged parts is carried over from the earlier attempts; this round re-read `startFromPrompt`, the new guide sentences and ship Steps 1 and 2.
- **Commits `075725b64` and `a6b6e71cd`:** every changed sentence was compared with the code.
  - The four changed rows of `docs/testing.md` (lines 890, 1014, 1015, 1037) are true.
  - Q117 A: the code prints the preflight warning as an advisory and ship carries on. The new test `workflows start warns and ships on when the Actions permissions cannot be read` proves it.
  - Q118 A: the setup refuses `dev` / `main` only as the named branch. With none named, ship takes `feat/{FID}` or the session's own feature branch. `workflows start` then releases the lock and returns `stop`.
  - No planned test changed: the new checks are separate, unplanned tests.
- **Plan wording, no gap (the behaviour is right):**
  - Plan line 103 calls a missing explicit prompt branch a post-lock error. The code finds it before the lock. The result is the same: exit 3 and no lock left.
  - Plan lines 407 and 661 still say "ship on `dev`", where Q118 A means a prompt that names `dev`.
- **TASK 6:** no trace is left in the plan. `bkit tests plan-check` reports one group, 5 tasks, 25 tests, 0 problems and 0 takeovers. The `build-takeover` row in `status.jsonl` stays on purpose.
- **Older sentences:** `guide-and-help-sentences-wrong-before-1004` now also names guide line 1477, which attempt 8 missed there. Attempt 8 compared every left entry with the base and found none that this build wrote or made untrue; that was not repeated, and nothing changed in those files since.
- **Tests run:** 47 named files, all exit 0: every test file the group changed, every one the `DONE WHEN` fields name, and four repo audits. `workflows.test.ts` 274 passed, `workflow-shape.test.ts` 458, `workflows.integration.test.ts` 25, `language-server-switch.test.ts` 4. Five cases of `workflow-lock-snippet.integration.test.ts` were skipped because `zsh` is not installed here.
- **Static checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `bkit:graph:check`, `tools/instructions.ts` (report only), `dist/cli.js help`, `dist/cli.js workflows start --help`, `dist/cli.js check` (12 advisories). The `DONE WHEN` searches find only what the plan allows, plus the test that proves `--lock-held` is refused.
- **Not run:** the full suite, the group gate, `pnpm build` and `upgrade` (they write files).
- **Diff:** partial diff coverage; omitted files were read from git.
- **Text ceiling:** workflows lowered from 59108 to 55255, `reason` unchanged. No gap.
- **Test-first audit (`build-tests-green-1-9.md`):** enforced, PASS, 0 gaps. Unproven tests, for the owner at the end of the build:
  - `workflows.test.ts` `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
  - `workflows.test.ts` `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
  - `workflows.test.ts` `workflows start releases the lock before the run opens and keeps it with its token after`
  - `workflows.test.ts` `workflows start resumes the open run and prints the step to continue at`
  - `workflows.integration.test.ts` `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`
- **Decision records:** 1-1 is an `Accept` by the manager with `assumed: true` (assumed, not the owner's acceptance). 1-2 and 1-3 are `Try again` answers by the manager. None accepts a gap. The three protected workflow edits of round 7 rest on the manager's approval named in attempt 8; `approvedSensitive` is `null` in all three files.

## Identified Gaps Log

None

