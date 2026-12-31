Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Task 19 is not satisfied. Its main case works, but three re-runs after a real landing break its `DONE WHEN`.

How it was checked: `close-squash.integration.test.ts` passes (21 of 21), including the planned test for design and plan. The other cases ran the built `dist/cli.js` in scratch repositories with a bare remote, a stub package runner and a `gh` stub that always fails. In the stopped cases the script sent SIGTERM to its own `branches land` process during the install in the main checkout. MCP merges were imitated by pushing a squash commit with the title in question; no real GitHub merge was made.

- Works: after a real stop with the branch and worktree gone, the re-run exits 0 with the landed commit, `canonicalRef` `origin/dev` and 0 pushes.
- Works: a feature with no branch and no landing exits 17 and leaves `dev` unchanged.
- Case (a), branch and worktree kept: a gap, first log line. The second commit is not always empty.
- Case (b), PR merged under another title: a gap, third log line. Checking it also showed the second log line, which the code agent did not name: the `--pr` / `--merged-sha` line fails on a re-run even with the exact title.
- Untested by the code agent, checked here, no gap: a design landing does not answer for a plan close (exit 17); similar FIDs `99-x` and `999-x-2` do not match `999-x` (exit 17); the newest of two landings is reported; a failed fetch exits 10 and claims no landing; a leftover detached worktree is kept and the re-run exits 0. No committed test covers these.
- Wording only, no gap: with a leftover detached worktree the log says `feat/{FID}` "is checked out in" that folder although the branch is gone.
- Runtimes that do not push `dev` always keep the branch, but their sync returns `not-applicable` at once and runs no install, so a stop during it was not tried.
- The planned test is unchanged since the tests step. The matrix row for Task 19, `docs/testing.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md` and their installed copies match the change. The `workflows.md` bullet limits the re-run to "without `--pr`" and "is gone", so it must follow the fixes.
- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven, nothing loosened.
- The decision record accepts none of the three gaps, and no `849-` deferral row covers them. The approved workflow edits do not include the MCP merge line, so the fixes belong in the engine.
- Taken as decided by the caller: `.husky/pre-push`, `docs/capabilities.md`, the manual Steps 1 to 4 and the `849-` deferral rows.

## Identified Gaps Log

TASK 19: `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts` — a landing whose branch was kept is not recognised: `earlierLanding` runs only when `branchGone` is true, so after a stop during the sync with an uncommitted file in the worktree (or a worktree without the ownership marker) the re-run exits 0 but pushes a second `docs({FID}): {workflow} DONE bkit [skip ci]` commit to `dev` and reports that commit as `landedSha`; `DONE WHEN` says the re-run pushes nothing. Reproduced twice with a real stop during the install; the second commit was not even empty there (`.bkit/issues.jsonl`, `docs/roadmap.md`). Needed: also recognise the landing when the branch still exists and `origin/dev` already holds this workflow's `DONE` landing and all of the branch's content, keep the branch and worktree, and still land a branch with new work; cover both with tests — Fixable: true
TASK 19: `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts` — a re-run with `--pr` and `--merged-sha`, the line the workflow runs after an MCP merge, exits 18 with "feat/{FID} carries work origin/dev does not — feat/{FID} and its worktree kept" once the first run has removed the branch and was stopped during the sync, whatever the merge title: `earlier` stays null when `--pr` is given, so `notOnDev` compares a branch that is gone. `DONE WHEN` says exit 0 with `canonicalRef` and `landedSha`. Reproduced with three merge titles. Needed: with the branch gone and the given merge commit on `origin/dev` holding the canonical doc, skip the branch comparison and report that landing; cover it with a test — Fixable: true
TASK 19: `earlierLanding` in `.bkit/core/engine/commands/workflow/branches.ts` — a PR landing with another title is not recognised by the plain re-run: only the exact subject `docs({FID}): {workflow} DONE bkit [skip ci]` matches, so with `docs({FID}): {workflow} DONE (#7)` or `docs({FID}): {workflow} DONE bkit [skip ci] (#7)` on `origin/dev` and the branch gone, the re-run exits 17 and says "nothing landed", which `DONE WHEN` forbids. The workflows tell the agent to pass the subject as `commit_message`, not as the title, so the PR title `docs({FID}): {workflow} DONE` with GitHub's number suffix is the expected title on that route. Needed: match the PR title forms bkit itself produces, for this workflow and FID only; cover it with a test — Fixable: true
