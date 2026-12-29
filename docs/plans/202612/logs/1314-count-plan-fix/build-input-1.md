## Session Prompt — this run's, newer than everything below

/bkit-build #1314 publish=false

## Issue description — oldest

### Narrative

Two gaps in the build fix loop, both found by the build challenge of [#1216 — Holistic fix that edits only the plan counts as no progress](https://github.com/cbartens/bkit/issues/1216) and left open when it closed.

1. **A plan-only fix that cuts failures counts as stuck.** `bkit counters progress` decides whether a fix round helped by diffing `SOURCE_PATHS`, which leaves out `docs/plans/**` (`.bkit/core/engine/commands/workflow/counters.ts:788`; `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/open-decision.ts`). So when a verify or holistic fix round edits only the run's plan file and the next verification has fewer failures, the engine still reports `codeChanged: false` and `trend: "stuck"`, and the loop can stop a round that was working. Adding the plan file to `SOURCE_PATHS` is not the fix: `sourceChangedSinceVerify` (used by `decisions skip`) shares that list, and Step 8/10 `tasks tick` and Decision Pause plan edits would then count as source changes.
2. **Plan paths are not contained.** `readPlan` resolves `--plan` with `path.resolve` and no containment check (`.bkit/core/engine/commands/workflow/tasks.ts:68-69`). `steps finish` on `build-plan-verify` / `build-plan-verify-holistic` follows `..` and symlinks in `--plan`, `--green` and `--decision`, so it can tick boxes in a plan file outside the checkout, or trust a green report from outside it. This half is LOW under the threat model (it needs a planted symlink); it is filed here because it sits in the same fix-loop code.

[#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) keeps item 1 deferred on purpose, so this issue carries it.

### Success Criteria

- A verify or holistic fix round that edits only the run's plan file and lowers the next verification's failure count makes `bkit counters progress` and `bkit decisions counts --loop=verify|holistic` report `trend: "closing"`.
- `SOURCE_PATHS` stays as it is for `build.tests` and `decisions skip`: a `tasks tick` or Decision Pause plan edit still does not count as a source change.
- `steps finish --workflow=build --step=build-plan-verify` (and `build-plan-verify-holistic`) exits `EXIT.USAGE` before reading or writing anything when `--plan`, `--green` or `--decision` points outside the checkout; no outside file changes, no status row, no commit.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Plan-only round, failure count unchanged or higher | `trend` stays `stuck` / `worse` as today |
| Round whose only plan change is ticking boxes | Not counted as progress |
| `--plan` absolute path inside the checkout | Accepted |
| `--plan` reaches outside through `..`, an outside absolute path, a file symlink or a symlinked parent folder | Refused with `EXIT.USAGE` |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `loopProgress reports trend closing when a plan-only fix reduces verify failures` | unit | `.bkit/core/engine/commands/workflow/counters.test.ts` |
| `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` | unit | `.bkit/core/engine/commands/workflow/steps.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Fix-loop progress and plan path containment
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Count a non-tick plan edit as a change for verify and holistic loops
  - **UPDATE:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: for `verify` / `holistic` loops, treat an edit to the run's plan file that is not a box tick as a change, next to the `SOURCE_PATHS` diff
  - **READ:** `SOURCE_PATHS` and `sourceChangedSinceVerify` in `.bkit/core/engine/commands/workflow/open-decision.ts`: both stay unchanged
  - **DONE WHEN:** a plan-only round whose failures dropped reports `closing`; a tick-only round does not
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on `counters progress` returning `codeChanged: false` and `trend: "stuck"` when only `docs/plans/202610/1-x-plan.md` changed between two verify rounds whose failures dropped from 5 to 2
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Refuse plan, green and decision paths outside the checkout
  - **UPDATE:** `readPlan` and `preparePlanTick` in `.bkit/core/engine/commands/workflow/tasks.ts`: resolve against `ctx.cwd`; refuse `..` escapes, outside absolute paths, file symlinks and symlinked parent folders (`lstatSync` + `realpathSync`)
  - **UPDATE:** the `build-plan-verify` / `build-plan-verify-holistic` finish paths in `.bkit/core/engine/commands/workflow/steps.ts` (ledger row: `steps.ts:2133,2230`): the same check for `--plan`, `--green` and `--decision`, exiting `EXIT.USAGE`
  - **READ:** the existing checks at `steps.ts:569-588` and `branches.ts:1612-1624` (ledger row locators): reuse their shape
  - **DONE WHEN:** an outside path exits 2 and leaves outside files untouched, with no status row or commit
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on the command exiting 0 and ticking `- [x]` in an outside plan file (via `../` or a symlink inside `cwd`), or reading an outside `Gaps: 0` `--green` report, instead of exiting 2
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Owner to confirm before build:** the ledger row says the owner decides how loop progress sees plan edits. Assumed here, from the row's own wording: `loopProgress` tracks non-tick plan edits separately for verify and holistic loops, and `SOURCE_PATHS` stays unchanged for `build.tests` and `decisions skip`.
- Line numbers are the audit's and the ledger rows'; the symbols are the stable locators.

### How it was found

Out-of-goal build challenge findings during [#1216 — Holistic fix that edits only the plan counts as no progress](https://github.com/cbartens/bkit/issues/1216); raised again by the 202612 deferrals audit.

### References

**Audit reports:** docs/audits/202612/deferrals.md (findings deferrals-20, deferrals-36)

- Audit parent: [#344 — Deferrals triage](https://github.com/cbartens/bkit/issues/344)
- Related: [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000), [#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192)
- `docs/deferrals.jsonl` key `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb`
- `docs/deferrals.jsonl` key `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-steps-ts-2133-6dcd2a78`
- `docs/security.md` § Trust boundaries, § Input validation

## Issue comment — posted 2026-12-22T02:35:04.000Z

**Answered: Q25 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q25 · Reply in the manager chat

**Recommend A · Step 3.** A plan correction can genuinely resolve a reported gap. Reuse the existing diff and next verification count. Only a substantive edit to this run’s plan plus fewer failures qualifies. A checkbox change, another plan or an unchanged count cannot keep a stalled loop alive. No additional attempt or model judgement.

### Scope and options

[#1314 — Count a plan-only fix that cuts failures as progress; contain paths](https://github.com/cbartens/bkit/issues/1314)

**Q25 — Count progress on the current plan**

Limit `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts` to the run’s own non-checkbox edits in verification and holistic checks. Keep `SOURCE_PATHS`, the tests loop and `decisions skip` unchanged.

- A) Count a substantive plan fix when the next verification has fewer failures.
- B) Hold this change. Independent work continues.

I recommend A under decision step 3. This measures a real improvement without counting progress ticks. Without a reply this change stays on hold.

```text
Q25 A
```

```text
Q25 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-25 -->

## Issue comment — posted 2026-12-22T02:35:08.000Z

**Answered: Q26 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q26 · Reply in the manager chat

**Recommend A for basic path validation · Steps 3 and 5.** The issue already rates a deliberately planted link LOW. The everyday mistake is pasting a path from the main checkout into a worktree and ticking the wrong plan. Check the resolved path once at the existing file boundary, following the repository-relative pattern in `commands/workflow/decisions.ts`. A valid absolute path within this checkout must still work. Scope ends at the listed inputs. No new sandbox, repository-wide scan or race-proof filesystem layer.

### Scope and options

[#1314 — Count a plan-only fix that cuts failures as progress; contain paths](https://github.com/cbartens/bkit/issues/1314)

**Q26 — Keep verification paths inside the checkout**

Confine `readPlan` and `preparePlanTick` in `.bkit/core/engine/commands/workflow/tasks.ts` and the verification paths for `--plan`, `--green` and `--decision` in its sibling `steps.ts`. Keep absolute paths inside the checkout working. Refuse external paths, traversal and symlink escapes with exit 2, no tick, status row or commit.

- A) Reject file paths that escape the checkout before reading or ticking anything.
- B) Hold this change. Independent work continues.

The protected edit requires your approval at step 1. Without a reply this change stays on hold.

```text
Q26 A
```

```text
Q26 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-26 -->

## Issue comment — posted 2026-12-22T02:58:01.000Z

**Answered: Q51 A — Accept the two-task plan and its listed edits, by owner in the worker chat, 22 December 2026 at 03:52:53 UTC.**

## Q51 · Review the two-task plan

[Q25](https://github.com/cbartens/bkit/issues/1314#issuecomment-7934555490) and [Q26](https://github.com/cbartens/bkit/issues/1314#issuecomment-7934557122) already settled both scope decisions. [The plan](https://github.com/cbartens/bkit/issues/1314#issuecomment-7935014390) at `d5a369c1f` passed with zero problems and zero existence findings. This step records the direct plan review required by the enabled build setting and `.bkit/workflows.md` § Managed-run ask-point authority. The conversion rule allows carrying confirmed protected edits only from a previously confirmed plan. An upstream improvement would present these exact edits once at conversion when that review is enabled.

**Q1 — Plan review:** Do you approve the two tasks and their protected edits here? The earlier answers were in another chat. Count a substantive fix to this run’s plan only when comparable verification failures drop, with no credit for checkbox ticks or missing history (counters.ts). Reject plan, green and decision paths escaping the checkout before reads or changes, keeping in-checkout absolute paths valid (tasks.ts and steps.ts). Include focused tests, scoped docs and matching generated copies.

A) Accept — approve these edits and begin test-first implementation.  
B) Stop — stop the build and leave it here for a later run.

Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked  
Default if unanswered: the run waits for you; the run stops when nobody can be asked

The files are `.bkit/core/engine/commands/workflow/{counters,tasks,steps}.ts`, the corresponding tests and generated JS, and the focused coverage and validation notes in `docs/testing.md` and `docs/security.md`. There is no new attempt, broader guard or change to the test loop. Keep the normal budgets and stop before additional protected changes. No implementation has started.

Reply directly to Q1 in [build 1314 · Plan progress and checkout paths](codex://threads/01a29ba1-cedd-7841-b211-54727fdef84d).

```text
A
```

or

```text
B
```

## Issue comment — posted 2026-12-22T08:37:43.000Z

[#1314 — Count a plan-only fix that cuts failures as progress; contain paths](https://github.com/cbartens/bkit/issues/1314)

### Build paused before Step 11

The local branch is at `6199ed7159e2504b29f5cb7c6fdf5e13e61565d1`. All five tasks passed group and whole-feature verification. The independent run passed 504 tests.

The original 13-file gate recorded 42 failures. The host-approved rerun of the same files passed without any source changes. The baseline diagnostic left one formatting probe unresolved. The last gate entry counted zero changed files since that successful rerun, so it ran no new tests. The original cause remains unknown.

The required second challenge review is outstanding. I cannot conduct or delegate its attacker-style vulnerability discovery. The branch, workflow state and evidence are preserved. No review waiver, landing, push or closure.

## Plan — docs/plans/202612/1314-count-plan-fix-plan.md — last committed 2026-12-22T06:18:51.000Z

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

## Verification Plan

Each behavior test above uses real temporary checkout files and, where history/effects matter, real Git. Run the focused files and required group/full gates through the normal workflow. Regenerate compiled output with the existing build, then exercise built CLI commands against a fresh scratch consumer and inspect plan bytes, status, index and HEAD. Perform the required local deferred sweep after documentation. Stop before branch landing; no publishing is part of this plan.

## Rollback Strategy

Code-only — revert the two task changes and their matching compiled/documentation updates through normal review.
