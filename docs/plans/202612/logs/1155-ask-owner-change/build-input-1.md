## Session Prompt — this run's, newer than everything below

/bkit-build #1155 publish=false

## Issue comment — posted 2026-12-11T00:17:22.000Z

**Plan revision, 11 December 2026.** This comment is the whole spec for #1155. It restates every section still in force, in the change shape, and lists what is dropped at the end.

### Problem

The rule `CI edits` says a change to `.github/workflows/*` needs a person to confirm it. Nothing in the workflows carries that rule. The path appears in no workflow prompt and no plan template. A code agent facing a red CI lane can delete or weaken the job, and CI goes green while checking less.

### Narrative

One plain rule, carried by the plan template and the workflow prompts: **a change to a sensitive project file is asked about up front, and the owner's approval of the plan covers it.**

- **Plan:** when the plan will change a sensitive file, it names the file and the change under `Sensitive-file changes`. The owner's tick on the plan's existing `Breaking Changes confirmed` box approves it.
- **Build:** a sensitive-file change the plan names is built without asking again. A sensitive-file change the plan does not name is not made. It is logged `BLOCKED`, which brings it to the owner at the build's Decision Pause.
- **Debug:** debug has no plan, so it asks the owner before remediating when the diagnosis edits a sensitive file. With nobody to ask, it stops with a handover.

### What counts as a sensitive file

No configured list. The rule describes it in general, stack-agnostic terms: files that change how the project is checked, built, released or deployed, or that control who or what may act on it. Examples: CI workflow files (always, including `.github/workflows/*`), release and deploy configuration, infrastructure definitions, repository access and branch-protection settings, secrets and environment configuration, and the hook and guard settings that limit agents. The agent judges a borderline file by that description and treats it as sensitive when unsure.

### Success Criteria

- The plan template has a `Sensitive-file changes` list, covered by the owner's existing `Breaking Changes confirmed` box.
- The plan, build and debug prompts carry the `Sensitive files` rule through the shared rule text.
- A build whose plan names a CI workflow change makes it without a new question; one whose plan does not name it logs it `BLOCKED` and reaches the Decision Pause before editing.
- Debug asks before remediating with a sensitive-file edit, and stops with a handover when nobody can be asked.
- A run that touches no sensitive file behaves as today.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The plan names a `.github/workflows/*` change and the owner ticked `Breaking Changes confirmed`. | Build makes the change with no new question. |
| A build task needs a sensitive file the plan does not name. | The file is not edited. The task is logged `BLOCKED — … Sensitive files: {file} not named in the plan` and the Decision Pause asks the owner. A `Fix now` by `owner` naming that file approves it. |
| The same happens in a headless build. | See Q1. |
| A debug diagnosis edits a sensitive file and the owner is in the session. | Debug asks `Approve` or `Stop` before Step 7, and records the `owner-pause` and `owner-answer` rows. |
| A debug diagnosis edits a sensitive file and nobody can answer. | Debug releases the lock and stops with a handover. It never takes the Failure Path for this. |
| A file is borderline. | It is treated as sensitive, so it is asked about. |
| Build converts a plan from an issue that names no sensitive-file change. | The list reads `None`; the converter adds no entry of its own. |
| A managed run. | The manager brings the plan's `Sensitive-file changes` to the owner; a run-start grant cannot approve them. |
| No sensitive file is touched. | No question and no new line in any output. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The eight carrier prompts hold the `Sensitive files` rule word for word, and the retired `CI edits` wording is gone | Static | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| The plan template has the `Sensitive-file changes` list inside Breaking Changes, under its existing confirmation box | Static | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 2 |
| Build task and gap prompts log `BLOCKED` for an unnamed sensitive file; the Decision Pause asks a `Sensitive files` gap with `Recommended: none` | Static | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| Debug asks before a sensitive-file remediation, and `Stop` or no answer ends with a handover, never the Failure Path | Static | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 4 |
| The new debug question records `owner-pause` and `owner-answer` | Static | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Sensitive files rule in plan, build and debug
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Reword `CI edits` into the `Sensitive files` rule and carry it in the prompts
  - **UPDATE:** `.bkit/instructions.md`: first, rename the `ci-edits` entry to `sensitive-files`, move the old text to its `retired` block, set `carry:` to `bkit-plan-generate`, `bkit-plan-update`, `bkit-build-plan-convert`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, keep the four specialised audit carriers and retag their `[ci-edits]` lines
  - **UPDATE:** `.bkit/core/.agents/rules.md`: replace the `CI edits` bullet in § Code Changes with: **Sensitive files:** A sensitive file changes how the project is checked, built, released or deployed, or controls who or what may act on it: CI workflow files (always, including `.github/workflows/*`), release and deploy configuration, infrastructure definitions, repository access and branch-protection settings, secrets and environment configuration, and the hook and guard settings that limit agents. Change one only with the owner's approval of that change; a plan's `Sensitive-file changes` list, confirmed by the owner, is that approval. **If** no approval covers a change → do not make it; record it as a block naming the file and the change. **If** unsure whether a file counts → treat it as sensitive.
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the bullet in its `**Rules:**` block, written by `pnpm instructions:sync` (no-flag check first, then `--write`)
  - **DONE WHEN:** `pnpm instructions:sync` reports no drift and each of the eight prompts holds the bullet verbatim
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the corpus matches the instructions store` (existing test, updated through the new `carry:` list) fails on a carrier prompt that lacks the `Sensitive files` bullet
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Add the `Sensitive-file changes` list to the plan template and plan prompts
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: in § `👤 ⚠️ Breaking Changes & Naming Review` add a `**Sensitive-file changes:**` list, one line per sensitive file the plan changes and what changes in it, or `None`; extend the `Breaking Changes confirmed` box text to cover it; no new box, no new gate
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: its Breaking Changes line fills the list from the runbook's file references
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: keeps the list in step with the runbook
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: copies the list only from what the issue or an existing plan names, never adds an entry of its own
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the template carries the list under the existing box, and `bkit tests plan-check` accepts a plan that carries it
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` fails on a template without the list
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Block unnamed sensitive-file changes in build and ask at the Decision Pause
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: before editing a sensitive file, check the plan's `Sensitive-file changes` names it; if not, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan` and take the next task; a `Fix now` by `owner` from `bkit decisions answers`, titled with that exact file and rule, approves it (the existing `No downgrades` opt-out shape)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same check and `BLOCKED` line
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: § Decision Pause asks a `Sensitive files` gap with `Recommended: none — only you can approve a sensitive-file change`
  - **CREATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: static checks on the build and debug lines
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both prompts and the Decision Pause carry those lines and the new test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build prompts block an unnamed sensitive file` fails on a prompt without the check
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause asks a Sensitive files gap with no recommendation` fails on a pause that recommends an answer
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Ask before a sensitive-file remediation in debug
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: names each remediation step that edits a sensitive file, with the file and the change
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: between Step 6 and Step 7, when the diagnosis names a sensitive-file edit, ask in session with the existing question form (`**Q1 — Sensitive file:**`, options `Approve` and `Stop — the run ends here with a handover; the next run resumes here`, `Recommended: none — only you can approve a sensitive-file change`, `Default if unanswered: the run waits for you; the run stops when nobody can be asked`), recording `owner-pause` (reason `decision`) and `owner-answer`; `Stop` or nobody to ask → release the lock and stop with a handover, never the Failure Path; `Approve` → pass the approved files to the remediate and soak Context
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: edit a sensitive file only when the Context names it approved, else append `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same rule and `BLOCKED` line
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** the debug question and both prompt lines are in place and the debug workflow audits pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks before a sensitive-file remediation and stops with a handover` fails on a debug workflow without the question
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `bkit-debug.md: writes owner-pause with a known reason and owner-answer` fails if the new wait records no rows
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Document the route and refresh the rendered copies
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: one line where it describes owner questions, naming the sensitive-file route in plan, build and debug
  - **UPDATE:** `.agents/rules.md`: refreshed by `bkit upgrade`, never edited by hand
  - **UPDATE:** `docs/templates/bkit-plan.md`: refreshed by `bkit upgrade`, never edited by hand
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `bkit check` passes, rendered copies (including the host prompt mirrors) match their sources, and decision row `1155-sensitive-files-simple-plan-rule` still describes what shipped
  - **TEST FIRST:** n/a — docs and a rebuild; the earlier tasks' tests cover the behaviour
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Q1 — Headless build that needs an unplanned sensitive-file change:** the earlier body said the run "never fails or aborts because of this rule". In build, a question only the owner can answer goes to the Failure Path when the run is headless. That is today's route for every such question.
  - A) Keep today's route: the headless build ends on the Failure Path, with the blocked file named in its report. No new route.
  - B) Add a build handover route that ends the run without the Failure Path. That is new workflow behaviour, beyond the simple rule.
  - Recommended: A) — it matches "a simple rule would be enough", and the block is still reported.
  - Default if unanswered: the plan assumes A.
- **Assumption:** build respecting an unticked plan box comes from #909 → until it lands, an unticked `Breaking Changes confirmed` box does not stop build from making a listed change.

### Breaking Changes & Naming

- Rule `CI edits` is renamed `Sensitive files`; its `.bkit/instructions.md` key `ci-edits` becomes `sensitive-files`. Consumers get the new wording on `bkit upgrade`.
- New plan-template list: `Sensitive-file changes`, inside Breaking Changes & Naming Review.
- New test file: `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`.
- **Sensitive-file changes:** None.

### Out of Scope

- Build respecting an unticked plan confirmation box → [#909 — Build ignores the plan's unticked human-confirmation boxes](https://github.com/cbartens/bkit/issues/909).
- Any path setting, diff scan, publication-time re-check or engine enforcement (owner decision, 10 December 2026).

### Decisions already made

- Owner, 10 December 2026: keep this a simple rule in the plan template and prompts. No path setting, no diff scan, no publication-time re-check and no engine enforcement. Decision row `1155-sensitive-files-simple-plan-rule`.
- Owner, 10 December 2026: making build respect an unticked plan confirmation box belongs to #909. This issue relies on that, and does not build it again.
- Owner, 9 December 2026: edits to `.github/workflows/*` require the owner's approval for the specific change. A plan that names the change, approved by the owner, is that approval. In a managed run the manager brings the plan's sensitive-file changes to the owner. A run-start grant cannot delegate this approval.

### References

- [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), finding Q15
- [#1082 — Area: Workflow reviews, gates and checks](https://github.com/cbartens/bkit/issues/1082)
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)
- [#1151 — Rules: say what to do in a workflow when a rule asks a person](https://github.com/cbartens/bkit/issues/1151)
- Decision `1169-bypass-only-hardening-goes-outside-party-guards-stay`: hardening aimed only at an agent working around a check is not built.

### Dropped

- The 9 December plan summary comment (scan of the branch diff, a configured path list, the Decision Pause before publication, revert, private evidence storage) — superseded by the owner's 10 December simple rule; that plan file is archived at `docs/plans/202612/archive/20261210T233445Z-1155-ask-owner-change-plan.md`.
- That plan's open questions Q1–Q5 — no longer apply: Q1, Q2, Q4 and Q5 were dropped by the owner on 10 December, and Q3 (prepare the change, then ask) is replaced by asking up front.
- The 9 December comment that up-front approval covers "every explicitly protected file, including project-configured paths" — there is no configured list any more; the rule's general description replaces it.
- The open question on ordering with #1151 — #1151 is closed, and its route ("do not take the action, record it as a block") is the one this rule uses.
- The body's "Unattended runs … never fails or aborts because of this rule" — true for debug; for build it is replaced by Q1.
- The 10 December tracker note that the next step is a fresh `/bkit-plan 1155` — this comment carries the tasks, so the next step is `/bkit-build #1155`.

## Issue comment — posted 2026-12-13T11:49:55.000Z

### Plan revision: tighten the new wording before the word-ceiling raise

The owner approved a tightening pass on the build branch (`feat/1155-ask-owner-change`, commit f1d168e30). With it, the word-ceiling raise only has to cover the growth that remains.

**Changed**
- **New TASK 7, in new group 3:** "Shorten the `Sensitive files` rule, the block steps and the debug question".
  - The rule's wording gets shorter, from about 105 words to about 88. It goes into `.bkit/instructions.md` and `.agents/rules.md`, and the sync tool copies it into the eight carrier prompts.
  - Four prompts' sensitive-file steps are trimmed. Each keeps only its condition, its `BLOCKED` line and how an approval reaches it.
  - The debug sensitive-file question now reuses the Loop Question's ask, wait and Stop steps instead of writing them out again.
- **New Derived Test Matrix row:** `agent-text-ceiling.test.ts` "bkit's own workflow and prompt folders sit exactly at the committed ceilings", for task 7.

**Measured before the trim:** prompts 85,244 words against a ceiling of 84,113; workflows 56,657 against 56,337. The trim is expected to cut about 230 prompt words and 150 workflow words. The owner raises the ceiling for whatever growth is left.

No tasks were renumbered, and nothing was dropped.

@cbartens, please review this revision.

## Issue comment — posted 2026-12-13T22:12:00.000Z

### Plan revision: build challenge round 1 findings

The build's two reviewers (one hunting bugs, one hunting security holes) reported 13 findings on branch `feat/1155-ask-owner-change`. The owner answered the two that needed him at Decision Pause 2.

**Added**
- **Groups 4, 5 and 6**, holding **TASK 8 to TASK 18**: one task per medium-or-higher finding. Each task has its own `TEST FIRST` entry in `sensitive-files.test.ts`, plus a matching row in the Derived Test Matrix.
- **2 low findings**, recorded as deferral rows instead of tasks.

**Rewritten to the owner's direction**
- **TASK 8:** convert copies `Sensitive-file changes` entries only from an existing plan the owner confirmed. It writes `None` when there is no such plan, and never takes an entry from issue or comment text.
- **TASK 9:** after a soak round logs a `Sensitive files: {file} not approved` block, debug asks the owner `Approve` / `Stop`, then reruns that round with the approval for that file and change only.

**Owner's sensitive-file list for this build:** none.

No tasks were renumbered, and nothing was dropped.

@cbartens, please review this revision.

## Plan — docs/plans/202612/1155-ask-owner-change-plan.md — last committed 2026-12-14T05:42:20.000Z

# Ask the owner before changing CI and other sensitive project files Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

[#1155](https://github.com/cbartens/bkit/issues/1155): the rule `CI edits` says a change to `.github/workflows/*` needs a person to confirm it, but no workflow prompt and no plan template carries it. A code agent facing a red CI lane can delete or weaken the job, and CI goes green while checking less. This plan turns it into one plain rule, `Sensitive files`, carried by the plan template and the plan, build and debug prompts. The source is the owner's simplified plan in issue comment 7605105874 (11 December 2026).

**Related Issues:**

- #1155 — Ask the owner before changing CI and other sensitive project files — https://github.com/cbartens/bkit/issues/1155
- #909 — Build ignores the plan's unticked human-confirmation boxes — https://github.com/cbartens/bkit/issues/909 (out of scope)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A change to a sensitive project file is asked about up front, and the owner's approval of the plan covers it. The plan names the file and the change under `Sensitive-file changes`, and the owner's tick on `Breaking Changes confirmed` approves it. Build makes a named change without asking again, and logs an unnamed one `BLOCKED` so it reaches the Decision Pause. Debug has no plan, so it asks the owner before remediating, and stops with a handover when nobody can answer.

A sensitive file is one that changes how the project is checked, built, released or deployed, or that controls who or what may act on it: CI workflow files (always, including `.github/workflows/*`), release and deploy configuration, infrastructure definitions, repository access and branch-protection settings, secrets and environment configuration, and the hook and guard settings that limit agents. There is no configured list; the agent judges a borderline file by that description and treats it as sensitive when unsure.

### Success Criteria

- The plan template has a `Sensitive-file changes` list, covered by the owner's existing `Breaking Changes confirmed` box.
- The plan, build and debug prompts carry the `Sensitive files` rule through the shared rule text.
- A build whose plan names a CI workflow change makes it without a new question; one whose plan does not name it logs it `BLOCKED` and reaches the Decision Pause before editing.
- Debug asks before remediating with a sensitive-file edit, and stops with a handover when nobody can be asked.
- A run that touches no sensitive file behaves as today.

### Process Sketch

- **WHEN** a plan changes `.github/workflows/ci.yml` **→ THEN** the plan lists the file and the change under `Sensitive-file changes`, and the owner's `Breaking Changes confirmed` tick approves it.
- **WHEN** build reaches a task that edits a file the list names **→ THEN** it edits it with no new question.
- **IF** a build task needs a sensitive file the list does not name **→ THEN** the file is not edited, the task is logged `BLOCKED — … Sensitive files: {file} not named in the plan`, and the Decision Pause asks the owner.
- **IF** a debug diagnosis edits a sensitive file **→ THEN** debug asks `Approve` or `Stop` before Step 7; with nobody to answer, it releases the lock and stops with a handover.

### Concrete Example

**Setup:** The owner runs `/bkit-build` on a plan whose lane check fails, and the fix needs a change to `.github/workflows/ci.yml`. The plan's `Sensitive-file changes` list is `None`.

**Steps:**

1. Build reaches the task that edits the workflow → build does not edit it and logs `BLOCKED — TASK 3: … — Sensitive files: .github/workflows/ci.yml not named in the plan`.
2. Build reaches the Decision Pause → the pause asks about the `Sensitive files` gap, with `Recommended: none — only you can approve a sensitive-file change`.
3. The owner answers `Fix now` naming that file → the file is approved and the task runs.

**Outcome:** The workflow file changed only after the owner approved that specific change.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The plan names a `.github/workflows/*` change and the owner ticked `Breaking Changes confirmed`. | Build makes the change with no new question. |
| A build task needs a sensitive file the plan does not name. | The file is not edited. The task is logged `BLOCKED — … Sensitive files: {file} not named in the plan` and the Decision Pause asks the owner. A `Fix now` by `owner` naming that file approves it. |
| The same happens in a headless build. | Today's route (Q1, A): the build ends on the Failure Path, with the blocked file named in its report. |
| A debug diagnosis edits a sensitive file and the owner is in the session. | Debug asks `Approve` or `Stop` before Step 7, and records the `owner-pause` and `owner-answer` rows. |
| A debug diagnosis edits a sensitive file and nobody can answer. | Debug releases the lock and stops with a handover. It never takes the Failure Path for this. |
| A file is borderline. | It is treated as sensitive, so it is asked about. |
| Build converts a plan from an issue that names no sensitive-file change. | The list reads `None`; the converter adds no entry of its own. |
| A managed run. | The manager brings the plan's `Sensitive-file changes` to the owner; a run-start grant cannot approve them. |
| No sensitive file is touched. | No question and no new line in any output. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The eight carrier prompts hold the `Sensitive files` rule word for word, and the retired `CI edits` wording is gone | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 1 |
| The plan template has the `Sensitive-file changes` list inside Breaking Changes, under its existing confirmation box | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 2 |
| Build task and gap prompts log `BLOCKED` for an unnamed sensitive file; the Decision Pause asks a `Sensitive files` gap with `Recommended: none` | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| Debug asks before a sensitive-file remediation, and `Stop` or no answer ends with a handover, never the Failure Path | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 4 |
| The new debug question records `owner-pause` and `owner-answer` | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |
| plan template names sensitive-file changes inside Breaking Changes | Unit | `.bkit/core/engine/audits/templates/template-shape.test.ts` | 6 |
| bkit's own workflow and prompt folders sit exactly at the committed ceilings | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 7 |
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
| Take over the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording from TASK 1 | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 20 |

`Unit` is the `docs/testing.md` tier "Unit (markdown-invariant)" for tests that read the prompt and workflow text.

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- Rule `CI edits` is renamed `Sensitive files`; its `.bkit/instructions.md` key `ci-edits` becomes `sensitive-files`. Consumers get the new wording on `bkit upgrade`.
- New plan-template list: `Sensitive-file changes`, inside Breaking Changes & Naming Review.
- New test file: `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`.
- **Sensitive-file changes:** None. (The runbook edits no CI workflow, release or deploy configuration, secrets file or guard setting. Its edits to `.agents/rules.md` and the plan template are generated copies of sources, refreshed by `bkit upgrade`.)

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** build respecting an unticked plan box comes from #909 → until it lands, an unticked `Breaking Changes confirmed` box does not stop build from making a listed change.
- **Q1 — Headless build that needs an unplanned sensitive-file change:** in build, a question only the owner can answer goes to the Failure Path when the run is headless. That is today's route for every such question. → settled by the owner's plan default (the session prompt says do not ask it again).
  - A) Keep today's route: the headless build ends on the Failure Path, with the blocked file named in its report. No new route.
  - B) Add a build handover route that ends the run without the Failure Path. That is new workflow behaviour, beyond the simple rule.
  - Recommended: A) — it matches "a simple rule would be enough", and the block is still reported.
  - Default if unanswered: the plan assumes A.
- **Sensitive-file list:** the rule's general description of a sensitive file is the owner's to confirm at the build's decision pause (the session prompt asks for it there). → the owner, in the build chat.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** a prose rule with no configured path list, no diff scan, no publication-time re-check and no engine enforcement. It leaves out any mechanical stop, and it gives up a hard guarantee: build respecting an unticked box waits for #909. The plan takes it (owner decision, 10 December 2026; decision row `1155-sensitive-files-simple-plan-rule`). `Decision order`: simplicity first, then the safety goal.
- **Rejected: a configured path list with a branch-diff scan** (the 9 December plan, archived at `docs/plans/202612/archive/20261210T233445Z-1155-ask-owner-change-plan.md`). It adds a setting and an engine check for a rule a prompt can carry. Decision `1169-bypass-only-hardening-goes-outside-party-guards-stay` says hardening aimed only at an agent working around a check is not built.
- **Rejected: Q1 option B**, a build handover route. It is new workflow behaviour beyond the simple rule.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Build respecting an unticked plan confirmation box | `Exempt`: the issue's rule works by prompt text; stopping on an unticked box adds to the goal | #909 |
| A path setting, diff scan, publication-time re-check or engine enforcement | `Exempt`: dropped by the owner on 10 December 2026 | none |
| A build handover route for a headless unplanned block (Q1 B) | `Exempt`: Q1 settled as A | none |

## Suggested Scope Expansion

None. `docs/plans/202612/logs/1155-ask-owner-change/related-deferrals.md` and `related-failures.md` hold nothing this plan's surfaces need.

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change tightens a human-approval rule (`docs/security.md` § Trust boundaries); it adds no new surface.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package changes.
- [ ] **Dependency Versions:** no dependency changes.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed; the sensitive-file description is listed in `Open Questions & Assumptions` for the owner.
- [ ] **Project Context:** `docs/decisions.jsonl` row `1155-sensitive-files-simple-plan-rule` is read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Deployments & Setup:** no release, CI or branch behaviour changes.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | no — the change edits prompt, workflow and rule text only; no topology or package boundary moves | `docs/architecture.md` § File placement (headings read) | covered | None. |
| technology | `docs/technology.md` | no — no framework, library or convention changes | `docs/technology.md` § Conventions (headings read) | covered | None. |
| security | `docs/security.md` | yes — the rule is a human-approval control | `docs/security.md` § Trust boundaries | covered | None. The rule adds no new trust boundary. |
| testing | `docs/testing.md` | yes — one new test file and three extended ones | `docs/testing.md` § Tiers this project has; the markdown-invariant test table (~line 802) | covered | Add a row for `sensitive-files.test.ts` (Task 3 documentation, see `Documentation Updates`). |

Each required read and doc update is carried into the task that needs it.

## Data Schema Integration

None — no database or schema change.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| The `Sensitive files` rule text and its carriers | `.bkit/instructions.md` | `git grep -ln 'ci-edits'`, `git grep -ln 'CI edits'`, reading the `ci-edits` entry and the `carry:` entries of `ui-design` and `dependencies` | `.bkit/instructions.md` `ci-edits` — holds the rule and the four audit carriers, missing the eight plan, build and debug carriers | EXTEND | Rename the entry, add the `carry:` list, keep the audit carriers. |
| The rule bullet in § Code Changes | `.bkit/core/.agents/rules.md` | `grep -n 'CI edits' .bkit/core/.agents/rules.md .agents/rules.md` | `.bkit/core/.agents/rules.md` line 54 — the `CI edits` bullet | EXTEND | Replace the bullet with the `Sensitive files` bullet. |
| The plan's `Sensitive-file changes` list | `.bkit/core/docs/templates/bkit-plan.md` | Read `docs/templates/bkit-plan.md` § Breaking Changes & Naming Review; `git grep -n 'Sensitive-file'` | `.bkit/core/docs/templates/bkit-plan.md` — has the section and the `Breaking Changes confirmed` box, no list | EXTEND | Add the list under the existing box. |
| Plan prompts fill and convert the list | `.bkit/core/prompts/bkit-plan-generate.md` | Read the `Breaking Changes & Naming Review` line (line 135); `git grep -n 'Breaking Changes' .bkit/core/prompts` | `bkit-plan-generate.md`, `bkit-plan-update.md`, `bkit-build-plan-convert.md` — all fill or copy the section | EXTEND | One line each. |
| Build blocks an unnamed sensitive-file change | `.bkit/core/prompts/bkit-build-plan-tasks.md` | Read the `No downgrades` opt-out shape in the prompt; `grep -n 'Decision Pause' .bkit/core/workflows/bkit-build.md` | `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build.md` § Decision Pause — already log `BLOCKED` and ask gaps | EXTEND | Add the check and the `BLOCKED` line in the existing shape. |
| Debug asks before a sensitive-file remediation | `.bkit/core/workflows/bkit-debug.md` | `grep -n 'Q1\|owner-pause' .bkit/core/workflows/bkit-debug.md` | `bkit-debug.md` Step 1 `Q1 — Issue` question form and the loop question — an in-session owner question with `owner-pause` and `owner-answer` rows | EXTEND | Reuse the question form; add one question between Step 6 and Step 7. |
| Debug remediate and soak honour the approval | `.bkit/core/prompts/bkit-debug-failure-remediate.md` | Read the prompt; `git grep -ln 'bkit-debug-failure-soak'` | `bkit-debug-failure-remediate.md`, `bkit-debug-failure-soak.md`, `bkit-debug-failure-diagnose.md` | EXTEND | One line each. |
| Tests for the build and debug lines | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `git grep -ln 'Sensitive files'` in `.bkit/core/engine` | `owner-wait-rows.test.ts` (wait rows only), `question-option-format.test.ts` (question shape only), `instructions.test.ts` (clause text only) — none checks the build or debug lines for this rule | NEW | Reason (a): the searches find no test that reads the build and debug prompt lines for an unnamed sensitive file. |
| Workflow catalog line | `.bkit/core/.bkit/workflows.md` | Read the owner-question description | `.bkit/core/.bkit/workflows.md` | EXTEND | One line naming the route. |

## Architecture & Component Changes

**Ledger rows:** `1155-sensitive-files-simple-plan-rule` (already in `docs/decisions.jsonl`; no new row).

### Database Migrations

None.

### Rule and prompts

#### [MODIFY] `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`

- **Existence Check:** both exist.
- `ci-edits` becomes `sensitive-files` with the new text, the old text moved to `retired`, and `carry:` listing the eight prompts; the four audit carriers stay.

#### [MODIFY] the eight carrier prompts, the four audit templates, `.bkit/core/docs/templates/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/.bkit/workflows.md`

- **Existence Check:** all exist.
- The rule bullet by `pnpm instructions:sync`; the `Sensitive-file changes` list; the build `BLOCKED` check and Decision Pause line; the debug question and handover.

#### [new] `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`

- **Reuse Check:** the `Reuse Inventory` row for it, reason (a).
- Reads the build and debug prompt and workflow text and asserts the lines.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Rule `CI edits` and key `ci-edits` | Rule `Sensitive files` and key `sensitive-files` | DELETE | The old wording moves to the entry's `retired` block; the new rule covers CI workflow files and more. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | None — row `1155-sensitive-files-simple-plan-rule` exists. |
| `docs/testing.md` | Add a row for `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` to the markdown-invariant table. |
| `.bkit/core/.bkit/workflows.md` | One line naming the sensitive-file route in plan, build and debug. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **Code** | `git revert {COMMIT}` | Prompt and rule text only. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Sensitive files rule in plan, build and debug

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Reword `CI edits` into the `Sensitive files` rule and carry it in the prompts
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

- [x] **TASK 2:** Add the `Sensitive-file changes` list to the plan template and plan prompts
  - **UPDATE:** `.bkit/core/docs/templates/bkit-plan.md`: in § `👤 ⚠️ Breaking Changes & Naming Review` add a `**Sensitive-file changes:**` list, one line per sensitive file the plan changes and what changes in it, or `None`; extend the `Breaking Changes confirmed` box text to cover it; no new box, no new gate
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: its Breaking Changes line fills the list from the runbook's file references
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: keeps the list in step with the runbook
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: copies the list only from an existing plan the owner confirmed, and writes `None` when there is none; never takes an entry from issue or comment text
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-shape.test.ts`: a new case for the list
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the template carries the list under the existing box, the three prompts carry their line, and `bkit tests plan-check` accepts a plan that carries it
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` fails on a template without the "Sensitive-file changes" list

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Block unnamed sensitive-file changes in build and ask at the Decision Pause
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

- [x] **TASK 4:** Ask before a sensitive-file remediation in debug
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

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Document the route and refresh the rendered copies
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: one line where it describes owner questions, naming the sensitive-file route in plan, build and debug
  - **UPDATE:** `.agents/rules.md`: refreshed by `bkit upgrade`, never edited by hand
  - **UPDATE:** `docs/templates/bkit-plan.md`: refreshed by `bkit upgrade`, never edited by hand
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `bkit check` passes, rendered copies (including the host prompt mirrors) match their sources, and decision row `1155-sensitive-files-simple-plan-rule` still describes what shipped
  - **TEST FIRST:** n/a — docs and a rebuild; the earlier tasks' tests cover the behaviour

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Count only the Breaking Changes box in the template-shape test

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Narrow the template-shape test's box count to the Breaking Changes section
  - **UPDATE:** `.bkit/core/engine/audits/templates/template-shape.test.ts`: in `plan template names sensitive-file changes inside Breaking Changes`, the last check counts `**Breaking Changes confirmed:**` box lines inside the Breaking Changes section only, not across the whole template, whose Gate 1 line also carries that label
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the test passes on the current template and still fails on a template without the `Sensitive-file changes` list or with a second box in the section
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/template-shape.test.ts` `plan template names sensitive-file changes inside Breaking Changes` fails on a template without the "Sensitive-file changes" list

<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Tighten the new wording before the word-ceiling raise

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Shorten the `Sensitive files` rule, the block steps and the debug question
  - **UPDATE:** `.bkit/instructions.md`: the `sensitive-files` entry's text becomes, word for word: **Sensitive files:** A sensitive file changes how the project is checked, built, released or deployed, or who may act on it: CI workflows (always, including `.github/workflows/*`), release, deploy and infrastructure configuration, repository access and branch protection, secrets and environment configuration, and the hooks and guards that limit agents. Change one only with the owner's approval of that change, such as an owner-confirmed `Sensitive-file changes` list in the plan. Without it, do not make the change: record a block naming the file and the change. If unsure, treat the file as sensitive.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: the `Sensitive files` bullet becomes the same rule wording; then write the eight carrier prompts with `pnpm instructions:sync` (no-flag check first, then `--write`), and refresh the rendered copies with `bkit upgrade`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: its sensitive-file Process step keeps only what the job adds to the rule: the condition, the `BLOCKED` line and how an approval reaches it; drop the restated "do not edit it"
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same trim of its sensitive-file Process step
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the same trim of its sensitive-file Process step
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same trim of its sensitive-file Process step
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: Step 6 sub-step 4's `Q1 — Sensitive file` question reuses the **Loop Question**'s ask, wait, answer and `Stop` mechanics by reference within the file instead of restating the option lines, status rows and letter reading; state the handover wording once
  - **DEPENDS ON:** 1, 3, 4
  - **DONE WHEN:** the rule reads as above in `.agents/rules.md`, `.bkit/instructions.md` and the eight prompts; `pnpm instructions:sync` reports no drift; the group 1 tests in `instructions.test.ts`, `sensitive-files.test.ts` and `owner-wait-rows.test.ts` still pass unchanged; `pnpm bkit:text:ceiling check` reports a smaller overrun than prompts 85244 and workflows 56657, and passes once the owner raises the ceiling to the remaining growth
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `bkit's own workflow and prompt folders sit exactly at the committed ceilings` fails on prompts or workflows above their committed ceilings

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 8 start -->

- [x] **TASK 8:** An issue or a newer issue comment that names a CI workflow change is copied by the no-plan convert path into the `Sensitive-file changes` list, so build edits `.github/workflows/*` with no owner question and the branch push runs that workflow with repo secrets before anyone reviews it
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:35` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-convert.md` copies `Sensitive-file changes` entries only from an existing plan the owner confirmed (its `Breaking Changes confirmed` box ticked), and writes `None` when there is no such plan; it never takes an entry from issue or comment text, so a sensitive change on the convert path logs `BLOCKED — … Sensitive files: {file} not named in the plan` and reaches the Decision Pause (owner direction, Decision Pause 2 Q1)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `a converted plan's Sensitive-file changes list never approves a change no owner confirmed` fails on `bkit-build-plan-convert.md` filling the list from issue or comment text, or not writing `None` when no owner-confirmed plan exists

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A debug run in `SOAK` mode never asks the sensitive-file question, so a soak fix that needs a CI file is logged `BLOCKED … not approved` on every soak attempt, `Try again` grants another full allowance that blocks again, and the run can never finish
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-debug.md:534` · **Round:** 1
  - **DONE WHEN:** in `bkit-debug.md`, after a soak round whose log has a `Sensitive files: {file} not approved` block, debug asks the owner `Approve` / `Stop` naming that file and change, before the next soak round; `Approve` reruns that same soak round with the approval for that file and change only; `Stop` takes the existing Stop handover; a run that starts in `SOAK` or resumes into it asks the same way (owner direction, Decision Pause 2 Q2)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` fails on the soak loop going to its next round after a `Sensitive files: {file} not approved` block with no owner question and no rerun of that round

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** An outside commenter writes "also change `.github/workflows/release.yml` to …" on the issue; build's no-plan or newer-comment convert copies it into the plan's `Sensitive-file changes` list, and `build-plan-tasks` edits the release workflow with no owner question
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:35` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-convert` carries a `Sensitive-file changes` entry forward only from an existing plan's list, never from issue or comment text (`build-input-{RUN}.md` holds every comment from any author, unfenced, newest wins); a sensitive-file edit that only the issue or a comment asks for is logged `BLOCKED — … Sensitive files: {file} not named in the plan` and reaches the Decision Pause, and the plan's Task 2 wording matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert takes no Sensitive-file changes entry from issue or comment text` fails on `bkit-build-plan-convert.md:35` naming "what the issue … names" as a source of the list

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** The owner's `Fix now` for one task's CI change also approves a different, never-asked change to the same file by a later task, because the build prompts accept any owner `Fix now` titled with that file and rule instead of one carrying the task's own `fixTask`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106` accept a sensitive-file approval only from an owner `Fix now` on a decision file in their Read whose `fixTask` is the task being built (the same binding the `No downgrades` line at `bkit-build-plan-tasks.md:102` uses), so a later group's task that edits the same file for another change still logs `BLOCKED — … Sensitive files: {file} not named in the plan`. Matches the Concrete Example outcome "changed only after the owner approved that specific change".
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build prompts accept a sensitive-file Fix now only for the task that carries it` fails on the `Sensitive files` lines in `bkit-build-plan-tasks.md` and `bkit-build-plan-gaps-remediate.md` naming no `fixTask`

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** A task or remediation that changes code and a CI file together is left half applied when only the CI edit is blocked, and an `Accept` at the Decision Pause or the debug `fix(...)` commit ships the code half that now disagrees with the unchanged CI file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 1
  - **DONE WHEN:** the `Sensitive files` `BLOCKED` branch in `bkit-build-plan-tasks.md:103`, `bkit-build-plan-gaps-remediate.md:106`, `bkit-debug-failure-remediate.md:88` and `bkit-debug-failure-soak.md:89` says "do not apply it, undo any part already applied" before the `BLOCKED` append, as the neighbouring `No downgrades` / `Fix code not gates` branch already does, so a blocked task or step leaves none of its edits in the tree.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `every sensitive-file BLOCKED branch undoes any part already applied` fails on the four `Sensitive files` lines holding no `undo any part already applied`

<!-- bkit:task 12 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** A headless debug run (`GITHUB_ACTION` set) whose diagnosis names a CI file asks the sensitive-file question, records `owner-pause` and ends its turn waiting, so the job exits with the lock held, no handover written and the diagnose commit never pushed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:611` · **Round:** 1
  - **DONE WHEN:** Step 6 sub-step 5 routes "nobody can be asked" on an engine flag, not on the agent's guess: Step 2 sub-step 5 holds `runtimeHeadless` from `runtime assert` (line 401 sends it to `/dev/null` today) as a variable that a resume also sets, and sub-step 5 takes **Loop Question** steps 5-6 with no `owner-pause` row when that flag is true, so the headless run releases the lock and pushes a handover, as Edge Cases "nobody can answer → releases the lock and stops with a handover" requires.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug routes the sensitive-file question's nobody-can-be-asked branch on the engine's headless flag` fails on Step 6 sub-step 5 naming no held headless variable and Step 2's `runtime assert` output being discarded

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** An owner who answers the debug sensitive-file question with "yes" (which the reused Loop Question reply line invites) or with a follow-up question gets the run stopped with a handover, because sub-step 5's `Else` sends every reply other than `Approve` to the Stop route
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:613` · **Round:** 1
  - **DONE WHEN:** Step 6 sub-step 5 routes only an explicit `Stop` (or nobody to ask) to **Loop Question** steps 5-6; any other reply is answered in plain text and the question asked again with a fresh `owner-pause` row, as **Loop Question** step 4's `Else` does; and the message says "yes" does not answer a question with `Recommended: none`, as `bkit-build.md` Decision Pause step 4 does.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug re-asks the sensitive-file question on a reply that is neither Approve nor Stop` fails on sub-step 5's `**Else** (\`Stop\`, or nobody can be asked)` catching every non-`Approve` reply with no re-ask branch

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** After a later Decision Pause writes a newer decision file, a fix task that still needs its owner-approved CI edit is blocked again and the owner is asked the same question a second time, because the approval lives only in the older `build-decision-{RUN}-{N}.md` and the build subagents read only the highest-numbered one
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:910` · **Round:** 1
  - **DONE WHEN:** an owner `Fix now` on a `Sensitive files` gap stays visible to every later `@bkit-build-plan-tasks` and `@bkit-build-plan-gaps-remediate` pass for its fix task in the run (lines 729, 910 and 1023 read only `build-decision-{RUN}-*.md (highest number, if present)`), either by recording the approved file and change somewhere those subagents read or by giving them every decision file that holds such an approval; no second owner question is raised for a change the owner already approved.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `an owner's sensitive-file approval stays readable by the build subagents after a later Decision Pause` fails on the plan-tasks and gaps-remediate `Read:` lines in `bkit-build.md` naming only the highest-numbered decision file while the Decision Pause's `Fix now` branch records the approval nowhere else

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** The owner approves one diagnosed change to `.github/workflows/ci.yml`; once fix attempts run out, debug switches to SOAK, skips Step 6 (`bkit-debug.md:534`, `:572`), still passes `Approved sensitive files: .github/workflows/ci.yml` to every soak iteration, and soak rewrites that file in ways the owner never saw
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:659` · **Round:** 1
  - **DONE WHEN:** a debug `Approve` covers only the change it was asked about: `SENSITIVE_APPROVED` carries each file with its approved change, `bkit-debug-failure-remediate.md:88` blocks an edit beyond that change, and Step 8 passes no approval carried over from an earlier diagnosis, so a soak step that edits a sensitive file is logged `BLOCKED — Step {N}: {name} — Sensitive files: {file} not approved` (decision `1155-ci-diff-needs-specific-owner-approval`: changed protected content needs fresh approval).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `soak gets no sensitive-file approval carried over from an earlier diagnosis` fails on Step 8's Context at `bkit-debug.md:659` adding `Approved sensitive files: {SENSITIVE_APPROVED}` while SOAK routing never re-enters Step 6
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug approval names the approved change, not only the file` fails on `bkit-debug.md:612` holding only "the approved files" and `bkit-debug-failure-remediate.md:88` checking only the file name

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** Driven by untrusted CI log text, `bkit-debug-failure-reproduce` edits `tsconfig.json`, a test-runner config or a CI workflow to make its reproduce test run, and Step 5 commits it with no `Sensitive files` rule, no `BLOCKED` line, no engine file-scope check and no owner question
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md:57` · **Round:** 1
  - **DONE WHEN:** `bkit-debug-failure-reproduce` is a `sensitive-files` carrier in `.bkit/instructions.md` (verbatim rule) with a Process line that logs `BLOCKED — {test} — Sensitive files: {file} not approved` instead of editing a sensitive file, the 8-carrier assertion in `.bkit/core/engine/tools/instructions.test.ts` is widened to match, and its `Test-only files` example no longer points it at `tsconfig.json`. (`bkit-build-plan-tests` is held to its `TEST FIRST` files by `steps finish` exit 15, `bkit-build.md:708`; reproduce has no such check.)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug-failure-reproduce carries the Sensitive files rule and blocks an unapproved sensitive-file edit` fails on `bkit-debug-failure-reproduce.md` holding no `**Sensitive files:**` bullet and no `Sensitive files: {file} not approved` line

<!-- bkit:task 17 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** The plan lists "`.github/workflows/ci.yml`: add a cache step"; a gap fix then adds `continue-on-error: true` to that file unasked, because build checks only that the list names the file; and the new sensitive-file `Fix now` opt-out drops the `own fixTask`, `exact` and `refuse every other claim` limits, so a `Fix now` for the same file on another task or decision file approves it
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 1
  - **DONE WHEN:** `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106` block an edit to a sensitive file unless the plan's list line for that file names that change, and both `Fix now` opt-outs use the `No downgrades` form at `bkit-build-plan-tasks.md:102`: `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule; every other claim is refused, wherever it stands.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build sensitive-file opt-out is bound like the No downgrades opt-out` fails on `bkit-build-plan-tasks.md:103` lacking "your own `fixTask`" and "refuse every other claim", and `bkit-build-plan-gaps-remediate.md:106` lacking `bkit decisions answers`
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build blocks a change to a listed sensitive file that its list line does not name` fails on both lines checking only whether the list names the file

<!-- bkit:task 18 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Planned tests the build took over

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Take over `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` from TASK 9
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 4 changed the recorded planned test from TASK 9 at blob 1fc06807c2f87b149c02e9a8e5a73cf8e8ea5a4f

<!-- bkit:task 19 end -->

<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Planned tests the build took over

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Take over `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` from TASK 1
  - **DEPENDS ON:** 17
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions.test.ts` `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` fails until TASK 17's code exists: build-plan-tasks in group 5 changed the recorded planned test from TASK 1 at blob 552574bdf0d920a90cb04f66059339fc1da821c2

<!-- bkit:task 20 end -->

<!-- bkit:group 8 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Word limit:** `pnpm bkit:text:ceiling check` is measured; an overrun is reported to the owner, who alone raises the limit.
- [ ] **Run all tests:** `pnpm bkit:test:file` on the four test files above passes.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Read the `Sensitive files` bullet in `.agents/rules.md` § Code Changes and confirm the description of a sensitive file is what you want.
