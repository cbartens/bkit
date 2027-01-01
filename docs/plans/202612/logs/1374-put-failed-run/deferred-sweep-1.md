Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`. Judged at `53834eddd` against the merged `dev` (`196848f2a`). `workflows.ts` and `workflows.test.ts` below are in `.bkit/core/engine/commands/workflow/`.

**How it was checked**

- **Tests run by this sweep:** 118 tests in `workflows.test.ts` with `handover` in the name, 20 tests by name in nine files, and `instructions.test.ts` with `trackers.test.ts` in full (264). All passed. They hold every planned test that the plan still has.
- **Built command:** a probe ran `dist/cli.js` in throwaway repositories (`/private/tmp/claude-501/s/367419655980/scratchpad/sweep-1374/probe.mjs`).
- **Taken from the run's logs, not repeated:** `bkit check`, the whole-build gate, the full Step 12 run, the lint and word checks, and the packed run.

**Success criteria**

<!-- prettier-ignore -->
| Criterion | Mark | Evidence |
| --- | --- | --- |
| The next run's input file holds the failed run's handover word for word, under its path and date | `Delivered` | `workflows.ts:3923` and `:4048`; `workflows.test.ts:5619`, `:5988`. Probe with the real `start`, `fail`, `handover` (twice) and `input`: exit 0 each, one `failure-handover` row, the text unchanged in the debug input |
| An out-of-date handover is left out | `Delivered` | `workflows.test.ts:5646`, `:5858`, `:5883`, `:5915`. Probe after a run that ended well: no section |
| Without a handover the input file stays as it is today | `Delivered` | `workflows.test.ts:5735` |

**Tasks**

<!-- prettier-ignore -->
| Task | Mark | Evidence |
| --- | --- | --- |
| 1 | `Delivered` | `workflows.ts:4048`. The new sentence is in all five workflow sources and in their 25 installed copies |
| 2 | `Delivered` | `CHANGELOG.md:15`; `scripts/gate/bkit-text-ceiling.json` rises from 59100 to 59120, as approved |
| 3 | `Delivered` | Replaced by TASK 8 (owner, Q80 B), as the plan says |
| 4, 5, 6 | `Delivered` | `workflows.test.ts:5858`, `:5883`, `:5915`, under the rules of TASKS 8 and 15 |
| 7 | `Delivered` | `recordFailureHandover` at `workflows.ts:1479`; `time-split.ts:79`; `.bkit/core/.bkit/workflows.md:340` and `:365`; `docs/data-schema.md:43`; `workflows.test.ts:4500`, `:4587`, `:4728` |
| 8 | `Delivered` | The five deleted functions and the nine removed tests are named nowhere in `.bkit/core/`; `workflows.test.ts:5761`, `:5805`, `:5980`, `:5988`. The test at `:5805` counts through the owner's test exception (Q89 A) |
| 9 | `Delivered` | `inRepoFile` at `workflows.ts:3982`; `workflows.test.ts:6043`. Probe: a link in the checkout is left out with one log line, exit 0 |
| 10 | `Delivered` | `HANDOVER_WARNING` at `workflows.ts:3878`; `workflows.test.ts:6076` |
| 11 | `Delivered` | The packed run of `bc86cb59a` is in `build-plan-gaps-remediate-holistic-1-8-log.md`. `dist/` and `.bkit/core/` have not changed since that commit. Accepted by the owner (Q99 A) |
| 12, 13, 14 | `Delivered` | `workflows.test.ts:6097`, `:4645`, `:6139` |
| 15, 16 | `Delivered` | `workflows.test.ts:6168`, `:6216`; `checkoutTop` at `workflows.ts:3862` |
| 17 | `Delivered` | `gitReadEnv`, `HOOK_COMMANDS` and `gitCallEnv` at `.bkit/core/engine/ledgers/telemetry.ts:76`, `:86` and `:93`; its five planned tests pass |
| 18 | `Delivered` | `workflows.test.ts:4665` |
| 19 | `Delivered` | `launch.ts:98`, `cloud-env.ts:380`, `lib.ts:831`; its four planned tests pass; 3 net lines (limit 14) |

**Edge cases:** the 17 rows of the plan hold in their normal form. The narrow cases in which one does not are recorded as `LOW` deferrals under `Exempt Deferrals` (rows 2 to 9).

## Blocking Deferrals

None

## Test Coverage Review

None

- **Scan:** `bkit branches scan-diff --disabled-tests --base=196848f2ab46437e8df069171b61a3db9fa0eb46` answered `{"found":false,"paths":[],"disabled":[]}` with exit 0. It ran in a throwaway clone at the same commit, because each call adds a row to the run's log.
- **Control:** the same scan from a base 60 commits older lists many hits, so the empty answer is not a broken scan.
- **Second search:** the branch removes six lines from `*.test.ts` files: three import lines, two lines of a helper, and one line of a stand-in for Git in `local-dev.test.ts`. None is an assertion, and no `skip`, `todo` or `only` marker was added.
- **Removed inside the branch:** the nine tests on dates and shallow clones were written and removed in this build (owner, Q80 B). `dev` never held them.

## Exempt Deferrals

`bkit ledgers triage` ran on a throwaway clone, so no ledger row was written here. It put all ten rows into `Exempt` and marked none `unjustified`.

**Rows in `docs/deferrals.jsonl`**

<!-- prettier-ignore -->
| # | Key | Severity, `reason` | What it leaves uncovered |
| --- | --- | --- | --- |
| 1 | `1374-build-rerun-handover-has-no-reader` | `MEDIUM`, `needs-decision` | A build that runs again with a current plan gets the handover in `build-input-{n}.md`, but no helper reads that file. Confirmed: only the `Read` line at `.bkit/core/workflows/bkit-build.md:645` names it, and that step is skipped. See proposal 1 |
| 2 | `1374-put-failed-run-challenge-low-…-3845-a7982c9f` | `LOW`, `low-severity` | A repeated `workflow-started` row makes the engine look in the wrong `build-run-{n}/` folder |
| 3 | `1374-put-failed-run-challenge-low-…-3856-a49eb5c3` | `LOW`, `low-severity` | A handover that a commit hook reformatted is dropped after a later stop |
| 4 | `1374-put-failed-run-challenge-low-…-3814-c2f04807` | `LOW`, `low-severity` | In a clone without file contents and without a connection, the promised log line is missing |
| 5 | `1374-put-failed-run-challenge-low-…-1481-d2a65b4e` | `LOW`, `low-severity` | A handover from before the upgrade can be recorded for the next failed ship |
| 6 | `1374-stop-text-rewritten-in-one-pause-gets-a-failure-row` | `LOW`, `low-severity` | A stop text rewritten in the same pause can pass as a failed run's handover. The #1375 plan ends it, because a pause then writes no handover |
| 7 | `1374-input-exits-1-when-build-run-folder-is-a-file` | `LOW`, `low-severity` | Confirmed by the probe: exit 1 (`ENOTDIR`) and no input file when `build-run-1` is a file |
| 8 | `1374-handover-link-on-origin-dev-gives-its-target-path` | `LOW`, `low-severity` | Confirmed by the probe: the section holds the link's target path. The text of the file behind the link is not read |
| 9 | `1374-first-failure-without-a-status-log-records-no-handover` | `LOW`, `low-severity` | Confirmed by the probe: without a `status.jsonl`, `workflows handover` writes no row and no log line, and the next input has no handover. TASK 7 limits the row to runs that have that log |
| 10 | `1375-oos-reading-the-handover` | `MEDIUM`, `scope-declared` | A row of #1375, not of this build: it leaves reading the handover to #1374 |

- **Note on rows 6 to 9:** `.bkit/jsonl.md` § Deferral Reason keeps `low-severity` for findings of the build challenge, and these four came from the manager's review and the whole-build check. The triage therefore did not apply its four tests to them. The ledger uses the reason this way for other builds too, so this sweep leaves them as they stand.

**Declared in the plan**

- **When a handover is written, saved and posted** (§ Out of Scope): belongs to #1375, which has its own plan.
- **A workflow that resumes its own run** (§ Out of Scope): it reads its step log (owner, 28 December 2026).
- **Runs that failed before this version** (§ Edge Cases): they give no handover to the next run (owner, Q80 B).
- **Six direct Git calls that keep their settings** (TASK 17 `DONE WHEN`): they start no command (manager, 31 December 2026).

**Advisory, before landing**

- **`dev` has moved on.** Local `dev` is three commits ahead of the merged base (`cf5fdd7de`, `a1986d05c`, `7524db57f`). A trial merge in the clone conflicts in `workflows.ts`, `.bkit/core/.bkit/workflows.md`, the word record and generated files. After the merge `dist/` changes, so TASK 11 needs its packed run again.
- **The merge breaks one call without a conflict.** `7524db57f` gives `spawnGit` in `launch.ts` a new third parameter, `input`, before `env`. Git merges the call of TASK 19 unchanged, so its environment lands in `input`. The environment has to move to the fourth place.
- **The merge makes two features disagree without a conflict.** `a1986d05c` adds `inputBeforeConvert`, which takes everything after the plan heading of an earlier build input as the plan. This build writes the handover after the plan, so an earlier handover would be copied in as plan text, outside the rules that leave out old handovers. Its parsing lines gave that result on a sample text; the merged command was not run. The merge needs a fix and a test for a build input that holds a plan and a handover.
- **The `Breaking Changes confirmed` box** in the plan (line 115) is not ticked. The approval is on record: `status.jsonl` holds the owner's `Accept` of `build-decision-1-1.md` from 29 December 2026.

**Proposals, not carried out**

1. **Give row 1 an owner.** The row leaves the decision to #1375, but that issue and its plan (line 354) put reading the handover out of scope and name #1374, which closes when this lands. No open issue then holds the question. Put it to the owner now, or add it to #1375, and update the row to name that place.
2. **Changelog wording, optional.** `CHANGELOG.md:15` opens with "The next run reads the failed run's handover". For the case in row 1, "gets" is exact and "reads" is not.

## Lazy Deferrals

None

## Handover Notes

None
