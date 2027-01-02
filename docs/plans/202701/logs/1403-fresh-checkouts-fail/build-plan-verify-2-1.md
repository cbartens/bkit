Verdict: FAIL
Failures: 1
Fixable: false
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 5, behaviour:** the code and tests meet `DONE WHEN`. The only gap is the missing recorded approval for the protected files. No code change is asked for.
- **The check:** `leavesDev` reads `git status --porcelain -z --no-renames --untracked-files=all` and leaves out only untracked `tmp/bkit-comment-*.md` and `.bkit/friction.jsonl`. The refusal lists only the blocking entries. The conditions for ship, `main`, a detached checkout and debug are unchanged.
- **Tests:** the first planned test runs the real `issues comment` step with a failing `gh`, checks that exactly the two files are untracked, and ends on `feat/{fid}`. The second covers the extra file in `tmp/` and the tracked `.bkit/friction.jsonl` with changes, both exit 7. The group removes no line from a test file.
- **Checks run here:** `worktrees.integration.test.ts` 128 passed and 3 skipped (excludes-file and directory case-spelling cases, not this task), `worktrees.test.ts` 139 passed, `pnpm typecheck` exit 0, Prettier clean on the four changed source files.
- **Docs and copies:** both `Documentation Updates` rows are done. The installed copies differ from their sources only in the managed marker line, and both hashes in `.bkit/version` match the files.
- **Not run:** the compiled CLI in a scratch repository. The bkit guardrails blocked the first script because it wrote a `.bkit/friction.jsonl` through the shell, and held the second because it contained `git push`. Neither was repeated. `dist/commands/workflow/worktrees.js` was compared with the source by reading.
- **Approval evidence:** the plan's `Sensitive-file changes` and the brief's `Deviations` say that the manager approved these edits on 2 January 2027. `Breaking Changes confirmed` is unticked, and `status.jsonl` holds one `decision-answer` row, for the earlier plan review. If the manager did approve, recording that answer closes the gap.
- **Files outside the task fields:** `.bkit/friction.jsonl` holds two rows written by the run.
- **Observation from reading, not run, no gap:** if `feat/{fid}` already tracks `.bkit/friction.jsonl` and `dev` does not, an untracked copy on `dev` passes this check, but `git switch` should then refuse to overwrite it, so setup exits 7 with the "cannot switch" message. The manager's instruction limits the task to this one check.

## Identified Gaps Log

TASK 5: Do not count bkit's own Step 1 files against a clean `dev` — Sensitive files: `.bkit/core/engine/commands/workflow/worktrees.ts`, `dist/commands/workflow/worktrees.js`, `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `.bkit/core/.bkit/README.md`, `.bkit/README.md` and `.bkit/version` were changed for this task with no recorded approval: `build-decision-1-1.md` lists only the changes of tasks 1, 3 and 4, `bkit decisions answers` returns `approvedSensitive: null` for it, and the plan and brief only state in prose that the manager approved — needs a recorded owner or manager answer — Fixable: false
