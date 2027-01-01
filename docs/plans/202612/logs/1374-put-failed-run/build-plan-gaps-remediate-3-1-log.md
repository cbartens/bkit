Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 4: TASK 4, the `origin/dev` copy of a stop's text passes the stop check — reproduced red with a new test, then fixed: `failedRunHandover` also dates the handover by the earliest commit, on any ref, that wrote the same text to that path (new `textFirstCommitted`), and by the file time of an equal copy on disk; the failed run's own handover is still added from `origin/dev` (`.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/workflows.md` **Inputs**)
NOTE — Neighbouring cases shown red first and fixed by the same change: TASK 5's rule for the `origin/dev` copy (an earlier run's file that reaches `dev` during the failed run); the same file in a `dev` checkout that already holds the copy (local path); an uncommitted disk copy of the text; and TASK 3's shallow rule for the new lookup (a ref that holds the text at a shallow cut leaves it out with one log line). Guard test for the failed run's own handover passed before and after
NOTE — Checked and left as is: the moved `build-run-{n}/` path, which reads `HEAD` history and the moved file's time (no fault shown); the TASK 6 start rule, which does not depend on the handover's date
NOTE — Limits of the fix: when no local or fetched ref holds an earlier commit of the same text and no equal copy is on disk, the `dev` commit date is still the only date; a handover byte-identical to an earlier run's is dated by the earlier one and left out
DONE — Checks: `workflows.test.ts` 229 of 229 passed with `pnpm bkit:test:file`; `pnpm typecheck`, oxlint and prettier on the changed files, `pnpm build`, `upgrade`, `pnpm bkit:graph:refresh`, `node dist/cli.js check` and `pnpm bkit:text:ceiling check` (workflows 59167, record unchanged) all exited 0
DONE — `pnpm bkit:generate`: exit 0, its render tests 327 of 327 passed, no further file changed
NOTE — No full `bkit tests changed` and no `bkit:gate:*` script was run by hand: the manager decided the holistic gate covers it
