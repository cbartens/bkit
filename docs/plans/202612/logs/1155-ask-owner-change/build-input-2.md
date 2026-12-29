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

## Issue comment — posted 2026-12-15T13:12:21.000Z

Landed on local `dev` as squash commit `417a847b4` (32/32 tasks complete, 0 assumed acceptances, independent `gemini-4-neon-xhigh` landing review `review-1155-r2` PASS + `-135` workflow word trim `770d2bbfe`, merged `dev` `84a5c3ab2` with ceilings lowered to `prompts 85426 / workflows 56717`, 11/11 post-merge targeted test files / 1,189/1,189 tests PASS, `bkit-graphify.sh check-at HEAD` PASS, `pnpm bkit check` 0 writes, `pnpm bkit:check:dist` PASS, and 5-host `npm pack --ignore-scripts` scratch `bkit install` / `bkit upgrade --auto-apply` / `bkit check` PASS). Queued for Batch Push #7 to `origin/dev`. Unblocks #1211.

## Issue comment — posted 2026-12-22T23:09:51.000Z

### Reopened for v6.5 — carry approval from plan review into build

The original success criterion still has a gap. If the owner approves a plan that explicitly names a sensitive file and the exact change, build should carry out that change without asking again.

### Where approval gets lost

[#909 — Build ignores the plan's unticked human-confirmation boxes](https://github.com/cbartens/bkit/issues/909) made the recorded owner answer the evidence of plan review. Build Step 4 asks about up to two review points or the plan narrative. It can record an owner’s `Accept` without showing the sensitive changes. Step 14 still looks for the `Breaking Changes confirmed` checkbox or a separate owner `Fix now` answer when passing approved edits to the agent fixing failed tests.

### How to verify the fix

1. Start with a plan that lists the exact change to `.github/workflows/ci.yml` under `Sensitive-file changes`. Leave the checkbox unticked.
2. Show the file and change in the build chat and make clear that accepting approves those listed edits. Have the owner choose `Accept`.
3. Verify the task, verification fixes and test-failure fixes all recognise that approval, including after a resume. The owner should never have to approve the same edit twice.
4. Verify that a new file or a changed edit still needs explicit approval. An assumed acceptance, a manager decision or a generic review that did not show the changes must never authorise them.

The existing plan confirmation and per-change `Fix now` routes should continue to work.

## Issue comment — posted 2026-12-27T07:34:01.000Z

### Build-ready `change` spec (reopened scope — carry `PLAN_REVIEW` sensitive-file approval into build)

#### Narrative

When a landed plan explicitly lists `Sensitive-file changes` under `## Breaking Changes & Naming Review` and its `Breaking Changes confirmed` checkbox is left unticked, `/bkit-build` Step 4 `PLAN_REVIEW` shows those exact file-and-change entries and states that choosing `Accept` approves them. Once the owner records `Accept` (`by: owner`) on that `PLAN_REVIEW` decision file, Steps 7 (tasks/tests), 9 (gap remediation), 10 (holistic remediation), and 14 (test-failure fix) recognise that approval — including across resumes — without asking for the same edit a second time. A new file, a changed edit, an assumed acceptance (`by: worker`), a manager answer (`by: manager`), or a generic `PLAN_REVIEW` that did not show the listed changes never authorises a sensitive-file edit. Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes keep working unchanged.

#### Success Criteria

- `bkit plans summary` surfaces non-`None` `Sensitive-file changes` (and whether `Breaking Changes confirmed` is ticked) so Step 4 `PLAN_REVIEW` displays the exact files and changes and states that `Accept` approves those listed edits.
- When `Sensitive-file changes` is non-empty and unticked, Step 4 `PLAN_REVIEW` requires an owner answer (`by: owner`, never `by: worker` or `by: manager`), even if `build.plan.ask` is `false`.
- Steps 7, 8, 9, 10, and 14 (and the corresponding build subagent prompts) recognise an owner-answered `Accept` on a `PLAN_REVIEW` decision file that explicitly listed those changes as equivalent to a ticked `Breaking Changes confirmed` box, including after resume.
- Any sensitive file not listed in that owner-approved `PLAN_REVIEW` (or with a widened/changed edit), or any `PLAN_REVIEW` answered by `worker`/`manager` or omitting the listed changes, is refused and requires explicit owner approval.
- Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes continue to pass unchanged.

#### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Plan lists `.github/workflows/ci.yml` with exact change under `Sensitive-file changes`, checkbox unticked; owner chooses `Accept` at Step 4 `PLAN_REVIEW` | Step 4 shows the exact file and change; owner `Accept` (`by: owner`) authorises that exact edit across Steps 7, 9, 10, and 14, including after resume |
| Same plan, but build runs with `build.plan.ask: false` or headless/managed | Listed sensitive-file changes stay owner-only (`Recommended: none — only you can approve a sensitive-file change`); never auto-accepted by `worker` or `manager` |
| Owner approves `PLAN_REVIEW` that did not display the sensitive-file list (generic review), or `status.jsonl` records `by: worker` / `by: manager` | Does not authorise sensitive-file edits; tasks/remediation/Step 14 block and ask |
| Agent tries to edit a second sensitive file or a wider change than listed in the approved `PLAN_REVIEW` | Blocked as unapproved sensitive-file change; requires explicit owner `Fix now` approval |
| Plan has `Sensitive-file changes: None` (or already ticked `Breaking Changes confirmed`) | Existing `PLAN_REVIEW` and checkbox/per-change `Fix now` behaviour stays unchanged |

#### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` |
| End-to-end build resume flow: unticked plan with `.github/workflows/ci.yml` approved at `PLAN_REVIEW` (`by: owner`) authorises Steps 7/9/14 across resume while rejecting widened edits and non-owner/generic reviews | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |

#### Tasks

##### TASK GROUP 1: Carry `PLAN_REVIEW` sensitive-file approval through build

- **TASK 1:** Expose `Sensitive-file changes` and confirmation status from `bkit plans summary`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts` (reuse `sensitiveFileChanges` from `context.ts` to emit `sensitiveChanges` and `sensitiveConfirmed` on `bkit plans summary`, treating `None`/empty as absent)
  - **DONE WHEN:** `bkit plans summary` outputs `sensitiveChanges` when non-`None` and omits/empties it for `None` or absent sections, and indicates whether `Breaking Changes confirmed` is ticked
  - **TEST FIRST:** `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary extracts non-empty Sensitive-file changes and confirmed state` fails on missing `sensitiveChanges` / `sensitiveConfirmed` output

- **TASK 2:** Verify owner-approved `PLAN_REVIEW` sensitive-file authorization in engine decision checks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts` (enforce that a `PLAN_REVIEW` decision file carrying sensitive-file changes is owner-only — never accepted by `worker` or `manager` — and expose a read helper used by `decisions answers` / build steps that returns the approved sensitive changes ONLY when `by: owner` recorded `Accept` on a `PLAN_REVIEW` item whose text explicitly listed them)
  - **DONE WHEN:** `by: owner` `Accept` on a `PLAN_REVIEW` listing the exact changes verifies cleanly across resumes; `by: worker`, `by: manager`, missing list, or modified/extra file returns unauthorized
  - **TEST FIRST:** `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` fails on missing verification / non-owner rejection

- **TASK 3:** Wire Step 4 `PLAN_REVIEW` display and Steps 7, 9, 10, 14 + build prompt forwarding
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` (Step 4 `PLAN_REVIEW` shows `SENSITIVE_CHANGES` when non-empty and unticked, states `Accept` approves those listed edits, treats it as owner-only; Steps 7, 9, 10, and 14 `APPROVED_SENSITIVE` recognise that owner-answered `PLAN_REVIEW` alongside ticked `Breaking Changes confirmed` and owner `Fix now` entries)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-build-plan-verify.md` (accept an owner-answered `PLAN_REVIEW` `Accept` whose question text explicitly lists the matching `Sensitive-file changes`, while refusing widened/unlisted edits and non-owner/generic reviews)
  - **DONE WHEN:** `bkit-build.md` and the four build prompts pass `sensitive-files.test.ts`, `workflow-shape.test.ts`, `bkit:lint:prose`, and `bkit:text:ceiling check` (request owner approval if word ceilings increase)
  - **TEST FIRST:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build PLAN_REVIEW carries listed sensitive-file changes to steps 7, 9, 10 and 14 on owner Accept only` fails on missing Step 4/14 and prompt rules

- **TASK 4:** Integration test, mirrors, dist, and docs sync
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` (exercise the 4-step verification scenario from the 22 December comment including resume and negative cases), `docs/testing.md`, `.bkit/core/.bkit/workflows.md`, `dist/`, rendered mirrors/snapshots via `pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** Integration test passes, `pnpm bkit:check:dist` and `node dist/cli.js check` exit 0 with 0 writes, and existing ticked-checkbox and `Fix now` tests stay green
  - **TEST FIRST:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` fails on Step 4/14 approval loss

#### Breaking Changes & Naming

- No breaking changes. `Sensitive-file changes: None` for this issue's own build.

#### Out of Scope

- No new path allow-list setting, diff scanner, or publication-time re-check (settled by owner, 10 December 2026).
- Changes to `/bkit-debug` standalone sensitive-file asks (already shipped).

#### Smallest fix

Reuse `context.ts`'s existing `sensitiveFileChanges` parser in `plans.ts`, verify `by: owner` + listed text on `PLAN_REVIEW` in `decisions.ts`, and forward it through Step 4 → Steps 7/9/10/14 in `bkit-build.md` and its 4 build prompts. Leaves out any new storage or schema; gives up nothing from the 4-step verification criteria.

#### How it was found

Seen on real managed runs (e.g. `#1211` requiring a separate Q184 A approval despite listing `Sensitive-file changes` in its plan because plan confirmation checkboxes remain unticked after `#909`).

#### References

- Reopened scope: [22 December 2026 comment](https://github.com/cbartens/bkit/issues/1155)
- [#909 — Build ignores the plan's unticked human-confirmation boxes](https://github.com/cbartens/bkit/issues/909)
- Scheduling note: queued to start `/bkit-build #1155` right after [#1335 — Plan review ignores the `ask: false` setting](https://github.com/cbartens/bkit/issues/1335) and [#1358 — Record owner answers with the user's permission](https://github.com/cbartens/bkit/issues/1358) land on local `dev` (both modify `bkit-build.md` Step 4 and `decisions.ts`).

## Issue comment — posted 2026-12-27T23:35:56.000Z

Answered: A Accept, by owner, 2026-12-27T23:46Z

### Q219 — Step 4 Plan Review (`PLAN_REVIEW`, `build.plan.ask: true`)

**Issue:** [#1155 — Ask the owner before changing CI and other sensitive project files](https://github.com/cbartens/bkit/issues/1155)

**Background:** `/bkit-build #1155 publish=false` updated `docs/plans/202612/1155-ask-owner-change-plan.md` to match the owner-confirmed `next:build` change spec (`#1155#issuecomment-8114948854`: 1 task group, 4 tasks, 4 `TEST FIRST` tests, `Sensitive-file changes: None`, `bkit tests plan-check` 0 problems; plan summary at `#1155#issuecomment-8133309458`). Because `build.plan` has `ask: true` (`limitsFrom: run`), `.agents/rules.md` § Manager Rules reserves `PLAN_REVIEW` to the owner.

**Pause file:** `docs/plans/202612/logs/1155-ask-owner-change/build-decision-2-1.md`

**Assumptions to check first:**
1. An owner-answered `PLAN_REVIEW` `Accept` whose question text explicitly lists `Sensitive-file changes` is treated as equivalent to a ticked `Breaking Changes confirmed` box across Steps 7, 8, 9, 10, and 14 without mutating the checkbox in the plan file.
2. Workflow and prompt wording edits either fit within the committed word ceilings or ask for owner approval before any ceiling raise.

**Options (exact from pause file):**
- **A) Accept** — the item is recorded as accepted and the build moves on (**Recommended** — `Decision order` step 2 & 5: matches owner's confirmed 4-task `next:build` spec at `#1155#issuecomment-8114948854`).
- **B) Stop** — the run stops and hands over; the next run resumes here.

**What this unblocks:** Resumes `/bkit-build #1155` into Step 5 / Group 1 execution. Other active builds continue meanwhile.

## Plan — docs/plans/202612/1155-ask-owner-change-plan.md — last committed 2026-12-28T22:33:10.000Z

# Ask the owner before changing CI and other sensitive project files Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

[#1155](https://github.com/cbartens/bkit/issues/1155): the initial `Sensitive files` rule and plan/build/debug prompts (Tasks 1–32 of run 1) landed on local `dev` as squash commit `417a847b4` on 15 December 2026. On 22 December 2026, `#1155` was reopened for v6.5 because approval still gets lost between plan review and build: after [#909](https://github.com/cbartens/bkit/issues/909) made the recorded owner `decision-answer` row the evidence of plan review, `Breaking Changes confirmed` checkboxes stay unticked, Step 4 `PLAN_REVIEW` can record an owner `Accept` without displaying `Sensitive-file changes`, and Steps 7, 8, 9, 10, and 14 still look only for a ticked `Breaking Changes confirmed` checkbox or a separate owner `Fix now` answer. This revision incorporates the three issue comments newer than the 15 December plan (landed note, 22 December reopen, and 27 December build-ready `change` spec).

**Related Issues:**

- #1155 — Ask the owner before changing CI and other sensitive project files — https://github.com/cbartens/bkit/issues/1155
- #909 — Build ignores the plan's unticked human-confirmation boxes — https://github.com/cbartens/bkit/issues/909
- #1335 — Plan review ignores the `ask: false` setting — https://github.com/cbartens/bkit/issues/1335
- #1358 — Record owner answers with the user's permission — https://github.com/cbartens/bkit/issues/1358

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a landed plan explicitly lists `Sensitive-file changes` under `## Breaking Changes & Naming Review` and its `Breaking Changes confirmed` checkbox is left unticked, `/bkit-build` Step 4 `PLAN_REVIEW` shows those exact file-and-change entries and states that choosing `Accept` approves them. Once the owner records `Accept` (`by: owner`) on that `PLAN_REVIEW` decision file, Steps 7 (tasks/tests), 8 (group verify), 9 (gap remediation), 10 (holistic verify/remediation), and 14 (test-failure fix) recognise that approval — including across resumes — without asking for the same edit a second time. A new file, a changed edit, an assumed acceptance (`by: worker`), a manager answer (`by: manager`), or a generic `PLAN_REVIEW` that did not show the listed changes never authorises a sensitive-file edit. Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes keep working unchanged.

### Success Criteria

- `bkit plans summary` surfaces non-`None` `Sensitive-file changes` (and whether `Breaking Changes confirmed` is ticked) so Step 4 `PLAN_REVIEW` displays the exact files and changes and states that `Accept` approves those listed edits.
- When `Sensitive-file changes` is non-empty and unticked, Step 4 `PLAN_REVIEW` requires an owner answer (`by: owner`, never `by: worker` or `by: manager`), even if `build.plan.ask` is `false`.
- Steps 7, 8, 9, 10, and 14 (and the corresponding build subagent prompts) recognise an owner-answered `Accept` on a `PLAN_REVIEW` decision file that explicitly listed those changes as equivalent to a ticked `Breaking Changes confirmed` box, including after resume.
- Any sensitive file not listed in that owner-approved `PLAN_REVIEW` (or with a widened/changed edit), or any `PLAN_REVIEW` answered by `worker`/`manager` or omitting the listed changes, is refused and requires explicit owner approval.
- Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes continue to pass unchanged.

### Process Sketch

- **WHEN** a plan lists an exact change to `.github/workflows/ci.yml` under `Sensitive-file changes` with `Breaking Changes confirmed` unticked **→ THEN** `bkit plans summary` surfaces `sensitiveChanges` and `sensitiveConfirmed: false`, and Step 4 `PLAN_REVIEW` displays the file and change as owner-only (`Recommended: none — only you can approve a sensitive-file change`) stating that `Accept` approves those listed edits.
- **WHEN** the owner chooses `Accept` (`by: owner`) on that `PLAN_REVIEW` decision file **→ THEN** Steps 7, 8, 9, 10, and 14 recognise that exact approval, including after a resume, without asking for the same edit twice.
- **IF** `build.plan.ask` is `false`, the run is headless/managed, or a `PLAN_REVIEW` omits the listed changes **→ THEN** no `worker` or `manager` answer or generic review authorises sensitive-file edits.
- **IF** a build agent tries to edit an unlisted sensitive file or a wider/changed edit than listed in the approved `PLAN_REVIEW` **→ THEN** the edit is blocked and requires explicit owner `Fix now` approval.

### Concrete Example

**Setup:** A landed plan lists `.github/workflows/ci.yml` with an exact change under `Sensitive-file changes`, and leaves `- [ ] **Breaking Changes confirmed:**` unticked.

**Steps:**

1. `/bkit-build` reaches Step 4 → `bkit plans summary` extracts the non-empty `sensitiveChanges` and `sensitiveConfirmed: false`; Step 4 `PLAN_REVIEW` shows the exact file and change in chat and makes clear that choosing `Accept` approves those listed edits.
2. The owner chooses `Accept` (`by: owner`) → build proceeds to Steps 7, 8, 9, 10, and 14 (including across a resume), all recognising that exact owner-approved edit without asking a second time.
3. An agent attempts a widened edit to `.github/workflows/ci.yml` or an edit to another sensitive file, or a non-owner/generic `PLAN_REVIEW` is checked → authorization is refused and the task blocks for explicit owner approval.

**Outcome:** The owner approves a plan-listed sensitive-file change once at `PLAN_REVIEW` and never again for that same edit, while any unlisted, widened, non-owner, or generic-review edit stays blocked.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Plan lists `.github/workflows/ci.yml` with exact change under `Sensitive-file changes`, checkbox unticked; owner chooses `Accept` at Step 4 `PLAN_REVIEW` | Step 4 shows the exact file and change; owner `Accept` (`by: owner`) authorises that exact edit across Steps 7, 8, 9, 10, and 14, including after resume |
| Same plan, but build runs with `build.plan.ask: false` or headless/managed | Listed sensitive-file changes stay owner-only (`Recommended: none — only you can approve a sensitive-file change`); never auto-accepted by `worker` or `manager` |
| Owner approves `PLAN_REVIEW` that did not display the sensitive-file list (generic review), or `status.jsonl` records `by: worker` / `by: manager` | Does not authorise sensitive-file edits; tasks/remediation/Step 14 block and ask |
| Agent tries to edit a second sensitive file or a wider change than listed in the approved `PLAN_REVIEW` | Blocked as unapproved sensitive-file change; requires explicit owner `Fix now` approval |
| Plan has `Sensitive-file changes: None` (or already ticked `Breaking Changes confirmed`) | Existing `PLAN_REVIEW` and checkbox/per-change `Fix now` behaviour stays unchanged |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| End-to-end build resume flow: unticked plan with `.github/workflows/ci.yml` approved at `PLAN_REVIEW` (`by: owner`) authorises Steps 7/9/14 across resume while rejecting widened edits and non-owner/generic reviews | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| brief omits Sensitive-file changes when Breaking Changes confirmed is unticked | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 5 |
| build execution prompts require confirmed Sensitive-file changes or owner decision approval | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 5 |
| planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 6 |
| whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 8 |
| briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 9 |
| build prompts require owner confirmation before trusting the plan Sensitive-file changes line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 9 |
| approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 12 |
| approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 13 |
| plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 15 |
| plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 16 |
| Take over owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits from TASK 4 | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 17 |
| build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 18 |
| checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 19 |
| plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 20 |
| plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 21 |
| planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 21 |
| build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 22 |
| breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 23 |
| PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 24 |
| decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 24 |
| build PLAN_REVIEW instructs placing Sensitive-file changes on its own line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 25 |
| checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 25 |
| plans summary resolves Plan headers against the target worktree checkout rather than cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 26 |
| extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 27 |
| Take over owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 28 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- No breaking changes. `bkit plans summary` adds additive `sensitiveChanges` and `sensitiveConfirmed` fields; existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes remain unchanged.

**Sensitive-file changes:** None.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** An owner-answered `PLAN_REVIEW` `Accept` (`by: owner`) whose question text explicitly lists the plan's `Sensitive-file changes` entries is treated as equivalent to a ticked `Breaking Changes confirmed` box across Steps 7, 8, 9, 10, and 14 without mutating the checkbox in the plan file [check this first] → if a downstream consumer checks only the markdown checkbox, approval would be missed.
- **Assumption:** Workflow and prompt wording edits in `.bkit/core/workflows/bkit-build.md` and the four build prompts either fit within the committed word ceilings (`pnpm bkit:text:ceiling check`) or request explicit owner approval for any remaining ceiling raise (`docs/security.md` § Word ceiling update) [check this first] → an unapproved ceiling overrun fails `bkit:text:ceiling check`.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (suggested, taken by spec):** Reuse `context.ts`'s existing `sensitiveFileChanges` parser in `plans.ts`, verify `by: owner` + listed text on `PLAN_REVIEW` in `decisions.ts`, and forward it through Step 4 → Steps 7/9/10/14 in `bkit-build.md` and its 4 build prompts. Leaves out any new storage or schema; gives up nothing from the 4-step verification criteria. `Decision order`: step 2 (existing `#1155` simple-rule decision `1155-sensitive-files-simple-plan-rule` and `#909` `PLAN_REVIEW` decision rows) and step 5 (fewest moving parts).
- **How it was found:** Seen on real managed runs (e.g. `#1211` requiring a separate Q184 A approval despite listing `Sensitive-file changes` in its plan because plan confirmation checkboxes remain unticked after `#909`).
- **Rejected: adding a new sensitive-file approval ledger, path allow-list setting, diff scan, or publication-time re-check.** Dropped by owner decision on 10 December 2026 (`1155-sensitive-files-simple-plan-rule`) and out of scope for the reopened fix.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any new path allow-list setting, diff scanner, or publication-time re-check | `Exempt`: settled by owner decision on 10 December 2026 (`1155-sensitive-files-simple-plan-rule`) | none |
| Changes to `/bkit-debug` standalone sensitive-file asks | `Exempt`: already shipped in run 1 (`417a847b4`) | none |

## Suggested Scope Expansion

None.

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The change strengthens the owner-only authorization boundary on `PLAN_REVIEW` sensitive-file edits (`docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection) so neither `by: worker`, `by: manager`, a generic review omitting listed changes, nor widened/unlisted edits can bypass owner approval.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package changes.
- [ ] **Dependency Versions:** no dependency changes.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all workflow, prompt, engine, and test files is confirmed; assumptions are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** `docs/decisions.jsonl` row `1155-sensitive-files-simple-plan-rule` and `#909` `PLAN_REVIEW` review records are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, and `docs/testing.md` are assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** `#1335` and `#1358` (both already landed on `dev`).

### Conditional

- [ ] **Deployments & Setup:** no release, CI or branch behaviour changes.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine commands (`commands/workflow/`), workflow/prompt sources, and host mirrors | `docs/architecture.md` § Package boundaries and § File placement | covered | None — all edits extend existing modules and sources in place. |
| technology | `docs/technology.md` | yes — TypeScript compiled to committed `dist/`, canonical sources rendered to mirrors, Vitest unit/integration split | `docs/technology.md` § Build & Output and § Conventions | covered | Task 4 runs `pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade` and verifies `bkit:check:dist` and `node dist/cli.js check`. |
| security | `docs/security.md` | yes — owner-only authorization boundary, per-file prompt coverage, and word-ceiling update control | `docs/security.md` § Trust boundaries, § Untrusted Content & Prompt Injection, and § Word ceiling update | covered | Tasks 2 and 3 enforce owner-only (`by: owner`) authorization and explicit listed-change matching across engine checks and all four self-contained build prompts. |
| testing | `docs/testing.md` | yes — unit tests (`plans.test.ts`, `decisions.test.ts`, `sensitive-files.test.ts`) and integration test (`workflows.integration.test.ts`) | `docs/testing.md` § Tiers this project has, § Where tests live, and § Counter derivation test coverage | covered | Task 4 updates `docs/testing.md` § Counter derivation test coverage to reflect the expanded `PLAN_REVIEW` sensitive-file forwarding coverage. |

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
| Surface `Sensitive-file changes` and confirmed checkbox state from `bkit plans summary` | `.bkit/core/engine/commands/workflow/plans.ts` | `git grep -n 'sensitiveFileChanges\|PLAN_REVIEW'` across `commands/workflow/`; read `context.ts:2612-2665`, `plans.ts:415-455, 720-810`, `docs/capabilities.md` | `.bkit/core/engine/commands/workflow/context.ts` `sensitiveFileChanges` (parses `**Sensitive-file changes:**` in `Breaking Changes & Naming Review`, currently unexported) and `plans.ts` `extractPlanSummary` / `plansCommand` | EXTEND | Export `sensitiveFileChanges` from `context.ts` and reuse it in `plans.ts` to emit `sensitiveChanges` and `sensitiveConfirmed`. |
| Verify owner-only `PLAN_REVIEW` sensitive-file authorization and expose approved sensitive changes | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'PLAN_REVIEW\|hasOwnerPlanReview\|whoMayAnswer\|answers:'` across `decisions.ts` and `open-decision.ts`; read `open-decision.ts:1215-1365`, `decisions.ts:540-620, 1900-1960` | `open-decision.ts` `whoMayAnswer` / `hasOwnerPlanReview` and `decisions.ts` `applyRecommendations` / `decisionsCommand` (`answers`, `apply`) | EXTEND | Extend existing decision authority and answer helpers to treat sensitive-file `PLAN_REVIEW` pauses as owner-only and expose verified owner-approved sensitive changes. |
| Display `SENSITIVE_CHANGES` at Step 4 `PLAN_REVIEW` and carry owner approval to Steps 7, 8, 9, 10, and 14 plus build prompts | `.bkit/core/workflows/bkit-build.md` | `git grep -n 'PLAN_REVIEW\|APPROVED_SENSITIVE\|Sensitive-file\|sensitive-file-fix-now'` across `bkit-build.md`, `.bkit/core/prompts/bkit-build-*.md`, and `.bkit/instructions.md`; read all four build prompts in full | `bkit-build.md` (Step 4, Decision Pause, Steps 7/8/9/10/14), `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-build-plan-verify.md`, `.bkit/instructions.md` | EXTEND | Wire `SENSITIVE_CHANGES` / `sensitiveConfirmed` through Step 4 `PLAN_REVIEW` into Steps 7, 8, 9, 10, and 14 and update the four build prompts (and shared clauses in `.bkit/instructions.md`). |
| Integration test, workflow/test docs, compiled `dist/`, and rendered mirrors | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | `git grep -n 'PLAN_REVIEW'` in `workflows.integration.test.ts` and `.bkit/core/.bkit/workflows.md`; read `docs/testing.md` § Counter derivation test coverage | `workflows.integration.test.ts` (already tests headless `PLAN_REVIEW` pause and owner apply), `.bkit/core/.bkit/workflows.md`, `docs/testing.md` | EXTEND | Add end-to-end build resume and negative-case coverage to `workflows.integration.test.ts`, update the two docs, and rebuild `dist/` and mirrors. |

## Architecture & Component Changes

**Ledger rows:** `1155-sensitive-files-simple-plan-rule` (already in `docs/decisions.jsonl`; no new row).

### Database Migrations

None.

### Engine Commands (`plans`, `decisions`, `open-decision`, `context`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`, `.bkit/core/engine/commands/workflow/plans.ts`

- **Existence Check:** both exist.
- Export `sensitiveFileChanges` from `context.ts` and reuse it in `plans.ts` so `bkit plans summary` emits `sensitiveChanges` (empty/omitted when `None` or absent) and `sensitiveConfirmed` (whether `- [x] **Breaking Changes confirmed:**` is ticked).

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** both exist.
- Enforce that a `PLAN_REVIEW` decision file carrying listed sensitive-file changes is owner-only (never auto-accepted by `worker` or `manager`, even when `build.plan.ask` is `false` or headless/managed).
- Expose a verification/read helper used by `decisions answers` and build steps that returns approved sensitive-file changes only when `by: owner` recorded `Accept` (not assumed, not rejected, not deferred) on a `PLAN_REVIEW` item whose question text explicitly listed those changes, and refuses `by: worker`, `by: manager`, missing list, or modified/extra files.

### Workflow, Prompts & Shared Clauses

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-build-plan-verify.md`, `.bkit/instructions.md`

- **Existence Check:** all exist.
- Step 4 `PLAN_REVIEW` displays `SENSITIVE_CHANGES` when non-empty and unticked, states that `Accept` approves those listed edits, and marks the item owner-only (`Recommended: none — only you can approve a sensitive-file change`).
- Steps 7, 8, 9, 10, and 14 (`APPROVED_SENSITIVE`) and the four build prompts recognise an owner-answered `PLAN_REVIEW` `Accept` whose question text explicitly lists the matching `Sensitive-file changes`, alongside existing ticked `Breaking Changes confirmed` checkboxes and owner `Fix now` entries, while blocking widened/unlisted edits and non-owner/generic reviews.
- Sync shared clauses in `.bkit/instructions.md` with `pnpm instructions:sync`.

### Integration Tests, Docs & Built Mirrors

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md`

- **Existence Check:** all exist.
- Exercise the 4-step verification scenario (including resume and negative cases) in `workflows.integration.test.ts`, update `.bkit/core/.bkit/workflows.md` and `docs/testing.md`, and rebuild `dist/` and host mirrors via `pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | None — row `1155-sensitive-files-simple-plan-rule` exists. |
| `docs/testing.md` | Update the `sensitive-files.test.ts` and `workflows.integration.test.ts` coverage notes for owner-approved `PLAN_REVIEW` sensitive-file forwarding and resume cases. |
| `.bkit/core/.bkit/workflows.md` | Document Step 4 `PLAN_REVIEW` sensitive-file display (owner-only when non-empty and unticked) and forwarding into Steps 7, 8, 9, 10, and 14 alongside checkbox and `Fix now` routes. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **Code** | `git revert {COMMIT}` | Engine helpers, workflow/prompt text, tests, `dist/`, and mirrors only. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Carry `PLAN_REVIEW` sensitive-file approval through build

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Expose `Sensitive-file changes` and confirmation status from `bkit plans summary`
  - **UPDATE:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/context.ts`: export the existing parser so `plans.ts` reuses it without duplicating section parsing
  - **UPDATE:** `extractPlanSummary` in `.bkit/core/engine/commands/workflow/plans.ts`: extract non-`None` `Sensitive-file changes` (treating `None` or absent as empty) and whether `Breaking Changes confirmed` is ticked
  - **UPDATE:** `plansCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: emit `sensitiveChanges` and `sensitiveConfirmed` on `bkit plans summary`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: unit test covering non-`None` single-line/multi-line `Sensitive-file changes`, `None`/absent handling, and `Breaking Changes confirmed` ticked vs unticked state
  - **DONE WHEN:** `bkit plans summary` outputs `sensitiveChanges` when non-`None`, omits or empties it for `None` or absent sections, indicates `sensitiveConfirmed` for `Breaking Changes confirmed`, and `plans.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary extracts non-empty Sensitive-file changes and confirmed state` fails on missing `sensitiveChanges` and `sensitiveConfirmed` output

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Verify owner-approved `PLAN_REVIEW` sensitive-file authorization in engine decision checks
  - **READ:** `docs/security.md`: § Trust boundaries and § Untrusted Content & Prompt Injection owner-only constraints
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: enforce that a `PLAN_REVIEW` decision item carrying listed sensitive-file changes is owner-only (never accepted by `worker` or `manager`)
  - **UPDATE:** `hasOwnerPlanReview` in `.bkit/core/engine/commands/workflow/open-decision.ts`: pair with a helper returning verified owner-approved sensitive-file changes only when `by: owner` recorded `Accept` (not assumed, rejected, or deferred) on a `PLAN_REVIEW` item whose text explicitly lists them
  - **UPDATE:** `applyRecommendations` in `.bkit/core/engine/commands/workflow/decisions.ts`: refuse worker auto-accept on a `PLAN_REVIEW` pause carrying sensitive-file changes, even when `build.plan.ask` is `false` or headless
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: expose the verified owner-approved `PLAN_REVIEW` sensitive-file changes through `decisions answers` / build step checks, returning unauthorized for `by: worker`, `by: manager`, generic reviews omitting the list, or modified/unlisted edits
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: unit tests covering owner `Accept` across resume and rejecting `worker`, `manager`, generic review, and widened/unlisted edits
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `by: owner` `Accept` on a `PLAN_REVIEW` listing the exact changes verifies cleanly across resumes, while `by: worker`, `by: manager`, missing list, or modified/extra file returns unauthorized, and `decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` fails on missing verification or non-owner/generic-review rejection

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Wire Step 4 `PLAN_REVIEW` display and Steps 7, 8, 9, 10, 14 + build prompt forwarding
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (per-file prompt coverage) and § Word ceiling update
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 4 `PLAN_REVIEW` shows `SENSITIVE_CHANGES` when non-empty and unticked, states `Accept` approves those listed edits, and marks it owner-only (`Recommended: none — only you can approve a sensitive-file change`); Steps 7, 8, 9, 10, and 14 (`APPROVED_SENSITIVE`) recognise that owner-answered `PLAN_REVIEW` alongside ticked `Breaking Changes confirmed` and owner `Fix now` entries, including after resume
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: accept an owner-answered `PLAN_REVIEW` `Accept` whose question text explicitly lists the matching `Sensitive-file changes`, while refusing widened/unlisted edits and non-owner/generic reviews
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: apply the same owner-answered `PLAN_REVIEW` acceptance and refusal bounds while keeping checkbox and `Fix now` routes intact
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: apply the same owner-answered `PLAN_REVIEW` acceptance and refusal bounds while keeping checkbox and `Fix now` routes intact
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: recognise owner-answered `PLAN_REVIEW` sensitive-file approval (and reject non-owner/generic/widened claims) during group and holistic verification
  - **UPDATE:** `.bkit/instructions.md`: keep shared sensitive-file clauses in sync with the updated prompts via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: static checks asserting Step 4 `PLAN_REVIEW` display, Step 7/8/9/10/14 forwarding, and build prompt rules preserving checkbox and `Fix now` routes
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit-build.md`, `.bkit/instructions.md`, and the four build prompts pass `sensitive-files.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `bkit:lint:prose`, and `bkit:text:ceiling check` (requesting owner approval if word ceilings increase)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build PLAN_REVIEW carries listed sensitive-file changes to steps 7, 9, 10 and 14 on owner Accept only` fails on missing Step 4/7/9/10/14 and prompt rules

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Integration test, mirrors, dist, and docs sync
  - **READ:** `docs/architecture.md`: § Package boundaries and § File placement
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: exercise the 4-step verification scenario from the 22 December comment — unticked plan listing `.github/workflows/ci.yml` approved by `owner` at `PLAN_REVIEW` carries across Steps 7, 9, and 14 including resume, while rejecting widened/unlisted edits, `worker`/`manager` answers, and generic reviews, and preserving ticked-checkbox and `Fix now` routes
  - **UPDATE:** `docs/testing.md`: document the expanded `PLAN_REVIEW` sensitive-file forwarding unit and integration coverage in § Counter derivation test coverage
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document Step 4 `PLAN_REVIEW` sensitive-file display (owner-only when non-empty and unticked) and forwarding into Steps 7, 8, 9, 10, and 14
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `workflows.integration.test.ts` passes, `dist/` and rendered host mirrors/snapshots are refreshed via `pnpm build && pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist` and `node dist/cli.js check` exit 0 with 0 writes, and existing ticked-checkbox and `Fix now` tests stay green
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` fails on Step 4 to Step 7/9/14 approval loss or missing negative-case rejection

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Unticked `Sensitive-file changes` leak into group briefs via `briefText` and bypass `PLAN_REVIEW` owner verification in Steps 7, 8, and 9
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2866` · **Round:** 1
  - **DONE WHEN:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts` checks `Breaking Changes confirmed` (sharing the checkbox check with `.bkit/core/engine/commands/workflow/plans.ts`) and emits `### Sensitive-file changes` into code and test briefs only when `- [x] **Breaking Changes confirmed**` is ticked (omitting unconfirmed entries so Step 7, 8, and 9 subagents cannot mistake an unticked plan list for owner approval on a generic, `worker`, or `manager` `PLAN_REVIEW`), and `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (plus `.bkit/instructions.md`, host mirrors, and `dist/`) state that the plan's `Sensitive-file changes` line authorizes an edit only when `Breaking Changes confirmed` is ticked (otherwise requiring `bkit decisions answers` owner `PLAN_REVIEW` `Accept` with `approvedSensitive` or owner `Fix now`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `brief omits Sensitive-file changes when Breaking Changes confirmed is unticked` fails on `briefText` unconditionally emitting unconfirmed `### Sensitive-file changes` entries into briefs when `- [ ] **Breaking Changes confirmed**` is unticked
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build execution prompts require confirmed Sensitive-file changes or owner decision approval` fails on `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, and `bkit-build-plan-gaps-remediate.md` treating an unticked plan's `Sensitive-file changes` line as authorization without `Breaking Changes confirmed`

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** `planReviewSensitiveChanges` misses bold-before-colon and prose-preceded lists, truncates loose multi-item lists, and falsely extracts backticked prose on generic `PLAN_REVIEW` pauses
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1233` · **Round:** 1
  - **DONE WHEN:** `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` (with compiled `dist/` rebuilt) matches `**Sensitive-file changes**:` alongside `**Sensitive-file changes:**` and `Sensitive-file changes:` only outside inline code spans (ignoring prose/backtick mentions before a real label so generic reviews return `null` and prose-preceded sensitive lists are extracted), preserves multi-item bullet lists across blank lines until a closing note or non-list terminator, and strips inline `. Accept approves ...` / `. `Accept` approves ...` / `. Accept the plan...` closing notes matching `bkit-build.md:248`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes` fails on `planReviewSensitiveChanges` returning `null` for `**Sensitive-file changes**:` and prose-preceded lists, returning non-null on backticked generic prose, truncating loose bullet lists at blank lines, and retaining `. Accept approves them.`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions` fails on `whoMayAnswer` returning `manager` and `applyRecommendations` leaving `hardBlockers` empty for `**Sensitive-file changes**:`, and returning owner-only / non-null `approvedSensitive` on a generic backticked mention

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `sensitiveFileChanges` and `extractSensitiveChanges` silently drop or truncate `Sensitive-file changes` on real plan shapes (`## Breaking Changes`, intro plus bullets, loose lists, subsections, and bold/case variants)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2612` · **Round:** 1
  - **DONE WHEN:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/context.ts` and `extractSensitiveChanges` in `.bkit/core/engine/commands/workflow/plans.ts` (with compiled `dist/` rebuilt) match `Breaking Changes` headings consistently with `isBreakingChangesConfirmed` (`/^breaking changes\b/i`), match `Sensitive-file changes:` case-insensitively with optional bold before or after the colon while skipping HTML comments and fenced code blocks, retain bullet lists following an inline intro sentence or blank lines (still stopping before `Human Confirmation`, horizontal rules, checkbox lines, and unrelated sibling bullets on a bulleted label as `context.test.ts` asserts), and collect all `**Sensitive-file changes:**` entries before `Human Confirmation`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels` fails on `extractPlanSummary` dropping file bullets after an inline intro, dropping the second bullet of a loose list, dropping subsection blocks before `Human Confirmation`, and returning `""` for `## Breaking Changes` and `**Sensitive-file changes**:`

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Resuming an uncounted `PLAN_REVIEW` pause (`openDecision.questions === 0`) rewrites `build-decision-{RUN}-{DECISION}.md` with unset `SENSITIVE_CHANGES`, erasing the sensitive-file list and `Recommended: none`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:62` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` **Open decision** (plus `.bkit/instructions.md` and rendered host mirrors, staying within word ceilings) re-runs `bkit plans summary` when `from = plan` and `questions = 0` to restore `CHECK_FIRST`, `SENSITIVE_CHANGES`, and `SENSITIVE_CONFIRMED` before rewriting `build-decision-{RUN}-{DECISION}.md` with Decision Pause step 2's question form
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW` fails on `.bkit/core/workflows/bkit-build.md` **Open decision** lacking a `from = plan` `plans summary` restoration of `SENSITIVE_CHANGES` and `SENSITIVE_CONFIRMED` before the `questions = 0` rewrite

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Unconfirmed `Sensitive-file changes` in an unticked plan still authorize Steps 7 and 9 sensitive-file edits without owner approval
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2866` · **Round:** 1
  - **DONE WHEN:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts` withholds non-`None` `Sensitive-file changes` from `build-brief-*.md` whenever `Breaking Changes confirmed` is unticked (matching Step 14's checkbox gate), and `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (plus `.bkit/instructions.md`, `dist/`, and rendered mirrors) require an owner-confirmed plan entry (`Breaking Changes confirmed` ticked) rather than any raw `Sensitive-file changes` line before skipping `bkit decisions answers` verification of `approvedSensitive` or owner `Fix now`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked` fails on `briefText` copying `.github/workflows/ci.yml` into `### Sensitive-file changes` of a brief for a plan whose `Breaking Changes confirmed` checkbox is unticked
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build prompts require owner confirmation before trusting the plan Sensitive-file changes line` fails on `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, and `bkit-build-plan-gaps-remediate.md` treating an unticked plan's `Sensitive-file changes` line as authorized without checking `Breaking Changes confirmed` or `approvedSensitive`

<!-- bkit:task 9 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Untrusted `[check this first]` or narrative prose in `PLAN_REVIEW` forges verified `approvedSensitive` and shadows real sensitive-file lists
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1233` · **Round:** 1
  - **DONE WHEN:** `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` matches `Sensitive-file changes:` only as a standalone line label or immediately after the `**Q1 — Plan review:**` heading (never mid-sentence inside `{CHECK_FIRST}` or narrative prose, nor letting an earlier prose `None.` shadow a later standalone list), strips `. Accept approves` / `. Accept the plan` inline closers as well as `. Choosing Accept`, and `approvedPlanReviewSensitiveChanges` cross-checks against the referenced plan file's `Breaking Changes & Naming Review` `Sensitive-file changes` (returning `null` when the plan declares `None` or omits the listed changes)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions` fails on returning a non-null `approvedSensitive` extracted from `{CHECK_FIRST}` prose when the plan declares `Sensitive-file changes: None` and on returning `null` when an earlier prose line ends with `Sensitive-file changes: None.` before the real list

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Engine decision authority checks ignore the plan file's unticked `Sensitive-file changes`, letting `worker` or `manager` accept a generic or relabelled `PLAN_REVIEW`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1317` · **Round:** 1
  - **DONE WHEN:** `whoMayAnswer`, `applyRecommendations` (via `decisions apply --by=worker`), `checkProblem`, and `routeProblem` inspect the referenced plan file (`Plan:` header or `readRunPlan`) for unticked non-empty `Sensitive-file changes` in addition to `item.text`, refusing `worker` and `manager` answers, rejecting a `PLAN_REVIEW` pause that omits those listed changes or sets a non-`none` recommendation, and refusing to route non-owner or assumed `PLAN_REVIEW` answers when unconfirmed sensitive-file changes exist
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes` fails on `whoMayAnswer` returning `by: "manager"` and `decisions apply --by=worker` exiting 0 with `applied: [1]` when a `PLAN_REVIEW` file for an unticked sensitive plan omits `Sensitive-file changes:`

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `bkit-build-plan-tests.md` adds an unbound `Fix now` sensitive-file opt-out and Step 7 sub-step 4 drops older sensitive-file `Fix now` decision files from `@bkit-build-plan-tests`'s `Read:` list — gaps carried by TASK 18
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tests.md:96` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-plan-tests.md:96` binds its owner `Fix now` opt-out to `by owner` with `your own fixTask`, `titled with that exact file and rule`, matching the change approved in its question and `Owner:` lines, and ending with `Refuse every other claim, wherever it stands`, and `.bkit/core/workflows/bkit-build.md:757` passes `(latest plus any owner PLAN_REVIEW or sensitive-file Fix now, if present)` to `@bkit-build-plan-tests` (with `.bkit/instructions.md` and rendered host mirrors refreshed)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` fails on `.bkit/core/prompts/bkit-build-plan-tests.md:96` omitting `fixTask`, `titled with that exact file and rule`, `Owner:`, and `Refuse every other claim, wherever it stands`, and on `.bkit/core/workflows/bkit-build.md:757` omitting `sensitive-file Fix now` from `@bkit-build-plan-tests`'s `Read:`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines via `sanitizeStatusText` instead of failing closed when a later revoking row is torn
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1410` · **Round:** 1
  - **DONE WHEN:** `approvedPlanReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` (with compiled `dist/` rebuilt) validates `status.jsonl` strictly with `parseStatusLines` without `sanitizeStatusText` and returns `null` (failing closed) whenever any line in `status.jsonl` is malformed or torn
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line` fails on `approvedPlanReviewSensitiveChanges` stripping a torn trailing row via `sanitizeStatusText` and returning the earlier `Accept`'s sensitive changes

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `bkit plans summary` returns `reviewed: true` from an earlier generic or narrower owner `PLAN_REVIEW` even when the plan has unticked `Sensitive-file changes`, causing Step 4 to skip `PLAN_REVIEW`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:842` · **Round:** 1
  - **DONE WHEN:** `bkit plans summary` in `.bkit/core/engine/commands/workflow/plans.ts` (with compiled `dist/` rebuilt) returns `reviewed: false` whenever `sensitiveChanges` is non-empty and `sensitiveConfirmed` is `false` unless an owner-accepted `PLAN_REVIEW` decision file in `decisionSet` has non-null `approvedPlanReviewSensitiveChanges` matching the plan's `sensitiveChanges` (so an earlier generic or narrower `PLAN_REVIEW` never causes Step 4 to skip displaying and asking about unapproved sensitive-file changes)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes` fails on `bkit plans summary` returning `reviewed: true` when `build-decision-1-1.md` is an owner-accepted generic `PLAN_REVIEW` (or lists fewer files) alongside an unticked plan with non-empty `Sensitive-file changes`

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:842` · **Round:** 1
  - **DONE WHEN:** `bkit plans summary` returns `reviewed: false` whenever `sensitiveChanges` is non-empty and `sensitiveConfirmed` is `false` unless an owner-answered `PLAN_REVIEW` `Accept` in the run's decision files has `approvedPlanReviewSensitiveChanges` covering the plan's current `sensitiveChanges`, so Step 4 always opens an owner-only `PLAN_REVIEW` pause for uncovered or widened sensitive-file changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW` fails on `reviewed` returning `true` when `logDir` holds only an earlier generic or narrower owner-accepted `PLAN_REVIEW`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2614` · **Round:** 1
  - **DONE WHEN:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/context.ts` aligns with `isBreakingChangesConfirmed` in `plans.ts` by matching `/^breaking changes\b/i` headings, matching `**Sensitive-file changes:**` case-insensitively, ignoring HTML comments, and preserving continuation bullet items when the label line itself opens a bullet (`- ` / `* `) while still stopping before unrelated section bullets and checkboxes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants` fails on returning empty `sensitiveChanges` for `## Breaking Changes` and `**Sensitive-File Changes:**` and dropping the second item in an inline bullet list

<!-- bkit:task 16 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Planned tests the build took over

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Take over `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` from TASK 4
  - **DEPENDS ON:** 14
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` fails until TASK 14's code exists: build-plan-tasks in group 3 changed the recorded planned test from TASK 4 at blob cfae7df1c953393ef2e8bcee35606879d5d3e99b

<!-- bkit:task 17 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Takeover fix for TASK 12 planned test

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Take over `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` from TASK 12
  - **DEPENDS ON:** 12
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` checks Step 7 sub-step 4's `Read:` line (instead of asserting `@bkit-build-plan-tests` is invoked only once, since Step 9 sub-step 2.1 also invokes it) and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` fails on asserting `invokeReadLines(build, "bkit-build-plan-tests")` has length 1 when `bkit-build.md` invokes `@bkit-build-plan-tests` in both Step 7 sub-step 4 and Step 9 sub-step 2.1

<!-- bkit:task 18 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** Trailing-period stripping in `PLAN_REVIEW_CLOSING_NOTE`, asymmetric set checks between `checkProblem` and `approvedPlanReviewSensitiveChanges`, and single-block truncation in `planReviewSensitiveChanges` break valid `PLAN_REVIEW` approvals and silently drop `approvedSensitive` in Steps 7, 9, and 14
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:624` · **Round:** 2
  - **DONE WHEN:** `normalizeSensitiveLines` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` normalises trailing sentence periods so stripping inline closing notes (`. Choosing Accept…`, `. Accept approves…`, `. Accept the plan…`) never causes a period mismatch against complete-sentence plan entries; `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` collects all standalone `Sensitive-file changes:` blocks in Q1's stem (matching multi-block plans) and stops cleanly before trailing non-list closing prose after a bullet list; and `checkProblem` checks both `planLines ⊆ listedLines` and `listedLines ⊆ planLines` symmetrically with `approvedPlanReviewSensitiveChanges` (with compiled `dist/` rebuilt) so `decisions check` never passes a `PLAN_REVIEW` whose `approvedSensitive` later resolves to `null` in `decisions answers` and `plans summary`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels` fails on `checkProblem` rejecting and `approvedPlanReviewSensitiveChanges` returning `null` for a period-terminated plan entry paired with `. Choosing Accept approves them.`, on `checkProblem` passing (`null`) while `approvedPlanReviewSensitiveChanges` returns `null` when a non-hardcoded closing line or extra unlisted line follows the list, and on `planReviewSensitiveChanges` dropping the second standalone `Sensitive-file changes:` block in Q1's stem

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** `sensitiveFileChanges`, `extractSensitiveChanges`, and `stripFencesAndComments` in `plan-blocks.ts` silently drop unticked `Sensitive-file changes` on checklist bullets, nested or inline code fences, inline-code HTML comment spans, and loose numbered lists, and leak `None.` across multi-block sections
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:807` · **Round:** 2
  - **DONE WHEN:** `stripFencesAndComments` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` reuses `nextFence` (`plan-blocks.ts:344`) for CommonMark fence matching and ignores HTML comment delimiters inside inline backtick code spans; `sensitiveFileChanges` stops only at confirmation checkboxes (such as `Breaking Changes confirmed`, `Acceptance Scenario confirmed`, `Open Questions & Assumptions confirmed`) rather than every markdown task-list bullet (`- [ ]` / `- [x]`) and preserves loose ordered list items (`1. …` / `2. …`) across blank lines; and `extractSensitiveChanges` filters out `None.`-only blocks before joining multi-block sections so `None.` never leaks into required lines or turns multiple `None.` blocks non-empty (with compiled `dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None` fails on `extractPlanSummary` returning `""` for `- [ ]` / `- [x] confirmed —` sensitive-file checklist items, after a 4-backtick fence wrapping 3-backtick code, or after an unclosed HTML comment delimiter inside an inline backtick code span earlier in the plan, on deleting an inline-code `bkit:end` HTML comment inside a sensitive-file bullet, on dropping item `2.` of a loose numbered list, and on retaining `None.` across multi-block `Sensitive-file changes:` entries

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `readReferencedPlanText` and `bkit plans summary` read `Plan:` from the wrong checkout on relative worktree paths and fail open in `planUntickedSensitiveChanges` when `Plan:` points to an unreadable path
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1360` · **Round:** 2
  - **DONE WHEN:** `readReferencedPlanText` in `.bkit/core/engine/commands/workflow/open-decision.ts` resolves relative `Plan:` and `workflow-started.plan` paths against the checkout root prefix of relative worktree paths containing `/docs/plans/` (not only absolute `rel` / `statusRel`), and when `header.Plan` is unreadable falls back to `workflow-started.plan` / `runPlanPath` / flat `plan.md` for `planUntickedSensitiveChanges` (so a typoed or stale `Plan:` header never fails open in `checkProblem`, `whoMayAnswer`, `decisions apply --by=worker`, or `routeProblem`, while `approvedPlanReviewSensitiveChanges` still refuses an unreadable `header.Plan`); and `plansCommand` `summary` in `.bkit/core/engine/commands/workflow/plans.ts` anchors its `read` helper to `checkoutOf(statusAbs, ctx.cwd)` (matching `decisions.ts` `readAtCheckout`, with compiled `dist/` rebuilt) so invoking `plans summary` from another `cwd` against a linked worktree verifies the worktree's own plan
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd` fails on `bkit plans summary` returning `reviewed: false` when invoked from the main checkout with relative `--plan=.worktrees/...` and `--status=.worktrees/...` pointing to an owner-approved worktree `PLAN_REVIEW`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative` fails on `planUntickedSensitiveChanges` returning `null` and `whoMayAnswer` returning `by: "manager"` when `Plan:` points to a missing path while `workflow-started.plan` / `runPlanPath` holds unticked sensitive-file changes, and on returning `null` for a relative worktree decision path

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** Restarted build runs (`RUN >= 2`) lose Run 1 owner `PLAN_REVIEW` sensitive-file approval in Steps 7, 9, and 14 because `bkit-build.md` globs only `build-decision-{RUN}-*.md` while `plans summary` skips Step 4 using prior runs
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:758` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Step 7 sub-step 4 (`@bkit-build-plan-tests`), Step 7 sub-step 7 (`@bkit-build-plan-tasks`), Step 9 sub-step 3 (`@bkit-build-plan-gaps-remediate`), and Step 14 sub-step 3 (`APPROVED_SENSITIVE`) include any prior-run owner `PLAN_REVIEW` (or sensitive-file `Fix now`) decision file across `build-decision-*.md` (or `*-decision-*.md`, matching `plans summary` and Steps 8/10) rather than restricting them to `build-decision-{RUN}-*.md`, with `.bkit/instructions.md`, render snapshots, host mirrors, and `workflow-shape.test.ts:242` kept in sync and within word ceilings
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses` fails on `bkit-build.md` Steps 7, 9, and 14 restricting owner `PLAN_REVIEW` decision lookup to `build-decision-{RUN}-*.md` so Run 2+ drops Run 1's owner `PLAN_REVIEW` approval after Step 4 skips `PLAN_REVIEW`

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** Fenced code examples and inline-code comment tokens in earlier plan sections spoof `Breaking Changes confirmed` or erase `Sensitive-file changes`, bypassing owner-only `PLAN_REVIEW`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:807` · **Round:** 2
  - **DONE WHEN:** `stripFencesAndComments` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` (rebuilt into `dist/commands/workflow/plan-blocks.js`) tracks CommonMark fence character, minimum closing length, no-info-string closers, and rejects backticks in backtick-fence info strings (matching `plans.ts` `parseMarkdownLines`), and skips inline code spans before scanning for HTML comment openers and closers so earlier fenced examples cannot spoof `isBreakingChangesConfirmed` (`true`) and earlier inline code spans cannot silence `breakingChangesLines` / `extractSensitiveChanges`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens` fails on `isBreakingChangesConfirmed` returning `true` for a nested fenced example containing a ticked confirmation line and on `extractSensitiveChanges` returning empty string after an earlier inline-code comment opener or line-leading triple-backtick code span

<!-- bkit:task 23 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Challenge round 2 findings

<!-- bkit:task 24 start -->

- [x] **TASK 24:** Mistyped, missing, or out-of-checkout `Plan:` headers fail open across all `PLAN_REVIEW` owner-only engine checks and allow reading plan files outside the checkout — gaps carried by TASK 28
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1359` · **Round:** 2
  - **DONE WHEN:** `readReferencedPlanText` in `.bkit/core/engine/commands/workflow/open-decision.ts` and the checkout readers in `.bkit/core/engine/commands/workflow/decisions.ts` (`readAtCheckout`, `whoMayAnswerParts`, `--by=manager`) enforce canonical checkout containment (rejecting parent-directory traversal, external absolute paths, and symlink escapes per `docs/security.md` § Input validation), check `runPlanPath` alongside `header.Plan` so a mistyped or redirected `Plan:` header never hides the run's unticked `Sensitive-file changes`, make `checkProblem` reject a `PLAN_REVIEW` pause whose `Plan:` header is unreadable, escapes the checkout, or disagrees with `runPlanPath`, and make `approvedPlanReviewSensitiveChanges` fail closed (returning `null`) whenever no readable in-checkout plan file verifies the listed changes (rebuilding `dist/` and updating any plan-less test fixture such as `decisions.test.ts` via takeover if needed)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references` fails on `checkProblem` returning `null` and `whoMayAnswer` returning `manager` for a generic `PLAN_REVIEW` with a mistyped or escaping `Plan:` header beside an unticked sensitive plan at `runPlanPath`, and on `approvedPlanReviewSensitiveChanges` returning non-null when `Plan:` is omitted and no plan file exists
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses` fails on `decisions check` exiting 0 and `decisions apply --by=worker` applying `Q1` when a generic `PLAN_REVIEW` carries a mistyped or escaping `Plan:` header alongside an unticked sensitive plan

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** `bkit-build.md:249` and `checkProblem` (`open-decision.ts:621`) omit the standalone-line constraint for `Sensitive-file changes:` in `PLAN_REVIEW`, causing unactionable exit-6 retries when `{CHECK_FIRST}` or narrative precedes the label on Q1's first line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:249` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Decision Pause `PLAN_REVIEW` (plus `.bkit/instructions.md`, render snapshots, and host mirrors, staying within word ceilings) instructs placing `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, and `checkProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts` (with compiled `dist/` rebuilt) tells the orchestrator to start `Sensitive-file changes:` on its own line when `planReviewSensitiveChanges(q1.text)` returns `null`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build PLAN_REVIEW instructs placing Sensitive-file changes on its own line` fails on `.bkit/core/workflows/bkit-build.md:249` omitting the own-line placement instruction for `Sensitive-file changes: {SENSITIVE_CHANGES}`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative` fails on `checkProblem` returning an error without telling the orchestrator to start `Sensitive-file changes:` on its own line when narrative prose precedes it on Q1's first line

<!-- bkit:task 25 end -->
<!-- bkit:task 26 start -->

- [x] **TASK 26:** `bkit plans summary` invoked from a parent checkout with relative worktree paths validates `Plan:` against `cwd` instead of the target worktree checkout, letting a stale main-checkout plan override `reviewed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:805` · **Round:** 2
  - **DONE WHEN:** `plansCommand` `summary` in `.bkit/core/engine/commands/workflow/plans.ts` anchors decision and plan reads to the target checkout root (`checkoutOf(statusAbs, ctx.cwd)`) using absolute or target-checkout-relative paths and validates `approvedPlanReviewSensitiveChanges` against the target checkout's `--plan` rather than `ctx.cwd`, and `resolvePlan` in `.bkit/core/engine/commands/workflow/open-decision.ts` derives the checkout prefix from relative `docs/plans/` paths as well as absolute ones (with `dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves Plan headers against the target worktree checkout rather than cwd` fails on `bkit plans summary` reading a stale plan in `cwd` instead of the worktree's `--plan` when invoked with relative `.worktrees/...` `--plan` and `--status` paths, returning `reviewed: true` for an invalid worktree `PLAN_REVIEW` and `reviewed: false` for a valid one

<!-- bkit:task 26 end -->
<!-- bkit:task 27 start -->

- [x] **TASK 27:** `sensitiveFileChanges` silently drops numbered lists and Markdown tables after an intro line and blank line, omitting listed sensitive files from `PLAN_REVIEW` display and `checkProblem` validation
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:912` · **Round:** 2
  - **DONE WHEN:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` retains numbered list items (`1. ...`) and Markdown table rows (`| ... |`) following an intro line or blank line (still stopping before headings, horizontal rules, checkboxes, and unrelated sibling bullets on a bulleted label) and `SENSITIVE_LABEL_PREFIX` strips leading indentation before the label so `extractSensitiveChanges`, `plans summary`, and `checkProblem` never drop real sensitive-file entries (with `dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels` fails on `extractSensitiveChanges` dropping a Markdown table following an intro line plus blank line, dropping the second item of a loose numbered list, and retaining the label prefix on an indented bulleted label

<!-- bkit:task 27 end -->
<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Planned tests the build took over

<!-- bkit:task 28 start -->

- [x] **TASK 28:** Take over `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` from TASK 2
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits` fails until the change that contradicts it exists: build-plan-gaps-remediate in group 8 changed the recorded planned test from TASK 2 at blob bcc2274f3041521465d35c564e4312d4575760a7

<!-- bkit:task 28 end -->

<!-- bkit:group 9 end -->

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
- [ ] **Dist & mirrors:** `pnpm bkit:check:dist` and `node dist/cli.js check` exit 0 with 0 writes.
- [ ] **Run affected tests:** `pnpm bkit:test:file` on `.bkit/core/engine/commands/workflow/plans.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, and `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` passes.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `/bkit-build` on an unticked plan listing a `.github/workflows/ci.yml` edit under `Sensitive-file changes`, confirm Step 4 `PLAN_REVIEW` shows the file and change as owner-only, choose `Accept`, and confirm no second approval is asked across tasks, verification fixes, and Step 14 (including after resume).
