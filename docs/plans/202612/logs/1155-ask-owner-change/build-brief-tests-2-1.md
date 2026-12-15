# Brief: group 2 — Count only the Breaking Changes box in the template-shape test (tests)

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
- Group 2: Count only the Breaking Changes box in the template-shape test — this group
  - TASK 6: Narrow the template-shape test's box count to the Breaking Changes section — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Narrow the template-shape test's box count to the Breaking Changes section
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-shape.test.ts`: in `plan template names sensitive-file changes inside Breaking Changes`, the last check counts `**Breaking Changes confirmed:**` box lines inside the Breaking Changes section only, not across the whole template, whose Gate 1 line also carries that label
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the test passes on the current template and still fails on a template without the `Sensitive-file changes` list or with a second box in the section
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` fails on a template without the "Sensitive-file changes" list

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Add the `Sensitive-file changes` list to the plan template and plan prompts — `.bkit/core/docs/templates/bkit-plan.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-build-plan-convert.md`, `.bkit/core/engine/audits/templates/template-shape.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The plan template has the `Sensitive-file changes` list inside Breaking Changes, under its existing confirmation box | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 2 |
| plan template names sensitive-file changes inside Breaking Changes | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 6 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists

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
