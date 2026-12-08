Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (the plan has two groups: group 1 with tasks 1-3, group 2 with tasks 4-5).

## Integration Gaps

0. The groups fit together:

- Group 2 kept group 1's guard green. Task 5 put the new opt-out sentence in the six prompts and in `.bkit/instructions.md`, not in the Universal `Fix code not gates` bullet. `universalWorkflowSentences` returns nothing on `.bkit/core/.agents/rules.md`. `git grep` for the workflow wording in both rules files finds only `Integration merge` (line 172), which is an Orchestrator rule. That hit also proves the search works.
- The clause contract is consistent. `forbidden-step-blocked` (`.bkit/instructions.md:9270`) has four carriers. The plan-tests and soak entries became local entries in holistic attempt 1, and group 2 changed both kinds of entry together. The new clause `gate-opt-out-forbidden` (`:9280`) lists all six carriers. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and prints nothing, so it reports no drift.
- The log-format fix from holistic attempt 1 still holds after group 2 reordered the steps. Plan-tests line 91 is ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, reproduce line 69 is `BLOCKED — {test} — {rule} forbids it`, and soak line 86 is `BLOCKED — {step} — {rule}`. Each matches the format its own Output section lists. Gaps-remediate keeps `BLOCKED — Gap {N}: {name} — …`, which is the form the engine parses.
- The rule and the prompts agree. `Fix code not gates` (`.bkit/core/.agents/rules.md:122`) still allows a per-file or per-rule opt-out "made after explicit human confirmation". All six carriers add "A gate opt-out or downgrade counts as forbidden here: no human can confirm it inside a workflow step". Each source prompt and each of its five host copies (`.claude`, `.cursor`, `.opencode`, `.codex`, `.agents/plugins`) holds this sentence exactly once.
- The rule text is the same in source and installed copy. Apart from the managed marker line, the managed block of `.agents/rules.md` matches `.bkit/core/.agents/rules.md`. `pnpm exec tsx .bkit/core/engine/cli.ts check` exited 0 with 13 advisories and changed no tracked file, so no host copy has drifted.

## Previously Attempted

- `build-plan-verify-1-1.md`: `CONCERNS`, 1 gap. The reproduce route sat under step 8. Closed by `build-plan-gaps-remediate-1-1-log.md`.
- `build-plan-verify-1-2.md`: `PASS`, tasks 1, 2 and 3.
- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 1 gap. Three entries did not match their own prompt's log format. Closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: `PASS`, tasks 1, 2 and 3 (one group at that point).
- `build-plan-verify-2-1.md`: `FAIL`, 2 gaps, both `Fixable: false`, about the prompts ceiling record.
- `build-plan-verify-2-2.md`: `PASS`, tasks 4 and 5. The ceiling record was judged again and found not to be a gap.

## Notes

- Mode `Holistic`, judged at HEAD `19bf251e9` against `tmp/bkit-diff-1151-rules-say-workflow.md`. That diff matches `git diff e3a11e71f HEAD` (merge-base with `dev`, 121 files outside `docs/plans`). No `build-decision-*.md` record exists: `ls | grep -c decision` returned 0, and the same listing found 7 `build-plan-verify` files. No brief has a `Deviations` section. No test-first audit report was supplied for this step.
- TASK 1 satisfied. `universalWorkflowSentences` (`.bkit/core/engine/tools/instructions-sources.ts:145`) and its copy in `dist/tools/instructions-sources.js:92` have the same body. The three guard tests are at `.bkit/core/engine/tools/instructions.test.ts:1893`, `:1897` and `:1906`. The `docs/testing.md:1011` row names the guard.
- TASK 2 satisfied. Six prompts carry the refused-step route. The current lines are `bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:91`, `bkit-build-plan-gaps-remediate.md:103`, `bkit-debug-failure-reproduce.md:69`, `bkit-debug-failure-soak.md:86` and `bkit-debug-failure-remediate.md:85`. The six citations already present were confirmed in group 1, and those files were not changed later. The line numbers in `build-plan-tasks-1-log.md` are out of date because later steps moved the bullets; the routes themselves are present. The instructions report is silent.
- TASK 3 satisfied. `Auto-apply` (`.bkit/core/.agents/rules.md:162`, `.agents/rules.md:162`) matches the Decisions text quoted in the plan word for word (`grep -c -F` gives 1 in each file). The six sentences are gone. Not checked: #1151 itself was not fetched, so the comparison is against the text the plan quotes.
- TASK 4 satisfied. The guard bullet comes before the apply or write bullet in gaps-remediate step 7 (`:103` before `:104`), plan-tests step 6 (`:91` before `:92`), reproduce (step 4 `:69` before step 5 `:70`) and soak step 4 (`:86` before `:89`). Tasks step 5 already had it first. "undo any part already applied" appears in 36 files: the six sources and their five host copies each.
- TASK 5 satisfied. See the integration bullets above. The test at `instructions.test.ts:1945` reads the `carry:` line of `fix-code-not-gates` and finds an opt-out line outside the rule copy in all six prompts.
- Prompts ceiling: the record is 79501, against `dev`'s 79590 (`d7e3cd048`). The caller says this was written by the orchestrator's `pnpm bkit:text:ceiling lower` and is not a gap. `docs/failures.jsonl` key `text-ceiling-record-hand-raised-by-code-step` now has an uncommitted row (`updates: 2`, `CLOSED`) that says the same.
- Checks run in this attempt:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`: 4 files and 221 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79501, workflows 56689`.
  - `pnpm exec tsx .bkit/core/engine/cli.ts check`: exit 0, 13 advisories, no tracked file changed.
- Mandatory tasks:
  - Each of the five `Derived Test Matrix` rows has its test in the `TEST FIRST` of the task that row names (rows 1-3 in task 1, row 4 in task 4, row 5 in task 5), and all five pass.
  - The one `Documentation Updates` row (`docs/testing.md`) is done.
  - `docs/observability.md` does not apply, because no error path changed.
- Out of scope, proposed separately (not a gap):
  - The `docs/testing.md:1011` row lists what `instructions.test.ts` covers but does not name the two group-2 tests (the forbidden-step order check and the Fix code not gates carrier check). The plan's only Documentation Updates row asked for the guard, and that row is done.
  - The open deferral row `1151-rules-say-workflow-challenge-low-bkit-core-prompts-bkit-debug-failure-reproduce-md-75` in `docs/deferrals.jsonl` still gives the ceiling as 79439. The record is now 79501. The total equals the record, so restoring "most" would still go one word over, and the point of the row stands.
- The build challenge deferred four LOW findings to `docs/deferrals.jsonl`: soak's "take the next step", the matcher's narrow wording, the `Auto-apply` check that tests only the route phrase, and the reproduce "most" cut. Deferred findings do not count against any task's `DONE WHEN`.

## Identified Gaps Log

None
