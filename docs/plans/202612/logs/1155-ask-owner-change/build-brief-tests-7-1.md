# Brief: group 7 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 5: Unticked `Sensitive-file changes` leak into group briefs via `briefText` and bypass `PLAN_REVIEW` owner verification in Steps 7, 8, and 9 — done
  - TASK 6: `planReviewSensitiveChanges` misses bold-before-colon and prose-preceded lists, truncates loose multi-item lists, and falsely extracts backticked prose on generic `PLAN_REVIEW` pauses — done
  - TASK 7: `sensitiveFileChanges` and `extractSensitiveChanges` silently drop or truncate `Sensitive-file changes` on real plan shapes (`## Breaking Changes`, intro plus bullets, loose lists, subsections, and bold/case variants) — done
  - TASK 8: Resuming an uncounted `PLAN_REVIEW` pause (`openDecision.questions === 0`) rewrites `build-decision-{RUN}-{DECISION}.md` with unset `SENSITIVE_CHANGES`, erasing the sensitive-file list and `Recommended: none` — done
  - TASK 9: Unconfirmed `Sensitive-file changes` in an unticked plan still authorize Steps 7 and 9 sensitive-file edits without owner approval — done
- Group 3: Challenge round 1 findings — done
  - TASK 10: Untrusted `[check this first]` or narrative prose in `PLAN_REVIEW` forges verified `approvedSensitive` and shadows real sensitive-file lists — done
  - TASK 11: Engine decision authority checks ignore the plan file's unticked `Sensitive-file changes`, letting `worker` or `manager` accept a generic or relabelled `PLAN_REVIEW` — done
  - TASK 12: `bkit-build-plan-tests.md` adds an unbound `Fix now` sensitive-file opt-out and Step 7 sub-step 4 drops older sensitive-file `Fix now` decision files from `@bkit-build-plan-tests`'s `Read:` list — gaps carried by TASK 18 — done
  - TASK 13: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines via `sanitizeStatusText` instead of failing closed when a later revoking row is torn — done
  - TASK 14: `bkit plans summary` returns `reviewed: true` from an earlier generic or narrower owner `PLAN_REVIEW` even when the plan has unticked `Sensitive-file changes`, causing Step 4 to skip `PLAN_REVIEW` — done
- Group 4: Challenge round 1 findings — done
  - TASK 15: `plans summary` reports `reviewed: true` from a prior generic or narrower owner `PLAN_REVIEW`, skipping Step 4 owner approval for unticked `Sensitive-file changes` — done
  - TASK 16: Parser differential between `plans.ts` and `context.ts` silently drops `Sensitive-file changes` on valid heading, casing, HTML-comment, and inline-bullet variants — done
- Group 5: Planned tests the build took over — done
  - TASK 17: Take over `owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits` from TASK 4 — done
- Group 6: Takeover fix for TASK 12 planned test — done
  - TASK 18: Take over `build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions` from TASK 12 — done
- Group 7: Challenge round 2 findings — this group
  - TASK 19: Trailing-period stripping in `PLAN_REVIEW_CLOSING_NOTE`, asymmetric set checks between `checkProblem` and `approvedPlanReviewSensitiveChanges`, and single-block truncation in `planReviewSensitiveChanges` break valid `PLAN_REVIEW` approvals and silently drop `approvedSensitive` in Steps 7, 9, and 14 — open
  - TASK 20: `sensitiveFileChanges`, `extractSensitiveChanges`, and `stripFencesAndComments` in `plan-blocks.ts` silently drop unticked `Sensitive-file changes` on checklist bullets, nested or inline code fences, inline-code HTML comment spans, and loose numbered lists, and leak `None.` across multi-block sections — open
  - TASK 21: `readReferencedPlanText` and `bkit plans summary` read `Plan:` from the wrong checkout on relative worktree paths and fail open in `planUntickedSensitiveChanges` when `Plan:` points to an unreadable path — open
  - TASK 22: Restarted build runs (`RUN >= 2`) lose Run 1 owner `PLAN_REVIEW` sensitive-file approval in Steps 7, 9, and 14 because `bkit-build.md` globs only `build-decision-{RUN}-*.md` while `plans summary` skips Step 4 using prior runs — open
  - TASK 23: Fenced code examples and inline-code comment tokens in earlier plan sections spoof `Breaking Changes confirmed` or erase `Sensitive-file changes`, bypassing owner-only `PLAN_REVIEW` — open
- Group 8: Challenge round 2 findings — next
  - TASK 24: Mistyped, missing, or out-of-checkout `Plan:` headers fail open across all `PLAN_REVIEW` owner-only engine checks and allow reading plan files outside the checkout — open
  - TASK 25: `bkit-build.md:249` and `checkProblem` (`open-decision.ts:621`) omit the standalone-line constraint for `Sensitive-file changes:` in `PLAN_REVIEW`, causing unactionable exit-6 retries when `{CHECK_FIRST}` or narrative precedes the label on Q1's first line — open
  - TASK 26: `bkit plans summary` invoked from a parent checkout with relative worktree paths validates `Plan:` against `cwd` instead of the target worktree checkout, letting a stale main-checkout plan override `reviewed` — open
  - TASK 27: `sensitiveFileChanges` silently drops numbered lists and Markdown tables after an intro line and blank line, omitting listed sensitive files from `PLAN_REVIEW` display and `checkProblem` validation — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->
- [ ] **TASK 19:** Trailing-period stripping in `PLAN_REVIEW_CLOSING_NOTE`, asymmetric set checks between `checkProblem` and `approvedPlanReviewSensitiveChanges`, and single-block truncation in `planReviewSensitiveChanges` break valid `PLAN_REVIEW` approvals and silently drop `approvedSensitive` in Steps 7, 9, and 14
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:624` · **Round:** 2
  - **DONE WHEN:** `normalizeSensitiveLines` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` normalises trailing sentence periods so stripping inline closing notes (`. Choosing Accept…`, `. Accept approves…`, `. Accept the plan…`) never causes a period mismatch against complete-sentence plan entries; `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` collects all standalone `Sensitive-file changes:` blocks in Q1's stem (matching multi-block plans) and stops cleanly before trailing non-list closing prose after a bullet list; and `checkProblem` checks both `planLines ⊆ listedLines` and `listedLines ⊆ planLines` symmetrically with `approvedPlanReviewSensitiveChanges` (with compiled `dist/` rebuilt) so `decisions check` never passes a `PLAN_REVIEW` whose `approvedSensitive` later resolves to `null` in `decisions answers` and `plans summary`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels` fails on `checkProblem` rejecting and `approvedPlanReviewSensitiveChanges` returning `null` for a period-terminated plan entry paired with `. Choosing Accept approves them.`, on `checkProblem` passing (`null`) while `approvedPlanReviewSensitiveChanges` returns `null` when a non-hardcoded closing line or extra unlisted line follows the list, and on `planReviewSensitiveChanges` dropping the second standalone `Sensitive-file changes:` block in Q1's stem
<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->
- [ ] **TASK 20:** `sensitiveFileChanges`, `extractSensitiveChanges`, and `stripFencesAndComments` in `plan-blocks.ts` silently drop unticked `Sensitive-file changes` on checklist bullets, nested or inline code fences, inline-code HTML comment spans, and loose numbered lists, and leak `None.` across multi-block sections
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:807` · **Round:** 2
  - **DONE WHEN:** `stripFencesAndComments` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` reuses `nextFence` (`plan-blocks.ts:344`) for CommonMark fence matching and ignores HTML comment delimiters inside inline backtick code spans; `sensitiveFileChanges` stops only at confirmation checkboxes (such as `Breaking Changes confirmed`, `Acceptance Scenario confirmed`, `Open Questions & Assumptions confirmed`) rather than every markdown task-list bullet (`- [ ]` / `- [x]`) and preserves loose ordered list items (`1. …` / `2. …`) across blank lines; and `extractSensitiveChanges` filters out `None.`-only blocks before joining multi-block sections so `None.` never leaks into required lines or turns multiple `None.` blocks non-empty (with compiled `dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None` fails on `extractPlanSummary` returning `""` for `- [ ]` / `- [x] confirmed —` sensitive-file checklist items, after a 4-backtick fence wrapping 3-backtick code, or after an unclosed HTML comment delimiter inside an inline backtick code span earlier in the plan, on deleting an inline-code `bkit:end` HTML comment inside a sensitive-file bullet, on dropping item `2.` of a loose numbered list, and on retaining `None.` across multi-block `Sensitive-file changes:` entries
<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->
- [ ] **TASK 21:** `readReferencedPlanText` and `bkit plans summary` read `Plan:` from the wrong checkout on relative worktree paths and fail open in `planUntickedSensitiveChanges` when `Plan:` points to an unreadable path
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1360` · **Round:** 2
  - **DONE WHEN:** `readReferencedPlanText` in `.bkit/core/engine/commands/workflow/open-decision.ts` resolves relative `Plan:` and `workflow-started.plan` paths against the checkout root prefix of relative worktree paths containing `/docs/plans/` (not only absolute `rel` / `statusRel`), and when `header.Plan` is unreadable falls back to `workflow-started.plan` / `runPlanPath` / flat `plan.md` for `planUntickedSensitiveChanges` (so a typoed or stale `Plan:` header never fails open in `checkProblem`, `whoMayAnswer`, `decisions apply --by=worker`, or `routeProblem`, while `approvedPlanReviewSensitiveChanges` still refuses an unreadable `header.Plan`); and `plansCommand` `summary` in `.bkit/core/engine/commands/workflow/plans.ts` anchors its `read` helper to `checkoutOf(statusAbs, ctx.cwd)` (matching `decisions.ts` `readAtCheckout`, with compiled `dist/` rebuilt) so invoking `plans summary` from another `cwd` against a linked worktree verifies the worktree's own plan
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd` fails on `bkit plans summary` returning `reviewed: false` when invoked from the main checkout with relative `--plan=.worktrees/...` and `--status=.worktrees/...` pointing to an owner-approved worktree `PLAN_REVIEW`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative` fails on `planUntickedSensitiveChanges` returning `null` and `whoMayAnswer` returning `by: "manager"` when `Plan:` points to a missing path while `workflow-started.plan` / `runPlanPath` holds unticked sensitive-file changes, and on returning `null` for a relative worktree decision path
<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->
- [ ] **TASK 22:** Restarted build runs (`RUN >= 2`) lose Run 1 owner `PLAN_REVIEW` sensitive-file approval in Steps 7, 9, and 14 because `bkit-build.md` globs only `build-decision-{RUN}-*.md` while `plans summary` skips Step 4 using prior runs
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:758` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Step 7 sub-step 4 (`@bkit-build-plan-tests`), Step 7 sub-step 7 (`@bkit-build-plan-tasks`), Step 9 sub-step 3 (`@bkit-build-plan-gaps-remediate`), and Step 14 sub-step 3 (`APPROVED_SENSITIVE`) include any prior-run owner `PLAN_REVIEW` (or sensitive-file `Fix now`) decision file across `build-decision-*.md` (or `*-decision-*.md`, matching `plans summary` and Steps 8/10) rather than restricting them to `build-decision-{RUN}-*.md`, with `.bkit/instructions.md`, render snapshots, host mirrors, and `workflow-shape.test.ts:242` kept in sync and within word ceilings
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses` fails on `bkit-build.md` Steps 7, 9, and 14 restricting owner `PLAN_REVIEW` decision lookup to `build-decision-{RUN}-*.md` so Run 2+ drops Run 1's owner `PLAN_REVIEW` approval after Step 4 skips `PLAN_REVIEW`
<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->
- [ ] **TASK 23:** Fenced code examples and inline-code comment tokens in earlier plan sections spoof `Breaking Changes confirmed` or erase `Sensitive-file changes`, bypassing owner-only `PLAN_REVIEW`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:807` · **Round:** 2
  - **DONE WHEN:** `stripFencesAndComments` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` (rebuilt into `dist/commands/workflow/plan-blocks.js`) tracks CommonMark fence character, minimum closing length, no-info-string closers, and rejects backticks in backtick-fence info strings (matching `plans.ts` `parseMarkdownLines`), and skips inline code spans before scanning for HTML comment openers and closers so earlier fenced examples cannot spoof `isBreakingChangesConfirmed` (`true`) and earlier inline code spans cannot silence `breakingChangesLines` / `extractSensitiveChanges`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens` fails on `isBreakingChangesConfirmed` returning `true` for a nested fenced example containing a ticked confirmation line and on `extractSensitiveChanges` returning empty string after an earlier inline-code comment opener or line-leading triple-backtick code span
<!-- bkit:task 23 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| build execution prompts require confirmed Sensitive-file changes or owner decision approval | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 5 |
| planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 6 |
| plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 8 |
| build prompts require owner confirmation before trusting the plan Sensitive-file changes line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 9 |
| approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 12 |
| approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 13 |
| plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 14 |
| plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 15 |
| plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 16 |
| build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 18 |
| checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 19 |
| plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 20 |
| plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 21 |
| planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 21 |
| build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 22 |
| breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 23 |
| PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 24 |
| build PLAN_REVIEW instructs placing Sensitive-file changes on its own line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 25 |
| checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 25 |
| plans summary resolves Plan headers against the target worktree checkout rather than cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 26 |
| extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 27 |
