Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/worktrees.ts:800
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/worktrees.ts:721
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/worktrees.ts:652
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/worktrees.ts:815
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/worktrees.ts:799
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/worktrees.ts:819
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/worktrees.ts:888
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/worktrees.ts:883
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/worktrees.ts:868
- 9 deferral(s) from this run remain open

Plan tasks: 11 of 11 ticked in `docs/plans/202611/1036-build-resume-commits-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1036-build-resume-commits-plan.md`, `docs/plans/202611/logs/1036-build-resume-commits/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 5 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | - | 5 | `docs/plans/202611/logs/1036-build-resume-commits/build-holistic-gate-1-5.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-1.md`, `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-gaps-remediate-holistic-1-4-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-1.md`, `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-gaps-remediate-3-1-log.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202611/logs/1036-build-resume-commits/run-tests-2.md` |
| build-failure-diagnose | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/worktrees.ts:682, resolved by build-plan-verify (group 2, task 3)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:823, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:725, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:702, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:805, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:687, resolved by build-plan-verify (group 3, task 8)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:695, resolved by build-plan-verify (group 3, task 9)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:1707, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:1578, resolved by build-plan-verify (group 3, task 11)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1036-build-resume-commits/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1036-build-resume-commits-plan.md`, `docs/plans/202611/logs/1036-build-resume-commits/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | HANDOVER | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-1-log.md` |
| build-plan-tasks (group 1) | PASS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-1.md`, `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | CONCERNS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-holistic-gate-1-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202611/logs/1036-build-resume-commits/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-1.md`, `docs/plans/202611/logs/1036-build-resume-commits/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | PASS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-3-2.md` |
| build-plan-verify-holistic | CONCERNS | 4 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | FAIL | 4 | `docs/plans/202611/logs/1036-build-resume-commits/build-holistic-gate-1-4.md` |
| build-plan-gaps-remediate-holistic | PASS | 4 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-gaps-remediate-holistic-1-4-log.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202611/logs/1036-build-resume-commits/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202611/logs/1036-build-resume-commits/build-holistic-gate-1-5.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202611/logs/1036-build-resume-commits/run-tests-1.md` |
| build-failure-diagnose | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202611/logs/1036-build-resume-commits/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202611/logs/1036-build-resume-commits/run-tests-2.md` |

## Challenge

- Task 3 — HIGH — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 4 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202611/1036-build-resume-commits-plan.md`)
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-800 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:800: A leftover whose name starts with a space (or holds bytes that are not UTF-8) is renamed in the leftover list, because `rawList` reads the `-z` output through `runGit`, which trims it and decodes it as UTF-8, so the set-aside `git add` fails and every resume stops at exit 9. Done when: the two `-z` listings in `carryLeftovers` and the `ls-tree` listing in `setAside` are read as untrimmed raw bytes (through `gitRaw`, split on `\0`), and the paths go back to git as the same bytes, so a leftover named ` lead.ts` (or with a non-UTF-8 byte) is set aside and removed like any other path. Reproduced: `runGit`'s `.trim()` turns `git ls-files -z --others` output ` lead.ts\0` into `lead.ts`, and `git add -A --pathspec-from-file` with literal pathspecs then exits 128 ("pathspec 'lead.ts' did not match any files"). Cross-ref: the plan's Security & Privacy row ("a path with a space or a leading dash stays one path").
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-721 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:721: A set-aside that fails after the patch is written (the check that it applies, or a `git restore` that stops part-way) prints `asidePatch: null` and `carriedAside: []` though the patch sits in the outbox and some paths may already be back at `HEAD`. Done when: every `setAside` error returned after `leftovers.patch` is written carries the patch path (or deletes the patch when nothing in the tree was touched), and `carryLeftovers` passes it on, so the JSON names any patch left in the outbox and `carriedAside` names each path already restored or removed. Today the error branches at the `apply --check` and the `restore` return only `{ error }`, and `carryLeftovers` maps every error to `aside: []`, `patch: null`. Cross-ref: the plan's Success Criteria ("Setup prints `carriedAside` (the set-aside paths) and `asidePatch` (the patch path, or null)").
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-652 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:652: A design or plan close that fails after `bkit workflows promote` leaves the superseded canonical at `docs/plans/{month}/archive/{ts}-{FID}-{workflow}.md`; `isRunRecord` does not count it, so the resume commits the new canonical and sets the archive of the one it replaced aside, and the re-run's promote, finding the canonical unchanged, never writes it again. Done when: `isRunRecord` also matches `docs/plans/{month}/archive/{ts}-{FID}-(design|plan).md` (the name `promoteVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` writes), so a promote's archive is committed with the canonical it pairs with. The plan's Open Questions name this risk ("ledger rows would be set aside and lost to the next run if the list were too narrow"); the superseded text is still in git history, so nothing is lost outright, only the archive file the close meant to commit.
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-815 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:815: An unwritable set-aside patch fails open when every leftover is untracked: setup exits 0 and the refused files stay in the tree for the next step commit. Done when: A set-aside error makes setup exit 9 with the tree, the index and `HEAD` as found, whether the leftovers are tracked or untracked, so no rebase runs after it and the error is named on stderr.
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-799 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:799: A leftover named with a leading space, or with bytes that are not UTF-8, is mis-parsed, so the set-aside errors on every resume or misses the file. Done when: The `-z` path lists in `carryLeftovers` are read as raw, untrimmed bytes (as `gitRaw` returns them, per `docs/knowledge.jsonl` row `git-status-cleanup-reads-must-preserve-raw-output`), so every leftover reaches the patch, `carriedAside` and the removal under its exact name.
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-819 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:819: A leftover file name with a line break forges `[bkit-worktrees]` lines in setup's stderr. Done when: The set-aside log line prints each path escaped (for example with `JSON.stringify`), so a control character in a file name never starts a new stderr line, and the `carriedAside` JSON output is unchanged.
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-888 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:888: A record file the failed run staged and then deleted (`AD` in a log folder) makes the record-only carry commit fail with "pathspec did not match any file(s) known to git", so the resume exits 9 after the other leftovers were already set aside. Done when: the carry commit's pathspec names only record paths that `HEAD` or the index still holds after the record `git add -A` (an `AD` record path, which that `add` drops from the index, is left out of the `git commit -- …` list and out of the commit), so a record holding one staged-then-deleted log still commits the rest and the resume exits 0. Today `rawList(["diff", "--cached", …])` lists the `AD` path, `isRunRecord` puts it in `record`, `git add -A -- …record` removes it from the index, and `git commit -- …record` then exits 1 because git checks each pathspec against the index overlaid with `HEAD` and neither holds it; the rebase refuses on the record files left staged and setup exits 9. The next resume finds nothing at that path and goes through, so one run is lost to the Failure Path. Cross-ref: the plan's Success Criteria ("A build resume … commits only the record"); `.agents/rules.md` § Project Goals (Runs finish unattended).
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-883 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:883: An agent-written `TEST EXCEPTION` left uncommitted in the plan counts as human-committed once a resume carries it, because the carry commit can hold the plan without the run's `status.jsonl`. Done when: Every carry commit `carryLeftovers` makes also changes the run's `status.jsonl` (for example one `engine-action` `carry` row written with `recordAction` and committed with the record), so `exceptionRefusal` in `.bkit/core/engine/commands/workflow/tests.ts` refuses any plan line that reaches `HEAD` through the carry commit, and `tests.ts` stays unchanged. Today `exceptionRefusal` honours a line whose last commit does not write the status file, on the premise that every engine commit writes it and agents never commit; the carry commit is an engine commit that writes it only when `status.jsonl` happens to be a leftover. The diff's own tests show the shape: `commits leftovers when a copy entry points outside the checkout` asserts the carry commit holds `RECORD_PLAN` alone. The gap is reached when the status file is clean at the resume (`BKIT_ENGINE_JOURNAL=off`, or a ship whose logs `dev` already holds are dropped first) while the plan holds an agent's edit. Cross-ref: the plan's Gate 2 ("each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field"); `.agents/rules.md` § Project Goals (Checks over instructions); `docs/security.md` § Untrusted Content & Prompt Injection (the structural control, not prose, is load-bearing).
- LOW, deferred: 1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-868 — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:868: A nested git repository folder named with a line break forges `[bkit-worktrees]` lines in setup's stderr through the new "left … in place" log line. Done when: The nested-repository log line prints each folder name escaped (for example with `JSON.stringify`), so a control character in a folder name never starts a new stderr line, and the line still names the folder. Today `rawList` splits `git ls-files -z --others` output on NUL, so a folder name keeps its raw line break, and `log` writes `[bkit-worktrees] left {names} in place…` with the names joined as they are; the text after the break reads to the orchestrating agent as a separate engine line. `docs/deferrals.jsonl` already records the same flaw for the `set aside … in …` line, now at `worktrees.ts:880`; this line came with the nested-repository change and is not named there. Cross-ref: `docs/security.md` § Untrusted Content & Prompt Injection (file names are attacker-controlled text an agent reads); `docs/observability.md` (a diagnostic identifies the subsystem and the event).

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1036
```
