# Brief: group 1 — Sensitive files rule in plan, build and debug (tests)

Plan: Ask the owner before changing CI and other sensitive project files Implementation Plan

## Why and what

### Context & Goals

[#1155](https://github.com/cbartens/bkit/issues/1155): the rule `CI edits` says a change to `.github/workflows/*` needs a person to confirm it, but no workflow prompt and no plan template carries it. A code agent facing a red CI lane can delete or weaken the job, and CI goes green while checking less. This plan turns it into one plain rule, `Sensitive files`, carried by the plan template and the plan, build and debug prompts. The source is the owner's simplified plan in issue comment 7605105874 (11 December 2026).

**Related Issues:**

- #1155 — Ask the owner before changing CI and other sensitive project files — https://github.com/cbartens/bkit/issues/1155
- #909 — Build ignores the plan's unticked human-confirmation boxes — https://github.com/cbartens/bkit/issues/909 (out of scope)

---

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

- Group 1: Sensitive files rule in plan, build and debug — this group
  - TASK 1: Reword `CI edits` into the `Sensitive files` rule and carry it in the prompts — open
  - TASK 2: Add the `Sensitive-file changes` list to the plan template and plan prompts — open
  - TASK 3: Block unnamed sensitive-file changes in build and ask at the Decision Pause — open
  - TASK 4: Ask before a sensitive-file remediation in debug — open
  - TASK 5: Document the route and refresh the rendered copies — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Reword `CI edits` into the `Sensitive files` rule and carry it in the prompts
  - **UPDATE:** `.bkit/instructions.md`: rename the `ci-edits` entry to `sensitive-files`, move the old text to its `retired` block, set `carry:` to `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-convert`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`; keep the four specialised audit carriers and retag their `[ci-edits]` lines
  - **UPDATE:** `.bkit/core/.agents/rules.md`: replace the `CI edits` bullet in § Code Changes with the `Sensitive files` bullet: a sensitive file changes how the project is checked, built, released or deployed, or controls who or what may act on it (CI workflow files always, including `.github/workflows/*`, release and deploy configuration, infrastructure definitions, repository access and branch-protection settings, secrets and environment configuration, the hook and guard settings that limit agents); change one only with the owner's approval of that change, and a plan's `Sensitive-file changes` list confirmed by the owner is that approval; no approval covering a change → do not make it, record it as a block naming the file and the change; unsure → treat it as sensitive
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same bullet, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-annotations.md`: the `[ci-edits]` tag on its lines becomes `[sensitive-files]`, written by `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-coverage.md`: the same retag
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-gates.md`: the same retag
  - **UPDATE:** `.bkit/core/docs/templates/bkit-audit-security.md`: the same retag
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: a new test for the eight carriers and the retired wording
  - **DONE WHEN:** `pnpm instructions:sync` reports no drift, each of the eight prompts holds the bullet verbatim, and `git grep -n 'CI edits'` finds the wording only in the entry's `retired` block and in archived plans
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` fails on a carrier prompt lacking the "Sensitive files" bullet

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add the `Sensitive-file changes` list to the plan template and plan prompts
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: in § `👤 ⚠️ Breaking Changes & Naming Review` add a `**Sensitive-file changes:**` list, one line per sensitive file the plan changes and what changes in it, or `None`; extend the `Breaking Changes confirmed` box text to cover it; no new box, no new gate
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: its Breaking Changes line fills the list from the runbook's file references
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: keeps the list in step with the runbook
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: copies the list only from what the issue or an existing plan names, never adds an entry of its own
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-shape.test.ts`: a new case for the list
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the template carries the list under the existing box, the three prompts carry their line, and `bkit tests plan-check` accepts a plan that carries it
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` fails on a template without the "Sensitive-file changes" list

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Block unnamed sensitive-file changes in build and ask at the Decision Pause
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: before editing a sensitive file, check the plan's `Sensitive-file changes` names it; if not, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan` and take the next task; a `Fix now` by `owner` from `bkit decisions answers`, titled with that exact file and rule, approves it (the existing `No downgrades` opt-out shape)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same check and `BLOCKED` line
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: § Decision Pause asks a `Sensitive files` gap with `Recommended: none — only you can approve a sensitive-file change`
  - **CREATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: checks on the build lines (Task 4 adds the debug ones)
  - **UPDATE:** `docs/testing.md`: a row for the new test file in the markdown-invariant table
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both prompts and the Decision Pause carry those lines and the new test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build prompts block an unnamed sensitive file` fails on a prompt without the "not named in the plan" check
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause asks a Sensitive files gap with no recommendation` fails on a pause that recommends an answer

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Ask before a sensitive-file remediation in debug
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: names each remediation step that edits a sensitive file, with the file and the change
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: between Step 6 and Step 7, when the diagnosis names a sensitive-file edit, ask in session with the existing question form (`**Q1 — Sensitive file:**`, options `Approve` and `Stop — the run ends here with a handover; the next run resumes here`, `Recommended: none — only you can approve a sensitive-file change`, `Default if unanswered: the run waits for you; the run stops when nobody can be asked`), recording `owner-pause` (reason `decision`) and `owner-answer`; `Stop` or nobody to ask → release the lock and stop with a handover, never the Failure Path; `Approve` → pass the approved files to the remediate and soak Context
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: edit a sensitive file only when the Context names it approved, else append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same rule and `BLOCKED` line
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: the debug checks
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: a case that the new wait records its rows
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the debug question and both prompt lines are in place and the debug workflow audits pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks before a sensitive-file remediation and stops with a handover` fails on a debug workflow without the "Sensitive file" question
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `bkit-debug.md: the sensitive-file wait records owner-pause and owner-answer` fails on a debug workflow with no sensitive-file wait to record

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The eight carrier prompts hold the `Sensitive files` rule word for word, and the retired `CI edits` wording is gone | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| The plan template has the `Sensitive-file changes` list inside Breaking Changes, under its existing confirmation box | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 2 |
| Build task and gap prompts log `BLOCKED` for an unnamed sensitive file; the Decision Pause asks a `Sensitive files` gap with `Recommended: none` | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| Debug asks before a sensitive-file remediation, and `Stop` or no answer ends with a handover, never the Failure Path | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 4 |
| The new debug question records `owner-pause` and `owner-answer` | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |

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
