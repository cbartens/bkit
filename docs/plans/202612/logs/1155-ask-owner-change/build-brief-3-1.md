# Brief: group 3 — Tighten the new wording before the word-ceiling raise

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
- Group 3: Tighten the new wording before the word-ceiling raise — this group
  - TASK 7: Shorten the `Sensitive files` rule, the block steps and the debug question — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Shorten the `Sensitive files` rule, the block steps and the debug question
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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Reword `CI edits` into the `Sensitive files` rule and carry it in the prompts — `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, `.bkit/core/prompts/bkit-build-plan-convert.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-soak.md`, `.bkit/core/docs/templates/bkit-audit-annotations.md`, `.bkit/core/docs/templates/bkit-audit-coverage.md`, `.bkit/core/docs/templates/bkit-audit-gates.md`, `.bkit/core/docs/templates/bkit-audit-security.md`, `.bkit/core/engine/tools/instructions.test.ts`
- TASK 3 (group 1, done): Block unnamed sensitive-file changes in build and ask at the Decision Pause — `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/workflows/bkit-build.md`, `docs/testing.md`
- TASK 4 (group 1, done): Ask before a sensitive-file remediation in debug — `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-soak.md`, `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| The `Sensitive files` rule text and its carriers | `.bkit/instructions.md` | `git grep -ln 'ci-edits'`, `git grep -ln 'CI edits'`, reading the `ci-edits` entry and the `carry:` entries of `ui-design` and `dependencies` | `.bkit/instructions.md` `ci-edits` — holds the rule and the four audit carriers, missing the eight plan, build and debug carriers | EXTEND | Rename the entry, add the `carry:` list, keep the audit carriers. |
| The rule bullet in § Code Changes | `.bkit/core/.agents/rules.md` | `grep -n 'CI edits' .bkit/core/.agents/rules.md .agents/rules.md` | `.bkit/core/.agents/rules.md` line 54 — the `CI edits` bullet | EXTEND | Replace the bullet with the `Sensitive files` bullet. |
| Build blocks an unnamed sensitive-file change | `.bkit/core/prompts/bkit-build-plan-tasks.md` | Read the `No downgrades` opt-out shape in the prompt; `grep -n 'Decision Pause' .bkit/core/workflows/bkit-build.md` | `bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build.md` § Decision Pause — already log `BLOCKED` and ask gaps | EXTEND | Add the check and the `BLOCKED` line in the existing shape. |
| Debug asks before a sensitive-file remediation | `.bkit/core/workflows/bkit-debug.md` | `grep -n 'Q1\|owner-pause' .bkit/core/workflows/bkit-debug.md` | `bkit-debug.md` Step 1 `Q1 — Issue` question form and the loop question — an in-session owner question with `owner-pause` and `owner-answer` rows | EXTEND | Reuse the question form; add one question between Step 6 and Step 7. |
| Debug remediate and soak honour the approval | `.bkit/core/prompts/bkit-debug-failure-remediate.md` | Read the prompt; `git grep -ln 'bkit-debug-failure-soak'` | `bkit-debug-failure-remediate.md`, `bkit-debug-failure-soak.md`, `bkit-debug-failure-diagnose.md` | EXTEND | One line each. |

### Architecture entries

#### [MODIFY] `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`

- **Existence Check:** both exist.
- `ci-edits` becomes `sensitive-files` with the new text, the old text moved to `retired`, and `carry:` listing the eight prompts; the four audit carriers stay.

#### [MODIFY] the eight carrier prompts, the four audit templates, `.bkit/core/docs/templates/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/.bkit/workflows.md`

- **Existence Check:** all exist.
- The rule bullet by `pnpm instructions:sync`; the `Sensitive-file changes` list; the build `BLOCKED` check and Decision Pause line; the debug question and handover.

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
