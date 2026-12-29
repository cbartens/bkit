# Count a plan-only fix that cuts failures; contain paths Implementation Plan

## Context

Issue #1314 closes two gaps left by #1216: substantive fixes to the current plan do not count as loop progress, and verification inputs can escape the checkout. Two tasks in one group; caps are 5 tasks / 25 tests per group and 10 tests / 3 test files per task.

## Narrative

A build correcting its own plan continues when the next comparable verification reports fewer failures. A mistaken path into another checkout is refused before the command reads that input or changes files, status or commits.

## Success Criteria

- A verify or holistic fix round that edits only the run's plan file and lowers the next verification's failure count makes `bkit counters progress` and `bkit decisions counts --loop=verify|holistic` report `trend: "closing"`.
- `SOURCE_PATHS` stays as it is for `build.tests` and `decisions skip`: a `tasks tick` or Decision Pause plan edit still does not count as a source change.
- `steps finish --workflow=build --step=build-plan-verify` and `build-plan-verify-holistic` exit `EXIT.USAGE` (2) before reading an escaped input or causing effects when `--plan`, `--green` or `--decision` escapes the checkout. Outside files, the index, status rows and commit history stay unchanged.
- Unchanged or higher failure counts retain `stuck` / `worse`; tick-only edits and edits to another plan do not qualify. Existing source-based progress and unknown/comparability rules remain intact.
- Absolute file paths within the active checkout remain accepted.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Substantive current-plan edit with fewer comparable verify or holistic failures | `closing` through both public commands |
| Plan-only round, failure count unchanged or higher | `stuck` / `worse` as today |
| Only checkbox states change, including tick and Decision Pause bookkeeping | No plan-based progress |
| Only another run's plan changes | No plan-based progress |
| Tests loop with a substantive plan edit | Existing source-only result |
| Latest round changes nothing after an earlier plan fix | Existing latest-unchanged protection remains |
| Missing Git objects or incomparable rounds | Existing unknown result; no guessed progress |
| Absolute input path inside this checkout | Accepted |
| Traversal, outside absolute path, external file symlink or external symlinked parent | Exit 2 before reading that input or causing effects |
| Escaped optional input beside a valid plan | Reject all supplied inputs before any plan tick or report/decision content read |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loopProgress reports trend closing when a plan-only fix reduces verify failures` — real Git fixture with only `docs/plans/202610/1-x-plan.md` changed, failures 5 to 2; assert direct result, counters progress and decisions counts; include unchanged/higher counts, tick-only/other-plan and tests-loop controls | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `loopProgress counts only substantive current-plan fixes for holistic progress` — real Git fixture through both commands, checkbox controls, latest-unchanged round, unknown SHA and comparability controls; decisions skip remains source-only | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` — both verification steps and all three flags, real filesystem/Git, traversal/outside absolute/file symlink/parent symlink; no outside content read, generation, tick, index/status/commit effect; inside absolute positive controls | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `tasks rejects escaped plan green and decision inputs before reading or ticking` — real filesystem across task plan-reading commands and preparePlanTick consumers, each escape form and inside absolute positive controls; bytes unchanged on refusal | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 2 |
| loopProgress reports trend closing when a plan-only fix reduces verify failures | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| loopProgress counts only substantive current-plan fixes for holistic progress | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 4 |
| steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| containedPlanInput and tasks tick refuse nested linked worktree and .git paths from main checkout | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
| tasks accepts absolute plan green and decision paths through a symlinked checkout root | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 7 |
| steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 7 |
| loopProgress counts substantive current-plan fixes in a nested subdirectory checkout | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 8 |

## Out of Scope

Keep `SOURCE_PATHS`, the tests loop and `decisions skip` unchanged.

No new sandbox, repository-wide scan or race-proof filesystem layer.

Normal review, test and retry limits apply. Stop before any additional protected change.

## Breaking Changes & Naming Review

No new public command, flag, package or file naming. Outside-checkout input paths become usage errors as requested.

**Sensitive-file changes:** None

The field above records no owner-confirmed sensitive edits: the conversion contract permits carrying that list only from an existing plan with its Breaking Changes confirmation ticked. The following proposed changes remain blocked pending direct owner approval in this worker chat:

<!-- prettier-ignore -->
| File | Exact proposed change for owner review | Approval state |
| --- | --- | --- |
| `.bkit/core/engine/commands/workflow/counters.ts` | Change loopProgress for verify/holistic only to count substantive edits to this run's own plan when comparable failures drop; retain SOURCE_PATHS, tests-loop, decisions-skip, checkbox-only, latest-unchanged and unknown behavior. Regenerate `dist/commands/workflow/counters.js`. | Pending direct owner approval; input Q25 is scope evidence only. |
| `.bkit/core/engine/commands/workflow/tasks.ts` | Add checkout containment in readPlan and preparePlanTick for plan/green/decision inputs, rejecting traversal, outside absolute paths and symlink escapes with exit 2 before content reads or ticks; continue accepting absolute paths inside this checkout. Regenerate `dist/commands/workflow/tasks.js`. | Pending direct owner approval; input Q26 explicitly identifies a protected edit. |
| `.bkit/core/engine/commands/workflow/steps.ts` | Prevalidate --plan/--green/--decision for build-plan-verify and build-plan-verify-holistic before escaped input reads, generation, staging, ticks, status rows or commits, returning exit 2 on escape. Regenerate `dist/commands/workflow/steps.js`. | Pending direct owner approval; input Q26 explicitly identifies a protected edit. |

- [ ] **Breaking Changes confirmed:** Owner confirmation is not inferred from tracker comments or manager messages.

## Alternative Approaches & Recommendations

1. Smallest approach: extend existing `loopProgress` diffs and the existing path-validation boundaries. Decision order step 3, Quality code out and Runs finish unattended: recognize only substantive current-plan fixes accompanied by fewer failures and refuse accidental wrong-checkout inputs. This gives up broader filesystem hardening and leaves retry limits unchanged. The plan takes this approach as the requested scope; execution still follows the workflow's direct-owner approval requirements.

   Input suggestion, verbatim: “Out-of-goal build challenge findings during [#1216 — Holistic fix that edits only the plan counts as no progress](https://github.com/cbartens/bkit/issues/1216); raised again by the 202612 deferrals audit.”

   Input scope suggestion, verbatim: “Only a substantive edit to this run’s plan plus fewer failures qualifies. A checkbox change, another plan or an unchanged count cannot keep a stalled loop alive. No additional attempt or model judgement.”

   Input scope suggestion, verbatim: “Check the resolved path once at the existing file boundary, following the repository-relative pattern in `commands/workflow/decisions.ts`. A valid absolute path within this checkout must still work. Scope ends at the listed inputs. No new sandbox, repository-wide scan or race-proof filesystem layer.”

2. Adding the plan to `SOURCE_PATHS` would change tests-loop and decisions-skip behavior, contradicting the success criteria. Keep the additional diff local to verify/holistic progress.

## Open Questions & Assumptions

- [check this first] The input records Q25 A and Q26 A in another chat. These are scope evidence, not direct-owner approval in this worker chat; the orchestrator must enforce applicable ask points before protected edits.
- [check this first] Use the active run's canonical plan identity, preserving existing comparable-round and latest-unchanged semantics. An absent or unreadable historical plan cannot be treated as proven substantive progress.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used | Coverage | Gap, alternative evidence and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` § Package boundaries, File placement, Environments | covered | Existing workflow modules and compiled `dist/` own the change; no architecture update required. Read in task 1. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` § Stack, Build & Output, Conventions | covered | Node filesystem/path, Git and Vitest already used. No dependency change. Read in task 1. |
| Security | `docs/security.md` | Yes | `docs/security.md` § Trust boundaries, Input validation | partial | Add the scoped verification/task input containment contract in task 2, grounded in decisions.ts and steps.ts patterns. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` § Stack, Tiers this project has, Where tests live, Test data | covered | Existing unit fixtures support real temporary filesystem/Git boundaries. Record the focused regression coverage in task 1; task 2 reads the same guidance. |
| Capabilities | `docs/capabilities.md` | Yes | Counter module row and workflow graph links to counters/open-decision/tasks/steps | partial | Generated ownership map locates candidates; source searches below establish contracts. No new capability owner. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Current-plan progress | `.bkit/core/engine/commands/workflow/counters.ts` | `rg -l -g '*.ts' 'loopProgress\|preparePlanTick\|function readPlan\|sourceChangedSinceVerify\|realpathSync' .bkit/core/engine/commands/workflow`, capped symbol matches and counters.ts:700-830; capability register counter row and links | `loopProgress`, `SOURCE_PATHS`, checkoutOf and current run plan resolution | EXTEND | Existing count/comparability logic and Git diff supply the boundary; add a narrowly scoped substantive-plan comparison without changing callers or the shared source list. |
| Plan-input containment | `.bkit/core/engine/commands/workflow/tasks.ts` | Same text/symbol search; tasks.ts:40-95,590-660; decisions.ts:675-710 and steps.ts:545-590 | `readPlan`, `preparePlanTick`; Node `path.resolve`, `path.relative`, `fs.lstatSync` and `fs.realpathSync` already used in repository containment | EXTEND | Reuse existing lexical/realpath checks at the file boundary, allowing in-checkout absolute inputs; no new security framework. |
| Early verification validation | `.bkit/core/engine/commands/workflow/steps.ts` | Same text/symbol search; steps.ts:2120-2320, decisions.ts containment and capability graph | Verification finish and existing preparation path | EXTEND | Prevalidate supplied paths before generation, staging, input content reads or tick effects, preserving existing finish semantics. |
| Progress regression fixtures | `.bkit/core/engine/commands/workflow/counters.test.ts` | `rg --files` filtered to counter/step/task/decision tests; counters.test.ts:1-100 | Existing command runner and temporary Git/status fixtures | EXTEND | Real Git can prove plan-only diffs through direct and public command results. |
| Finish containment fixtures | `.bkit/core/engine/commands/workflow/steps.test.ts` | Same test-file search; steps.test.ts:1-100 | Existing real Git repo helper, file-read spy and command runner | EXTEND | Keep filesystem and Git real; use observation only to prove outside content is never read. |
| Task containment fixtures | `.bkit/core/engine/commands/workflow/tasks.test.ts` | Same test-file search; tasks.test.ts:1-100 | Existing temporary filesystem and command fixtures | EXTEND | Exercise read and preparation callers without mocking containment. |
| Focused test documentation | `docs/testing.md` | `.agents/docs.md` index; testing.md:25-80 | Existing tier and fixture guidance | EXTEND | Add only coverage for these two behaviors. |
| Input-validation documentation | `docs/security.md` | `.agents/docs.md` index; security.md § Trust boundaries, Input validation | Existing input-validation table | EXTEND | Record the three contained file inputs and exit/effect contract. |
| Required compiled output | `dist/commands/workflow/counters.js`, `dist/commands/workflow/tasks.js`, `dist/commands/workflow/steps.js` | Filtered `rg --files dist/commands/workflow`; opened each output header; technology.md § Build & Output | Existing compiled counterparts | EXTEND | Regenerate from source with the existing build; no hand edits or new copies. |

## Architecture & Component Changes

**Ledger rows:** None — existing deferrals are references, not new decisions or approval.

- [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`: local verify/holistic substantive-current-plan diff in `loopProgress`.
- [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`: contain all plan, green and decision inputs before content reads.
- [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`: perform verification input validation before effects.
- [MODIFY] Existing three focused test files and corresponding compiled outputs; existing scoped documentation.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Fix-loop progress and plan path containment

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Count a non-tick plan edit as a change for verify and holistic loops
  - **UPDATE:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: for verify / holistic only, supplement source diff with substantive edits to the active run's plan when comparable failure counts drop; normalize checkbox-state-only changes, preserve latest-unchanged and unknown results, and fix affected existing tests.
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: retain SOURCE_PATHS and sourceChangedSinceVerify source-only behavior for build.tests and decisions skip; reuse checkoutOf.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: confirm counts consumes loopProgress without changing command contracts.
  - **READ:** `docs/architecture.md`: follow workflow-module placement and generated-output ownership.
  - **READ:** `docs/technology.md`: use existing Node/Git/Vitest tools and build output conventions.
  - **READ:** `docs/capabilities.md`: retain existing capability owners.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: land both task 1 matrix tests using real temporary Git history and command dispatch; retain regression controls.
  - **UPDATE:** `docs/testing.md`: document focused plan-progress and containment regression coverage within existing testing guidance.
  - **UPDATE:** `dist/commands/workflow/counters.js`: regenerate the matching engine output with the existing build.
  - **DONE WHEN:** both task 1 matrix tests pass; a plan-only round whose failures dropped reports closing through counters progress and decisions counts for verify/holistic, while a tick-only round does not; existing source-only, unknown and latest-round controls pass, and compiled output matches source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on counters progress returning codeChanged false and trend stuck when only docs/plans/202610/1-x-plan.md changed between two verify rounds whose failures dropped from 5 to 2.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` fails on a substantive current-plan fix with fewer holistic failures remaining stuck through loopProgress and both public commands.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Refuse plan, green and decision paths outside the checkout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: in readPlan and preparePlanTick, validate supplied plan/green/decision paths against ctx.cwd before any content read; refuse traversal, outside absolute paths, external file symlinks and symlinked parents using existing lexical/lstat/realpath patterns, while accepting absolute paths within this checkout; fix affected existing tests.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: prevalidate --plan, --green and --decision for build-plan-verify and build-plan-verify-holistic before escaped input reads, generation, staging, tick/status/commit effects; exit EXIT.USAGE on escape.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: reuse the repository-relative and realpath containment pattern, adapting its absolute-path rule to this contract.
  - **READ:** `docs/testing.md`: preserve real filesystem/Git boundaries and isolated temporary fixtures.
  - **UPDATE:** `docs/security.md`: record contained inputs, accepted internal absolute paths and exit-2/no-effects behavior under Input validation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: land task 2 finish matrix coverage across both verification steps and all three flags, including a generation marker and outside-read observation without mocking containment.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: land task 2 task-command matrix coverage of plan reads and preparation before effects, including absolute internal success controls.
  - **UPDATE:** `dist/commands/workflow/tasks.js`: regenerate the matching engine output with the existing build.
  - **UPDATE:** `dist/commands/workflow/steps.js`: regenerate the matching engine output with the existing build.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both task 2 matrix tests pass; every escape exits 2 before reading escaped content and leaves outside bytes, plan ticks, generation marker, index, status and HEAD unchanged; inside absolute paths work; compiled outputs match source and affected existing tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on the command exiting 0 and ticking an outside plan via traversal or symlink, or reading an outside Gaps: 0 green report, instead of exiting 2; cover decision escapes and both verification steps in the same matrix.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks rejects escaped plan green and decision inputs before reading or ticking` fails on task commands reading or ticking an external plan or trusting an external green/decision file instead of rejecting it before content reads.

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** Commit the group verification rows in the temporary Git repository before checking source changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** The full matrix runs through both commands and retains the false source-change assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on a substantive plan-only fix remaining stuck after failures drop, or missing verification history yielding null instead of false.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Commit whole-build verification rows in the same fixture before checking source changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** The full matrix runs through both commands and retains the false source-change assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` fails on a substantive plan-only fix remaining stuck after failures drop, or missing verification history yielding null instead of false.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Use supported plan and green paths for both successful finish calls. Keep the unsupported decision flag rejection and verify decision containment through task preparation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** Both verification modes pass all escape and absolute path controls without adding a flag.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on escaped plan or green input being used before refusal, or an unsupported decision flag in a success case.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** containedPlanInput lets main-checkout callers read or tick files in nested linked worktrees under .worktrees/ or .git/ metadata
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:68` · **Round:** 1
  - **DONE WHEN:** `containedPlanInput` in `.bkit/core/engine/commands/workflow/tasks.ts` rejects any target whose resolved path enters `.git` or crosses a strict descendant directory containing a `.git` file or directory (nested linked worktree under `.worktrees/` or submodule) with `EXIT.USAGE` (2) before any input read or plan tick, and `dist/commands/workflow/tasks.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `containedPlanInput and tasks tick refuse nested linked worktree and .git paths from main checkout` fails on `containedPlanInput` accepting a linked worktree's plan under `.worktrees/` and `.git/HEAD` from the main checkout, allowing `tasks tick` to exit 0 and tick the linked worktree's plan file instead of exiting 2 without reading or modifying it.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout` fails on `steps finish --workflow=build --step=build-plan-verify` accepting `--plan` or `--green` inside a linked `.worktrees/` checkout from the main checkout instead of exiting 2 before input reads or side effects.

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `containedPlanInput` rejects valid absolute paths inside the active checkout when accessed via a symlinked checkout path (such as macOS `/tmp`, `/var/folders`, or a symlinked workspace `$PWD`) or case variant on APFS/NTFS
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:77` · **Round:** 1
  - **DONE WHEN:** `containedPlanInput` in `.bkit/core/engine/commands/workflow/tasks.ts` accepts absolute paths that canonicalize inside the active checkout's canonical root (using `fs.realpathSync.native ?? fs.realpathSync`) even when `cwd` or the absolute input uses a symlinked checkout prefix or case variant, while continuing to reject relative lexical traversals, outside absolute paths, external file symlinks and external symlinked parents with exit `2` before any content read; `dist/commands/workflow/tasks.js` is regenerated and both tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks accepts absolute plan green and decision paths through a symlinked checkout root` fails on `tasks tick` exiting `2` when invoked from a checkout reached via a directory symlink with `--plan`, `--green` and `--decision` passed as absolute paths under that symlinked checkout path (or with canonical realpath inputs against a symlinked `cwd`).
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root` fails on `steps finish --workflow=build --step=build-plan-verify` exiting `2` when `--plan` and `--green` use the checkout's symlinked absolute path.

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** `loopProgress` misclassifies substantive plan-only fixes as `stuck` in nested subdirectory checkouts and on Windows because `git show <sha>:<plan>` uses an OS-native path relative to `checkoutOf` instead of a POSIX path relative to the Git toplevel
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:808` · **Round:** 1
  - **DONE WHEN:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts` resolves the plan's Git tree path with POSIX `/` separators against the repository toplevel (or cwd-relative `./` prefix) so `git show` reads historical plan blobs in root checkouts, nested subdirectory checkouts and Windows checkouts alike while keeping absent/unreadable historical plans returning `false`; `dist/commands/workflow/counters.js` is regenerated and the regression test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts substantive current-plan fixes in a nested subdirectory checkout` fails on `loopProgress` and `bkit counters progress` returning `codeChanged: false` and `trend: "stuck"` when `docs/plans/202610/1-x-plan.md` sits inside a subdirectory of a Git repository (`packages/app/docs/plans/202610/1-x-plan.md`) and a substantive plan-only fix reduces verify failures from `5` to `2`.

<!-- bkit:task 8 end -->
<!-- bkit:group 2 end -->

## Verification Plan

Each behavior test above uses real temporary checkout files and, where history/effects matter, real Git. Run the focused files and required group/full gates through the normal workflow. Regenerate compiled output with the existing build, then exercise built CLI commands against a fresh scratch consumer and inspect plan bytes, status, index and HEAD. Perform the required local deferred sweep after documentation. Stop before branch landing; no publishing is part of this plan.

## Rollback Strategy

Code-only — revert the two task changes and their matching compiled/documentation updates through normal review.
