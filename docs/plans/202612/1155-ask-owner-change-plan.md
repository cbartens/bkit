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
| brief carries the plan's Sensitive-file changes list from Breaking Changes | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 21 |
| build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 22 |
| TESTS_LOOP decision file allows Sensitive files items and routes Fix now | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 22 |
| debug asks the soak sensitive-file question before steps finish and only for an unresolved block | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 23 |
| build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 24 |
| build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 25 |
| build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 26 |
| build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 27 |
| build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 28 |
| build sensitive-file Fix now opt-out covers only the change the decision file approved | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 29 |
| Take over debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered from TASK 19 | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 30 |
| TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 31 |
| brief carries bulleted Sensitive-file changes from Breaking Changes | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 32 |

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

- [x] **TASK 18:** The plan lists "`.github/workflows/ci.yml`: add a cache step"; a gap fix then adds `continue-on-error: true` to that file unasked, because build checks only that the list names the file; and the new sensitive-file `Fix now` opt-out drops the `own fixTask`, `exact` and `refuse every other claim` limits, so a `Fix now` for the same file on another task or decision file approves it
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

- [x] **TASK 19:** Take over `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` from TASK 9
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 4 changed the recorded planned test from TASK 9 at blob 1fc06807c2f87b149c02e9a8e5a73cf8e8ea5a4f

<!-- bkit:task 19 end -->

<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Planned tests the build took over

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Take over `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` from TASK 1
  - **DEPENDS ON:** 17
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions.test.ts` `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording` fails until TASK 17's code exists: build-plan-tasks in group 5 changed the recorded planned test from TASK 1 at blob 552574bdf0d920a90cb04f66059339fc1da821c2

<!-- bkit:task 20 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 2 findings

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Plan-approved `Sensitive-file changes` are omitted from `build-brief-{GROUP}-{n}.md`, so `@bkit-build-plan-tasks` and group `@bkit-build-plan-gaps-remediate` block every plan-approved sensitive-file edit and fail headless builds
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1214` · **Round:** 2
  - **DONE WHEN:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts` copies the plan's `**Sensitive-file changes:**` entry (single-line or multi-line bullet list) from `Breaking Changes & Naming Review` into `build-brief-{GROUP}-{n}.md` outside `work` (keeping `BRIEF_SECTIONS` unchanged so `workflow-shape.test.ts` stays green, and never dropping it under `BRIEF_WORK_WARN_BYTES`), and `dist/` is rebuilt with `pnpm build`, so Step 7 (`bkit-build.md:729`) and group Step 9 (`bkit-build.md:910`) see every plan-approved sensitive-file change in `{BRIEF}` without reading the full plan file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `brief carries the plan's Sensitive-file changes list from Breaking Changes` fails on `briefText` omitting the `**Sensitive-file changes:**` lines from `## 👤 ⚠️ Breaking Changes & Naming Review`

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** A Step 12 test failure whose Step 13 diagnosis edits a sensitive file (even one the plan already approved) blocks forever in Step 14 and deadlocks in `TESTS_LOOP`, because `bkit-build.md` Steps 13-14 pass no `Approved sensitive files` and `TESTS_LOOP` writes no items
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:1234` · **Round:** 2
  - **DONE WHEN:** per owner Option (1) in `build-decision-1-3.md`: `bkit-build.md` Step 14 passes the plan's `Sensitive-file changes` (and any owner-approved `Sensitive files` `Fix now` decision entries from this run) as `Approved sensitive files` into `@bkit-debug-failure-remediate`; `bkit-build.md` Decision Pause step 2 `TESTS_LOOP` writes one `Sensitive files` hard-blocker item per `BLOCKED` sensitive-file entry from `build-failure-remediate-{TEST_ATTEMPT}-log.md` (with `open-decision.ts` / `decisions.ts` allowing `Sensitive files` items on `TESTS_LOOP` / `From: tests`, routing `Fix now` to Step 14 with the approved entry and `Accept` as recorded acceptance, and `dist/` rebuilt with `pnpm build`); `.bkit/core/.bkit/workflows.md` and host mirrors are updated to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner` fails on `bkit-build.md` Step 14 passing no `Approved sensitive files` and `TESTS_LOOP` writing no `Sensitive files` items from `build-failure-remediate-{TEST_ATTEMPT}-log.md`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `TESTS_LOOP decision file allows Sensitive files items and routes Fix now` fails on `decisions check` / `decisions route` rejecting gap items on a `TESTS_LOOP` (`From: tests`) decision file

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** Debug Step 8 runs `steps finish` before asking the soak sensitive-file question, burning 2 soak attempts per `Approve` (exhausting default max 2 in one round), poisoning `ciFixDone` and Step 10 Summary on `Stop` or headless handover, and looping on an append-only soak log
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:671` · **Round:** 2
  - **DONE WHEN:** `bkit-debug.md` Step 8 checks the soak log for an unresolved `Sensitive files: {file} not approved` block (one with no later `DONE` line) and routes `**Q1 — Sensitive file:**` (with `Stop` / `RUNTIME_HEADLESS = true` handing over with the line ending `resumes at Step 8.` before any `debug-failure-soak` row is written, and `Approve` setting `SENSITIVE_APPROVED` to that file and change only and rerunning sub-step 1) BEFORE `steps finish --step=debug-failure-soak`, so one approved round burns one `soakAttempt`, a handover leaves `ciFixDone` unset and writes no stale `FAIL` soak row (`summary.ts:672`, `docs/testing.md:801`), an appended `DONE` after `Approve` does not re-trigger the ask, and `.bkit/core/engine/audits/workflows/sensitive-files.test.ts:129-132` and `.bkit/core/.bkit/workflows.md:1034` reflect the pre-finish order
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the soak sensitive-file question before steps finish and only for an unresolved block` fails on `bkit-debug.md` Step 8 running `steps finish --step=debug-failure-soak` before `**Q1 — Sensitive file:**` and matching any block line regardless of a later `DONE`

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** Answering `Fix now` to a Step 7 blocked task's `Sensitive files` gap mints a new `TASK {M}` with `fixTask: M` while leaving `TASK {N}` open without `fixTask: N`, so `TASK {N}` blocks again and deadlocks Group `{GROUP}` whenever `TASK {M}` spills into a new group
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:306` · **Round:** 2
  - **DONE WHEN:** `bkit-build.md` Decision Pause step 5 (`Fix now`), keeping the challenge-task branch intact, checks whether a `Sensitive files` gap belongs to an unticked plan task `TASK {N}` with no `DONE — TASK {N}` line in `build-plan-tasks-{GROUP}-log.md` and, when so, keeps `TASK {N}` in place (applying any owner direction to it) and records `--fix-task=Q{n}={N}` for `{N}` instead of minting a new `TASK {M}` (minting a new task block only when the gap has no such un-`DONE` task, e.g. a gap raised after `DONE — TASK {N}` or a taskless gap), so Step 7 runs `TASK {N}` with its own matching `fixTask` and verifies it cleanly (`context.ts:1654-1658`, `summary-findings.ts:24-49`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task` fails on `bkit-build.md` Decision Pause step 5 keeping an existing task number only for a challenge task and routing every `Sensitive files` `Fix now` item to `write a new task block`

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** An existing plan with an unticked `Breaking Changes confirmed` box lists `.github/workflows/*` under `Sensitive-file changes`; when Step 4 runs `bkit-build-plan-convert`, Process step 3 instructs the agent to keep every section except `Agent Execution Runbook` as written, preserving the unconfirmed list so `bkit-build-plan-tasks` edits the workflow with no owner approval
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-plan-convert.md` Process step 3 aligns with Contract line 35 (`Sensitive-file changes`) and `docs/security.md` § Trust boundaries (Agent host): the existing-plan branch (`line 73`) explicitly replaces `Sensitive-file changes` with `None` whenever the plan's `Breaking Changes confirmed` box is not ticked (keeping only the other non-runbook sections as written), and the new-plan `Else` branch (`line 74`) writes `## Breaking Changes & Naming Review` with `**Sensitive-file changes:** None`; host prompt mirrors are refreshed to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan` fails on `bkit-build-plan-convert.md` Process step 3 keeping every section except `Agent Execution Runbook` as written with no `Breaking Changes confirmed` / `Sensitive-file changes` reset and omitting `Breaking Changes & Naming Review` on the `Else` branch

<!-- bkit:task 25 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Challenge round 2 findings

<!-- bkit:task 26 start -->

- [x] **TASK 26:** Driven by an untrusted issue `Tasks` block or while creating a test helper or config, `bkit-build-plan-tests` creates an unlisted sensitive file (such as `.github/workflows/*.yml`, `.env*` or a guard config) or modifies a sensitive file named in `TEST FIRST`, and `steps finish` commits it in Step 7 before `bkit-build-plan-tasks` runs because `bkit-build-plan-tests` carries no `Sensitive files` rule or `BLOCKED` branch and `sourceTouched` (`steps.ts:1223-1226`) permits both added files absent from `CREATE:` and modified files named in `TEST FIRST`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tests.md:63` · **Round:** 2
  - **DONE WHEN:** per `docs/security.md` § Untrusted Content & Prompt Injection (per-file prompt coverage is load-bearing because subagents spawn self-contained without `.agents/rules.md`) and decision `1155-sensitive-files-simple-plan-rule`, `bkit-build-plan-tests` is a `sensitive-files` carrier in `.bkit/instructions.md` (`carry:` and `prompt: verbatim:`) carrying the verbatim `**Sensitive files:**` bullet, Process step 6 (`bkit-build-plan-tests.md:91`) adds a `Sensitive files` `BLOCKED` branch that undoes any part already applied and logs `BLOCKED` instead of editing or creating a sensitive file, `Test-only files` (`bkit-build-plan-tests.md:63`) drops the `tsconfig.json` example, `CARRIERS` in `.bkit/core/engine/tools/instructions.test.ts` is widened to match, and host prompt mirrors are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit` fails on `bkit-build-plan-tests.md` lacking a `**Sensitive files:**` bullet and a `Sensitive files` `BLOCKED` branch while its `Test-only files` line still names `tsconfig.json`

<!-- bkit:task 26 end -->
<!-- bkit:task 27 start -->

- [x] **TASK 27:** Titling a task-owned `Sensitive files` Decision Pause item without leading `Task {N}` breaks `Accept`, leaving `TASK {N}` unticked so build re-briefs the blocked group or fails Step 15 Summary with `Task {N} not done`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:218` · **Round:** 2
  - **DONE WHEN:** `bkit-build.md:218` titles a task-owned `Sensitive files` gap starting with `Task {N}` followed by its one file and rule (e.g. `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when the gap has no task number), so `acceptedTaskNumbers` (`open-decision.ts:942`) matches `/^task\s+(\d+)\b/i` and ticks `TASK {N}` on `Accept` (`decisions.ts:1557`) while keeping the exact file and rule in the title for `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it` fails on `bkit-build.md:218` specifying only `title it with its one file and rule` with no leading `Task {N}` for task gaps

<!-- bkit:task 27 end -->
<!-- bkit:task 28 start -->

- [x] **TASK 28:** `bkit-build-plan-convert.md` Process step 3 keeps every non-runbook section of an existing plan "as written" and omits `Sensitive-file changes` on new plans, letting unconfirmed sensitive-file entries pass through into build
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Round:** 2
  - **DONE WHEN:** `bkit-build-plan-convert.md` Process step 3 aligns with Contract line 35 (`Sensitive-file changes`) and Edge Case 7: on an existing plan it resets `**Sensitive-file changes:**` to `None` unless `Breaking Changes confirmed` is ticked `[x]`, and on the `Else` new-plan branch it includes `## Breaking Changes & Naming Review` with `**Sensitive-file changes:** None`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans` fails on `bkit-build-plan-convert.md:73-74` keeping every non-runbook section as written without resetting an unconfirmed `Sensitive-file changes` list and omitting `Sensitive-file changes` from the new-plan section list

<!-- bkit:task 28 end -->
<!-- bkit:task 29 start -->

- [x] **TASK 29:** After the owner approves `Fix now` for one narrow `.github/workflows/ci.yml` change on `TASK N`, `bkit-build-plan-tasks` or a later `bkit-build-plan-gaps-remediate` pass (which receives older sensitive-file `Fix now` decision files via `bkit-build.md:910, 1023`) makes a different, unapproved change to `.github/workflows/ci.yml` (such as adding `continue-on-error: true` or widening `permissions:`) under `TASK N`, because the `Fix now` opt-out (`sensitive-file-fix-now`) checks only `bkit decisions answers` (which omits the change description, `decisions.ts:1280-1293`) for `owner`, `fixTask`, file and rule without verifying that the edit matches the change approved in that decision file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Round:** 2
  - **DONE WHEN:** consistent with decision `1155-ci-diff-needs-specific-owner-approval` and `docs/security.md` § Trust boundaries (Agent host), `.bkit/core/workflows/bkit-build.md:218` requires a `Sensitive files` Decision Pause question to state both the blocked file and the specific change from the `BLOCKED` reason, and the `sensitive-file-fix-now` clause in `.bkit/instructions.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md:103` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:106` (plus host mirrors) permits a sensitive-file edit under `Fix now` only when it matches the specific change approved in that decision file's question and `Owner:` lines, refusing any other change to that file.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build sensitive-file Fix now opt-out covers only the change the decision file approved` fails on the `Proceed only when` sentence in `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106` binding only to `fixTask`, file and rule with no check against the change approved in the decision file, and `bkit-build.md:218` not naming the blocked change in the question

<!-- bkit:task 29 end -->
<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Planned tests the build took over

<!-- bkit:task 30 start -->

- [x] **TASK 30:** Take over `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` from TASK 19
  - **DEPENDS ON:** 25
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered` fails until TASK 25's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 19 at blob c2dd4f41810daf7778092dd8ee22eb8857692ae5

<!-- bkit:task 30 end -->

<!-- bkit:group 11 end -->

<!-- bkit:group 12 start -->

### TASK GROUP 12: Holistic verification integration fixes

<!-- bkit:task 31 start -->

- [x] **TASK 31:** Read the latest `build-failure-remediate-*-log.md` in `TESTS_LOOP` and the latest `build-failure-diagnose-*.md` in Step 14
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Decision Pause step 2 `TESTS_LOOP` reads the latest `build-failure-remediate-*-log.md` (not `build-failure-remediate-{TEST_ATTEMPT}-log.md`, mirrored in `.bkit/core/.bkit/workflows.md`), Step 14 reads the latest `build-failure-diagnose-*.md` (not `build-failure-diagnose-{TEST_ATTEMPT}.md`), `.bkit/instructions.md` and host mirrors are synced, and `workflows` stays within `56764` words (`bkit:text:ceiling check` passes)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments` fails on `bkit-build.md` reading `build-failure-remediate-{TEST_ATTEMPT}-log.md` in `TESTS_LOOP` and `build-failure-diagnose-{TEST_ATTEMPT}.md` in Step 14

<!-- bkit:task 31 end -->
<!-- bkit:task 32 start -->

- [x] **TASK 32:** Accept bulleted `- **Sensitive-file changes:**` and `* **Sensitive-file changes:**` lines in `context brief`
  - **DONE WHEN:** `SENSITIVE_LABEL` in `.bkit/core/engine/commands/workflow/context.ts` accepts an optional leading list marker (`/^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/`), `dist/` is rebuilt with `pnpm build`, and `context brief` includes `### Sensitive-file changes` for both bulleted single-line and nested-list `Breaking Changes & Naming Review` sections
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `brief carries bulleted Sensitive-file changes from Breaking Changes` fails on `sensitiveFileChanges()` returning `undefined` for `- **Sensitive-file changes:**` in `Breaking Changes & Naming Review`

<!-- bkit:task 32 end -->

<!-- bkit:group 12 end -->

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
