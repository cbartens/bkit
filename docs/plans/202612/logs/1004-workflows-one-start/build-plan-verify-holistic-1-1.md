Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, 5 tasks, 25 planned tests).

## Integration Gaps

0. The plan has one group, so there is no boundary between groups. The gaps below sit inside tasks 2 and 3, where they meet the FID search of task 1.

## Previously Attempted

None. This is the first holistic attempt; group attempts 1-1 to 1-9 came before it, and 1-9 passed. Only `.bkit/friction.jsonl` and this run's log files changed since the commit 1-9 judged (`a6b6e71cd`); HEAD is `83ac7546e`.

## Notes

- **Tests:** all 45 named test files were run by name, up to three at a time, and each exited 0, among them `workflows.test.ts` (274 tests) and `instructions.test.ts` (154 tests). All 25 `TEST FIRST` titles exist, each in exactly one file. `tests plan-check` found 0 problems.
- **Checks:** `bkit-check-dist.mjs --ref=HEAD`, `pnpm bkit:text:ceiling check`, `tools/instructions.ts` (report only), `pnpm bkit:graph:check`, `node dist/cli.js help`, `workflows start --help` and `check` all exited 0.
- **Real run:** `dist/cli.js` in a scratch repository with no tracker and a stub `gh`, for all five workflows. The first start printed `go` and step 3; Gate 1, `workflows input` and `steps finish` passed; another session got `stop`; `workflows fail --token` removed the lock. The repeated start resumed `debug` and `ship`, but not `design`, `plan` or `build` (the TASK 3 gap).
- **TASK 3 gap, what the base did:** `freeFid` and the two checkouts it searches are unchanged from `484b6f278`. What is new is this plan's promise that the same call resumes the run. Deferral `650-issue-less-fid-continuity` covers a prompt with different wording only, so it does not accept this gap.
- **Not run:** the host cut-off during an issue-less start, and the TASK 2 case. The scratch script for both was refused before it ran (`git config --global` inside it: "this command is refused once") and was not retried. Both follow from the code that the TASK 3 run exercised. Also not run: the full suite, the group gate, `pnpm build` and `upgrade`.
- **Diff:** the supplied diff says "partial diff coverage", so `git diff` was used instead. Gaps-remediate log 1-7 was read only in part.
- **Decision records:** 1-1 is the manager's `Accept` (assumed, not the owner's acceptance); 1-2 and 1-3 are the manager's `Try again`. None accepts a gap.
- **Word ceiling:** `bkit-text-ceiling.json` lowers workflows from 59108 to 55255 with `reason` unchanged: no gap.
- **Unproven tests (no gap):** in `workflows.test.ts`: `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`, `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`, `workflows start releases the lock before the run opens and keeps it with its token after`, `workflows start resumes the open run and prints the step to continue at`. In `workflows.integration.test.ts`: `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`.
- **No gap, as the task states:** the four `.husky/pre-push` lines, the removed TASK 6 and its `build-takeover` row, and the sentences recorded in `docs/failures.jsonl` as already wrong at the base.

## Identified Gaps Log

2 gaps.


- TASK 3: `.bkit/core/engine/commands/workflow/workflows.ts` (line 840, line 876) with `fids.ts` `freeFid` / `fidRoots` — a second `workflows start` call, same session and same prompt, does not resume an open `design`, `plan` or `build` run that names no issue: it prints `resumed: false` with a new FID ending `-b`, and takes a second lock, worktree and run while the first run is `IN_PROGRESS` with its lock held. `DONE WHEN` says a second call on that run resumes it without a second run row; Edge Cases says the same call prints `resumed: true`. Cause: the FID is minted again on each call, and the search reads only the current and the main checkout, where the feature's folder holds just `.lock`, so the name counts as used; the saved `lockFid` is compared only after that. The planned resume tests use issue `#101`, so none covers this — Fixable: true
- TASK 2: `.bkit/core/engine/commands/workflow/workflows.ts` (line 876, line 911) — same root cause, found by reading and not run: an issue-less `debug` start on a branch other than `feat/*`, `dev` or `main` that exits `80` at `prs-probe` leaves its lock in a folder with no status file, so the re-run with `--open-pr` mints the `-b` name, takes a new lock and strands the first. `DONE WHEN` asks for `lockToken` to be reused across `--open-pr` — Fixable: true
