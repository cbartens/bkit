# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Build verify: narrower re-checks — P-1 Implementation Plan

## Why and what

### Context

**Workstream dependencies:** WS-1 has none; WS-2 requires WS-1; WS-3 requires WS-1 and WS-2. P-1 has no prerequisite plan.

The existing #1237 Group 1 review provides an ordinary post-fix case. `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-1-1.md` accepted Task 1 and found two gaps in Tasks 2–3 at reviewed revision `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`. The remediation at `eeb63d1aa174611b976a2728f51597e39ffc1c69` fixed status binding and review-command integration; `build-plan-verify-1-2.md` in that directory records the subsequent full PASS. The exact revisions come from that run's `status.jsonl` rows 86 and 99. The full intervening range contains commits `4147e0f6078d78486b4f5a3b23a73abc5059d76a` and `eeb63d1aa174611b976a2728f51597e39ffc1c69`.

For disabled candidate reporting, Task 1's parsing, confidence/evidence handling and deterministic merge evidence can remain attributed to the first report at `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`: the range leaves those implementations and obligations unchanged. The plan changes only Task 1's checkbox, backed by the matching review. The same source file's `deriveFindingStatuses` does change, so its binding behavior and affected callers require fresh review at `eeb63d1aa174611b976a2728f51597e39ffc1c69`, together with both outstanding gaps and the complete diff, including docs and generated outputs. Retention is obligation-specific, not file-specific or a claim that Task 1 was checked again. If the earlier parsing obligation changes, including a later reversal, its evidence no longer establishes that obligation and full review is mandatory. This last branch is the design's earlier-criterion-break condition, not a claim that #1237 contained it. These records ground the example; they do not certify replay isolation or narrower-review quality.

This is the smallest coherent P-1 from `docs/plans/202612/1236-build-verify-narrower-design.md`, covering WS-1–3 only. It plans disabled candidate support in the existing engine and verifier. Q34 A authorizes planning truthful fresh/retained coverage only. Production group and whole-feature verification remain full, including every first review. Planning does not authorize runtime edits, trial execution, rollout or new tracking.

The parent design's five criteria below remain verbatim. P-1 prepares criteria 1–2 and the coverage/recovery prerequisite for criterion 4; criteria 3 and 5 require later separately authorized work. P-2 is the next separate readiness deliverable (WS-4), with exact usage reconciliation and real-case isolation evidence in existing artifacts or explicit blockers. It is neither implemented nor approved here.

**Plan caps:** `bkit.workflows.plan.tasks`: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 files per task. One group contains 5 tasks and 23 TEST FIRST tests.

**Related Issues:**

- #1236 — Build verify: narrower re-checks and post-challenge holistic checks (open) — https://github.com/cbartens/bkit/issues/1236
- #1108 — Subscription values (open, supplied reference) — https://github.com/cbartens/bkit/issues/1108
- #1197 — Most task groups fail first verify; half only on docs or missed checks (open, supplied reference) — https://github.com/cbartens/bkit/issues/1197
- #1202 — Investigate lower effort and cheaper models in workflow loops (open, supplied reference) — https://github.com/cbartens/bkit/issues/1202
- #1092 — Manage: Future Releases milestone (open, supplied reference) — https://github.com/cbartens/bkit/issues/1092
- #1094 — Manage (open, supplied reference) — https://github.com/cbartens/bkit/issues/1094
- #1025 — Build and debug: a fix cannot go green by weakening a test (open) — https://github.com/cbartens/bkit/issues/1025
- #993 — Pre-push hook: six review findings from the 922 and 923 builds (open) — https://github.com/cbartens/bkit/issues/993
- #927 — Build and debug: prove a passing planned test red on older code (open) — https://github.com/cbartens/bkit/issues/927
- #1298 — Challenge round 2 reviews other issues' work after a dev merge (closed) — https://github.com/cbartens/bkit/issues/1298
- #1237 — Shared findings engine and build challenge validation (883) (closed) — https://github.com/cbartens/bkit/issues/1237
- #1314 — Count a plan-only fix that cuts failures as progress; contain paths (open) — https://github.com/cbartens/bkit/issues/1314
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1271 — Route mechanical build failures to fix before Opus verify (open) — https://github.com/cbartens/bkit/issues/1271
- #1244 — Review and adapt Roblox AI code review patterns (open) — https://github.com/cbartens/bkit/issues/1244
- #1265 — Share docs-only gate rules across pre-push and shipped CI templates (open) — https://github.com/cbartens/bkit/issues/1265

States and abbreviated titles are the supplied input snapshot. Tracker references add no scope.

### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

### Success Criteria

1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.

### Out of Scope

The issue has no `Out of Scope` heading. Its constraints below remain boundaries; no downstream workstream is newly deferred, filed or approved.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any change to verify's model or effort (including for re-checks only) belongs to #1202 — Investigate lower effort and cheaper models in workflow loops, undecided. Every re-check keeps Opus 5.5 at high here. | Exempt — separate undecided owner scope. | Existing #1202. |
| Direct tool, brief, fixture, and `bkit:gate:changed` fixes for mechanical verify gaps (`bkit:generate`, `bkit:text:ceiling`, `.bkit/instructions.md`, mirrors, `bkit:graph:check`, `bkit:slop:delta`, `Documentation Updates` in briefs, `tests/fixtures/`, Threat-model note rule) are owned by #1197 — Most task groups fail first verify; half only on docs or missed checks (`v6.4`). | Exempt — existing mechanical-fix scope. | Existing #1197. |
| Routing known mechanical failures past Opus verify in Steps 7–8 and running `build-holistic-gate` before Opus holistic verify in Step 10 are owned by #1271 — Route mechanical build failures to fix before Opus verify (`v6.5`). | Exempt — external prerequisite only. | Existing #1271; future post-challenge qualification. |
| Skipping holistic review between challenge rounds | Exempt — the design excludes skipping; known regressions require the check. | Existing `951-skip-holistic-between-challenge-rounds-option-d` deferral remains unresolved. |

Phase boundaries: P-2 (WS-4) prepares exact usage/replay readiness in existing artifacts; P-3 (WS-5) is a separately authorized comparison; P-4/5 (WS-6/7) require separate adoption approval. These already scoped deliverables are not P-1 tasks or new deferrals. No trials, scheduling, tracker creation, runtime edits during planning, new dependencies or new evidence store are authorized.

### Sensitive-file changes

**Sensitive-file changes:** The owner replied “Q54 A” directly in this chat and approved only the listed disabled candidate and enforcement changes for later P-1 implementation (lines 154–194 at `b6107d422636d33b5ab9a77794c46f6d23fde970`). Keep the candidate disabled. Every production group and holistic review stays full. Candidate evidence cannot tick tasks or complete production verification. Q34 A covers planning only.

## Where it fits

- Group 1: Disabled candidate with complete coverage and recovery — done
  - TASK 1: Bind applicable evidence and complete comparison without changing production scope — done
  - TASK 2: Validate truthful coverage and prevent observational evidence from production completion — done
  - TASK 3: Make mandatory full expansion survive interruption and resume — gaps carried by TASK 6 — done
  - TASK 4: Align the verifier, every consumer path and five host renders under disabled support — gaps carried by TASK 7, TASK 8 — done
  - TASK 5: Document and regenerate the completed disabled contract — gaps carried by TASK 9 — done
- Group 2: Takeover tests, owner-approved text ceilings, and full local gate — done
  - TASK 6: Update Task 3 full-report clearing fixture timing per owner Q89 A — done
  - TASK 7: Align Task 4 rendered verifier model-pin assertion with current dev (`claude-opus-5-6`) — done
  - TASK 8: Apply owner-approved Q188 B text-ceiling raise in `scripts/gate/bkit-text-ceiling.json` — done
  - TASK 9: Verify full local gate suite and check drift after Tasks 6–8 land — done
- Group 3: Challenge round 1 findings — this group
  - TASK 10: `steps finish --commit=auto` commits stale `## Full Review Handover` and `## Pending Full Review` markers before clearing them, leaving a dirty tree and resurrecting the pending obligation on clean checkouts — open
  - TASK 11: Uncertain handover (`pending.input === null`), an intervening committed `build-decision`, or an open takeover permanently deadlocks `bkit steps finish` — open
  - TASK 12: Unfenced heading regexes break live production `steps finish`, `tasks tick`, and `status resume` when reports quote `## Review Coverage` or `## Full Review Handover` inside code fences, and `persistCandidateFullReview` appends after `===== END UNTRUSTED =====` — open
  - TASK 13: `selectCandidateReview` rejects every real `bkit steps finish` plan tick by checking a nonexistent `row.tasks` field and silently retains unbacked unticked tasks (`[x]` to `[ ]`) — open
  - TASK 14: `selectCandidateReview` omits `planRevision..reviewedRevision` and `reviewedRevision` itself from intermediate plan checks (running zero iterations when `reviewedRevision === currentRevision`) and skips diff verification when `expectedDiff` is empty — open
- Group 4: Challenge round 1 findings — next
  - TASK 15: Unresolved-gap validation trusts `## Review Coverage` JSON without cross-checking `## Identified Gaps Log` or `Failures`, allowing failed baseline tasks to be retained as clean and making `read.text.includes(gap.gap)` tautological — open
  - TASK 16: Uncontained relative, absolute, and symlinked paths in candidate evidence and handover handlers let crafted inputs read external or secret files into tracked artifacts and overwrite files outside the checkout — open
  - TASK 17: Unvalidated Git revision strings in candidate review APIs allow option injection into `git diff`, `git show`, `git ls-tree`, and `git merge-base`, enabling arbitrary file creation and ancestry-check bypass — open
  - TASK 18: Candidate context artifacts place untrusted repo paths and gap strings outside the untrusted-content fence and append `## Pending Full Review` after `===== END UNTRUSTED =====`, breaking the prompt-injection boundary — open
  - TASK 19: Code-fence-blind heading parsing in `candidateCompletionProblem` and `pendingCandidateFullReviews` lets quoted report text spoof handovers or permanently deadlock production `bkit steps finish` — open
- Group 5: Challenge round 1 findings — later
  - TASK 20: `candidateAdditionBacked` matches `Fix task:` across unrelated questions, collides `Q1` with `Q10`, ignores superseded `decision-answer` rows, and the challenge-addition test passes vacuously on a malformed fixture — open
  - TASK 21: `persistCandidateFullReview` wipes `## Full Review Handover` when `artifact === sourceReport`, skips reset checks on secondary identity fields and uncertain handovers, and persists local `cwd` contrary to `docs/data-schema.md` — open
  - TASK 22: CRLF (`\r\n`) files break `readCandidateCoverage`, `candidateSection`, and `clearCandidateFullReview`, and `withoutCandidateSection` concatenates subsequent `## ` headings onto the preceding line — open
  - TASK 23: `persistCandidateFullReview` writes the absolute local checkout path (`cwd`) into tracked verification reports and context artifacts, leaking local username and consumer path metadata — open
  - TASK 24: `candidateCompletionProblem` allows `partial: true`, empty `fresh`, and duplicate task coverage in `## Review Coverage` to pass production verification and tick plan tasks — open
- Group 6: Challenge round 1 findings — later
  - TASK 25: Unbound `Fix task` matching, unanchored question regexes, and unfolded answers in `candidateAdditionBacked` let unapproved or superseded challenge tasks bypass owner authorization — open
  - TASK 26: Unbounded, unredacted `reason` and `invocation` strings written to stderr in `status.ts` and `context.ts` allow log or CI-command injection and secret/PII disclosure — open

### Skills to read

None.

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** `steps finish --commit=auto` commits stale `## Full Review Handover` and `## Pending Full Review` markers before clearing them, leaving a dirty tree and resurrecting the pending obligation on clean checkouts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2624` · **Round:** 1
  - **DONE WHEN:** `bkit steps finish` clears `pendingFull` handover sections before `writeStepRow` commits (recording original contents and restoring them if `writeStepRow` throws or returns non-OK, matching `planTick` at `steps.ts:2570-2600`), so `--commit=auto` commits the cleared `sourceReport` and `artifact`, leaves a clean working tree, and never leaves a committed handover marker in `HEAD`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `completed full report with commit=auto commits cleared handover and leaves working tree clean` fails on `git show HEAD:<sourceReport>` still containing `## Full Review Handover` and `git status --porcelain` showing uncommitted edits to `sourceReport` and `artifact` after `steps finish --commit=auto` succeeds.
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** Uncertain handover (`pending.input === null`), an intervening committed `build-decision`, or an open takeover permanently deadlocks `bkit steps finish`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:346` · **Round:** 1
  - **DONE WHEN:** When `pending.input === null`, `candidateFullCompletionProblem` accepts a completed full verification report matching the expected step (`build-plan-verify` / `build-plan-verify-holistic`), known group, `HEAD` revision, `scope: "full"`, `observational: false`, `retained: []`, and complete fresh coverage of every task in scope (rejecting incomplete or candidate reports) so a restarted full review can clear the uncertain obligation; when `HEAD` advances after an allowed `build-decision` commit, `candidateFullCompletionProblem` accepts a full report covering `HEAD` with `input.currentRevision` as an ancestor of `HEAD`; and when `openTakeover` routes resume to Step 7 (`build-plan-tasks` / `build-plan-tests`), `steps finish` allows takeover execution without clearing `pendingFull` early.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` fails on `steps finish` returning `EXIT_INVALID` permanently when `## Full Review Handover` is truncated/conflicting (`pending.input === null`) or after a `build-decision` step commits and advances `HEAD` past `input.currentRevision`.
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** Unfenced heading regexes break live production `steps finish`, `tasks tick`, and `status resume` when reports quote `## Review Coverage` or `## Full Review Handover` inside code fences, and `persistCandidateFullReview` appends after `===== END UNTRUSTED =====`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:574` · **Round:** 1
  - **DONE WHEN:** `candidateSection`, `withoutCandidateSection`, `readCandidateCoverage`, `candidateCompletionProblem`, and `pendingCandidateFullReviews` ignore markdown code fences and `===== BEGIN UNTRUSTED =====` … `===== END UNTRUSTED =====` blocks (matching fence-aware section scanning in `review-findings.ts`), and `persistCandidateFullReview` places `## Pending Full Review` before any untrusted fence so `===== END UNTRUSTED =====` remains the last line of the context artifact and untrusted diff text cannot collide with handover parsing or removal.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `fenced headings in production reports and untrusted diffs do not trigger candidate guards` fails on a normal production `build-plan-verify` report quoting `## Review Coverage` or `## Full Review Handover` inside a fenced code block in `## Notes` being rejected by `steps finish` or deadlocking the next step, and on an untrusted diff block containing `## Pending Full Review` breaking `pendingCandidateFullReviews` after `selectCandidateReview` + `persistCandidateFullReview`.
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `selectCandidateReview` rejects every real `bkit steps finish` plan tick by checking a nonexistent `row.tasks` field and silently retains unbacked unticked tasks (`[x]` to `[ ]`)
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:764` · **Round:** 1
  - **DONE WHEN:** `selectCandidateReview` validates newly ticked tasks against the verified `Tasks:` header of the active-run `sourceReport` bound to the `DONE` `build-plan-verify` `step-done` row at `reviewedRevision` (without requiring a nonexistent `row.tasks` field in `status.jsonl`), normalizes `[xX]` consistently with `plan-blocks.ts:304`, and rejects any untick (`!next?.done && task.done`) as an invalidating earlier-obligation change forcing full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `steps-finish tick is accepted while unbacked untick forces full` fails on `selectCandidateReview` forcing full review with `tick lacks matching active-run evidence` after a real `bkit steps finish --step=build-plan-verify --plan=...` ticks Task 1 (writing a real `status.jsonl` row with no `tasks` field), and on `selectCandidateReview` returning `scope: "candidate"` with Task 1 retained when a commit unticks `[x]` back to `[ ]`.
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** `selectCandidateReview` omits `planRevision..reviewedRevision` and `reviewedRevision` itself from intermediate plan checks (running zero iterations when `reviewedRevision === currentRevision`) and skips diff verification when `expectedDiff` is empty
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:740` · **Round:** 1
  - **DONE WHEN:** `selectCandidateReview` verifies `planRevision` is an ancestor of `reviewedRevision` with no merges across `planRevision..currentRevision`, validates every plan snapshot across `planRevision..currentRevision` inclusive of `reviewedRevision` and `currentRevision` (including when `reviewedRevision === currentRevision`), and verifies `input.diff` matches the empty-diff artifact format rather than skipping comparison whenever `expectedDiff.trim()` is empty.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` fails on `selectCandidateReview` returning `scope: "candidate"` with retained Task 1 when Task 1's `DONE WHEN` changes between `planRevision` and `reviewedRevision` (both when reverted at `currentRevision` and when `reviewedRevision === currentRevision`), when `planRevision` is on a non-ancestor branch, or when a docs-only range supplies a stale `input.diff` containing code hunks.
<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| first reviews and ordinary production repeats stay full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| local fix retains unchanged evidence at its original revision | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| changed earlier obligation forces full even when later reverted | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| validated challenge additions receive fresh coverage | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| tick without matching active-run evidence cannot preserve eligibility | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| missing stale nonancestor merged or partial evidence selects full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 1 |
| complete revision-bound coverage union is observational only | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| missing duplicate conflicting or wrong-revision coverage is refused | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| incomplete CONCERNS baseline is not reusable | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| unresolved gaps survive multiple fix rounds | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| candidate report cannot tick tasks or complete production holistic verify | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 2 |
| full obligation is durable before expansion begins | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| interrupted expansion resumes full within existing allowance | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| only applicable completed full report clears pending expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| uncertain handover restarts full without extra allowance | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 3 |
| selected logs preserve decisions and original evidence access | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| unchanged callers and documentation remain reachable for expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| missing routing proof cannot enable holistic narrowing | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| headers gaps loosened handling and decision pauses remain compatible | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| only applicable completed full report clears pending expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 6 |
| completed full report with commit=auto commits cleared handover and leaves working tree clean | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 10 |
| restarted full review clears uncertain handover and survives build-decision commit | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 11 |
| fenced headings in production reports and untrusted diffs do not trigger candidate guards | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 12 |
| steps-finish tick is accepted while unbacked untick forces full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 13 |
| planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 14 |
| contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 15 |
| candidate selection and handover persistence reject escaping or symlinked paths | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 16 |
| steps finish refuses to read or overwrite escaping handover artifact paths | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 16 |
| candidate selection rejects non-SHA revision flags before invoking git | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 17 |
| candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 18 |
| quoted review coverage or handover headings inside code fences do not block production finish | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 19 |
| completed full review clears an uncertain-provenance pending handover | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 19 |
| challenge addition requires folded Fix now answer on its own question block | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 20 |
| persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 21 |
| candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 22 |
| pending full review persistence omits local cwd path from tracked reports | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 23 |
| production verification and task ticking refuse partial or empty review coverage blocks | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 24 |
| challenge task addition requires an active owner Fix now answer for that exact question and task | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 25 |
| pending full review diagnostics scrub secrets and collapse newlines within bounded length | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 26 |
