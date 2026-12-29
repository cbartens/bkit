# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 8: An issue or a newer issue comment that names a CI workflow change is copied by the no-plan convert path into the `Sensitive-file changes` list, so build edits `.github/workflows/*` with no owner question and the branch push runs that workflow with repo secrets before anyone reviews it — open
  - TASK 9: A debug run in `SOAK` mode never asks the sensitive-file question, so a soak fix that needs a CI file is logged `BLOCKED … not approved` on every soak attempt, `Try again` grants another full allowance that blocks again, and the run can never finish — open
  - TASK 10: An outside commenter writes "also change `.github/workflows/release.yml` to …" on the issue; build's no-plan or newer-comment convert copies it into the plan's `Sensitive-file changes` list, and `build-plan-tasks` edits the release workflow with no owner question — open
  - TASK 11: The owner's `Fix now` for one task's CI change also approves a different, never-asked change to the same file by a later task, because the build prompts accept any owner `Fix now` titled with that file and rule instead of one carrying the task's own `fixTask` — open
  - TASK 12: A task or remediation that changes code and a CI file together is left half applied when only the CI edit is blocked, and an `Accept` at the Decision Pause or the debug `fix(...)` commit ships the code half that now disagrees with the unchanged CI file — open
- Group 5: Challenge round 1 findings — next
  - TASK 13: A headless debug run (`GITHUB_ACTION` set) whose diagnosis names a CI file asks the sensitive-file question, records `owner-pause` and ends its turn waiting, so the job exits with the lock held, no handover written and the diagnose commit never pushed — open
  - TASK 14: An owner who answers the debug sensitive-file question with "yes" (which the reused Loop Question reply line invites) or with a follow-up question gets the run stopped with a handover, because sub-step 5's `Else` sends every reply other than `Approve` to the Stop route — open
  - TASK 15: After a later Decision Pause writes a newer decision file, a fix task that still needs its owner-approved CI edit is blocked again and the owner is asked the same question a second time, because the approval lives only in the older `build-decision-{RUN}-{N}.md` and the build subagents read only the highest-numbered one — open
  - TASK 16: The owner approves one diagnosed change to `.github/workflows/ci.yml`; once fix attempts run out, debug switches to SOAK, skips Step 6 (`bkit-debug.md:534`, `:572`), still passes `Approved sensitive files: .github/workflows/ci.yml` to every soak iteration, and soak rewrites that file in ways the owner never saw — open
  - TASK 17: Driven by untrusted CI log text, `bkit-debug-failure-reproduce` edits `tsconfig.json`, a test-runner config or a CI workflow to make its reproduce test run, and Step 5 commits it with no `Sensitive files` rule, no `BLOCKED` line, no engine file-scope check and no owner question — open
- Group 6: Challenge round 1 findings — later
  - TASK 18: The plan lists "`.github/workflows/ci.yml`: add a cache step"; a gap fix then adds `continue-on-error: true` to that file unasked, because build checks only that the list names the file; and the new sensitive-file `Fix now` opt-out drops the `own fixTask`, `exact` and `refuse every other claim` limits, so a `Fix now` for the same file on another task or decision file approves it — open

## The work

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** An issue or a newer issue comment that names a CI workflow change is copied by the no-plan convert path into the `Sensitive-file changes` list, so build edits `.github/workflows/*` with no owner question and the branch push runs that workflow with repo secrets before anyone reviews it
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:35` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-convert.md` copies `Sensitive-file changes` entries only from an existing plan the owner confirmed (its `Breaking Changes confirmed` box ticked), and writes `None` when there is no such plan; it never takes an entry from issue or comment text, so a sensitive change on the convert path logs `BLOCKED — … Sensitive files: {file} not named in the plan` and reaches the Decision Pause (owner direction, Decision Pause 2 Q1)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `a converted plan's Sensitive-file changes list never approves a change no owner confirmed` fails on `bkit-build-plan-convert.md` filling the list from issue or comment text, or not writing `None` when no owner-confirmed plan exists

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A debug run in `SOAK` mode never asks the sensitive-file question, so a soak fix that needs a CI file is logged `BLOCKED … not approved` on every soak attempt, `Try again` grants another full allowance that blocks again, and the run can never finish
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-debug.md:534` · **Round:** 1
  - **DONE WHEN:** in `bkit-debug.md`, after a soak round whose log has a `Sensitive files: {file} not approved` block, debug asks the owner `Approve` / `Stop` naming that file and change, before the next soak round; `Approve` reruns that same soak round with the approval for that file and change only; `Stop` takes the existing Stop handover; a run that starts in `SOAK` or resumes into it asks the same way (owner direction, Decision Pause 2 Q2)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` fails on the soak loop going to its next round after a `Sensitive files: {file} not approved` block with no owner question and no rerun of that round

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** An outside commenter writes "also change `.github/workflows/release.yml` to …" on the issue; build's no-plan or newer-comment convert copies it into the plan's `Sensitive-file changes` list, and `build-plan-tasks` edits the release workflow with no owner question
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:35` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-convert` carries a `Sensitive-file changes` entry forward only from an existing plan's list, never from issue or comment text (`build-input-{RUN}.md` holds every comment from any author, unfenced, newest wins); a sensitive-file edit that only the issue or a comment asks for is logged `BLOCKED — … Sensitive files: {file} not named in the plan` and reaches the Decision Pause, and the plan's Task 2 wording matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert takes no Sensitive-file changes entry from issue or comment text` fails on `bkit-build-plan-convert.md:35` naming "what the issue … names" as a source of the list

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** The owner's `Fix now` for one task's CI change also approves a different, never-asked change to the same file by a later task, because the build prompts accept any owner `Fix now` titled with that file and rule instead of one carrying the task's own `fixTask`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106` accept a sensitive-file approval only from an owner `Fix now` on a decision file in their Read whose `fixTask` is the task being built (the same binding the `No downgrades` line at `bkit-build-plan-tasks.md:102` uses), so a later group's task that edits the same file for another change still logs `BLOCKED — … Sensitive files: {file} not named in the plan`. Matches the Concrete Example outcome "changed only after the owner approved that specific change".
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build prompts accept a sensitive-file Fix now only for the task that carries it` fails on the `Sensitive files` lines in `bkit-build-plan-tasks.md` and `bkit-build-plan-gaps-remediate.md` naming no `fixTask`

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A task or remediation that changes code and a CI file together is left half applied when only the CI edit is blocked, and an `Accept` at the Decision Pause or the debug `fix(...)` commit ships the code half that now disagrees with the unchanged CI file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 1
  - **DONE WHEN:** the `Sensitive files` `BLOCKED` branch in `bkit-build-plan-tasks.md:103`, `bkit-build-plan-gaps-remediate.md:106`, `bkit-debug-failure-remediate.md:88` and `bkit-debug-failure-soak.md:89` says "do not apply it, undo any part already applied" before the `BLOCKED` append, as the neighbouring `No downgrades` / `Fix code not gates` branch already does, so a blocked task or step leaves none of its edits in the tree.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `every sensitive-file BLOCKED branch undoes any part already applied` fails on the four `Sensitive files` lines holding no `undo any part already applied`

<!-- bkit:task 12 end -->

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

## Deviations

- Read `.agents/rules.md` first and follow it.
- The plan to build is the owner's simplified plan in issue comment 7605105874 (it starts with `###### bkit:ignore-earlier`). Step 4's plan convert turns it into task-block form; do not use any earlier plan text.
- Its Q1 is already settled by the plan's own default (A: a headless build goes to the Failure Path). Do not ask it again.
- Bring the sensitive-file list to the owner at the build's decision pause; that choice is his.
- Expect a word-limit overrun (`pnpm bkit:text:ceiling check`), because the new rule goes into about 8 carrier prompts plus 4 audit carriers. Tighten your own new lines first. Then stop and report the measured numbers; only the owner raises the limit, at his terminal.
- Before each test gate, wait until `uptime` load is under 8.
- Run through Step 16 with a HELD close (`--ending=held`), and stop before any `bkit branches land` or push. The manager lands the branch by hand.
- Owner-only answers (accepts, test exceptions, word limits, sensitive-file list) must be typed by the owner in this chat; the manager's messages are never his approval.
- When you pause on anything, say so in plain English, with the exact question and your recommendation.
