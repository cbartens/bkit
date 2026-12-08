Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-7-1.md` (commit `c6b0358a2` plus `1fbe69da7` tests). The brief has a `Deviations` section that only names the run; it redirects no task.
- TASK 18 satisfied. `isTrackedByGit` (`.bkit/core/engine/commands/launch.ts:34`) now runs `git ls-files -s -- ":(icase).bkit"` and treats `.bkit/.env` under any letter case, or a tracked `.bkit` link (mode `120000`), as tracked; `loadBkitEnv` keeps its one `console.warn` line. Ran `launch.test.ts` and `launch.integration.test.ts`: 48 passed, both Task 14 tests and both new integration tests ran (case test ran on this case-insensitive disk). Dogfood with `dist/commands/launch.js` on a scratch repository with a tracked `.bkit/config.json` and an untracked `.bkit/.env`: `BKIT_CURSOR_BIN` and `HTTPS_PROXY` both passed through.
- TASK 19 code satisfied, docs not. `writeSentinel` (`.bkit/core/engine/commands/workflow/branches.ts:2581`) refuses a leaf link via `lstatSync` before writing; both callers emit `sentinel: null` plus `sentinelError` and return the unchanged exit code. Ran `branches.test.ts -t sentinel`: 22 passed, 304 skipped, including both new tests, both Task 15 tests and `sync writes --sentinel under a linked folder inside the repository`. The full file was not run here (executor log reports 326 passing). `CHANGELOG.md` says a link at the marker path is refused. `docs/security.md` has no marker-write text (grep for marker, sentinel and `branches sync` returns only unrelated hits), so that part holds. The plan's Edge Cases row is the one open gap below.
- Test-first audit (`build-tests-green-7-1.md`): `Enforced: true`, 0 gaps, no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Decision records `build-decision-1-1.md` (Task 17) and `build-decision-1-2.md` (Task 19, owner answered B, Fix now) accept no gap in this group.
- Out of scope, not a gap: `.bkit/core/.bkit/workflows.md:857` still reads "The marker is a plain write inside the repository"; it is not named by Task 19 and stays true for regular files, but could mention the leaf-link refusal.

## Identified Gaps Log

TASK 19: the plan Edge Cases row for `.rebase-failed` (`docs/plans/202612/1169-cut-hardening-stops-plan.md:121`) still says a leaf link is followed and that inside the repository the marker is a plain `mkdir -p` and write; DONE WHEN requires it to say a leaf link at the marker path is refused. The code step left it because its mandate forbids plan edits; the gaps-remediate step can reword that table row (prose only, no task block or box) — Fixable: true
