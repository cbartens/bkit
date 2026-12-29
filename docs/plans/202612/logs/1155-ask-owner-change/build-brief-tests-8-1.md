# Brief: group 8 — Challenge round 2 findings (tests)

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
- Group 7: Challenge round 2 findings — done
  - TASK 19: Trailing-period stripping in `PLAN_REVIEW_CLOSING_NOTE`, asymmetric set checks between `checkProblem` and `approvedPlanReviewSensitiveChanges`, and single-block truncation in `planReviewSensitiveChanges` break valid `PLAN_REVIEW` approvals and silently drop `approvedSensitive` in Steps 7, 9, and 14 — done
  - TASK 20: `sensitiveFileChanges`, `extractSensitiveChanges`, and `stripFencesAndComments` in `plan-blocks.ts` silently drop unticked `Sensitive-file changes` on checklist bullets, nested or inline code fences, inline-code HTML comment spans, and loose numbered lists, and leak `None.` across multi-block sections — done
  - TASK 21: `readReferencedPlanText` and `bkit plans summary` read `Plan:` from the wrong checkout on relative worktree paths and fail open in `planUntickedSensitiveChanges` when `Plan:` points to an unreadable path — done
  - TASK 22: Restarted build runs (`RUN >= 2`) lose Run 1 owner `PLAN_REVIEW` sensitive-file approval in Steps 7, 9, and 14 because `bkit-build.md` globs only `build-decision-{RUN}-*.md` while `plans summary` skips Step 4 using prior runs — done
  - TASK 23: Fenced code examples and inline-code comment tokens in earlier plan sections spoof `Breaking Changes confirmed` or erase `Sensitive-file changes`, bypassing owner-only `PLAN_REVIEW` — done
- Group 8: Challenge round 2 findings — this group
  - TASK 24: Mistyped, missing, or out-of-checkout `Plan:` headers fail open across all `PLAN_REVIEW` owner-only engine checks and allow reading plan files outside the checkout — open
  - TASK 25: `bkit-build.md:249` and `checkProblem` (`open-decision.ts:621`) omit the standalone-line constraint for `Sensitive-file changes:` in `PLAN_REVIEW`, causing unactionable exit-6 retries when `{CHECK_FIRST}` or narrative precedes the label on Q1's first line — open
  - TASK 26: `bkit plans summary` invoked from a parent checkout with relative worktree paths validates `Plan:` against `cwd` instead of the target worktree checkout, letting a stale main-checkout plan override `reviewed` — open
  - TASK 27: `sensitiveFileChanges` silently drops numbered lists and Markdown tables after an intro line and blank line, omitting listed sensitive files from `PLAN_REVIEW` display and `checkProblem` validation — open

### Skills to read

None.

## The work

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** Mistyped, missing, or out-of-checkout `Plan:` headers fail open across all `PLAN_REVIEW` owner-only engine checks and allow reading plan files outside the checkout
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1359` · **Round:** 2
  - **DONE WHEN:** `readReferencedPlanText` in `.bkit/core/engine/commands/workflow/open-decision.ts` and the checkout readers in `.bkit/core/engine/commands/workflow/decisions.ts` (`readAtCheckout`, `whoMayAnswerParts`, `--by=manager`) enforce canonical checkout containment (rejecting parent-directory traversal, external absolute paths, and symlink escapes per `docs/security.md` § Input validation), check `runPlanPath` alongside `header.Plan` so a mistyped or redirected `Plan:` header never hides the run's unticked `Sensitive-file changes`, make `checkProblem` reject a `PLAN_REVIEW` pause whose `Plan:` header is unreadable, escapes the checkout, or disagrees with `runPlanPath`, and make `approvedPlanReviewSensitiveChanges` fail closed (returning `null`) whenever no readable in-checkout plan file verifies the listed changes (rebuilding `dist/` and updating any plan-less test fixture such as `decisions.test.ts` via takeover if needed)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references` fails on `checkProblem` returning `null` and `whoMayAnswer` returning `manager` for a generic `PLAN_REVIEW` with a mistyped or escaping `Plan:` header beside an unticked sensitive plan at `runPlanPath`, and on `approvedPlanReviewSensitiveChanges` returning non-null when `Plan:` is omitted and no plan file exists
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses` fails on `decisions check` exiting 0 and `decisions apply --by=worker` applying `Q1` when a generic `PLAN_REVIEW` carries a mistyped or escaping `Plan:` header alongside an unticked sensitive plan

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [ ] **TASK 25:** `bkit-build.md:249` and `checkProblem` (`open-decision.ts:621`) omit the standalone-line constraint for `Sensitive-file changes:` in `PLAN_REVIEW`, causing unactionable exit-6 retries when `{CHECK_FIRST}` or narrative precedes the label on Q1's first line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:249` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md` Decision Pause `PLAN_REVIEW` (plus `.bkit/instructions.md`, render snapshots, and host mirrors, staying within word ceilings) instructs placing `Sensitive-file changes: {SENSITIVE_CHANGES}` on its own line, and `checkProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts` (with compiled `dist/` rebuilt) tells the orchestrator to start `Sensitive-file changes:` on its own line when `planReviewSensitiveChanges(q1.text)` returns `null`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build PLAN_REVIEW instructs placing Sensitive-file changes on its own line` fails on `.bkit/core/workflows/bkit-build.md:249` omitting the own-line placement instruction for `Sensitive-file changes: {SENSITIVE_CHANGES}`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative` fails on `checkProblem` returning an error without telling the orchestrator to start `Sensitive-file changes:` on its own line when narrative prose precedes it on Q1's first line

<!-- bkit:task 25 end -->

<!-- bkit:task 26 start -->

- [ ] **TASK 26:** `bkit plans summary` invoked from a parent checkout with relative worktree paths validates `Plan:` against `cwd` instead of the target worktree checkout, letting a stale main-checkout plan override `reviewed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:805` · **Round:** 2
  - **DONE WHEN:** `plansCommand` `summary` in `.bkit/core/engine/commands/workflow/plans.ts` anchors decision and plan reads to the target checkout root (`checkoutOf(statusAbs, ctx.cwd)`) using absolute or target-checkout-relative paths and validates `approvedPlanReviewSensitiveChanges` against the target checkout's `--plan` rather than `ctx.cwd`, and `resolvePlan` in `.bkit/core/engine/commands/workflow/open-decision.ts` derives the checkout prefix from relative `docs/plans/` paths as well as absolute ones (with `dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves Plan headers against the target worktree checkout rather than cwd` fails on `bkit plans summary` reading a stale plan in `cwd` instead of the worktree's `--plan` when invoked with relative `.worktrees/...` `--plan` and `--status` paths, returning `reviewed: true` for an invalid worktree `PLAN_REVIEW` and `reviewed: false` for a valid one

<!-- bkit:task 26 end -->

<!-- bkit:task 27 start -->

- [ ] **TASK 27:** `sensitiveFileChanges` silently drops numbered lists and Markdown tables after an intro line and blank line, omitting listed sensitive files from `PLAN_REVIEW` display and `checkProblem` validation
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:912` · **Round:** 2
  - **DONE WHEN:** `sensitiveFileChanges` in `.bkit/core/engine/commands/workflow/plan-blocks.ts` retains numbered list items (`1. ...`) and Markdown table rows (`| ... |`) following an intro line or blank line (still stopping before headings, horizontal rules, checkboxes, and unrelated sibling bullets on a bulleted label) and `SENSITIVE_LABEL_PREFIX` strips leading indentation before the label so `extractSensitiveChanges`, `plans summary`, and `checkProblem` never drop real sensitive-file entries (with `dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels` fails on `extractSensitiveChanges` dropping a Markdown table following an intro line plus blank line, dropping the second item of a loose numbered list, and retaining the label prefix on an indented bulleted label

<!-- bkit:task 27 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans summary` extracts non-empty `Sensitive-file changes` and confirmed state while treating `None`/absent as empty | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `decisions` helper verifies owner-only `PLAN_REVIEW` `Accept` carrying listed sensitive changes and rejects `worker`, `manager`, or generic reviews | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit-build.md` Step 4 `PLAN_REVIEW`, Steps 7/9/10/14, and build prompts carry owner-approved `PLAN_REVIEW` sensitive-file forwarding and preserve checkbox + `Fix now` routes | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 3 |
| build execution prompts require confirmed Sensitive-file changes or owner decision approval | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 5 |
| planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 6 |
| whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
| build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 8 |
| build prompts require owner confirmation before trusting the plan Sensitive-file changes line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 9 |
| approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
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
| decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 24 |
| build PLAN_REVIEW instructs placing Sensitive-file changes on its own line | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 25 |
| checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 25 |
| plans summary resolves Plan headers against the target worktree checkout rather than cwd | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 26 |
| extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 27 |
