# Debug Abort Handover

## Owner Stop

Pause summary (PAUSE_SHOW, verbatim):

```
build holistic: attempt 2 of 2

## Progress

Problems after each round: 6
Holistic gate failures after each round: 6
Code changed: unknown
Minutes per round: unknown
Trend: first-round
Also red on base 078cab0f80c1830c6bf9a586f0595e30eeece7f6: 1 of 6 (local run)

**Q1 — Holistic verify:** decide the items below instead of another round? This was the first round, so there is no trend yet.
A) Try again — the gate runs again first; a fix round runs only if it is still red
B) Stop — the run ends here with a handover; the next run resumes here
Recommended: B) Stop — step 3: a round can fix 4 of 6; the build will still stop on the 1 from `dev`. 1 could not be checked: 1 case(s) with no resolvable file. The limit is used up and the 1 from `dev` stay red in every round here, so no round here can get the gate green. Fix `dev`, then resume.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
```

Decision file `docs/plans/202612/logs/1289-cursor-ignores-bkit/build-decision-1-4.md`:

```
Question: VERIFY_GAPS
From: holistic
Pause step: 10
Plan: docs/plans/202612/1289-cursor-ignores-bkit-plan.md
Holistic attempt: 1
```

The `status.jsonl` answer row reads: `Stop — recommended; applied without asking (LOCAL)`, `by: headless`, `assumed: false`.

Stopped by the recommendation (LOCAL); run stays IN_PROGRESS. /bkit-build #1289 resumes at this pause.

## The Short Version

The owner did not stop this run and it did not fail on its own code. The run paused on the last check before landing, because that check is red for reasons that do not come from this change. The plan's own review found no gaps (verdict PASS, 0 gaps, tasks 1 to 6 satisfied).

## What's Actually Happening

- **Symptom:** `pnpm bkit:gate:changed` (47 changed files) fails. In the first run, 5 tests fail in `shared-checkout.integration.test.ts` (4) and `worktrees.integration.test.ts` (1). The pause counts 6 problems.
- **Trigger:** The gate ran while other worktrees held the machine. The log shows a queue behind runs in app-gether-life and the `1300-manager-s-answer` worktree. The notes in the remediation log record machine load of about 20.
- **Proximate cause:** Each failure is a git call that hit its test time limit (`spawnSync git ETIMEDOUT`, for example `git merge-base --is-ancestor ... origin/dev` "did not finish within 5 ms"). It is a timeout, not a wrong answer.
- **Root cause:** The base check found 1 of the 6 also red on `dev` (base `078cab0f80c1830c6bf9a586f0595e30eeece7f6`, local run), and 1 could not be checked ("1 case(s) with no resolvable file"). Only 4 of the 6 are fixable on this branch, and none of the files this run changed touch them. I did not diagnose the 1 undetermined case. The truncated log hides some detail.
- **Contributing factors:** The fix rounds that followed could not get a test slot. Three tries gave up after about 1,200 s each in the lock queue (`lockWaitMs` about 1,199,000, `testMs` 0), and a later one ran 3,600 s to the hold limit. The holistic limit is 2 attempts, and both are spent.

## Rot Signals

shared-checkout-git-timeouts: `shared-checkout.integration.test.ts` and `worktrees.integration.test.ts` fail on a 1 to 5 ms remaining-time budget for git calls under machine load (`vitest.child-deadline.ts:64`).

## Out-of-Scope Recommendations

- `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`, `worktrees.integration.test.ts`: make the git-call deadline hold a real minimum, so a nearly used test budget cannot fail a call before git starts. It is outside #1289, which covers Cursor hooks.

## Attempt History

<!-- prettier-ignore -->
| Attempt | What was tried | Result |
| --- | --- | --- |
| Holistic gate 1 | `pnpm bkit:gate:changed`, 47 files | FAIL: 5 timeouts in 2 test files |
| Fix round, 3 re-runs | Gate re-run for the fix | Gave up in the test lock queue (about 1,200 s each) |
| Fix round, 4th run | Gate re-run | Hit the 3,600 s hold limit, no verdict |
| Plan-gaps remediate (holistic) | Looked for source gaps | Fixed 0: the verify report lists 0 gaps, so no source change was made |
| Base check | Ran the failing tests on `dev` base | 1 of 6 red on `dev`, 1 undetermined |

## Verified Resolutions (do not roll back)

- All six plan tasks pass the holistic verify (`build-plan-verify-holistic-1-1.md`: PASS, 0 gaps).
- The Cursor hook changes: `CURSOR_HOOK_EVENTS` in `.bkit/core/engine/install/manifest.ts`, the `sessionStop` retired-entry prune in `write.ts`, and the unknown-event advisory in `checks/before/files.ts`, with their `dist/` copies, docs and rendered mirrors.
- The second gate pass showed 266 of 266 test files and 13312 tests passing in the later part of the log (line 7599), which is evidence the 5 timeouts come from load.
- Deferral row `1289-live-cursor-checks-deferred-to-owner-use` already exists in `docs/deferrals.jsonl`.

## Persistent Errors

- `shared-checkout.integration.test.ts`: "feature-mode push on dev with a record never pushes the foreign commit", "a local dev one remote commit behind origin/dev lands by replay, not a rejected push", "with the record gone, the dev push refuses and the foreign commit stays local", "two records on dev: each push selects its own FID's commits".
- `worktrees.integration.test.ts`: "keeps a newer remote feature tip while closing the landed local tip".
- Error: `spawnSync git ETIMEDOUT` (errno -60) from `runGit` at `.bkit/core/engine/commands/lib.ts:1055`.
- Sequence: gate FAIL, then fix rounds starved by the test lock, then limit reached, then pause, then Stop.

## Recommended Next Steps

1. Fix `dev` so its red test is green, and resume `/bkit-build #1289`. FIXES the 1 from `dev`. Does not fix the load timeouts alone. Cost: a separate fix outside this issue.
2. Resume when the machine is quiet. FIXES the 4 load-sensitive timeouts. Does not fix the `dev` red test. Cost: waiting, and the lock queue can hold the run again.
3. Owner accepts the `dev` red test as a known failure and lands. FIXES the block. Does not fix the test. Cost: a gate waiver, which needs the owner's approval. I did not take this route.

## Recommended Path

Option 1, then resume. The gate cannot go green while `dev` is red, and no further round on this branch changes that. Run the resume on a quiet machine, so the 4 timeouts do not come back.

## Reference Docs

- `docs/plans/202612/1289-cursor-ignores-bkit-plan.md`
- `docs/plans/202612/logs/1289-cursor-ignores-bkit/build-holistic-gate-1-1.md`
- `docs/plans/202612/logs/1289-cursor-ignores-bkit/build-plan-verify-holistic-1-1.md`
- `docs/plans/202612/logs/1289-cursor-ignores-bkit/build-plan-gaps-remediate-holistic-1-1-log.md`
- `docs/plans/202612/logs/1289-cursor-ignores-bkit/build-decision-1-4.md`
- `docs/plans/202612/logs/1289-cursor-ignores-bkit/status.jsonl`
- Full gate log: `.git/bkit-outbox/1289-cursor-ignores-bkit/build-holistic-gate-1.log`
- `tmp/bkit-diff-1289-cursor-ignores-bkit.md`

Stopped by the recommendation (LOCAL); run stays IN_PROGRESS. /bkit-build #1289 resumes at this pause.
