Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (23 tasks).

## Integration Gaps

0 integration gaps. Both gaps of attempt 8 are closed:

- **What ship writes to `prompt.md`:** `.bkit/core/.bkit/workflows.md:168` now says that ship writes only its `/bkit-ship` command with all its arguments. This matches `.bkit/core/workflows/bkit-ship.md:160`. The other four workflow files still write the whole session prompt, as the sentence says.
- **When an issue id counts:** `.bkit/core/.bkit/workflows.md:1804` and `:1830` and `.bkit/core/.bkit/trackers.md:134` now name the bare word that needs no feature row. This matches the code and the trials below.

## Previously Attempted

- Holistic attempts 1, 4 and 8 left gaps, which were closed. Attempts 2, 3, 5, 6 and 7 passed.
- Since attempt 8 judged `91d7ef733`, no engine code, test, workflow file or `dist/` file changed.

## Notes

- **Judged:** commit `a4f0c2951`. I read the whole diff since attempt 8 and the code of `workflows start` that the changed sentences describe. For the rest of the code, attempt 8's results carry over.
- **Changed sentences, each checked whole against the code:** lines 168, 1586, 1804 and 1830 of `workflows.md` and line 134 of `trackers.md`. None is wrong. The installed copies match (`bkit check` exit 0).
- **Other copies:** a text search of the sources, docs and templates found no other sentence with either old statement. `cli.md` and `bkit-cloud.yml` describe `fids parse`, which still needs the feature row.
- **Trials, built CLI, 22 starts in throwaway repos with a `gh` stand-in that always fails:**
  - `102-import` from the checkout of `feat/101-export`, with no feature row: all five workflows went to read issue 102. Ship and debug did so too when only `origin` had the branch.
  - `feat/102-import` and `branch=feat/102-import` without the row: ship ran issue-less with the warning. `feat/102-import` with the row: issue 102.
  - `102-import` with a log folder and no row: issue-less, so "only its branch" is exact.
  - `/bkit-ship 102`: the issue question, on GitHub and Linear. With `tracker = none`: the branch question.
  - `/bkit-ship` alone ships the checkout's branch without a question. An unknown word and two branches get the branch question.
  - One Linear trial proved nothing, because its repo had no matching branch.
- **Limit of the trials:** the GitHub starts with an issue ended at exit 80, because no tracker could be read. `start-state.json` shows which issue was being read.
- **The comment at `workflows.ts:747`, no gap:** it leaves out that a bare number is known when it is the issue of a named feature. The comment beside that code says so ("Such a word is known as the issue of a feature id that the prompt names"), and so does the guide at line 1820. The code is right, and no task asks for that comment.
- **Tests, all exit 0:**
  - `workflows.integration.test.ts`, `workflow-lock-snippet.integration.test.ts`, `workflow-shape.test.ts` and `language-server-switch.test.ts`: 543 passed, 5 skipped.
  - `cli-doc.test.ts`: 7 passed.
  - `workflows.test.ts` in part, by test name: 32 passed, 472 skipped by the name filter.
- **Checks, all exit 0:** `bkit:check:dist`, `tools/instructions.ts` (report only), `bkit:text:ceiling check`, `bkit check`, `bkit:graph:check`, `help` and `workflows start --help`.
- **Task 5:** back on the `Tasks` line. Its guides match `workflows start`, and its checks and integration tests pass.
- **Word ceiling:** the `workflows` ceiling goes down from 59205 to 55352, with no change of `reason`.
- **Test-first audits:** the last report of each group is enforced with 0 gaps. The five unproven tests of group 1 and the takeovers stand as attempt 8 recorded them.
- **Known and decided, no gaps:** the four added lines in `.husky/pre-push` (Q18 A) and the two test names that say the opposite of what they expect. I took both decisions from the caller's brief.
- **Diff scope:** the brief says that two symbol registers changed in `a4f0c2951`. The diff shows `.bkit/version` and `.bkit/friction.jsonl` instead, and no change of `docs/capabilities.md` or `DETAILS.md`.
- **Diff:** partial diff coverage. I took the changes from git, not from the supplied file.
- **Not run:** the full suite, `workflows.test.ts` in full, the whole-build gate, lint, type check, `tests plan-check` and the packed package check.
- **Side effects:** the throwaway repos are removed. `bkit:graph:check` rebuilt the local graph files and `bkit check` rewrote `.bkit/advisories.md`; git shows neither as changed. `status.jsonl` was already changed when I started.

## Identified Gaps Log

None
