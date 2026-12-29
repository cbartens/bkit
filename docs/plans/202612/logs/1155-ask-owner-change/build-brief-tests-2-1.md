# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Ask the owner before changing CI and other sensitive project files Implementation Plan

## Why and what

### Context

[#1155](https://github.com/cbartens/bkit/issues/1155): the initial `Sensitive files` rule and plan/build/debug prompts (Tasks 1–32 of run 1) landed on local `dev` as squash commit `417a847b4` on 15 December 2026. On 22 December 2026, `#1155` was reopened for v6.5 because approval still gets lost between plan review and build: after [#909](https://github.com/cbartens/bkit/issues/909) made the recorded owner `decision-answer` row the evidence of plan review, `Breaking Changes confirmed` checkboxes stay unticked, Step 4 `PLAN_REVIEW` can record an owner `Accept` without displaying `Sensitive-file changes`, and Steps 7, 8, 9, 10, and 14 still look only for a ticked `Breaking Changes confirmed` checkbox or a separate owner `Fix now` answer. This revision incorporates the three issue comments newer than the 15 December plan (landed note, 22 December reopen, and 27 December build-ready `change` spec).

**Related Issues:**

- #1155 — Ask the owner before changing CI and other sensitive project files — https://github.com/cbartens/bkit/issues/1155
- #909 — Build ignores the plan's unticked human-confirmation boxes — https://github.com/cbartens/bkit/issues/909
- #1335 — Plan review ignores the `ask: false` setting — https://github.com/cbartens/bkit/issues/1335
- #1358 — Record owner answers with the user's permission — https://github.com/cbartens/bkit/issues/1358

---

### Narrative

When a landed plan explicitly lists `Sensitive-file changes` under `## Breaking Changes & Naming Review` and its `Breaking Changes confirmed` checkbox is left unticked, `/bkit-build` Step 4 `PLAN_REVIEW` shows those exact file-and-change entries and states that choosing `Accept` approves them. Once the owner records `Accept` (`by: owner`) on that `PLAN_REVIEW` decision file, Steps 7 (tasks/tests), 8 (group verify), 9 (gap remediation), 10 (holistic verify/remediation), and 14 (test-failure fix) recognise that approval — including across resumes — without asking for the same edit a second time. A new file, a changed edit, an assumed acceptance (`by: worker`), a manager answer (`by: manager`), or a generic `PLAN_REVIEW` that did not show the listed changes never authorises a sensitive-file edit. Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes keep working unchanged.

### Success Criteria

- `bkit plans summary` surfaces non-`None` `Sensitive-file changes` (and whether `Breaking Changes confirmed` is ticked) so Step 4 `PLAN_REVIEW` displays the exact files and changes and states that `Accept` approves those listed edits.
- When `Sensitive-file changes` is non-empty and unticked, Step 4 `PLAN_REVIEW` requires an owner answer (`by: owner`, never `by: worker` or `by: manager`), even if `build.plan.ask` is `false`.
- Steps 7, 8, 9, 10, and 14 (and the corresponding build subagent prompts) recognise an owner-answered `Accept` on a `PLAN_REVIEW` decision file that explicitly listed those changes as equivalent to a ticked `Breaking Changes confirmed` box, including after resume.
- Any sensitive file not listed in that owner-approved `PLAN_REVIEW` (or with a widened/changed edit), or any `PLAN_REVIEW` answered by `worker`/`manager` or omitting the listed changes, is refused and requires explicit owner approval.
- Existing ticked `Breaking Changes confirmed` checkboxes and per-change owner `Fix now` routes continue to pass unchanged.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any new path allow-list setting, diff scanner, or publication-time re-check | `Exempt`: settled by owner decision on 10 December 2026 (`1155-sensitive-files-simple-plan-rule`) | none |
| Changes to `/bkit-debug` standalone sensitive-file asks | `Exempt`: already shipped in run 1 (`417a847b4`) | none |

### Sensitive-file changes

**Sensitive-file changes:** None.

## Where it fits

- Group 1: Carry `PLAN_REVIEW` sensitive-file approval through build — done
  - TASK 1: Expose `Sensitive-file changes` and confirmation status from `bkit plans summary` — done
  - TASK 2: Verify owner-approved `PLAN_REVIEW` sensitive-file authorization in engine decision checks — done
  - TASK 3: Wire Step 4 `PLAN_REVIEW` display and Steps 7, 8, 9, 10, 14 + build prompt forwarding — done
  - TASK 4: Integration test, mirrors, dist, and docs sync — done
- Group 2: Challenge round 1 findings — this group
  - TASK 5: Unticked `Sensitive-file changes` leak into group briefs via `briefText` and bypass `PLAN_REVIEW` owner verification in Steps 7, 8, and 9 — open
  - TASK 6: `planReviewSensitiveChanges` misses bold-before-colon and prose-preceded lists, truncates loose multi-item lists, and falsely extracts backticked prose on generic `PLAN_REVIEW` pauses — open
  - TASK 7: `sensitiveFileChanges` and `extractSensitiveChanges` silently drop or truncate `Sensitive-file changes` on real plan shapes (`## Breaking Changes`, intro plus bullets, loose lists, subsections, and bold/case variants) — open
  - TASK 8: Resuming an uncounted `PLAN_REVIEW` pause (`openDecision.questions === 0`) rewrites `build-decision-{RUN}-{DECISION}.md` with unset `SENSITIVE_CHANGES`, erasing the sensitive-file list and `Recommended: none` — open
  - TASK 9: Unconfirmed `Sensitive-file changes` in an unticked plan still authorize Steps 7 and 9 sensitive-file edits without owner approval — open
- Group 3: Challenge round 1 findings — next
  - TASK 10: Untrusted `[check this first]` or narrative prose in `PLAN_REVIEW` forges verified `approvedSensitive` and shadows real sensitive-file lists — open
  - TASK 11: Engine decision authority checks ignore the plan file's unticked `Sensitive-file changes`, letting `worker` or `manager` accept a generic or relabelled `PLAN_REVIEW` — open
  - TASK 12: `bkit-build-plan-tests.md` adds an unbound `Fix now` sensitive-file opt-out and Step 7 sub-step 4 drops older sensitive-file `Fix now` decision files from `@bkit-build-plan-tests`'s `Read:` list — open
  - TASK 13: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines via `sanitizeStatusText` instead of failing closed when a later revoking row is torn — open
  - TASK 14: `bkit plans summary` returns `reviewed: true` from an earlier generic or narrower owner `PLAN_REVIEW` even when the plan has unticked `Sensitive-file changes`, causing Step 4 to skip `PLAN_REVIEW` — open
- Group 4: Challenge round 1 findings — later
  - TASK 15: `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes` — open
  - TASK 16: Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Unticked `Sensitive-file changes` leak into group briefs via `briefText` and bypass `PLAN_REVIEW` owner verification in Steps 7, 8, and 9
  **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2866` · **Round:** 1
  - **DONE WHEN:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts` checks `Breaking Changes confirmed` (sharing the checkbox check with `.bkit/core/engine/commands/workflow/plans.ts`) and emits `### Sensitive-file changes` into code and test briefs only when `- [x] **Breaking Changes confirmed**` is ticked (omitting unconfirmed entries so Step 7, 8, and 9 subagents cannot mistake an unticked plan list for owner approval on a generic, `worker`, or `manager` `PLAN_REVIEW`), and `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (plus `.bkit/instructions.md`, host mirrors, and `dist/`) state that the plan's `Sensitive-file changes` line authorizes an edit only when `Breaking Changes confirmed` is ticked (otherwise requiring `bkit decisions answers` owner `PLAN_REVIEW` `Accept` with `approvedSensitive` or owner `Fix now`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `brief omits Sensitive-file changes when Breaking Changes confirmed is unticked` fails on `briefText` unconditionally emitting unconfirmed `### Sensitive-file changes` entries into briefs when `- [ ] **Breaking Changes confirmed**` is unticked
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build execution prompts require confirmed Sensitive-file changes or owner decision approval` fails on `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, and `bkit-build-plan-gaps-remediate.md` treating an unticked plan's `Sensitive-file changes` line as authorization without `Breaking Changes confirmed`
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `planReviewSensitiveChanges` misses bold-before-colon and prose-preceded lists, truncates loose multi-item lists, and falsely extracts backticked prose on generic `PLAN_REVIEW` pauses
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1233` · **Round:** 1
  - **DONE WHEN:** `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` (with compiled `dist/` rebuilt) matches `**Sensitive-file changes**:` alongside `**Sensitive-file changes:**` and `Sensitive-file changes:` only outside inline code spans (ignoring prose/backtick mentions before a real label so generic reviews return `null` and prose-preceded sensitive lists are extracted), preserves multi-item bullet lists across blank lines until a closing note or non-list terminator, and strips inline `. Accept approves ...` / `. `Accept` approves ...` / `. Accept the plan...` closing notes matching `bkit-build.md:248`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes` fails on `planReviewSensitiveChanges` returning `null` for `**Sensitive-file changes**:` and prose-preceded lists, returning non-null on backticked generic prose, truncating loose bullet lists at blank lines, and retaining `. Accept approves them.`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions` fails on `whoMayAnswer` returning `manager` and `applyRecommendations` leaving `hardBlockers` empty for `**Sensitive-file changes**:`, and returning owner-only / non-null `approvedSensitive` on a generic backticked mention
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `sensitiveFileChanges` and `extractSensitiveChanges` silently drop or truncate `Sensitive-file changes` on real plan shapes (`## Breaking Changes`, intro plus bullets, loose lists, subsections, and bold/case variants)
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2612` · **Round:** 1
  - **DONE WHEN:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/context.ts` and `extractSensitiveChanges` in `.bkit/core/engine/commands/workflow/plans.ts` (with compiled `dist/` rebuilt) match `Breaking Changes` headings consistently with `isBreakingChangesConfirmed` (`/^breaking changes\b/i`), match `Sensitive-file changes:` case-insensitively with optional bold before or after the colon while skipping HTML comments and fenced code blocks, retain bullet lists following an inline intro sentence or blank lines (still stopping before `Human Confirmation`, horizontal rules, checkbox lines, and unrelated sibling bullets on a bulleted label as `context.test.ts` asserts), and collect all `**Sensitive-file changes:**` entries before `Human Confirmation`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels` fails on `extractPlanSummary` dropping file bullets after an inline intro, dropping the second bullet of a loose list, dropping subsection blocks before `Human Confirmation`, and returning `""` for `## Breaking Changes` and `**Sensitive-file changes**:`
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Resuming an uncounted `PLAN_REVIEW` pause (`openDecision.questions === 0`) rewrites `build-decision-{RUN}-{DECISION}.md` with unset `SENSITIVE_CHANGES`, erasing the sensitive-file list and `Recommended: none`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:62` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` **Open decision** (plus `.bkit/instructions.md` and rendered host mirrors, staying within word ceilings) re-runs `bkit plans summary` when `from = plan` and `questions = 0` to restore `CHECK_FIRST`, `SENSITIVE_CHANGES`, and `SENSITIVE_CONFIRMED` before rewriting `build-decision-{RUN}-{DECISION}.md` with Decision Pause step 2's question form
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW` fails on `.bkit/core/workflows/bkit-build.md` **Open decision** lacking a `from = plan` `plans summary` restoration of `SENSITIVE_CHANGES` and `SENSITIVE_CONFIRMED` before the `questions = 0` rewrite
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Unconfirmed `Sensitive-file changes` in an unticked plan still authorize Steps 7 and 9 sensitive-file edits without owner approval
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:2866` · **Round:** 1
  - **DONE WHEN:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts` withholds non-`None` `Sensitive-file changes` from `build-brief-*.md` whenever `Breaking Changes confirmed` is unticked (matching Step 14's checkbox gate), and `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (plus `.bkit/instructions.md`, `dist/`, and rendered mirrors) require an owner-confirmed plan entry (`Breaking Changes confirmed` ticked) rather than any raw `Sensitive-file changes` line before skipping `bkit decisions answers` verification of `approvedSensitive` or owner `Fix now`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked` fails on `briefText` copying `.github/workflows/ci.yml` into `### Sensitive-file changes` of a brief for a plan whose `Breaking Changes confirmed` checkbox is unticked
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build prompts require owner confirmation before trusting the plan Sensitive-file changes line` fails on `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, and `bkit-build-plan-gaps-remediate.md` treating an unticked plan's `Sensitive-file changes` line as authorized without checking `Breaking Changes confirmed` or `approvedSensitive`
<!-- bkit:task 9 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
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
