Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 15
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

Attempt 1 (`build-plan-verify-7-1.md`): `CONCERNS` with two gaps, one per task. `build-plan-gaps-remediate-7-1-log.md` records the fix of each.

## Notes

Task 15 is satisfied. Task 14 has one gap left. Both gaps of attempt 1 are closed as they were logged.

Task 14, checked in scratch repositories against `dist/`:

- The gap, with one plain `git merge --no-ff` and one own commit started within 70 ms of each other, no hook and no stand-in: 61 of 400 empty commits and 3 of 300 ledger-row commits became a merge commit without the merged file. With the code before group 7, the merged file was lost in 13 of 300 empty commits (6 of them merge commits), so holding the lock makes it more frequent. The sync's own `merge --ff-only` is not affected, because it writes no `MERGE_HEAD`.
- The gap of attempt 1 is closed: 38 own commits beside a process that commits with a 0.1 s pre-commit hook, none with a wrong parent and none deleting a file.
- How the run's commit is found holds: `core.abbrev` 4, 40 and `no`, forced colours, other log settings, a first commit, a detached HEAD, a commit message with a bracketed hash, and hooks that print a false summary line all gave the right commit. Git has no setting that makes `git commit` quiet. This machine has no git translations, so other languages were not run; as far as known, git translates only the words before the hash.
- Taking back and retries: three attempts, then a refusal that leaves only the other commits on `dev`. While a wrong commit is HEAD for a moment, another process can read it and build on it.
- When git refuses the taking back (a commit on top, or a locked ref), the wrong commit stays, the call returns an error that names both commits and the restore commands, and no `index.lock` stays. This needs a second event within the same moment. It is a remaining limit, not a separate gap.
- The path for plain files keeps the parent rule, because git compares HEAD itself. It returns `rev-parse HEAD`, so a commit made by somebody else right after it, or by a post-commit hook, is returned as the run's commit and recorded in its record (reproduced with a hook). This breaks no `DONE WHEN` and is older than group 7. It has no row in `docs/failures.jsonl` yet.
- Node's listener warning appears from the 11th temporary-index commit in one process without a pause. It is only text on stderr, no listener stays, and no caller makes that many. It breaks no `DONE WHEN`.

Task 15: `closeLocalDev` uses `activeRecord`, so a left-over record naming `dev` no longer silences a close on a feature branch, and the run in place on `dev` still fetches nothing and returns `null`. The debug route sentence stands above `Route:`, and the old bullet is in no source or installed copy.

Checks run here:

- `ledgers.test.ts` and `workflows.test.ts`: 401 passed.
- `local-dev-reachability.test.ts` and `workflow-shape.test.ts`: 451 passed.
- `pnpm typecheck`, `bkit-check-dist.mjs --ref=HEAD` and `pnpm bkit:text:ceiling check`: exit 0.

Other points:

- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven.
- `scripts/gate/bkit-text-ceiling.json`: `workflows` lowered from 59159 to 59156, no gap.
- `docs/capabilities.md` was not refreshed, because that cannot be done on this machine.

## Identified Gaps Log

TASK 14: `.bkit/core/engine/commands/workflow/ledgers.ts` `commitFromHead` — a commit can still get a second parent whose files were never read into its index, and it returns `ok: true`. A plain `git merge` of somebody else that started just before `lockIndex` took the lock cannot write its index ("Unable to write index"), but still writes `MERGE_HEAD`; when that happens after the `MERGE_HEAD` check, `git commit` makes a merge commit without the merged files, so git counts that branch as merged ("Already up to date") although its files are missing. The check compares only `{sha}^1`. Compare the whole parent list with the commit that was read, take the commit back on any extra parent, and refuse or build again; add a test for ledger rows and one for `retriggerCommit` in which `MERGE_HEAD` appears between the check and `git commit` — Fixable: true
