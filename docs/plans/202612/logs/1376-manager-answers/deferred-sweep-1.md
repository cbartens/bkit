Verdict: PASS
Failures: 0
Lazy: 2

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

**Plan:** `docs/plans/202612/1376-manager-answers-plan.md`, written 2026-12-29. It has no `Acceptance Scenario` heading, so its `Success Criteria` (lines 47-54) and `Edge Cases` (lines 56-74), which the plan template puts under that heading, count as the scenario beside the 31 `DONE WHEN` lines.

**How it was checked:** no test suite was run here, as ordered. The evidence is the current source, probes of the built functions in memory, and the recorded run `run-tests-1.md` (`PASS`, `every stage passed`). That run tested commit `5cc5aa46c`, and `git diff 5cc5aa46c HEAD` holds only run logs, ledgers and `docs/roadmap.md`. All 71 planned test entries are in their files, none marked as skipped.

**Short names:** `decisions`, `open-decision`, `summary`, `workflows` = the files in `.bkit/core/engine/commands/workflow/`; `ceiling` = `agent-text-ceiling.test.ts` in `.bkit/core/engine/audits/repo/`; `ask-point`, `sensitive-files` = the tests in `.bkit/core/engine/audits/workflows/`.

### `DONE WHEN` lines

<!-- prettier-ignore -->
| Task | Status | Evidence |
| --- | --- | --- |
| 1 | Delivered | `shownWorking` `decisions.ts:425`, exit 7 for an overturned decision `:1927` and `:2437`, printed command `:688`, row fields `status.ts:983-987` and `:1016-1018`. Tests `decisions.test.ts:9951`, `:9972`, `:10006`, `:10020`, `:12174` |
| 2 | Delivered | `whoMayAnswer` `open-decision.ts:2000`, `approvedPlanReviewSensitiveChanges` `:2180-2196`, `requireWordsWithEvidence` `decisions.ts:1345`. Probe: `Fix now` on `scripts/gate/check.mjs` is the manager's, `Accept` stays the owner's. Tests `open-decision.test.ts:1605`, `:1623`, `:1653`; `decisions.test.ts:10039`, `:12214` |
| 3 | Delivered | `mustBlockProblem` `decisions.ts:587`, called at `:2623`. No file under `.bkit/core/hooks/`, `.bkit/core/engine/audits/hooks/`, `.bkit/core/engine/install/` or `tests/fixtures/` changed. Tests `decisions.test.ts:10203`, `:10231`, `:10268` |
| 4 | Delivered | `shownWorkingOf` `summary.ts:409`, second comparison and `FAIL` `:938-941`. Tests `summary.test.ts:3156`, `:3173` |
| 5 | Delivered | `MANAGER_CAP` `scripts/gate/bkit-text-ceiling.mjs:70`, cap `:566`, merge `:336`, `lower` `:462`. Tests `ceiling:1230`, `:1250`, `:1293` |
| 6 | Delivered | `.bkit/core/.agents/rules.md` `Owner-only questions` and `Other questions`; table rows `.bkit/core/.bkit/workflows.md:1117`, `:1131`, `:1136`, `:1140`, `:1141`, equal to the rows in `.bkit/workflows.md`; `docs/security.md:149`; `docs/testing.md:739`; `docs/data-schema.md:44`; `docs/decisions.jsonl:1252-1254`. Test `ask-point:1395` |
| 7 | Delivered | `bkit-build.md`, `bkit-debug.md` and the four build prompts take an answer by `owner` or `manager`, and still name CI workflows, secrets and environment files as the owner's. Test `sensitive-files:1085` |
| 8 | Delivered | The added lines of the five `manage` files have one identical checksum. `Never answer it as the manager` and `--step=2` occur 0 times in all five; the same search finds 2 in the version before the build |
| 9 | Delivered | `node dist/cli.js check`: `0 write(s) would occur`. `pnpm bkit:text:ceiling check`: ok, `rules` 6095, `prompts` 89731, `workflows` 59134. `dist/` equals its source for the four changed engine files and `status`. Test `ceiling:1301` |
| 10 | Delivered | Probe: every path the task names goes to the owner, and none of the excluded ones does. Over 15,991 tracked files no match of the pattern at `028c32365` is lost. Tests `open-decision.test.ts:1732`; `decisions.test.ts:10284`, `:10313`; `summary.test.ts:3231` |
| 11, 23 | Delivered | `earlierRows` `workflows.ts:3496`, `earlierGuardFix` `summary.ts:579`. Test `summary.test.ts:3375` |
| 12, 15 | Delivered | Probe: `namesGuardFile` is true for `.bkit/core/hooks/shell-lex.js` and `antigravity-hook.js`, false for `src/hooks/useThing.ts`. Tests `decisions.test.ts:10328`, `:10370`; `summary.test.ts:3943` |
| 13 | Delivered | Test `decisions.test.ts:10351` |
| 14, 16, 17, 19 | Delivered | Probe: every path these tasks name goes to the owner. No match of the pattern at `ad9f99c2b` is lost. Tests `open-decision.test.ts:1802`, `:1825`, `:1839`, `:1866`; `decisions.test.ts:11257`; `ask-point:1438`; `ceiling:213` |
| 18 | Delivered | Tests `decisions.test.ts:10406`; `summary.test.ts:3963` |
| 20 | Delivered | Probe: `ctx.env`, `options.env`, `event.key`, `row.key`, `Deno.env.get`, `Bun.env` and `x.key ===` do not match. No match at `21aed7fdf` is lost. Tests `open-decision.test.ts:1896`; `decisions.test.ts:11298`; `ask-point:1462` |
| 21, 24, 34 | Delivered | Test `summary.test.ts:3578` |
| 22 | Delivered | `guardFiles` on the row, `decisions.ts:519`. No tracked path that `--artifact` refused before is accepted now. Tests `summary.test.ts:3880`; `decisions.test.ts:10121`, `:11326` |
| 25 | Delivered | Folder rule `HOOK_CASE_DIR` in `decisions.ts`. Tests `decisions.test.ts:10435`, `:10469`; `summary.test.ts:3989` |
| 27, 31 | Delivered | `NETWORK_ALLOWLIST_SOURCES` `open-decision.ts:1423`. Against `da7ed854e`, no old match is lost. Tests `open-decision.test.ts:1948`, `:1960`; `decisions.test.ts:8700`, `:11362`, `:11404` |
| 28 | Delivered | `answerGuardFiles` `decisions.ts:519`, `hookFileNames` `:497`. Tests `decisions.test.ts:10651`, `:10669`, `:10706`, `:10729`, `:10752`, `:10791`; `summary.test.ts:4065`, `:4084`, `:4095`, `:4106` |
| 32, 33 | Delivered | Tests `summary.test.ts:3173`, `:3231` |

### Success criteria and edge cases

<!-- prettier-ignore -->
| Item | Status | Evidence |
| --- | --- | --- |
| The six success criteria (plan lines 49-54) | Delivered | Tasks 1 to 8 above. The unusual spellings that the engine does not recognise are LOW rows under `Exempt Deferrals` |
| 12 of the 14 edge cases | Delivered | Engine: tasks 1 to 5 above. Prompt: `.claude/commands/manage.md:205-231` (three-part test, limits, overturned decisions), `:194` (push question) and § Push, step 2 |
| One question covers two edits, and only one passes the test (plan line 71) | Lazy | See `Lazy Deferrals`, 1 |
| The owner reverses a manager decision later (plan line 73) | Lazy | The newest answer counts. The manager's undo is written nowhere. See `Lazy Deferrals`, 2 |

**The merge of `dev` (`7c5530d96`)** kept the branch's changes: the added and removed lines of all six engine and script sources, the rules, both workflows and the test files are the same before and after it. The `manage` files and `docs/data-schema.md` differ only in wording that was fitted to `dev`.

## Blocking Deferrals

None

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` returned a complete result: 9 hits, all removed assertions, no added skip marker.

**Approval behind every `Retired` row:** the owner's answer Q26 A, 29 December 2026, https://github.com/cbartens/bkit/issues/1376#issuecomment-8203820620. The recorded row in `status.jsonl` reads `by: owner`, for `build-decision-1-1.md` Q1. It names the retired requirement (a test that the manager is refused, or must name the owner's exact words) and the five test files. Each test below is also in the list of rewritten tests, https://github.com/cbartens/bkit/issues/1376#issuecomment-8214238564, which was compared here with every test line removed since `da7ed854e`. No removed line is missing from it.

**Runner:** `vitest run` through `pnpm test` and `pnpm bkit:gate:changed`. `vitest.config.ts` includes `.bkit/core/engine/**/*.test.ts`.

"Before" gives the line at `da7ed854e`, "Scanner" the line that the scan printed.

<!-- prettier-ignore -->
| Hit | Scanner | Before | Removed assertion | Disposition | What covers the current requirement |
| --- | --- | --- | --- | --- | --- |
| 1 | `ask-point-authority.test.ts:2792` | 2710 | The protected-file rows are in Group 4 | Retired | `:2792` holds them in Group 2; `:1395` holds that table and engine agree, and that the owner-only questions stay in Group 4 |
| 2 | `ask-point-authority.test.ts:2794` | 2712 | Each row names the manager exception | Retired | `:2794` still requires that each row names the manager |
| 3 | `ask-point-authority.test.ts:2794` | 2713 | The exception is limited to carrying out an owner decision | Retired | `:2795` requires the new limit on the manager's approval; the check for any other delegation in the same test stays |
| 4 | `sensitive-files.test.ts:739` | 739 | The debug steps name the manager's approval for a carried-out decision | Retired | `:739` still requires the manager's approval |
| 5 | `sensitive-files.test.ts:739` | 742 | The debug steps require the owner's words or decision link | Retired | `:740` requires the list of what the manager may never approve; `:1085` holds the new rule |
| 6 | `sensitive-files.test.ts:751` | 753 | Two build prompts require `words` and `evidence` | Retired | `:751` holds the approval to the change in its question |
| 7 | `sensitive-files.test.ts:1075` | 1079 | Four build prompts name `words` and `evidence` for a manager's `Fix now` | Retired | `:1075` requires ``by `owner` or `manager` `` |
| 8 | `sensitive-files.test.ts:1075` | 1080 | A `PLAN_REVIEW` `Accept` is the owner's only | Retired | `:1076`. A listed owner-only file still goes to the owner: `open-decision.test.ts:1623`, `:1653` |
| 9 | `decisions.test.ts:8886` | 8774 | With neither words nor link, a protected edit is refused with exit 7 | Retired | `:8927` expects it to be recorded. One of the two alone is still refused in the same test. CI and environment files stay refused, `:8967`, and so does an answer outside a managed run, `:8933` |

## Exempt Deferrals

### Declared in the plan

All were declared on 2026-12-29, in `docs/plans/202612/1376-manager-answers-plan.md`.

<!-- prettier-ignore -->
| Line | Item | Why |
| --- | --- | --- |
| 155 | Runs with no manager | Out of scope. They behave as before |
| 156 | Test exceptions that the manager can prove | #1333 and #1370 cover it; both are closed |
| 157 | The steps of `Decision order` | #1180 covers it; it is closed |
| 158 | The engine checks that make landing by hand necessary | Out of scope |
| 159 | A recommendation in the pause file of a protected edit | An unattended run without a manager would take it on its own |
| 160 | The new rules for this build itself | The manager answers here by the rules on `dev` |
| 161 | The `manage` lines of #1367 and #1334 | Each has its own branch. #1367 is closed, #1334 is open; whichever lands second merges `dev` and keeps both |
| 162 | The sentence that #1374 changes | #1374 is open |
| 163 | `.husky/pre-push` | Owner's Q18 A. The four trial lines are already reverted on the branch (`6e20f1a01`), so the file does not differ from `dev` |
| 164 | The guard's code and its "must be blocked" tests | Read only. No such file changed |
| 231 | Replaying three consumer cases | Declared as `Later` for #1341, which is open. It has no row in `docs/deferrals.jsonl` |

### Advisory only

- **Plan line 196:** the box `Breaking Changes confirmed` is not ticked. The owner's `Accept` in `build-decision-1-1.md` (Q26 A, 2026-12-29) approves the same list.
- **Plan line 204:** the list of rewritten tests was due before the last push. Both lists came before the last push that the issue records (`46d5d03b0`). The supplement came a few minutes after the push of the code it covers, and says so itself.
- **Packed package check** (`.agents/rules.md` § Repo Authoring; the plan does not ask for it): it ran once, in Task 9 (`build-plan-tasks-2-log.md:17`), and the build's last stop comment says that it was not repeated. After it, the build changed one shipped rules file (`53bae341b`), two shipped docs (`jsonl.md`, `workflows.md`) and engine source, and merged `dev`. `pnpm bkit:graph:check` was not run either. Both are open for the landing.

### Ledger rows

`bkit ledgers triage` read 14 rows, put all 14 under `Exempt` and wrote none. All were declared by the build on 2026-12-30. The prefix `1376-manager-answers-challenge-low-bkit-core-engine-commands-workflow-` is shortened to `…`.

<!-- prettier-ignore -->
| Key | Status, reason | What it leaves open |
| --- | --- | --- |
| `…summary-ts-874-dadc8f1e` | OPEN, MEDIUM, `needs-decision` | In debug, no command records the owner's approval of a guard fix that changed a "must be blocked" case, so the summary keeps reading `FAIL`. It asks too often and lets nothing through. **It waits for the owner's A or B** |
| `1376-plans-summary-reviewed-true-after-manager-longer-list` | OPEN, `low-severity` | `bkit plans summary` can print `reviewed: true` when only the manager accepted a longer list |
| `1376-guard-fix-fails-on-widened-import-line` | OPEN, `low-severity` | A changed import line in a guard test counts as a changed case |
| `1376-text-ceiling-merge-same-count-not-added` | OPEN, `low-severity` | Two equal word counts for one issue merge without adding up |
| `1376-owner-only-path-list-missing-names-and-slow-lines` | OPEN, `low-severity` | Some file names are not recognised as the owner's, `egress.ts` and `network-allowlist.ts` included; four pattern lines are slow on very long text |
| `1376-guard-and-owner-only-file-recognition-limits` | OPEN, `low-severity` | Seven unusual ways of naming a guard file or `.agents/context.md` |
| `…open-decision-ts-2025-d4c6bf3f` and `…open-decision-ts-2050-4b89d154` | OPEN, `low-severity` | A gap in an ordinary app folder named `releases` goes to the owner. Both rows hold the same finding |
| `…open-decision-ts-1430-3ed67e5b` and `…open-decision-ts-1471-3ed67e5b` | OPEN, `low-severity` | A folder named without its last slash is not recognised. Both rows hold the same finding |
| `…decisions-ts-475-52e0c71a` | OPEN, `low-severity` | A guard file written with a line range keeps the `FAIL` after the owner's approval |
| `…open-decision-ts-1420-0e51f7cd`, `…open-decision-ts-1420-d65f0099`, `…decisions-ts-467-c704d908` | CLOSED | Two duplicates of the path-list row, and one finding that Task 28 fixed |

## Lazy Deferrals

Both are rows of the plan's `Edge Cases` that no task, test, deferral row or verification report picked up. Neither passed a blocking test: nothing is let through, and no shown result is wrong in the unsafe direction. All four tests of `.bkit/jsonl.md` § Deferral Reason hold for both, judged by hand, so neither is a justified deferral: the fix is small, `.claude/commands/manage.md` is a file of Task 8, nothing outside blocks it, and no `Out of Scope` line declares it. No row in `docs/deferrals.jsonl` covers either one.

**No ledger row is written yet.** This run was told to edit no doc file, and `docs/deferrals.jsonl` was not among its files. Whoever lands the build appends one row for each with `bkit ledgers append`, using the key below, `reason` `unjustified`, `status` `TRIAGED` and `references` `["1376-manager-answers"]`, or fixes the text instead.

1. **`1376-edge-case-one-question-two-edits`** (plan line 71)
   - **Expected:** when one question covers two edits and only one passes the test, the manager decides that one and asks about the other.
   - **Actual:** the whole question goes to the owner. Probe of the built `whoMayAnswer`: a question that names `scripts/gate/check.mjs` and `.github/workflows/ci.yml` returns `owner` for `Fix now`; as two questions, the first returns `manager` and the second `owner`. No `manage` prompt says to split such a question. `Keep independent decisions separate` (`.claude/commands/manage.md:259`) is about the questions the manager puts to the owner.
   - **Remediation:** one line in § Decisions and worker pauses, step 3, of the five `manage` files: have the worker split the question, answer the part that passes, and ask the owner about the other.
2. **`1376-edge-case-undo-after-owner-reversal`** (plan line 73)
   - **Expected:** when the owner reverses a manager decision, the newest owner answer counts, and the manager undoes the change.
   - **Actual:** the first half holds (`.claude/commands/manage.md:231`; answer rows are folded newest last). No `manage` prompt, rule or workflow says that the manager undoes a change already made. Two searches found nothing: one for undo, reverse, revert and withdraw, one for roll back, back out and supersede.
   - **Remediation:** one sentence after "The newest owner answer counts" in the five `manage` files: undo a change that the newest owner answer reverses.

## Handover Notes

None
