Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 5: TASK 5, a cut on another ref made a known handover date unknown — reproduced red with the new test `a full branch takes the failed run's handover when a depth-1 origin/dev holds a copy`, then fixed: `textFirstCommitted` no longer reports a date as unknown; a shallow cut that holds the text counts only as a time by which the text existed, and the `null` branch in `failedRunHandover` is removed (`.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.bkit/workflows.md` **Inputs**)
NOTE — Why the earlier attempt caused this gap: it treated any cut among all refs as an unknown date, although TASK 3 asks that only of the commit that dates the handover itself
NOTE — Difference from the report's suggestion: a cut counts by its committer date, not its author date. A cut can be a rebased commit whose author date is older than the text it holds, and the author date would then drop a current handover. Covered by the second half of `a cut on another ref dates a handover's text no later than that commit was made`; its first half shows that an earlier run's text stays left out
NOTE — Existing test corrected: `a shallow clone leaves out a handover whose text another ref holds at a cut` is now `a shallow clone takes a handover whose text another ref holds at a cut`. Before, it expected no handover and one unshallow line. Now it expects the handover dated by the `dev` commit at 6 and no unshallow line, in the full source repo and in the shallow clone. The full result is right because the run started at 2, the text was first committed at 3 and the run failed at 4, so the handover is the failed run's own, and the commit that dates the `dev` copy is not cut off. It is not a recorded planned test, and no other existing test changed
NOTE — TASK 3 checked: own dating commit is a cut, left out with the log line — `a shallow clone leaves out a handover whose date was cut off`, `a shallow clone leaves out a handover only on origin/dev whose date was cut off`, `a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off`
NOTE — TASK 4 checked: a stop's text of a run that went on is left out — `the next input leaves out the handover of a stop that the failed run resumed from`, `the next input leaves out a stop's text that was copied to dev after the run failed`, `the next input dates an uncommitted copy of dev's handover by its file time`
NOTE — TASK 5 checked: an earlier run's text is left out, also when committed or copied to `dev` later — `the next input leaves out an earlier run's handover that was committed during the failed run`, `the next input leaves out an earlier run's handover that only dev's copy dates late`, `the next input on dev leaves out an earlier run's handover that was copied there late`, `a cut on another ref dates a handover's text no later than that commit was made`
NOTE — TASK 6 checked: no own start row, no handover — `the next input leaves out a handover when the failed run has no start row of its own`
NOTE — A current handover is still added: full clone — `the next input holds the failed run's handover word for word under a dated heading`; full branch with a depth-1 `origin/dev` — `a full branch takes the failed run's handover when a depth-1 origin/dev holds a copy`; from `origin/dev` alone — `the next input takes a ship handover that is only on origin/dev`, `the next input takes the failed run's own handover from origin/dev`
NOTE — Limit, unchanged TASK 3 rule: when the failure row is only on `origin/dev` and the commit that dates the handover there is itself a cut, the handover is left out with the log line, even if a full local branch holds the same text
DONE — Red run: `workflows.test.ts` 3 failed (the two new tests and the corrected one), 228 passed. After the fix: 231 of 231 passed with `pnpm bkit:test:file`; prettier then rewrapped one line of the test file, and the suite was not run again after that
DONE — Checks, all exit 0: `pnpm typecheck` (includes `pnpm bkit:typecheck:tests`), `pnpm bkit:lint:file` and prettier on the changed files, `pnpm build`, `upgrade`, `pnpm bkit:graph:refresh`, `node dist/cli.js check`, `pnpm bkit:text:ceiling check` (workflows 59167, record unchanged), `pnpm bkit:graph:check`, `pnpm bkit:lint:prose`; `ledger-integrity.test.ts` 31 of 31 passed
DONE — `pnpm bkit:generate`: exit 0, its render tests 327 of 327 passed, no further file changed
NOTE — `docs/knowledge.jsonl`: the row `last-commit-date-is-not-when-a-files-text-was-written` said to treat a cut as unknown; a newer row with the same key corrects it
NOTE — No full `bkit tests changed` and no `bkit:gate:*` script was run by hand: the manager decided the holistic gate covers it
NOTE — The changed source, docs, `dist/`, `.bkit/version` and ledger files are staged, not committed
