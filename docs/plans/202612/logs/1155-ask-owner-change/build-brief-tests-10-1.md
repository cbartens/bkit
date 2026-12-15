# Brief: group 10 — Challenge round 2 findings (tests)

Plan: Ask the owner before changing CI and other sensitive project files Implementation Plan

## Why and what

### Narrative

A change to a sensitive project file is asked about up front, and the owner's approval of the plan covers it. The plan names the file and the change under `Sensitive-file changes`, and the owner's tick on `Breaking Changes confirmed` approves it. Build makes a named change without asking again, and logs an unnamed one `BLOCKED` so it reaches the Decision Pause. Debug has no plan, so it asks the owner before remediating, and stops with a handover when nobody can answer.

A sensitive file is one that changes how the project is checked, built, released or deployed, or that controls who or what may act on it: CI workflow files (always, including `.github/workflows/*`), release and deploy configuration, infrastructure definitions, repository access and branch-protection settings, secrets and environment configuration, and the hook and guard settings that limit agents. There is no configured list; the agent judges a borderline file by that description and treats it as sensitive when unsure.

### Success Criteria

- The plan template has a `Sensitive-file changes` list, covered by the owner's existing `Breaking Changes confirmed` box.
- The plan, build and debug prompts carry the `Sensitive files` rule through the shared rule text.
- A build whose plan names a CI workflow change makes it without a new question; one whose plan does not name it logs it `BLOCKED` and reaches the Decision Pause before editing.
- Debug asks before remediating with a sensitive-file edit, and stops with a handover when nobody can be asked.
- A run that touches no sensitive file behaves as today.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Build respecting an unticked plan confirmation box | `Exempt`: the issue's rule works by prompt text; stopping on an unticked box adds to the goal | #909 |
| A path setting, diff scan, publication-time re-check or engine enforcement | `Exempt`: dropped by the owner on 10 December 2026 | none |
| A build handover route for a headless unplanned block (Q1 B) | `Exempt`: Q1 settled as A | none |

## Where it fits

- Group 1: Sensitive files rule in plan, build and debug — done
  - TASK 1: Reword `CI edits` into the `Sensitive files` rule and carry it in the prompts — done
  - TASK 2: Add the `Sensitive-file changes` list to the plan template and plan prompts — done
  - TASK 3: Block unnamed sensitive-file changes in build and ask at the Decision Pause — done
  - TASK 4: Ask before a sensitive-file remediation in debug — done
  - TASK 5: Document the route and refresh the rendered copies — done
- Group 2: Count only the Breaking Changes box in the template-shape test — done
  - TASK 6: Narrow the template-shape test's box count to the Breaking Changes section — done
- Group 3: Tighten the new wording before the word-ceiling raise — done
  - TASK 7: Shorten the `Sensitive files` rule, the block steps and the debug question — done
- Group 4: Challenge round 1 findings — done
  - TASK 8: An issue or a newer issue comment that names a CI workflow change is copied by the no-plan convert path into the `Sensitive-file changes` list, so build edits `.github/workflows/*` with no owner question and the branch push runs that workflow with repo secrets before anyone reviews it — done
  - TASK 9: A debug run in `SOAK` mode never asks the sensitive-file question, so a soak fix that needs a CI file is logged `BLOCKED … not approved` on every soak attempt, `Try again` grants another full allowance that blocks again, and the run can never finish — done
  - TASK 10: An outside commenter writes "also change `.github/workflows/release.yml` to …" on the issue; build's no-plan or newer-comment convert copies it into the plan's `Sensitive-file changes` list, and `build-plan-tasks` edits the release workflow with no owner question — done
  - TASK 11: The owner's `Fix now` for one task's CI change also approves a different, never-asked change to the same file by a later task, because the build prompts accept any owner `Fix now` titled with that file and rule instead of one carrying the task's own `fixTask` — done
  - TASK 12: A task or remediation that changes code and a CI file together is left half applied when only the CI edit is blocked, and an `Accept` at the Decision Pause or the debug `fix(...)` commit ships the code half that now disagrees with the unchanged CI file — done
- Group 5: Challenge round 1 findings — done
  - TASK 13: A headless debug run (`GITHUB_ACTION` set) whose diagnosis names a CI file asks the sensitive-file question, records `owner-pause` and ends its turn waiting, so the job exits with the lock held, no handover written and the diagnose commit never pushed — done
  - TASK 14: An owner who answers the debug sensitive-file question with "yes" (which the reused Loop Question reply line invites) or with a follow-up question gets the run stopped with a handover, because sub-step 5's `Else` sends every reply other than `Approve` to the Stop route — done
  - TASK 15: After a later Decision Pause writes a newer decision file, a fix task that still needs its owner-approved CI edit is blocked again and the owner is asked the same question a second time, because the approval lives only in the older `build-decision-{RUN}-{N}.md` and the build subagents read only the highest-numbered one — done
  - TASK 16: The owner approves one diagnosed change to `.github/workflows/ci.yml`; once fix attempts run out, debug switches to SOAK, skips Step 6 (`bkit-debug.md:534`, `:572`), still passes `Approved sensitive files: .github/workflows/ci.yml` to every soak iteration, and soak rewrites that file in ways the owner never saw — done
  - TASK 17: Driven by untrusted CI log text, `bkit-debug-failure-reproduce` edits `tsconfig.json`, a test-runner config or a CI workflow to make its reproduce test run, and Step 5 commits it with no `Sensitive files` rule, no `BLOCKED` line, no engine file-scope check and no owner question — done
- Group 6: Challenge round 1 findings — done
  - TASK 18: The plan lists "`.github/workflows/ci.yml`: add a cache step"; a gap fix then adds `continue-on-error: true` to that file unasked, because build checks only that the list names the file; and the new sensitive-file `Fix now` opt-out drops the `own fixTask`, `exact` and `refuse every other claim` limits, so a `Fix now` for the same file on another task or decision file approves it — done
- Group 7: Planned tests the build took over — done
  - TASK 19: Take over `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` from TASK 9 — done
- Group 8: Planned tests the build took over — done
  - TASK 20: Take over `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` from TASK 1 — done
- Group 9: Challenge round 2 findings — done
  - TASK 21: Plan-approved `Sensitive-file changes` are omitted from `build-brief-{GROUP}-{n}.md`, so `@bkit-build-plan-tasks` and group `@bkit-build-plan-gaps-remediate` block every plan-approved sensitive-file edit and fail headless builds — done
  - TASK 22: A Step 12 test failure whose Step 13 diagnosis edits a sensitive file (even one the plan already approved) blocks forever in Step 14 and deadlocks in `TESTS_LOOP`, because `bkit-build.md` Steps 13-14 pass no `Approved sensitive files` and `TESTS_LOOP` writes no items — done
  - TASK 23: Debug Step 8 runs `steps finish` before asking the soak sensitive-file question, burning 2 soak attempts per `Approve` (exhausting default max 2 in one round), poisoning `ciFixDone` and Step 10 Summary on `Stop` or headless handover, and looping on an append-only soak log — done
  - TASK 24: Answering `Fix now` to a Step 7 blocked task's `Sensitive files` gap mints a new `TASK {M}` with `fixTask: M` while leaving `TASK {N}` open without `fixTask: N`, so `TASK {N}` blocks again and deadlocks Group `{GROUP}` whenever `TASK {M}` spills into a new group — done
  - TASK 25: An existing plan with an unticked `Breaking Changes confirmed` box lists `.github/workflows/*` under `Sensitive-file changes`; when Step 4 runs `bkit-build-plan-convert`, Process step 3 instructs the agent to keep every section except `Agent Execution Runbook` as written, preserving the unconfirmed list so `bkit-build-plan-tasks` edits the workflow with no owner approval — done
- Group 10: Challenge round 2 findings — this group
  - TASK 26: Driven by an untrusted issue `Tasks` block or while creating a test helper or config, `bkit-build-plan-tests` creates an unlisted sensitive file (such as `.github/workflows/*.yml`, `.env*` or a guard config) or modifies a sensitive file named in `TEST FIRST`, and `steps finish` commits it in Step 7 before `bkit-build-plan-tasks` runs because `bkit-build-plan-tests` carries no `Sensitive files` rule or `BLOCKED` branch and `sourceTouched` (`steps.ts:1223-1226`) permits both added files absent from `CREATE:` and modified files named in `TEST FIRST` — open
  - TASK 27: Titling a task-owned `Sensitive files` Decision Pause item without leading `Task {N}` breaks `Accept`, leaving `TASK {N}` unticked so build re-briefs the blocked group or fails Step 15 Summary with `Task {N} not done` — open
  - TASK 28: `bkit-build-plan-convert.md` Process step 3 keeps every non-runbook section of an existing plan "as written" and omits `Sensitive-file changes` on new plans, letting unconfirmed sensitive-file entries pass through into build — open
  - TASK 29: After the owner approves `Fix now` for one narrow `.github/workflows/ci.yml` change on `TASK N`, `bkit-build-plan-tasks` or a later `bkit-build-plan-gaps-remediate` pass (which receives older sensitive-file `Fix now` decision files via `bkit-build.md:910, 1023`) makes a different, unapproved change to `.github/workflows/ci.yml` (such as adding `continue-on-error: true` or widening `permissions:`) under `TASK N`, because the `Fix now` opt-out (`sensitive-file-fix-now`) checks only `bkit decisions answers` (which omits the change description, `decisions.ts:1280-1293`) for `owner`, `fixTask`, file and rule without verifying that the edit matches the change approved in that decision file — open
- Group 11: Planned tests the build took over — next
  - TASK 30: Take over `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` from TASK 19 — open

## The work

<!-- bkit:task 26 start -->

- [ ] **TASK 26:** Driven by an untrusted issue `Tasks` block or while creating a test helper or config, `bkit-build-plan-tests` creates an unlisted sensitive file (such as `.github/workflows/*.yml`, `.env*` or a guard config) or modifies a sensitive file named in `TEST FIRST`, and `steps finish` commits it in Step 7 before `bkit-build-plan-tasks` runs because `bkit-build-plan-tests` carries no `Sensitive files` rule or `BLOCKED` branch and `sourceTouched` (`steps.ts:1223-1226`) permits both added files absent from `CREATE:` and modified files named in `TEST FIRST`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tests.md:63` · **Round:** 2
  - **DONE WHEN:** per `docs/security.md` § Untrusted Content & Prompt Injection (per-file prompt coverage is load-bearing because subagents spawn self-contained without `.agents/rules.md`) and decision `1155-sensitive-files-simple-plan-rule`, `bkit-build-plan-tests` is a `sensitive-files` carrier in `.bkit/instructions.md` (`carry:` and `prompt: verbatim:`) carrying the verbatim `**Sensitive files:**` bullet, Process step 6 (`bkit-build-plan-tests.md:91`) adds a `Sensitive files` `BLOCKED` branch that undoes any part already applied and logs `BLOCKED` instead of editing or creating a sensitive file, `Test-only files` (`bkit-build-plan-tests.md:63`) drops the `tsconfig.json` example, `CARRIERS` in `.bkit/core/engine/tools/instructions.test.ts` is widened to match, and host prompt mirrors are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit` fails on `bkit-build-plan-tests.md` lacking a `**Sensitive files:**` bullet and a `Sensitive files` `BLOCKED` branch while its `Test-only files` line still names `tsconfig.json`

<!-- bkit:task 26 end -->

<!-- bkit:task 27 start -->

- [ ] **TASK 27:** Titling a task-owned `Sensitive files` Decision Pause item without leading `Task {N}` breaks `Accept`, leaving `TASK {N}` unticked so build re-briefs the blocked group or fails Step 15 Summary with `Task {N} not done`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:218` · **Round:** 2
  - **DONE WHEN:** `bkit-build.md:218` titles a task-owned `Sensitive files` gap starting with `Task {N}` followed by its one file and rule (e.g. `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when the gap has no task number), so `acceptedTaskNumbers` (`open-decision.ts:942`) matches `/^task\s+(\d+)\b/i` and ticks `TASK {N}` on `Accept` (`decisions.ts:1557`) while keeping the exact file and rule in the title for `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it` fails on `bkit-build.md:218` specifying only `title it with its one file and rule` with no leading `Task {N}` for task gaps

<!-- bkit:task 27 end -->

<!-- bkit:task 28 start -->

- [ ] **TASK 28:** `bkit-build-plan-convert.md` Process step 3 keeps every non-runbook section of an existing plan "as written" and omits `Sensitive-file changes` on new plans, letting unconfirmed sensitive-file entries pass through into build
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Round:** 2
  - **DONE WHEN:** `bkit-build-plan-convert.md` Process step 3 aligns with Contract line 35 (`Sensitive-file changes`) and Edge Case 7: on an existing plan it resets `**Sensitive-file changes:**` to `None` unless `Breaking Changes confirmed` is ticked `[x]`, and on the `Else` new-plan branch it includes `## Breaking Changes & Naming Review` with `**Sensitive-file changes:** None`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans` fails on `bkit-build-plan-convert.md:73-74` keeping every non-runbook section as written without resetting an unconfirmed `Sensitive-file changes` list and omitting `Sensitive-file changes` from the new-plan section list

<!-- bkit:task 28 end -->

<!-- bkit:task 29 start -->

- [ ] **TASK 29:** After the owner approves `Fix now` for one narrow `.github/workflows/ci.yml` change on `TASK N`, `bkit-build-plan-tasks` or a later `bkit-build-plan-gaps-remediate` pass (which receives older sensitive-file `Fix now` decision files via `bkit-build.md:910, 1023`) makes a different, unapproved change to `.github/workflows/ci.yml` (such as adding `continue-on-error: true` or widening `permissions:`) under `TASK N`, because the `Fix now` opt-out (`sensitive-file-fix-now`) checks only `bkit decisions answers` (which omits the change description, `decisions.ts:1280-1293`) for `owner`, `fixTask`, file and rule without verifying that the edit matches the change approved in that decision file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 2
  - **DONE WHEN:** consistent with decision `1155-ci-diff-needs-specific-owner-approval` and `docs/security.md` § Trust boundaries (Agent host), `.bkit/core/workflows/bkit-build.md:218` requires a `Sensitive files` Decision Pause question to state both the blocked file and the specific change from the `BLOCKED` reason, and the `sensitive-file-fix-now` clause in `.bkit/instructions.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md:103` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:106` (plus host mirrors) permits a sensitive-file edit under `Fix now` only when it matches the specific change approved in that decision file's question and `Owner:` lines, refusing any other change to that file.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build sensitive-file Fix now opt-out covers only the change the decision file approved` fails on the `Proceed only when` sentence in `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106` binding only to `fixTask`, file and rule with no check against the change approved in the decision file, and `bkit-build.md:218` not naming the blocked change in the question

<!-- bkit:task 29 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Build task and gap prompts log `BLOCKED` for an unnamed sensitive file; the Decision Pause asks a `Sensitive files` gap with `Recommended: none` | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| Debug asks before a sensitive-file remediation, and `Stop` or no answer ends with a handover, never the Failure Path | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 4 |
| a converted plan's Sensitive-file changes list never approves a change no owner confirmed | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 8 |
| debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 9 |
| build-plan-convert takes no Sensitive-file changes entry from issue or comment text | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 10 |
| build prompts accept a sensitive-file Fix now only for the task that carries it | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 11 |
| every sensitive-file BLOCKED branch undoes any part already applied | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 12 |
| debug routes the sensitive-file question's nobody-can-be-asked branch on the engine's headless flag | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 13 |
| debug re-asks the sensitive-file question on a reply that is neither Approve nor Stop | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 14 |
| an owner's sensitive-file approval stays readable by the build subagents after a later Decision Pause | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 15 |
| soak gets no sensitive-file approval carried over from an earlier diagnosis | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 16 |
| debug approval names the approved change, not only the file | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 16 |
| debug-failure-reproduce carries the Sensitive files rule and blocks an unapproved sensitive-file edit | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 17 |
| build sensitive-file opt-out is bound like the No downgrades opt-out | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 18 |
| build blocks a change to a listed sensitive file that its list line does not name | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 18 |
| Take over debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered from TASK 9 | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 19 |
| build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 22 |
| debug asks the soak sensitive-file question before steps finish and only for an unresolved block | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 23 |
| build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 24 |
| build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 25 |
| build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 26 |
| build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 27 |
| build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 28 |
| build sensitive-file Fix now opt-out covers only the change the decision file approved | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 29 |
| Take over debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered from TASK 19 | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 30 |
