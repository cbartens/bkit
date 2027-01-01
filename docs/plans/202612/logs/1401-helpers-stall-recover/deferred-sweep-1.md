Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202612/1401-helpers-stall-recover-plan.md`. The sweep judged the branch at `a332a3f4c` against `dev` at `5aca7c6ee`. The supplied diff matches `git diff dev HEAD` outside `docs/plans/` byte for byte.

**Success criteria**

- `Delivered` — **A helper the provider stops is started once more, and a second stop records the provider's reason.**
  - The **Provider stop** bullet is the same text in 28 places: `.bkit/core/workflows/bkit-build.md:48`, `bkit-debug.md:48`, `bkit-design.md:47`, `bkit-plan.md:47`, 20 host copies and 4 render snapshots. The clause `workflow-provider-stop` in `.bkit/instructions.md` holds it too.
  - A second stop goes to the **Failure Path**, which writes the error text to `{workflow}-error.md` and passes it to `bkit workflows fail --error-file` (`bkit-build.md:164-166`, and the same step in the other three).
- `Delivered` — **A helper that shows progress is not stopped by the timer.**
  - `tests.ts:2679` restores the budget on a changed fingerprint or a running test, and only while `remainingMs` is above 0.
  - Observed with the built command in a scratch copy, with a budget of 20000 ms: 3 idle seconds left 16688 ms, a new log line brought it back to 20000 ms, and idle time was charged again after that.
  - The owner replaced the issue's credit for load waits with a log line before each run ("Q47 A"). See `Exempt Deferrals`.
- `Delivered` — **The code helper runs its own tests, lint and types, and never hands back while a run is alive.** `.bkit/core/prompts/bkit-build-plan-tasks.md:129-132`, held on all five hosts by `local-gate-audit.test.ts:459`.
- `Delivered` — **On Antigravity, a missing model is noticed before the start, and Carbon replaces only Neon.**
  - The text is in `ANTIGRAVITY_SUBAGENT_PROTOCOL` (`hosts.ts:654`) and in the five rendered workflow skills that start helpers.
  - The command it names works: `bkit status row --type=model-fallback --field=from=… --field=to=…` exited 0 in a scratch copy and wrote the row with both IDs.
  - It was not tried on a live Antigravity host. The plan names that as an assumption and as manual Step 3.
- `Delivered` — **`bkit tasks currency` prints each changed file's diff once.** Run on this plan in a scratch copy: 5 tasks with 40 path references gave 31 `files` entries with 31 different paths. No task held a diff, and no entry was outside the matched set.

**Tasks (`DONE WHEN`)**

<!-- prettier-ignore -->
| Task | State | Evidence |
| --- | --- | --- |
| 1 | `Delivered` | `workflow-shape.test.ts:487` passes. TASK 11 took this test over. The existing `interrupted reviewers` tests pass in the same run. |
| 2 | `Delivered` | `tests.test.ts:458`, `:474`, `:621`, `:688` and `:704`, and `workflow-shape.test.ts:550` pass. Six helper tests in `tests-lock.integration.test.ts` pass, and that file is unchanged. No `manage` prompt holds `20-minute timer`. Both § Helper fallback accounting sections ask for the check before a restart. |
| 3 | `Delivered` | `local-gate-audit.test.ts:445`, `:459` and `:488`, and `models-table-parity.test.ts:109` pass. `--fallback=bkit:gate:static` without `-unit` is left only in the sample argument in `ci.test.ts:685`, which the plan keeps. The group gate step in `bkit-build.md` is unchanged. |
| 4 | `Delivered` | `hosts.test.ts:1353`, `:1364` and `:1385` pass. `.bkit/core/.bkit/providers.md` § Antigravity matches. |
| 5 | `Delivered` | `tasks.test.ts:1014`, `:1037` and `:1063`, and `workflow-shape.test.ts:576` pass. `bkit:text:ceiling check` passes (rules 6095, prompts 90039, workflows 59176). One rare case stays open; see the `tasks.ts:1013` row in `Exempt Deferrals`. |
| 6 | `Delivered` | `tests.test.ts:651` passes. |
| 7 | `Delivered` | `local-gate-audit.test.ts:508` passes, and `bkit-build-plan-tests.md` is unchanged, as the task asks. |
| 8 | `Delivered` | `tests.test.ts:716` passes, and `isHelperSnapshot` (`tests.ts:2735`) reads the marker, not the file name. One rare case stays open; see the `tests.ts:2772` row in `Exempt Deferrals`. |
| 9 | `Delivered` | `local-gate-audit.test.ts:528` passes for the four prompts and their host copies. One rare case stays open; see the `bkit-build-plan-tasks.md:131` row in `Exempt Deferrals`. |
| 10 | `Delivered` | `workflow-shape.test.ts:509` passes for all six places. |
| 11 | `Delivered` | `workflow-shape.test.ts:487` and `:526` pass. `lsof -d cwd`, filtered to this checkout, listed the processes here. |

**Documentation:** the docs that `Documentation Updates` names are changed in the diff: `docs/data-schema.md:77`, `docs/testing.md:68`, and the `workflows`, `templates`, `prompts`, `providers` and `cli` catalogs with their installed copies, and `docs/capabilities.md`.

**Test files run in this sweep, one at a time:** `workflow-shape` 459 passed, `local-gate-audit` 57 passed and 3 skipped (a condition that `dev` has too), `models-table-parity` 7 passed, `hosts` 162 passed, `tasks` 76 passed, `tests` 342 passed, and `tests-lock.integration` 6 passed with 23 left out by the name filter.

**Not run in this sweep:** any gate, build, type check or lint. The last gate is `bkit:gate:changed` in `run-tests-1.md` (`PASS`). Only ledger rows and run records were committed after the last code change that it covered.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests --base=5aca7c6ee` ended with exit 0 and an empty `disabled` list. It ran in a scratch copy of the branch, so that it added no row to the run's log.

The empty result was checked in two ways:

- **Known hit:** in a second scratch copy, one test got `it.skip` and one assertion was removed. The scanner reported both.
- **Text search:** the test diff adds no `skip`, `todo`, `only`, `skipIf` or `runIf`.

The scanner does not report an assertion that was changed or moved, so those were read by hand. The plan's `Sensitive-file changes` lists the first three, approved by the owner on 30 December 2026 ("Q43 A"):

- `local-gate-audit.test.ts`: the code helper leaves `GATE_CALLERS`, the caller count goes from 4 to 3, and the `tests changed … --who=` check covers only the gap fixer. `the code helper checks its own files and starts no gate` (`:459`) covers the code helper's new step.
- `tests.test.ts:458` and `:474`: running time is no longer charged. `a running test restores the helper budget` (`:688`) covers the new rule.
- `tasks.test.ts`: three tests read the diff from `files` instead of from the task, with the same expectations.
- `workflow-shape.test.ts:487`: two patterns that this build wrote follow the new wording of TASK 11. They still require the same order and a stop by process ID. The manager approved this, not the owner (`build-decision-1-3.md` Q1).

## Exempt Deferrals

`bkit ledgers triage` ran on a scratch copy of the ledger. It put all 10 rows of this feature under `Exempt` and wrote none.

**Declared in the plan's `Out of Scope` before the build started**

- `1401-diagnosis-prompt-wording` (`scope-declared`, `MEDIUM`): the wording of the diagnosis prompt, which probably causes the provider stops, is unchanged. It belongs to #1272.
- `1401-wake-manager-on-worker-stall` (`scope-declared`, `MEDIUM`): nothing wakes the manager when a worker stalls. It belongs to #1355.
- `1401-ship-provider-stop-bullet` (`scope-declared`, `LOW`): `bkit-ship.md` has no route for a helper the provider stops. The issue names only build, debug, design and plan.
- `1401-turn-limit-hosts-without-maxturns` (`own-cycle`, `LOW`): on the hosts that ignore `maxTurns`, a helper that edits in circles is stopped by neither the timer nor a turn limit. Each host needs its own design.

**`LOW` findings of the build challenge (`low-severity`)**

The three challenge rounds reported six `LOW` findings, and each has its row. Every key starts with `1401-helpers-stall-recover-challenge-low-`. The first three are rare cases in which a task's `DONE WHEN` sentence does not fully hold.

- `…-tasks-ts-1013-8ff6fe12`: for a path such as `app/[slug]/page.tsx`, `bkit tasks currency` also prints the diff of `app/s/page.tsx` (TASK 5).
- `…-tests-ts-2772-e804961f`: two timer checks at the same moment can give an idle helper its budget back (TASK 8).
- `…-bkit-build-plan-tasks-md-131-bea3698b`: a logged command that has its own single quotes around a variable can write the value into the committed report (TASK 9).
- `…-tests-ts-2752-caa619a6`: repeated edits inside a Git submodule do not count as progress.
- `…-bkit-workflows-md-50-d6579b31`: the catalog section does not say where to keep the helper snapshot, so a chat can commit the computer's name and the home path.
- `…-bkit-build-md-48-d688bf01`: the check for leftover commands finds nothing in a folder named, for example, `Büro` or `app[1]`.

**Declared by the owner**

- **Credit for load waits:** the owner chose the log line before each run instead ("Q47 A", 30 December 2026). One wait that lasts the full 20 minutes, possible only on Claude, can still reach the limit. The older row `1225-credit-load-waits-in-tests-progress` stays `OPEN`.

**Left out by TASK 7**

- **Direct test runs in two other prompts:** `bkit-build-plan-tests.md:103` and `bkit-debug-failure-reproduce.md:75` still run `bkit:test:file` without a report path. In a project that uses bkit's Vitest example, that replaces the test file. Both prompts are the same on `dev`. The `OPEN`, `HIGH` row `vitest-test-file-example-overwrites-the-test-without-report-path` in `docs/failures.jsonl` records it.

**Steps and merge conditions of the plan (advisory)**

- **Full gate before the landing:** the plan asks for the deepest declared gate and `bkit check`. This build ran `bkit:gate:changed`, and `bkit check` only in the packed package test. The full gate is red today: `bkit:gate:static` ends with `bkit:test:rules`, and there `no-node-modules-symlink.test.ts:536` fails on `scripts/gate/bkit-gate-changed.test.mjs`. This sweep saw it fail. Both files are the same on `dev`, so this branch did not cause it, but a push of `dev` will stop on it. The `OPEN`, `HIGH` row is `gate-changed-test-links-node-modules-outside-the-allowlist`.
- **Owner review boxes:** the three `Human Confirmation` boxes and the gate boxes are not ticked. The owner approved the protected edits in chat (decision row `1401-plan-and-sensitive-files-approved`). The manager, not the owner, answered the six build decisions.
- **Prerequisite plans:** #1316, #1376, #1374, #849, #1015 and #1334 are all on `dev`.
- **Changelog:** `CHANGELOG.md` § Unreleased has no entry for #1401. The landing needs one that marks the removal of `tasks[].hunks` from `bkit tasks currency` as `BREAKING`.

**Missing or outdated ledger rows**

This sweep wrote none of them, as instructed. The orchestrator decides.

<!-- prettier-ignore -->
| Ledger | Row | Why | Suggested content |
| --- | --- | --- | --- |
| `docs/failures.jsonl` | `antigravity-model-unavailable` | Still `TRIAGED`, although TASK 4 fixes it. The plan's manual Step 5 asks to close it. | Same key, `CLOSED`, naming #1401. |
| `docs/failures.jsonl` | `currency-duplicate-hunks` | Still `TRIAGED`, although TASK 5 fixes it. The same step asks to close it. | Same key, `CLOSED`, naming #1401. |
| `docs/deferrals.jsonl` | none yet | `build-summary.md` § Notes says that the check for leftovers misses a command that moved to another folder, such as a test process in a temporary folder. No ledger row holds this. The `…-bkit-build-md-48-d688bf01` row covers only folder names. | `LOW`, `needs-decision`, because the words of these files were approved one by one: accept the limit, or reword the six places. |
| `docs/failures.jsonl` | none yet | The plan's `Suggested Scope Expansion` says that the **Finish** bullets of `bkit-ship.md:47` and `bkit-debug.md:49` name **Interrupted review**, which neither file defines. This is older than the branch, and two searches found no row. | `LOW`, `OPEN`: define the bullet in both files, or drop the reference. |
| `docs/decisions.jsonl` | `1401-plan-review-2-200-turns`, `1401-fixing-helpers-log-each-run`, `1401-antigravity-model-list-check` | All three are `ACTIVE` and still say that the point is open for the owner. The owner has answered, and newer rows record it. | Same keys, without the "open for the owner" wording, or `SUPERSEDED` by the newer rows. |

The other candidates in `Suggested Scope Expansion` are recorded: friction-11 in #1196, friction-67 in the `docs/failures.jsonl` row `antigravity-swarm-wait-parks-helper`, and the rest in the `docs/deferrals.jsonl` rows that the plan names.

## Lazy Deferrals

None

## Handover Notes

None
