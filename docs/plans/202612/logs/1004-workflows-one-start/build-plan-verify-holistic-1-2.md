Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, 5 tasks, 25 planned tests).

## Integration Gaps

0. The plan has one group, so there is no boundary between groups.

## Previously Attempted

Holistic attempt 1 (`build-plan-verify-holistic-1-1.md`, commit `83ac7546e`) left two gaps with one cause: the name of a run without an issue was minted again on each call. Both are closed in `47efc7986`. Group attempts 1-1 to 1-9 came before it, and 1-9 passed.

## Notes

- **The fix:** `start-state.json` now also keeps a hash of the workflow and the prompt text (`lockStart`). A call without an issue keeps its name only when that hash matches and the lock file still carries this session's token. The fix changes `workflows.ts`, its test file, `dist/` and the two generated graph documents. The test file has additions only.
- **TASK 3 gap, closed:** run on `dist/cli.js` in scratch repositories with a stub `gh`, for all five workflows. The second call printed `resumed: true` with the same FID and lock token. There was one `workflow-started` row and one lock. A third call from the prepared worktree gave the same result, and so did a second call under `tracker = none`.
- **TASK 2 gap, closed:** an issue-less `debug` on `claude/work` exited `80` at `prs-probe`. The re-run with `--open-pr=none` kept the FID and the token and left one lock.
- **Cut-off before the run opens:** simulated by removing the worktree, its branch and the `opened` mark. The same call kept the FID and the lock and opened one run.
- **The manager's condition, met:** a different prompt in the same session folder gets its own name, and so does another session on `design`, `plan` and `build`. `debug` and `ship` worked in the main checkout in these runs, so there another session with the same prompt continued the open run. That comes from `freeFid`, which is unchanged from the base.
- **Limit, no gap:** the state keeps one lock. After a call with another prompt in the same folder, the first prompt gets a new name.
- **Limit, no gap:** `opened` also stays set in that folder. A later prompt that fails before its run opens therefore keeps its lock, and the exit prints `lockToken`. `workflows fail --token` then released it. The workflows do not reach this case, because Step 1 calls `repo info`, which makes a new session folder each time.
- **Guide sentence, no gap:** `.bkit/core/.bkit/workflows.md` line 1801 says that naming the FID is "the only way to continue an earlier run". The fix log calls it made untrue by the fix. It was already wrong at the base: it is entry 14 of Report B in `build-sentence-check-1.md` ("Since: before"), and `guide-and-help-sentences-wrong-before-1004` lists it as B14. The fix adds one more exception to it.
- **Tests:** 45 named test files, each exit 0, among them `workflows.test.ts` (277), `fids.test.ts` (214), `workflows.integration.test.ts` (25) and `workflow-shape.test.ts` (458). Five cases of `workflow-lock-snippet.integration.test.ts` were skipped. All 25 `TEST FIRST` titles exist, each once in its file.
- **Checks, all exit 0:** `bkit-check-dist.mjs --ref=HEAD`, `bkit:text:ceiling check`, `tools/instructions.ts` (report only), `bkit:graph:check`, `dist/cli.js help`, `workflows start --help`, `check`, and `tests plan-check` (0 problems). The `git grep` searches of TASK 3 and TASK 4 find only what the plan allows, plus the test that proves `--lock-held` is refused.
- **Carried over:** the code, workflows and documents that did not change since `a6b6e71cd` were not read again in full. Their review is that of attempts 1-9 and 1-1; the tests and checks above ran on the current commit.
- **Not run:** the full suite, the group gate, `pnpm build`, `upgrade`, lint and type checks. The red state of the new tests before the fix is taken from the fix log; attempt 1 saw the TASK 3 fault itself.
- **Diff:** partial diff coverage; the fix commit was read from git.
- **Decision records:** 1-1 is the manager's `Accept` (assumed, not the owner's acceptance). 1-2 and 1-3 are the manager's `Try again`. None accepts a gap.
- **Word ceiling:** workflows lowered from 59108 to 55255, `reason` unchanged. No gap.
- **Unproven tests (no gap), for the owner at the end of the build:** in `workflows.test.ts`: `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`, `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`, `workflows start releases the lock before the run opens and keeps it with its token after`, `workflows start resumes the open run and prints the step to continue at`. In `workflows.integration.test.ts`: `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`.
- **No gap, as the task states:** the `.husky/pre-push` lines, the removed TASK 6 and its `build-takeover` row, and the `launch.integration.test.ts` case, which was not looked at.

## Identified Gaps Log

None

