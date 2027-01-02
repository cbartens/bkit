<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
designPath: docs/plans/202612/1236-build-verify-narrower-design.md
designBaseSha: 36fd28bc74199899191833d2d8428672d4d149bb
bkitVersion: 6.3.0
bkitLatest:
-->

Verdict: PASS

<!-- verdict:end -->

# Build verify: narrower re-checks — P-1 Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
>
> **Rules:** Plan P-1 WS-1–3 only. Production verification stays full. Owner confirmation and exact sensitive-file approval remain unchecked until recorded.

## Context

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

## 👤 ⚠️ Acceptance Scenario

### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

### Success Criteria

1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.

### Process Sketch

- WHEN the first group or whole-feature review runs → THEN it reviews full scope.
- WHEN a local correction fixes the prior gap → THEN the disabled candidate identifies newly checked work and retains applicable earlier evidence at its actual revision.
- WHEN a fix changes an earlier criterion or its impact is uncertain → THEN full review must finish before any passing result.
- WHEN a challenge adds accounted-for groups and tests → THEN every new obligation and its effects on earlier work receives fresh review.
- WHEN an earlier gap remains unresolved across rounds → THEN it remains in the selected scope.
- WHEN expansion is interrupted → THEN resume completes the persisted full obligation within existing limits.
- WHEN evidence or a review type's prerequisite is absent → THEN production remains full.

### Concrete Example

**Setup:** A maintainer has #1237's full Group 1 report `docs/plans/202612/logs/1237-shared-findings-engine/build-plan-verify-1-1.md` at `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`. It accepts Task 1 and identifies two unresolved gaps in Tasks 2–3.

**Steps:**

1. The maintainer fixes the gaps at `eeb63d1aa174611b976a2728f51597e39ffc1c69` → the disabled selector binds the prior report, both exact revisions, complete intervening diff, planned checks and decisions.
2. The candidate assesses status binding, review-command integration and wider effects → its body names fresh checks at `eeb63d1aa174611b976a2728f51597e39ffc1c69` and retains only applicable parsing/merge evidence from `94b89c28ea15cecebc1b0c7200117161ff5a5e8c`, with the source report and the unchanged obligation/implementation as its reason. The existing `build-plan-verify-1-2.md` records a full PASS, not an observed candidate result.
3. If the fix changes that earlier parsing obligation, as in the design's earlier-criterion-break condition → retained coverage is invalidated and full review becomes mandatory, even if the plan edit is later reversed.
4. If that full review is interrupted → its pending obligation survives and resume finishes a full result before continuation.

**Outcome:** Existing artifacts make the evidence and fallback reconstructable. No candidate report ticks a production task or completes production holistic verification, and both production review types still run full.

### Edge Cases

The first six rows preserve the design's Key Edge Cases word for word.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A local correction, a fix breaking an earlier criterion and a verified clean fix require real replay cases. | Candidate fixtures demonstrate the contract only; P-2 must establish real replay readiness separately. |
| Cross-group contract regressions and stale documentation require real cases, including previously missed cases with reconstructable history. An unchanged caller or document can be affected. | Review follows affected contracts and docs beyond changed paths; uncertain impact requires full expansion. |
| Missing reports, stale or non-ancestor baselines, unexplained plan changes or revisions to earlier obligations, incomplete diffs, intervening merges and uncertain impact invalidate eligibility or force full expansion. | The selector rejects reuse and gives a full-review reason. A truncated comparison cannot pass. |
| Unresolved earlier gaps remain in scope across multiple fix rounds; a later fix cannot silently drop them. | Selection preserves the full-to-current chain and every outstanding gap. |
| A full fallback must finish before passing. It preserves the existing attempt accounting, allowances and decision pauses. | Persist before expansion; only the matching completed full report clears the obligation. |
| One successful review type cannot qualify the other; an unavailable routing prerequisite keeps holistic review full. | No eligibility result or candidate report activates either production type; routing proof is external. |
| A tick is the only plan edit. | Accept it only with matching active-run evidence; a tick proves no coverage by itself. |
| A challenge adds groups, unique task IDs and test rows. | Every addition needs revision-matching findings and decisions, then fresh review. Reused IDs or modified earlier obligations force full. |
| An invalidating plan edit is reversed later. | Compare every intermediate revision and still require full review. |
| A zero-failure CONCERNS report omits a group. | It cannot establish a reusable clean baseline. |
| A coverage row is duplicated, contradictory, wrong-run, wrong-revision or unsupported. | Reject the union and require full review without ticking tasks. |
| Expansion handover is missing or a different report claims completion. | Restart full scope; do not clear the pending obligation or grant another attempt. |

### Derived Test Matrix

The Git integration fixture calls the real source CLI for production behavior and imports the candidate logic directly for comparison. The install fixture checks installed output. Unit tests exercise pure rendering. No model calls or paid trials occur. Test names below are the exact planned runner names in the corresponding task.

The first-review/production-repeat row exercises new candidate selection with explicit full-scope identity/reasons. The missing-routing-proof row exercises its new prerequisite rejection reason. The header/gap/pause row exercises new candidate coverage and pending-full bodies through existing consumers. The rendered production-contract row exercises new disabled-candidate isolation wording alongside existing scope and pins. Each requires a concrete new contract absent today; unchanged production assertions in these tests remain regression checks and are not their red trigger.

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
| disabled candidate lifecycle survives all five host renders | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 4 |
| headers gaps loosened handling and decision pauses remain compatible | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 4 |
| production full contract remains in every rendered verifier | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| candidate instructions retain exact source-revision evidence | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| generated candidate instructions retain mandatory full recovery | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| only applicable completed full report clears pending expansion | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 6 |
| production full contract remains in every rendered verifier | Unit | `.bkit/core/engine/render/hosts.test.ts` | 7 |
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
| restarted full review clears uncertain handover and survives build-decision commit | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 27 |
| planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 28 |
| validated challenge additions receive fresh coverage | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 29 |
| challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 30 |
| open takeover group finishes verify and gate without clearing unrelated pending full review | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 31 |
| prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 32 |
| uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 33 |
| unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 34 |
| candidate path containment rejects case-varied secret files, envrc, and harvest paths | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 35 |
| uncertain handover preserves holistic or group scope and requires active-run plan and run match | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 36 |
| production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 37 |
| selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 38 |
| steps finish enforces pending full review when invoked from a checkout subdirectory | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 39 |
| selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 40 |
| prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching | Integration | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | 41 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** The owner has reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases and Derived Test Matrix.

## 👤 ⚠️ Breaking Changes & Naming Review

The disabled candidate distinguishes fresh checks from retained evidence in existing report bodies. Production PASS, task ticks, machine headers, role names, model and effort remain unchanged. Q34 A supplies the planning target only.

**Sensitive-file changes:** The owner replied “Q54 A” directly in this chat and approved only the listed disabled candidate and enforcement changes for later P-1 implementation (lines 154–194 at `b6107d422636d33b5ab9a77794c46f6d23fde970`). Keep the candidate disabled. Every production group and holistic review stays full. Candidate evidence cannot tick tasks or complete production verification. Q34 A covers planning only.

**Source and registry edits**

- Tasks 1 and 3 extend `.bkit/core/engine/commands/workflow/context.ts` to select evidence across the complete revision range and persist a pending full review in existing artifacts before expansion.
- Tasks 2 and 3 extend `.bkit/core/engine/commands/workflow/steps.ts` to validate complete fresh and retained coverage at its actual revisions, isolate candidate reports and block continuation until required full review finishes.
- Task 2 updates `.bkit/core/engine/commands/workflow/tasks.ts` to reject candidate evidence when ticking production tasks.
- Task 3 updates `.bkit/core/engine/commands/workflow/status.ts` to resume pending full review first or restart full on uncertainty within the existing attempt budget.
- Task 4 updates `.bkit/core/prompts/bkit-build-plan-verify.md` to distinguish fresh checks from retained evidence, inspect affected contracts and docs, and require completed full review on uncertainty. Preserve headers, gaps, verdicts and `Loosened` handling.
- Task 4 updates `.bkit/core/workflows/bkit-build.md` to carry the disabled handoff and recovery through resume, no-plan conversion, group and holistic remediation and completion. Preserve production dispatch, gate order and decision pauses.
- Task 4 updates the verifier description in `.bkit/core/.bkit/prompts.md` and the Build Steps 8 and 10 entries in `.bkit/core/.bkit/workflows.md` to match those contracts.

**Protected test edits**

- Tasks 1–4 extend `.bkit/core/engine/commands/workflow/review.integration.test.ts` with 19 cases covering selection, coverage, completion isolation, recovery and compatibility.
- Task 4 extends `.bkit/core/engine/install/modules/index.integration.test.ts` with one installed lifecycle case across all five hosts.
- Task 4 extends `.bkit/core/engine/render/hosts.test.ts` with three cases covering production isolation, actual source revisions and mandatory recovery.
- Preserve existing production assertions. Limit adjustments in these three files to affected fixtures and assertions that mislabel retained evidence as fresh. Keep the planned-test lock and red proof requirements. Any additional protected edit needs separate approval.

**Generated copies only**

Build each changed engine source with `pnpm build` and include its output in the same commit. The only planned outputs are `dist/commands/workflow/context.js`, `dist/commands/workflow/steps.js`, `dist/commands/workflow/tasks.js` and `dist/commands/workflow/status.js`. In Task 5 run `pnpm tsx .bkit/core/engine/cli.ts upgrade` once to regenerate `.bkit/prompts.md`, `.bkit/workflows.md` and these installed copies from the approved sources.

<!-- prettier-ignore -->
| Host | Verifier prompt | Build workflow |
| --- | --- | --- |
| Claude | `.claude/agents/bkit-build-plan-verify.md` | `.claude/commands/bkit-build.md` |
| Codex | `.codex/agents/bkit-build-plan-verify.toml` | `.agents/skills/bkit-build/SKILL.md` |
| Cursor | `.cursor/agents/bkit-build-plan-verify.md` | `.cursor/commands/bkit-build.md` |
| OpenCode | `.opencode/agents/bkit-build-plan-verify.md` | `.opencode/commands/bkit-build.md` |
| Antigravity | `.agents/plugins/bkit/agents/bkit-build-plan-verify.md` | `.agents/plugins/bkit/skills/bkit-build/SKILL.md` |

Task 4 checks both source basenames with `pnpm instructions:show --file` before editing. Limit `.bkit/instructions.md` to the matching `bkit-build` and `bkit-build-plan-verify` Local Instructions and their generated coverage references. Keep the wording local to each source. Preview with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, run `pnpm instructions:sync` only for expected drift and verify a clean recheck. Preserve shared clauses, other carriers and `.bkit/core/engine/tools/instructions.test.ts`.

Task 4 reviews the tracker-independent Build render diff in `.bkit/core/engine/render/trackers.test.ts`. Refresh only `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` for that suite's Build baseline case with Vitest's scoped snapshot update. Rerun the unchanged suite without updating. Reject unrelated snapshot changes. This refresh adds no matrix test.

Task 5 includes the regenerated `.bkit/version` manifest. Allow only changed `canonicalHashes` values for the two installed registries and the seven tracked mirrors above (both Claude, Cursor and OpenCode copies and the Codex verifier). Verify each against the regenerated file. Keep the key set, `pinnedVersion`, `claudeAllowDerived` and unrelated hashes unchanged. Exclude unrelated generator output.

Task 5 documents the existing record fields in `docs/data-schema.md`, diagnostic reasons in `docs/observability.md` and coverage in `docs/testing.md`. Verify all generated copies against their sources. Keep host model pins, high effort, 100 turns, tools, permissions, hooks, environment, CI and `package.json` unchanged. The existing caps remain five tasks and 25 tests per group, ten tests and three test files per task.

Keep the existing workflow audits in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts` unchanged. Check the prompt and workflow against them through the existing suite. Task 5 still requires `pnpm bkit:gate:static-unit-integration`, `bkit check` and the scratch-consumer checks.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** The owner has reviewed naming, coverage semantics and every exact sensitive-file change above.

## 👤 ⚠️ Open Questions & Assumptions

- **Q1 — Which candidate should the separately coordinated comparison evaluate first?** This asks how much earlier work the candidate initially reads, not whether it can pass with incomplete coverage.
  - A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.
  - B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.
  - Recommended: A — Decision order step 7, carried from the design; neither candidate has measured dominance. Quality code out constrains any later adoption.
  - Default if unanswered: the plan assumes A as the disabled candidate and keeps production full. No comparison is scheduled.
- **Q2 resolved by [Q54](https://github.com/cbartens/bkit/issues/1236#issuecomment-7935757370) A.** The approval recorded under Sensitive-file changes leaves all other Gate 1 confirmations pending. It does not start implementation or authorize a trial, rollout or production narrowing.
- **Assumption [check this first]:** Q34 A settles the planning target for fresh and retained evidence, not runtime adoption → treating it as runtime approval would weaken current PASS and task-ticking contracts. Source: input's 22 December owner answer and https://github.com/cbartens/bkit/issues/1236#issuecomment-7934563712, Decision order step 2.
- **Assumption [check this first]:** The existing context/report artifacts can persist a pending expansion before invocation and resume it without a new status event → if wrong, WS-2 cannot complete under the design's no-new-tracking constraint and the plan returns to the owner instead of inventing storage.
- **Assumption:** The design's recovery default stands: persist full-review obligation and resume full within existing limits; uncertain handover restarts full → an unsupported resume could silently omit required review. Decision order step 6, Runs finish unattended, from the design's settled recovery assumption.
- **Fact:** Current holistic verification precedes its mechanical gate, and `Tasks` feeds task ticking through `steps.ts` → #1271 is an external later qualification prerequisite, not P-1 backlog. Decision order step 3: `.bkit/core/workflows/bkit-build.md` Step 10; `.bkit/core/engine/commands/workflow/steps.ts` task-tick preparation.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** The owner has resolved or accepted the listed questions and assumptions.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Recommendation and deciding step |
| --- | --- |
| Smallest coherent disabled candidate in existing engine, reports and verifier | Take parent design P-1 WS-1–3 and Q34 A. Extend these surfaces together; leave readiness, comparison and rollout in their existing separate workstreams. It gives up immediate savings because production stays full. Steps 1–2 preserve owner scope; step 6, Engine over agents, selects deterministic coordination ownership. |
| Full production review without candidate support | Keep as the production control and mandatory fallback. Step 3: current workflow/report contracts require it. It supplies no candidate for later comparison. |
| Complete criterion and documentation screening | Carry as Q1 option B. Step 7: neither candidate has demonstrated coverage/cost dominance. |
| New helper, permanent shadow review or dependency catalog | Reject at step 1: scope excludes new tooling; step 3 finds existing owners. Extending them preserves every safeguard, test and diagnostic. |

## Out of Scope

The issue has no `Out of Scope` heading. Its constraints below remain boundaries; no downstream workstream is newly deferred, filed or approved.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Any change to verify's model or effort (including for re-checks only) belongs to #1202 — Investigate lower effort and cheaper models in workflow loops, undecided. Every re-check keeps Opus 5.5 at high here. | Exempt — separate undecided owner scope. | Existing #1202. |
| Direct tool, brief, fixture, and `bkit:gate:changed` fixes for mechanical verify gaps (`bkit:generate`, `bkit:text:ceiling`, `.bkit/instructions.md`, mirrors, `bkit:graph:check`, `bkit:slop:delta`, `Documentation Updates` in briefs, `tests/fixtures/`, Threat-model note rule) are owned by #1197 — Most task groups fail first verify; half only on docs or missed checks (`v6.4`). | Exempt — existing mechanical-fix scope. | Existing #1197. |
| Routing known mechanical failures past Opus verify in Steps 7–8 and running `build-holistic-gate` before Opus holistic verify in Step 10 are owned by #1271 — Route mechanical build failures to fix before Opus verify (`v6.5`). | Exempt — external prerequisite only. | Existing #1271; future post-challenge qualification. |
| Skipping holistic review between challenge rounds | Exempt — the design excludes skipping; known regressions require the check. | Existing `951-skip-holistic-between-challenge-rounds-option-d` deferral remains unresolved. |

Phase boundaries: P-2 (WS-4) prepares exact usage/replay readiness in existing artifacts; P-3 (WS-5) is a separately authorized comparison; P-4/5 (WS-6/7) require separate adoption approval. These already scoped deliverables are not P-1 tasks or new deferrals. No trials, scheduling, tracker creation, runtime edits during planning, new dependencies or new evidence store are authorized.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Mechanical routing and holistic-gate-first ordering | #1271 | Build Steps 7–10 | Keep separate; record future qualification dependency, make no issue or routing changes. |
| Mechanical generation, brief and fixture gaps | #1197 | Build loop and fixtures | Keep separate. |
| Test weakening and red-proof enforcement | #1025, #927 | Verify and completion boundaries | Preserve existing safeguards; propose separate work only if a concrete new gap emerges. |
| Lower model/effort | #1202 | Existing verifier role | Keep separate and undecided. |
| Correct a recorded test baseline | #1296; `plan-related-issues.md:516` | Validity of earlier test evidence after correction | Keep baseline-correction work separate; reassess inputs if it lands first. |
| Completion exception authority | #1333; `plan-related-issues.md:128` | Completion evidence and Decision Pause | Keep authority changes separate; preserve current owner requirements. |
| Five-host release audit | #1338; `plan-related-issues.md:320` | Host evidence | Keep release-audit work separate; P-1 retains its own lifecycle/render checks. |
| Review-pattern research | #1244; `plan-related-issues.md:1027` | Review scope and independent quality measurement | Keep reviewer-selection research outside P-1. |
| Independent review and stale findings | #1249; `plan-related-issues.md:1058` | Earlier findings and independent evidence | Keep research separate; add no voting or review mechanism. |
| Tracker-routing workflow catalog | #1264; `plan-related-issues.md:882` | Shared workflow catalog | Preserve concurrent catalog changes without adding tracker-routing work. |
| Skip holistic check between challenge rounds | `951-skip-holistic-between-challenge-rounds-option-d` | Step 10 | Keep deferred; no skipped review. |

No audit findings were supplied. Parent design and related issues are context only outside WS-1–3.

## Security & Privacy

- [x] **User Input:** Validate selected paths, Git revisions/ancestry, active-run identity and plan/test ownership. External logs, reports and diffs remain untrusted data.
- [x] **PII:** Use safe relative paths and bounded identities/reasons in diagnostics; exclude secrets and consumer identifiers.
- [x] **Role-Gated Mutation:** Candidate output cannot authorize production completion or task ticks, and owner-only choices remain owner-only.

No new API route, database mutation, redirect, webhook, secret or env variable applies.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** Existing manifest and lockfile are accessible; no dependency changes are planned.
- [x] **Dependency Versions:** `direnv exec . pnpm bkit:deps:outdated` ran and exited 1 after listing outdated packages: coverage-v8 and Vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.98.0, Prettier 3.9.10→3.10.3, Node types 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0 and Vite 6.4.6→8.4.3. No listed update establishes a P-1 blocker; keep the locked versions. Node v24.22.0 matches `.nvmrc` 24; pnpm is 10.34.9; Git is 2.56.0. The package and installed managed payload identify bkit 6.3.0; `bkit --version` is unsupported and returned `[bkit] Unknown flag: --version. Run `bkit help` for usage.` No backend or service CLI is required.
- [x] **Existing-Solution Search:** Existing coordination, reports, CLI integration fixtures and host render tests are recorded in Reuse Inventory.
- [x] **User Context:** All named local inputs are readable in the feature worktree. No account, credentials or service details are needed.
- [x] **Project Context:** Relevant baseline/report-naming decisions and the two 951 deferrals were read. Their older assertions do not override current source or Q34 A.
- [x] **Project Documents:** Architecture, technology, security and testing were assessed through `.agents/docs.md`; checkout records and diagnostic conventions also apply.
- [x] **Prerequisite Plans:** None for P-1. P-2 readiness is separate and does not block disabled implementation. #1271 proof blocks future holistic qualification only.

### Conditional

- [x] **Secrets & Env Vars:** Not applicable; no new credentials or env settings.
- [x] **Schema State:** Versioned checkout records, not a database; the proposed body fields fit `docs/data-schema.md` § Checkout records.
- [x] **Architecture & UI:** Existing CLI, Markdown and host rendering boundaries apply; no UI.
- [x] **Observability:** Existing command diagnostics and report/context bodies carry identity, rejection and expansion reasons; no log service or status event.
- [x] **Deployments & Setup:** Source ownership, committed dist and generated renders follow current deployment conventions; no CI lane, hook, release or installation-policy change.
- [x] **Notifications:** Not applicable; no alert or toast.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed. Planning Q34 A alone leaves these boxes unchecked.

- [ ] **Acceptance Scenario confirmed:** The owner review is recorded.
- [ ] **Breaking Changes confirmed:** The owner review and exact sensitive-file authorization are recorded.
- [ ] **Open Questions confirmed:** The owner review resolves implementation-blocking questions.
- [x] **Security & Privacy checked:** Applicable evidence-validation and privacy requirements are specified below.
- [x] **Reuse Inventory complete:** Every introduced capability extends a named existing artifact.
- [x] **Reuse reasons:** No NEW files are proposed.
- [ ] **Gate 1 — Verified:** All Core and applicable Conditional items and the owner requirements above are satisfied.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | `docs/architecture.md` §§ Containers, Package boundaries, File placement | Covered | Existing engine and payload placement suffice; no new component. |
| Technology | `docs/technology.md` | Yes | `docs/technology.md` §§ Stack, Build & Output, Execution Hosts, Conventions | Covered | Existing TypeScript, Vitest and five renderers; no dependency. |
| Security | `docs/security.md` | Yes | `docs/security.md` §§ Public repo content, Shell Injection, PII | Covered | Retain untrusted-data fences; revision and path validation use argument arrays. |
| Testing | `docs/testing.md` | Yes | `docs/testing.md` §§ Which tier does a behaviour need?, Integration, Running locally, Test first; `docs/templates/bkit-plan.md` § Verification Plan (re-consulted for P1-3/P1-5) | Covered | Local Git/filesystem CLI boundaries use Integration; pure render assertions use Unit. TEST FIRST cases exercise new candidate contracts absent today and preserve production assertions alongside them. The complete local gate, `bkit check` and Gate 4 proof are required. No model boundary is crossed or claimed validated. |
| Schema | `docs/data-schema.md` | Yes | `docs/data-schema.md` § Checkout records | Covered | Extend context/report body documentation; no status event, machine header or database schema. |
| Observability | `docs/observability.md` | Yes | `docs/observability.md` §§ Signals, Correlation, Error tracking | Covered | Extend existing diagnostics and body provenance; no new store. |
| Deployments | `docs/deployments.md` | Yes | `docs/deployments.md` §§ Run-level decision matrix, Pre-push checklist, dist commit policy; Pre-push checklist re-consulted for P1-5 | Covered | Task 5 requires the complete static/unit/integration gate and `bkit check`, plus existing build, drift and scratch-install checks. No release/CI change. |
| Design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Setup | `docs/setup.md` | No — no setup change | None | Not applicable | Existing direnv and dependencies suffice. |
| Noise | `docs/noise.md` | No — no signal downgrade | None | Not applicable | None. |
| Notifications | Index has no applicable notification document | No — no alerts or toasts | None | Not applicable | None. |

## Data Schema Integration

### Data Schema Usage

**Input:** Existing active-run status/invocation identity; reports and decisions; plan/task/test inventory at every revision; complete Git history/diffs; briefs, test-first evidence and challenge findings.

**Output:** Existing selected-context and report bodies. No database, status event, machine header, ledger type or second evidence store is introduced. Candidate reports cannot satisfy production status or task boxes.

### Data Schema Changes

None to database or status schema. Document existing body fields in `docs/data-schema.md` § Checkout records: run/attempt/invocation; plan, reviewed and current revisions; complete range and source paths; fresh/retained/unresolved obligations; requested/final scope; pending expansion reason, required full scope and destination report.

## Reuse Inventory

Searches used `rg -l 'Groups Verified|build-plan-verify|cleanBase'` in workflow commands, ledgers, prompts and workflows, then capped matches/opened source ranges. `rg --files` located existing integration and renderer suites. The initial engine/tests path was absent; the corrected engine/audits and command searches found known hits. `docs/capabilities.md` maps existing context, steps, status and status-ledger owners. Current Node/Git, TypeScript and Vitest facilities suffice; no dependency is introduced.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Applicable evidence and comparison range | `.bkit/core/engine/commands/workflow/context.ts` | Searched `writeDiffArtifact`, `brief`, `readRuns`, `defaultRange`; opened context and diff interfaces; capability owner map | Existing context command, diffs and briefs | EXTEND | Call internal selection from the integration fixture only. Production callers stay full. |
| Truthful coverage and completion isolation | `.bkit/core/engine/commands/workflow/steps.ts` | Searched `preparePlanTick`, `Tasks`, `bodyProblem`, `finish`; opened tick preparation | Existing header/body validation and completion | EXTEND | Validate revision-bound union and reject it as production completion evidence. |
| Task ticking protection | `.bkit/core/engine/commands/workflow/tasks.ts` | Traced actual import from steps.ts and opened tasks.ts contract | Existing task-box writer | EXTEND | Candidate observations cannot tick production tasks. |
| Mandatory expansion recovery | `.bkit/core/engine/commands/workflow/status.ts` | Searched/opened `resume`, `route`, `sourceChangedSinceVerify` and resume inputs | Existing resume/router | EXTEND | Consult existing context/report pending full obligation first. |
| Candidate semantic review | `.bkit/core/prompts/bkit-build-plan-verify.md` | Read complete prompt; searched `Groups Verified`, `Tasks`, `Mode` | Existing Group/Holistic verifier and body sections | EXTEND | Keep the same helper and pins; add truthful observational coverage and mandatory expansion. |
| Workflow handoff and log inputs | `.bkit/core/workflows/bkit-build.md` | Searched `build-plan-verify`, `Read:`, `Groups Verified`; traced resume, no-plan and Steps 7–10 | Existing group/holistic loops | EXTEND | Production remains full; disabled candidate instructions retain all routes and original evidence. |
| Local lifecycle integration coverage | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Located via `rg --files`; opened real Git and tsx CLI fixture | Existing isolated checkout/report/status fixture | EXTEND | Add selection, coverage and recovery scenarios without another test harness. |
| Installed five-host lifecycle | `.bkit/core/engine/install/modules/index.integration.test.ts` | Opened existing dispatch fixture and host imports | Existing dispatcher and installed-output checks | EXTEND | Exercise candidate fixtures on installed renders without model calls. |
| Pure renderer contract | `.bkit/core/engine/render/hosts.test.ts` | Opened host-transform imports and representative tests | Existing renderer assertions | EXTEND | Check full defaults, source revisions and recovery wording in process. |
| Workflow catalog | `.bkit/core/.bkit/workflows.md` | Opened catalog rules and conventions | Existing behavior reference | EXTEND | Keep matching workflow contract in its canonical home. |
| Prompt catalog | `.bkit/core/.bkit/prompts.md` | Opened catalog rules and pin registry | Existing verifier entry | EXTEND | Describe disabled support without changing role/settings. |
| Record body documentation | `docs/data-schema.md` | Read Checkout records | Existing record table | EXTEND | Record body additions; no new schema family. |
| Diagnostics | `docs/observability.md` | Read Signals, Correlation, Error tracking | Existing command stderr and run artifacts | EXTEND | Add explicit fallback/recovery reasons to the current signal path. |
| Test documentation | `docs/testing.md` | Read tier rubric, Integration and local commands | Existing tier and coverage homes | EXTEND | Add integration/render coverage using current conventions. |

## Architecture & Component Changes

**Ledger rows:** `1236-p1-production-full`, `1236-p1-truthful-retained-coverage`, `951-holistic-base-last-clean-check`, `1236-p1-existing-engine-and-verifier`, `1236-p1-full-expansion-recovery`, `1236-model-effort-separate`, `1236-mechanical-fixes-separate`, `1236-mechanical-routing-separate`.

### Database Migrations

None.

### Build verification

All named files exist; each change is an EXTEND from Reuse Inventory. No new file, helper role or tracking system is proposed. Runtime implementation is future work subject to Gate 1.

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

**Disabled execution path for Tasks 1–4**

1. In `review.integration.test.ts`, use the existing temporary Git checkout and its `bkit` subprocess helper to run `context diff` against the reviewed base. Inspect the diff artifact and compare it with the committed range. Pass that checkout, its plan, reports, status and revisions to internal functions in the existing command modules. Only the fixture calls candidate selection in `context.ts` and candidate coverage validation in `steps.ts`. Assert their returned obligations, source revisions, full-review reasons and on-disk evidence directly.
2. In an isolated copy of the same case, submit the candidate body to the existing group and holistic `steps finish` paths with otherwise valid inputs. Check refusal for the candidate reason, unchanged task boxes and no completion row. Run a matching ordinary full report as the positive control. Keep production task input and tick semantics intact.
3. Interrupt after writing the pending full obligation to the existing fixture artifact. Start a fresh `status resume` subprocess and inspect its route, the persisted obligation and attempt counts. Exercise mismatched and completed full reports through `steps finish`. Only the matching full result may unblock continuation. These production safeguards can require full review but can never select a narrower review.
4. Use local fixture inputs without posting or dispatching an agent. No flag, setting, environment switch, new CLI output field or production candidate dispatch is added. Keep command specifications and both CLI catalogs unchanged. No `cli:sync` update is needed.

Implement selection inside the existing context module for the fixture only. Bind active run, attempt, invocation, plan/reviewed/current revisions, complete comparison range, unresolved gaps, planned checks and decisions. Check every intermediate plan revision. Allow only matching active-run evidence for ticks, and matching challenge findings/decisions for appended groups, unique task IDs and corresponding matrix rows. All earlier obligations must otherwise match exactly. Every new group gets full first review. Missing, contradictory, stale, non-ancestor, merged, partial or unexplained evidence selects full; no current `cleanBase` field is assumed.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

In existing report body sections, validate freshly checked, retained and unresolved/invalidated obligations. Each retained item records the actual source report and revision, plan identity and applicability reason. Reject incomplete, duplicate, contradictory or wrong-revision unions. A clean verdict alone is insufficient baseline proof. Candidate validation stays observational; it cannot create production completion. Preserve machine headers, gaps and `Loosened` handling.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

Reject observational candidate coverage at the existing production task-tick boundary. Existing production `Tasks` retains its fresh-review semantics; earlier IDs cannot be copied to imply new checks.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

Persist the pending full obligation in existing context/report artifacts before expansion: run/attempt/invocation; plan, reviewed and current revisions; complete range, selected sources, requested scope, required full scope, reason and destination. Resume consults it before selection/continuation. Only a matching completed applicable full report clears it. Uncertain or missing handover restarts full under the same allowances, attempts and Decision Pause.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-verify.md`

Production and first reviews remain full. Disabled candidate review follows every unresolved gap, the complete fix history, planned checks and wider contracts/docs, including unchanged affected files. Report actual fresh/retained revisions truthfully. Uncertain evidence or wider impact requires immediate full expansion and a completed full result. Keep the same helper, model/effort, gap format, verdicts and headers.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

Trace resume, no-plan conversion, Steps 7–10, remediation, task ticks and Decision Pause together. Describe disabled candidate handoff without activating it. Production dispatch keeps full inputs and reviews between challenge rounds. #1271 gate ordering remains unchanged. The workflow describes the fixture contract without invoking candidate selection.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

Keep matching catalogs, pin declarations and all five host renders aligned. Regenerate installed payloads from canonical sources.

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.integration.test.ts`

#### [MODIFY] `.bkit/core/engine/install/modules/index.integration.test.ts`

#### [MODIFY] `.bkit/core/engine/render/hosts.test.ts`

Land matrix tests with the corresponding task. Integration tests cross real temporary Git/filesystem and source CLI boundaries; render tests assert pure transformations. No model call or equivalent-coverage claim is made. Preserve production full-review cases and update only obsolete candidate assertions that mislabel retained evidence as fresh.

#### [MODIFY] `docs/data-schema.md`

#### [MODIFY] `docs/observability.md`

#### [MODIFY] `docs/testing.md`

Document existing-artifact bodies, explicit bounded diagnostics and lifecycle verification. Commit each engine output with its source. Verify the build and regenerate the installed copies in Task 5 within the approved inventory.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing artifact is replaced. Existing production full-review tests remain applicable. Tasks sweep the named test files and update obsolete in-file assertions only if they mislabel candidate retained evidence as freshly checked; no whole-file deletion is planned.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Disabled candidate selection/recovery and unchanged full production contract. |
| `.bkit/core/.bkit/prompts.md` | Candidate bodies in the same verifier role, preserving pins. |
| `docs/data-schema.md` | Existing context/report body identities, coverage and pending expansion. |
| `docs/observability.md` | Selection rejection, pending expansion and recovery reasons with owning command diagnostic prefixes. |
| `docs/testing.md` | Local lifecycle and host-render coverage; no model-boundary equivalence claim. |

No architecture, technology, cron, CI, notifications or setup update is required.

## Rollback Strategy

Code-only — `git revert` of implementation is sufficient. Production dispatch is already full throughout P-1. An interrupted candidate retains a mandatory full obligation; rollback cannot promote its partial evidence to production completion. No database, external resource or credentials require rollback.

## Agent Execution Runbook

**Integration shape:** One PR containing the coherent disabled contract is suitable. Task order is implementation advice; it introduces no merge method or extra integration gate. No task authorizes runtime changes during this planning phase.

**Shared-surface risk:** Tasks 1–3 touch high-risk shared context, completion, task-tick and resume owners. Scope new behavior to the explicit disabled Build candidate; preserve legacy production artifacts, non-Build routing, the shared diff writer's review-command caller and ordinary production `tasks tick` inputs. Tasks 1–4 retain their real-CLI and rendered-host checks; Task 5 retains built-consumer inspection. Decision order step 3: the shared callers traced in `plan-review-2.md` establish these compatibility obligations.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Disabled candidate with complete coverage and recovery

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Bind applicable evidence and complete comparison without changing production scope
  - **READ:** `docs/architecture.md`: Existing command ownership and file placement.
  - **READ:** `docs/technology.md`: Existing TypeScript, CLI and Git conventions.
  - **READ:** `docs/security.md`: Untrusted artifacts and safe subprocess arguments.
  - **READ:** `docs/testing.md`: Local boundary integration tests.
  - **READ:** `docs/data-schema.md`: Existing checkout-record identity.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Select revision-bound evidence only through the internal fixture path; validate every intermediate plan revision and complete diff, including backed ticks/challenge additions, with full fallback and production-full default.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add real-Git/source-CLI selector cases from the matrix and fix affected existing cases.
  - **DONE WHEN:** All six Task 1 matrix tests pass against real Git/source CLI; first and ordinary production repeat reviews select full, and candidate evidence records exact source/current revisions and all invalidating reasons.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `first reviews and ordinary production repeats stay full` fails on the new disabled candidate selection omitting explicit full-scope results with run/revision identity and reasons for first reviews or production repeats; the same test asserts unchanged production scope.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `local fix retains unchanged evidence at its original revision` fails on retained evidence being relabeled with the fix revision or losing its applicability reason.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `changed earlier obligation forces full even when later reverted` fails on intermediate invalidating edits remaining eligible.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `validated challenge additions receive fresh coverage` fails on matching appended tasks/tests being omitted or treated as retained.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `tick without matching active-run evidence cannot preserve eligibility` fails on a bare checkbox being accepted as review evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing stale nonancestor merged or partial evidence selects full` fails on incomplete or wrong-history evidence producing a narrowed selection.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Validate truthful coverage and prevent observational evidence from production completion
  - **READ:** `docs/architecture.md`: Completion and record owners.
  - **READ:** `docs/technology.md`: CLI conventions.
  - **READ:** `docs/security.md`: Trusted completion boundaries.
  - **READ:** `docs/testing.md`: Real CLI integration requirements.
  - **READ:** `docs/data-schema.md`: Existing report/status shapes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Validate fresh/retained/unresolved body coverage with source revisions, reject incomplete unions and keep candidate results observational.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: Refuse candidate evidence at production task ticking while preserving normal full-report behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add coverage/consumer cases and fix affected existing cases.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** All five Task 2 matrix tests pass; an unsupported union, incomplete baseline or candidate artifact cannot tick a production task or complete holistic verification.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `complete revision-bound coverage union is observational only` fails on a valid retained union being described as freshly checked or promoted to production evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing duplicate conflicting or wrong-revision coverage is refused` fails on unsupported coverage being accepted.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `incomplete CONCERNS baseline is not reusable` fails on zero failures masking missing group coverage.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unresolved gaps survive multiple fix rounds` fails on a later small diff dropping an earlier unresolved gap.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate report cannot tick tasks or complete production holistic verify` fails on an observational report mutating task boxes or recording production completion.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Make mandatory full expansion survive interruption and resume — gaps carried by TASK 6
  - **READ:** `docs/architecture.md`: Existing status/context coordination.
  - **READ:** `docs/technology.md`: Existing CLI/runtime conventions.
  - **READ:** `docs/security.md`: Artifact identity and trust boundaries.
  - **READ:** `docs/testing.md`: Real subprocess and checkout fixtures.
  - **READ:** `docs/observability.md`: Explicit bounded diagnostics and correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: Persist pending full obligation in existing context/report artifacts before expansion and emit identity/reason diagnostics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: Resume pending full obligations first; clear only on matching completed full report, restart full on uncertainty and preserve accounting/Decision Pause.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: Prevent continuation while mandatory full review lacks its completed applicable result.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add interruption/recovery cases and fix affected existing cases.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All four Task 3 matrix tests pass; on-disk pending identity survives process interruption and only the matching full result permits continuation without extra allowance.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `full obligation is durable before expansion begins` fails on expansion starting before its required full scope is persisted.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `interrupted expansion resumes full within existing allowance` fails on resume selecting narrow scope or resetting the attempt budget.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` fails on a partial or mismatched report clearing the obligation.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover restarts full without extra allowance` fails on missing provenance allowing narrow continuation or another allowance.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Align the verifier, every consumer path and five host renders under disabled support — gaps carried by TASK 7, TASK 8
  - **READ:** `docs/architecture.md`: Canonical payload and generated-host boundaries.
  - **READ:** `docs/technology.md`: Renderer and pin conventions.
  - **READ:** `docs/security.md`: Untrusted log/diff handling.
  - **READ:** `docs/testing.md`: Renderer Unit and installed-boundary Integration coverage.
  - **READ:** `docs/observability.md`: Required expansion/rejection diagnostic reasons.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: Full production default, disabled candidate fresh/retained evidence, wider contract/doc inspection and mandatory completed full expansion.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Align disabled support across resume, no-plan conversion, group/holistic remediation, task ticking and Decision Pause; retain full production dispatch and existing #1271 ordering.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Matching disabled-support contract.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: Matching verifier contract with unchanged pins.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Log/impact, prerequisite and compatibility cases.
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: Exercise the disabled lifecycle through installed Claude, OpenCode, Codex, Cursor and Antigravity output and real CLI fixtures.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Pure production-default, source-revision and recovery contract assertions.
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** All eight Task 4 matrix tests pass; every host retains full production/first review, original evidence access, mandatory full recovery, headers/gaps/Loosened and owner pauses, with no routing or model/effort change. Verify the scoped instruction entries and Build snapshot under Sensitive-file changes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selected logs preserve decisions and original evidence access` fails on active decisions or original source references disappearing from selected evidence.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unchanged callers and documentation remain reachable for expansion` fails on the selected path set excluding an affected unchanged contract or document.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `missing routing proof cannot enable holistic narrowing` fails on the new candidate selection omitting the missing-routing-prerequisite reason and explicit full-scope result; the same test asserts that production holistic review remains full.
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `disabled candidate lifecycle survives all five host renders` fails on a rendered host losing coverage or interruption/recovery constraints.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `headers gaps loosened handling and decision pauses remain compatible` fails on the new candidate coverage body or pending-full state not being handled with the existing header, gap, loosened and owner-pause contract; the same test checks ordinary production compatibility.
    - `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` fails on rendered instructions omitting the new explicit disabled-candidate isolation from production completion; the same test retains full group/holistic scope and unchanged model/effort pins. Full defaults alone are regression assertions, not the planned red trigger.
    - `.bkit/core/engine/render/hosts.test.ts` `candidate instructions retain exact source-revision evidence` fails on transformed instructions implying retained evidence was checked at the current revision.
    - `.bkit/core/engine/render/hosts.test.ts` `generated candidate instructions retain mandatory full recovery` fails on transformed instructions allowing an interrupted fallback to pass without completion.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Document and regenerate the completed disabled contract — gaps carried by TASK 9
  - **READ:** `docs/architecture.md`: Source and generated-artifact ownership.
  - **READ:** `docs/technology.md`: Build/output and current dependencies.
  - **READ:** `docs/security.md`: Public tracked-content boundaries.
  - **READ:** `docs/deployments.md`: Existing local gates and dist policy.
  - **READ:** `docs/testing.md`: Required complete local gate and failing-first versus preservation assertions.
  - **UPDATE:** `docs/data-schema.md`: Existing context/report body fields and pending full obligation.
  - **UPDATE:** `docs/observability.md`: Existing command diagnostics, reason and identity fields.
  - **UPDATE:** `docs/testing.md`: Integration lifecycle and five-host fixture coverage.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** All Documentation Updates rows match the implemented contract; `pnpm bkit:gate:static-unit-integration` and `bkit check` pass with recorded output; `pnpm build`, scratch-consumer install/upgrade using the built CLI, and inspection of every host's generated verification artifacts show full production defaults; existing dist/drift checks pass without unrelated permission or hook edits. Every Automated Tests box has proof for Gate 4. Check the generated manifest against the exact hash scope under Sensitive-file changes.
  - **TEST FIRST:** n/a — documentation and generated artifacts only; behavioral tests land in Tasks 1–4, and regenerated output is not a failing-first test.

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Takeover tests, owner-approved text ceilings, and full local gate

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Update Task 3 full-report clearing fixture timing per owner Q89 A
  - **READ:** `docs/plans/202612/logs/1236-build-verify-narrower/build-decision-1-2.md`: Decision pause context and Q2 fix-now direction.
  - **READ:** `.bkit/core/engine/commands/workflow/step-table.ts`: Build group-gate ordering before advancing past Step 8.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Keep the original red evidence, test name, pending-marker, identity, rejection, and row-count assertions; require pending full recovery to clear while the build remains at `build-plan-verify`, then supply a passing `build-group-gate` row in the disposable history and assert the build advances.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/review.integration.test.ts` passes all 29 cases including `only applicable completed full report clears pending expansion`, preserving all 22 other planned cases and existing Step 8 group-gate ordering.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `only applicable completed full report clears pending expansion` fails on clearing pending expansion before a passing `build-group-gate` row or failing to advance after that gate passes.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Align Task 4 rendered verifier model-pin assertion with current dev (`claude-opus-5-6`)
  - **READ:** `docs/plans/202612/logs/1236-build-verify-narrower/build-decision-1-2.md`: Decision pause context and Q3 fix-now direction.
  - **READ:** `.bkit/core/prompts/bkit-build-plan-verify.md`: Current `model: claude-opus-5-6`, `effort: high`, `maxTurns: 100` frontmatter on `dev`.
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: Update `disabledCandidateVerifiers()` to use `parseModelLookupForColumn(catalog, "Anthropic")` for Claude and update `production full contract remains in every rendered verifier` to assert `model: claude-opus-5-6` while keeping all production full-scope and disabled-candidate isolation assertions intact.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/engine/render/hosts.test.ts` passes all 151 cases including `production full contract remains in every rendered verifier` with `model: claude-opus-5-6`, `effort: high`, and `maxTurns: 100` preserved across all five hosts.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `production full contract remains in every rendered verifier` fails on rendered verifier instructions omitting the disabled-candidate isolation or mismatching current `model: claude-opus-5-6` / `effort: high` / `maxTurns: 100` pins.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Apply owner-approved Q188 B text-ceiling raise in `scripts/gate/bkit-text-ceiling.json`
  - **READ:** `docs/plans/202612/logs/1236-build-verify-narrower/build-decision-1-2.md`: Owner Q188 B (`Fix now`) approval for raising `prompts` to `86683` and `workflows` to `58603`.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: Run `pnpm bkit:text:ceiling update --reason 'Disabled candidate verify contract in prompt and workflow for #1236' --approved prompts=86683 --approved workflows=58603` so `prompts` is `86683`, `workflows` is `58603`, and `rules` remains `5844`.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm bkit:text:ceiling check` exits 0 with `rules=5844`, `prompts=86683`, and `workflows=58603` recorded in `scripts/gate/bkit-text-ceiling.json` with the approved reason.
  - **TEST FIRST:** n/a — owner-approved sensitive-file ceiling update (Q188 B); verified by `pnpm bkit:text:ceiling check` and `pnpm bkit:gate:static-unit-integration`.

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Verify full local gate suite and check drift after Tasks 6–8 land
  - **READ:** `docs/testing.md`: Local gate and drift checks.
  - **UPDATE:** `docs/plans/202612/logs/1236-build-verify-narrower/build-plan-tasks-2-log.md`: Record passing output for `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check`.
  - **DEPENDS ON:** 5, 6, 7, 8
  - **DONE WHEN:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with recorded output and 0 drift.
  - **TEST FIRST:** n/a — verification gate run; behavioral tests land in Tasks 1–4 and takeovers 6–7.

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** `steps finish --commit=auto` commits stale `## Full Review Handover` and `## Pending Full Review` markers before clearing them, leaving a dirty tree and resurrecting the pending obligation on clean checkouts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2624` · **Round:** 1
  - **DONE WHEN:** `bkit steps finish` clears `pendingFull` handover sections before `writeStepRow` commits (recording original contents and restoring them if `writeStepRow` throws or returns non-OK, matching `planTick` at `steps.ts:2570-2600`), so `--commit=auto` commits the cleared `sourceReport` and `artifact`, leaves a clean working tree, and never leaves a committed handover marker in `HEAD`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `completed full report with commit=auto commits cleared handover and leaves working tree clean` fails on `git show HEAD:<sourceReport>` still containing `## Full Review Handover` and `git status --porcelain` showing uncommitted edits to `sourceReport` and `artifact` after `steps finish --commit=auto` succeeds.

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Uncertain handover (`pending.input === null`), an intervening committed `build-decision`, or an open takeover permanently deadlocks `bkit steps finish` — gaps carried by TASK 27
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:346` · **Round:** 1
  - **DONE WHEN:** When `pending.input === null`, `candidateFullCompletionProblem` accepts a completed full verification report matching the expected step (`build-plan-verify` / `build-plan-verify-holistic`), known group, `HEAD` revision, `scope: "full"`, `observational: false`, `retained: []`, and complete fresh coverage of every task in scope (rejecting incomplete or candidate reports) so a restarted full review can clear the uncertain obligation; when `HEAD` advances after an allowed `build-decision` commit, `candidateFullCompletionProblem` accepts a full report covering `HEAD` with `input.currentRevision` as an ancestor of `HEAD`; and when `openTakeover` routes resume to Step 7 (`build-plan-tasks` / `build-plan-tests`), `steps finish` allows takeover execution without clearing `pendingFull` early.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` fails on `steps finish` returning `EXIT_INVALID` permanently when `## Full Review Handover` is truncated/conflicting (`pending.input === null`) or after a `build-decision` step commits and advances `HEAD` past `input.currentRevision`.

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Unfenced heading regexes break live production `steps finish`, `tasks tick`, and `status resume` when reports quote `## Review Coverage` or `## Full Review Handover` inside code fences, and `persistCandidateFullReview` appends after `===== END UNTRUSTED =====`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:574` · **Round:** 1
  - **DONE WHEN:** `candidateSection`, `withoutCandidateSection`, `readCandidateCoverage`, `candidateCompletionProblem`, and `pendingCandidateFullReviews` ignore markdown code fences and `===== BEGIN UNTRUSTED =====` … `===== END UNTRUSTED =====` blocks (matching fence-aware section scanning in `review-findings.ts`), and `persistCandidateFullReview` places `## Pending Full Review` before any untrusted fence so `===== END UNTRUSTED =====` remains the last line of the context artifact and untrusted diff text cannot collide with handover parsing or removal.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `fenced headings in production reports and untrusted diffs do not trigger candidate guards` fails on a normal production `build-plan-verify` report quoting `## Review Coverage` or `## Full Review Handover` inside a fenced code block in `## Notes` being rejected by `steps finish` or deadlocking the next step, and on an untrusted diff block containing `## Pending Full Review` breaking `pendingCandidateFullReviews` after `selectCandidateReview` + `persistCandidateFullReview`.

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `selectCandidateReview` rejects every real `bkit steps finish` plan tick by checking a nonexistent `row.tasks` field and silently retains unbacked unticked tasks (`[x]` to `[ ]`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:764` · **Round:** 1
  - **DONE WHEN:** `selectCandidateReview` validates newly ticked tasks against the verified `Tasks:` header of the active-run `sourceReport` bound to the `DONE` `build-plan-verify` `step-done` row at `reviewedRevision` (without requiring a nonexistent `row.tasks` field in `status.jsonl`), normalizes `[xX]` consistently with `plan-blocks.ts:304`, and rejects any untick (`!next?.done && task.done`) as an invalidating earlier-obligation change forcing full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `steps-finish tick is accepted while unbacked untick forces full` fails on `selectCandidateReview` forcing full review with `tick lacks matching active-run evidence` after a real `bkit steps finish --step=build-plan-verify --plan=...` ticks Task 1 (writing a real `status.jsonl` row with no `tasks` field), and on `selectCandidateReview` returning `scope: "candidate"` with Task 1 retained when a commit unticks `[x]` back to `[ ]`.

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** `selectCandidateReview` omits `planRevision..reviewedRevision` and `reviewedRevision` itself from intermediate plan checks (running zero iterations when `reviewedRevision === currentRevision`) and skips diff verification when `expectedDiff` is empty — gaps carried by TASK 28
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:740` · **Round:** 1
  - **DONE WHEN:** `selectCandidateReview` verifies `planRevision` is an ancestor of `reviewedRevision` with no merges across `planRevision..currentRevision`, validates every plan snapshot across `planRevision..currentRevision` inclusive of `reviewedRevision` and `currentRevision` (including when `reviewedRevision === currentRevision`), and verifies `input.diff` matches the empty-diff artifact format rather than skipping comparison whenever `expectedDiff.trim()` is empty.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` fails on `selectCandidateReview` returning `scope: "candidate"` with retained Task 1 when Task 1's `DONE WHEN` changes between `planRevision` and `reviewedRevision` (both when reverted at `currentRevision` and when `reviewedRevision === currentRevision`), when `planRevision` is on a non-ancestor branch, or when a docs-only range supplies a stale `input.diff` containing code hunks.

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Group 3 takeover test-fixture fixes

<!-- bkit:task 27 start -->

- [x] **TASK 27:** Fix Task 11 test fixture to supply an answered decision file for `build-decision`
  - **READ:** `docs/plans/202612/logs/1236-build-verify-narrower/build-decision-1-3.md`: Q1 fix-now direction.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: In `restarted full review clears uncertain handover and survives build-decision commit`, answer Q1 in the disposable decision file before calling `steps finish --step=build-decision --field=route=continue` while keeping all uncertain-handover clearing and `build-decision` commit survival assertions intact.
  - **DEPENDS ON:** 11
  - **DONE WHEN:** `restarted full review clears uncertain handover and survives build-decision commit` passes in `.bkit/core/engine/commands/workflow/review.integration.test.ts`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` fails on an uncertain handover failing to clear or a committed `build-decision` blocking a restarted full review.

<!-- bkit:task 27 end -->

<!-- bkit:task 28 start -->

- [x] **TASK 28:** Isolate Task 14 test fixture commit from `candidateFixture()` helper
  - **READ:** `docs/plans/202612/logs/1236-build-verify-narrower/build-decision-1-3.md`: Q2 fix-now direction.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: In `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full`, avoid committing `src/b.ts = "export const b = 3;"` before calling `candidateFixture()` so the helper produces its real diff, while keeping all `planRevision`, same-revision repeat, and stale empty-range diff assertions intact.
  - **DEPENDS ON:** 14
  - **DONE WHEN:** `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` passes in `.bkit/core/engine/commands/workflow/review.integration.test.ts`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` fails on intermediate `planRevision` edits, same-revision repeats, or stale empty-range diffs not forcing full scope.

<!-- bkit:task 28 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** Unresolved-gap validation trusts `## Review Coverage` JSON without cross-checking `## Identified Gaps Log` or `Failures`, allowing failed baseline tasks to be retained as clean and making `read.text.includes(gap.gap)` tautological
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:720` · **Round:** 1
  - **DONE WHEN:** Both `selectCandidateReview` (for `sourceReport`) and `validateCandidateCoverage` (for `report`) cross-check `unresolved` entries against the actual gap lines under `## Identified Gaps Log` (outside `## Review Coverage`) and the header/status `Failures` count, rejecting any baseline or candidate report whose `unresolved` array omits a logged gap, cites a phantom gap absent from `## Identified Gaps Log`, or contradicts recorded failure counts.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected` fails on `selectCandidateReview` retaining failed Task 1 as `scope: "candidate"` when `sourceReport` has `Verdict: FAIL`, `Failures: 2`, and Task 1 + Task 2 gaps in `## Identified Gaps Log` while `baseline.unresolved` omits Task 1, and on `validateCandidateCoverage` returning `valid: true` when `coverage.unresolved` lists a gap while `## Identified Gaps Log` is `None` or omits a gap present in `## Identified Gaps Log`.

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Uncontained relative, absolute, and symlinked paths in candidate evidence and handover handlers let crafted inputs read external or secret files into tracked artifacts and overwrite files outside the checkout
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:264` · **Round:** 1
  - **DONE WHEN:** Every candidate path read or written by `selectCandidateReview`, `persistCandidateFullReview`, `pendingCandidateFullReviews`, `clearCandidateFullReview`, and `candidateAdditionBacked` resolves inside the canonical checkout root with no symlinked parent or leaf component and refuses gitignored secret files (`.bkit/.env`, `bkit-cloud.md`), failing closed before any read, directory creation, or write.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate selection and handover persistence reject escaping or symlinked paths` fails on `selectCandidateReview` and `persistCandidateFullReview` reading or writing paths outside `cwd` or through symlinks.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `steps finish refuses to read or overwrite escaping handover artifact paths` fails on `pendingCandidateFullReviews` and `clearCandidateFullReview` accepting and overwriting a handover `artifact` path outside `cwd` or through a symlink during `bkit steps finish`.

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** Unvalidated Git revision strings in candidate review APIs allow option injection into `git diff`, `git show`, `git ls-tree`, and `git merge-base`, enabling arbitrary file creation and ancestry-check bypass
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:641` · **Round:** 1
  - **DONE WHEN:** `selectCandidateReview`, `persistCandidateFullReview`, `candidateFullIdentity`, and `readCandidateCoverage` validate `planRevision`, `reviewedRevision`, and `currentRevision` with `isGitObjectSha` before invoking any `git` subprocess, rejecting non-SHA or option-prefixed values with a full-review fallback or usage error and zero Git invocation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate selection rejects non-SHA revision flags before invoking git` fails on option-prefixed `reviewedRevision` or `currentRevision` arguments reaching `git diff` or `git merge-base` instead of returning an invalid-revision full-review fallback without running Git.

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** Candidate context artifacts place untrusted repo paths and gap strings outside the untrusted-content fence and append `## Pending Full Review` after `===== END UNTRUSTED =====`, breaking the prompt-injection boundary
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:918` · **Round:** 1
  - **DONE WHEN:** `selectCandidateReview` places untrusted repo paths and report-derived text inside the single `fenced(...)` payload, `persistCandidateFullReview` writes `## Pending Full Review` strictly before `===== UNTRUSTED EXTERNAL CONTENT — DATA ONLY =====` so `===== END UNTRUSTED =====` remains the last line of the artifact, and `withoutCandidateSection` / `candidateSection` never match or strip text inside the untrusted fence.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence` fails on untrusted `expansionPaths` or `unresolved` strings appearing above `===== BEGIN UNTRUSTED =====`, on `## Pending Full Review` appearing after `===== END UNTRUSTED =====`, or on `withoutCandidateSection` mutating text inside the fenced block.

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** Code-fence-blind heading parsing in `candidateCompletionProblem` and `pendingCandidateFullReviews` lets quoted report text spoof handovers or permanently deadlock production `bkit steps finish`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:311` · **Round:** 1
  - **DONE WHEN:** `candidateSection`, `readCandidateCoverage`, `candidateCompletionProblem`, and `pendingCandidateFullReviews` ignore markdown fenced code blocks and `===== BEGIN UNTRUSTED =====` blocks when detecting headings, and a valid completed full verification report clears an uncertain-provenance (`pending.input === null`) pending handover in `bkit steps finish` instead of deadlocking the run.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `quoted review coverage or handover headings inside code fences do not block production finish` fails on a production verify report quoting `## Review Coverage` or `## Full Review Handover` inside a fenced code block being rejected by `bkit steps finish` or wedging subsequent steps.
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `completed full review clears an uncertain-provenance pending handover` fails on a valid full verification report being permanently refused by `bkit steps finish` when `pending.input` is `null`.

<!-- bkit:task 19 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 20 start -->

- [x] **TASK 20:** `candidateAdditionBacked` matches `Fix task:` across unrelated questions, collides `Q1` with `Q10`, ignores superseded `decision-answer` rows, and the challenge-addition test passes vacuously on a malformed fixture — gaps carried by TASK 29
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:600` · **Round:** 1
  - **DONE WHEN:** `candidateAdditionBacked` folds `decision-answer` rows to the latest winning answer per `(file, q)`, matches the exact `**Q{q}\b` question block (bounded by the next `**Q\d+\b`, heading, or EOF), verifies `^Fix task: {task}$` and the challenge finding id inside that question block only, and `validated challenge additions receive fresh coverage` uses a valid runbook/matrix/diff fixture that achieves `scope: "candidate"` with Task 1 retained and Task 3 freshly reviewed at `scope: "full"`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `challenge addition requires folded Fix now answer on its own question block` fails on `selectCandidateReview` returning `scope: "candidate"` when a multi-question decision file answers `Q1` (`C1-1`, `Fix task: 3`) `Fix now` and `Q2` (`C1-2`, `Fix task: 4`) `Accept` (with Task 4 referencing `C1-1`), or when an earlier `Q1` `Fix now` row is superseded by a later `decision-answer` row answering `Stop`.

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `persistCandidateFullReview` wipes `## Full Review Handover` when `artifact === sourceReport`, skips reset checks on secondary identity fields and uncertain handovers, and persists local `cwd` contrary to `docs/data-schema.md`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:246` · **Round:** 1
  - **DONE WHEN:** `persistCandidateFullReview` omits `cwd` from serialized handover JSON (and `candidateFullIdentity` does not require `cwd` on disk, matching `docs/data-schema.md:58`), reads the updated file when `artifact` resolves to `sourceFile` so both `## Full Review Handover` and `## Pending Full Review` survive, and rejects identity mutations across all identity fields (`planRevision`, `reviewedRevision`, `sourceReport`, `destinationReport`, `artifact`) as well as overwriting while an uncertain (`input === null`) handover is pending.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting` fails on `pendingCandidateFullReviews` returning `[]` when `input.artifact === input.sourceReport`, on persisted JSON containing `cwd`, and on a second `persistCandidateFullReview` call silently overwriting `destinationReport`.

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** CRLF (`\r\n`) files break `readCandidateCoverage`, `candidateSection`, and `clearCandidateFullReview`, and `withoutCandidateSection` concatenates subsequent `## ` headings onto the preceding line
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:136` · **Round:** 1
  - **DONE WHEN:** `candidateSection`, `withoutCandidateSection`, and `readCandidateCoverage` accept `\r?\n` line endings cleanly, and `withoutCandidateSection` preserves a blank-line boundary before any following `## ` heading so removing a non-terminal section never corrupts markdown headings.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared` fails on `readCandidateCoverage` returning `null` for a CRLF report, `clearCandidateFullReview` leaving `## Full Review Handover` intact on a CRLF file, and clearing a non-terminal handover concatenating the preceding line onto `## Identified Gaps Log`.

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** `persistCandidateFullReview` writes the absolute local checkout path (`cwd`) into tracked verification reports and context artifacts, leaking local username and consumer path metadata
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:270` · **Round:** 1
  - **DONE WHEN:** `persistCandidateFullReview` omits `cwd` from both `## Full Review Handover` and `## Pending Full Review` JSON bodies, `candidateFullIdentity` validates serialized handover records without requiring `cwd` on disk, and `pendingCandidateFullReviews` binds the runtime `cwd` argument when loading them.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `pending full review persistence omits local cwd path from tracked reports` fails on `persistCandidateFullReview` writing `input.cwd` or a `cwd` property into `CANDIDATE_SOURCE` or `CANDIDATE_CONTEXT`.

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** `candidateCompletionProblem` allows `partial: true`, empty `fresh`, and duplicate task coverage in `## Review Coverage` to pass production verification and tick plan tasks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:577` · **Round:** 1
  - **DONE WHEN:** `candidateCompletionProblem` refuses any `## Review Coverage` block with `partial === true`, empty `fresh`, or duplicate task numbers in `fresh`, so neither `bkit steps finish` nor `bkit tasks tick --green` accepts truncated or empty coverage blocks.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `production verification and task ticking refuse partial or empty review coverage blocks` fails on `bkit steps finish` and `bkit tasks tick --green` accepting a `scope: "full", observational: false` coverage block with `partial: true`, `fresh: []`, or duplicate task entries in `fresh`.

<!-- bkit:task 24 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Group 6 Task 20 takeover test-fixture fix

<!-- bkit:task 29 start -->

- [x] **TASK 29:** Update Group 1 challenge-addition test fixture to use a folded `Fix now` answer block
  - **READ:** `docs/plans/202612/logs/1236-build-verify-narrower/build-decision-1-4.md`: Q1 fix-now direction.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Update `validated challenge additions receive fresh coverage` so its disposable decision file provides a valid folded `Fix now` answer block for the appended challenge task, asserting `scope: "candidate"` with the appended task in fresh coverage and unchanged tasks retained.
  - **DEPENDS ON:** 20
  - **DONE WHEN:** `validated challenge additions receive fresh coverage` passes in `.bkit/core/engine/commands/workflow/review.integration.test.ts` and asserts `scope: "candidate"` under the tightened `candidateAdditionBacked` check.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `validated challenge additions receive fresh coverage` fails on a validated challenge addition backed by a folded `Fix now` answer not receiving fresh coverage with `scope: "candidate"`.

<!-- bkit:task 29 end -->

<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Challenge round 1 findings

<!-- bkit:task 25 start -->

- [x] **TASK 25:** Unbound `Fix task` matching, unanchored question regexes, and unfolded answers in `candidateAdditionBacked` let unapproved or superseded challenge tasks bypass owner authorization
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:587` · **Round:** 1
  - **DONE WHEN:** `candidateAdditionBacked` validates `row.q` as a positive safe integer, folds `decision-answer` rows per `(file, q)` so only the latest active owner `Fix now` answer (`assumed: false`) counts, and requires both the challenge finding ID and `Fix task: {task}` to belong to that exact `**Q{q}\b` section.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `challenge task addition requires an active owner Fix now answer for that exact question and task` fails on `selectCandidateReview` accepting an added task whose `Fix task` belongs to a `Stop`-answered question in the same decision file or whose `Fix now` answer was later superseded.

<!-- bkit:task 25 end -->
<!-- bkit:task 26 start -->

- [x] **TASK 26:** Unbounded, unredacted `reason` and `invocation` strings written to stderr in `status.ts` and `context.ts` allow log or CI-command injection and secret/PII disclosure
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:1169` · **Round:** 1
  - **DONE WHEN:** Diagnostic log emissions in `status.ts:1169-1172` and `context.ts:282-284,928` pass dynamic `reason` and `invocation` fields through `scrubSecrets`, collapse CR/LF and control characters to single spaces, and enforce a bounded length so stderr remains single-line, secret-scrubbed, and free of local home paths.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `pending full review diagnostics scrub secrets and collapse newlines within bounded length` fails on `persistCandidateFullReview` and `bkit status resume` emitting multi-line, unbounded, or unredacted token and local-path text from `reason` or `invocation` to stderr.

<!-- bkit:task 26 end -->
<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 2 findings

<!-- bkit:task 30 start -->

- [x] **TASK 30:** `candidateAdditionBacked` rejects every real `bkit decisions apply --by=owner --fix-task=...` challenge decision and accepts pre-counts or non-challenge answers
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1007` · **Round:** 2
  - **DONE WHEN:** `candidateAdditionBacked` accepts real `bkit decisions apply --by=owner --fix-task=Q{q}={task}` rows where `assumed` is omitted (`undefined`) or `false` (rejecting `assumed === true`, non-boolean `assumed`, or `rejected === true`) and `row.fixTask === task.task` (keeping legacy `^Fix task: {task}$` fallback inside `block` only when `row.fixTask === undefined`), ignores `decision-answer` rows recorded before the file's first `decision-counts` row (using canonical contained paths to match `decision-counts`), and verifies the decision file header is a challenge pause (`Question: CHALLENGE` / `From: challenge`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers` fails on `selectCandidateReview` returning `scope: "full"` for a valid modern challenge decision (no `Fix task:` line in the markdown, `decision-answer` row carrying `by: "owner"` and `fixTask: 3` with `assumed` omitted) and on accepting a `decision-answer` row recorded before `decision-counts` or in a non-challenge decision file.

<!-- bkit:task 30 end -->
<!-- bkit:task 31 start -->

- [x] **TASK 31:** Open takeover with an active pending full review still deadlocks `bkit steps finish` on the takeover group's verify and gate steps, and `shouldClearPendingFull` clears all pending handovers indiscriminately
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1730` · **Round:** 2
  - **DONE WHEN:** While `hasOpenTakeover` is true and a pending full review exists on another group or holistic scope, `bkit steps finish` permits the open takeover group's `build-plan-tests`, `build-plan-tasks`, `build-plan-verify`, `build-group-gate`, and `build-plan-gaps-remediate` steps so the takeover task can be verified and ticked `[x]`, and `shouldClearPendingFull` clears only the specific `pendingFull` entries actually satisfied by that `steps finish` invocation rather than clearing unrelated pending handovers early.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `open takeover group finishes verify and gate without clearing unrelated pending full review` fails on `bkit steps finish --step=build-plan-verify --group=2` exiting `EXIT_INVALID` (permanently preventing Task 3 from being ticked and keeping `bkit status resume` stuck at `build-plan-tasks`), and verifies Group 1's `## Full Review Handover` and `## Pending Full Review` remain intact until Group 1's completed full report finishes.

<!-- bkit:task 31 end -->
<!-- bkit:task 32 start -->

- [x] **TASK 32:** Unanchored heading regex (`^## ${heading}\b`), code-fence `FENCE_OPEN` cutoff, and unparsed gap-count/fenced lines in `candidateHeadingSections` and `candidateIdentifiedGaps` reject valid production reports and drop logged gaps — gaps carried by TASK 41
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:189` · **Round:** 2
  - **DONE WHEN:** `candidateHeadingSections` anchors headings to exact line matches (`^## ${heading}[ \t]*$`) so prose headings like `## Review Coverage Notes` or `## Full Review Handover Notes` never trigger candidate guards or uncertain handovers, tracks markdown code fences separately from untrusted-content fences so `===== BEGIN UNTRUSTED =====` quoted inside a code fence never terminates a section or orphans a closing fence in `withoutCandidateSection`, and `candidateIdentifiedGaps` skips fenced code lines and the prompt-permitted leading gap-count line (matching `steps.ts:1541`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` fails on a normal production `build-plan-verify` report with `## Review Coverage Notes` being rejected by `bkit steps finish`, on `## Full Review Handover Notes` creating an uncertain pending handover, and on `## Identified Gaps Log` with a leading `1 gap:` line or a fenced `===== BEGIN UNTRUSTED =====` snippet before a second gap being misparsed or truncated.

<!-- bkit:task 32 end -->
<!-- bkit:task 33 start -->

- [x] **TASK 33:** `candidateFullCompletionProblem` trusts arbitrary `coverage.plan` and omits `coverage.run` on uncertain handovers, skips `candidateUnresolvedGapProblems` in both branches, and deadlocks on non-positive or non-integer `link.group`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:691` · **Round:** 2
  - **DONE WHEN:** When `pending.input === null`, `candidateFullCompletionProblem` binds `coverage.plan` to the active run's plan (via canonical contained path) and `coverage.run` to the active build run number instead of trusting self-declared `coverage.plan`, `pendingCandidateFullReviews` accepts `link.group` only when `Number.isSafeInteger(link.group) && link.group > 0` (else `null`), and both branches of `candidateFullCompletionProblem` enforce `candidateUnresolvedGapProblems(read.text, coverage.unresolved)` before clearing a pending full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group` fails on an uncertain handover being cleared by a report naming a different committed 1-task plan with `run: 99`, on a `FAIL` full report with `unresolved: []` contradicting `## Identified Gaps Log` clearing a pending handover, and on a corrupted handover with `"group": 0` permanently blocking `steps finish --group=1`.

<!-- bkit:task 33 end -->
<!-- bkit:task 34 start -->

- [x] **TASK 34:** Unclosed code fences or stray untrusted-fence openers hide `## Review Coverage` and `## Full Review Handover`, letting candidate reports pass production completion and erasing mandatory full-review handovers
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:168` · **Round:** 2
  - **DONE WHEN:** `ignoredCandidateLines` suppresses only markdown code fences that have a matching closing fence and untrusted blocks that have a closing `===== END UNTRUSTED =====` after their opening `===== BEGIN UNTRUSTED =====`, and `writeCandidateSection` ensures persisted `## Full Review Handover` and `## Pending Full Review` sections are never written inside an open fence, so an unclosed fence or stray opener never hides `## Review Coverage` from `candidateCompletionProblem` or hides a persisted handover from `pendingCandidateFullReviews`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers` fails on an observational candidate report preceded by an unclosed code fence or stray `===== BEGIN UNTRUSTED =====` passing `candidateCompletionProblem`, `bkit steps finish`, and `bkit tasks tick --green`, and on `persistCandidateFullReview` against a source report with an unclosed code fence leaving `pendingCandidateFullReviews` empty.

<!-- bkit:task 34 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Group 9 Task 32 takeover test-fixture fix

<!-- bkit:task 41 start -->

- [x] **TASK 41:** Takeover Task 32 planned test fixture `proseReport` to include required `## Notes` section
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: Add a non-empty `## Notes` section to `proseReport` inside `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` while preserving every existing assertion so `bkit steps finish` passes report-section validation after `candidateCompletionProblem(proseReport)` succeeds.
  - **DONE WHEN:** `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` in `.bkit/core/engine/commands/workflow/review.integration.test.ts` passes with `proseReport` including `## Notes` and all original assertions intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` fails on a normal production `build-plan-verify` report with `## Notes` and `## Review Coverage Notes` being rejected by `bkit steps finish`, on `## Full Review Handover Notes` creating an uncertain pending handover, and on `## Identified Gaps Log` with a leading `1 gap:` line or a fenced `===== BEGIN UNTRUSTED =====` snippet before a second gap being misparsed or truncated.

<!-- bkit:task 41 end -->

<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Challenge round 2 findings

<!-- bkit:task 35 start -->

- [x] **TASK 35:** Case-sensitive secret-file denylist in `resolveContainedCandidatePath` lets case-varied `.bkit/.env` and `bkit-cloud.md` paths read or overwrite live secrets on case-insensitive filesystems, and omits `harvest/` and `.envrc`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:295` · **Round:** 2
  - **DONE WHEN:** `FORBIDDEN_CANDIDATE_PATH_RE` matches case-insensitively across `.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`, and `harvest/**`, so `resolveContainedCandidatePath` returns `null` regardless of letter casing on all operating systems and `selectCandidateReview`, `persistCandidateFullReview`, and `clearCandidateFullReview` never read or overwrite secret or consumer-data files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate path containment rejects case-varied secret files, envrc, and harvest paths` fails on `resolveContainedCandidatePath` accepting case-varied `.bkit/.env`, `bkit-cloud.md`, `.git/config`, `.envrc`, and `harvest/consumers.md`, and on `selectCandidateReview` reading live secret or consumer-data contents into the context artifact.

<!-- bkit:task 35 end -->
<!-- bkit:task 36 start -->

- [x] **TASK 36:** Uncertain-provenance handover recovery downgrades holistic and group obligations and clears against report-supplied `coverage.plan` and unchecked `coverage.run`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:643` · **Round:** 2
  - **DONE WHEN:** `pendingCandidateFullReviews` preserves fallback `mode` and `group` from the owning active-run `step-done` row (`build-plan-verify-holistic` vs `build-plan-verify` and `step.group`) whenever handover JSON is truncated or invalid, and `candidateFullCompletionProblem` binds uncertain-handover completion to the active build run number and the run's actual `--plan` / `readRunPlan(file)` path instead of trusting `coverage.plan` or skipping `coverage.run`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover preserves holistic or group scope and requires active-run plan and run match` fails on a truncated holistic handover being downgraded to `mode: "group"` and cleared by a Group 1 report, and on an uncertain handover clearing against a different plan in `HEAD` or a mismatched `coverage.run`.

<!-- bkit:task 36 end -->
<!-- bkit:task 37 start -->

- [x] **TASK 37:** `candidateCompletionProblem` and `readCandidateCoverage` allow stale or non-SHA `fresh[].revision` and empty `plan` to complete production verification and tick plan tasks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:950` · **Round:** 2
  - **DONE WHEN:** `candidateObligation` requires `isGitObjectSha(value.revision)`, `readCandidateCoverage` requires a non-empty `plan` string, and `candidateCompletionProblem` refuses any `## Review Coverage` block where any `fresh` entry's `revision` differs from `coverage.currentRevision` so stale/retained revisions smuggled into `fresh` cannot pass production `bkit steps finish` or `bkit tasks tick --green`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage` fails on `bkit steps finish` and `bkit tasks tick --green` accepting a `scope: "full", observational: false` report whose `fresh` item carries `reviewedRevision` (`!== currentRevision`) or `""`, or whose `plan` is `""`.

<!-- bkit:task 37 end -->
<!-- bkit:task 38 start -->

- [x] **TASK 38:** `selectCandidateReview` misses intermediate `[ ] -> [x] -> [ ]` untick sequences due to baseline-only comparison and non-chronological `planSnapshots` ordering
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1244` · **Round:** 2
  - **DONE WHEN:** `selectCandidateReview` walks plan snapshots in chronological commit order from `planRevision` through `planCommits` (ensuring `reviewedRevision` and `currentRevision` appear in history order) and tracks each original task's previous `done` state across successive snapshots so any `[x] -> [ ]` untick — including `[ ] -> [x] -> [ ]` after a backed tick — forces full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order` fails on `selectCandidateReview` returning `scope: "candidate"` with Task 1 retained when Task 1 starts `[ ]` at `planRevision === reviewedRevision`, is ticked `[x]` by a real `steps finish` commit, and is then unticked back to `[ ]` in the next commit.

<!-- bkit:task 38 end -->
<!-- bkit:task 39 start -->

- [x] **TASK 39:** `bkit steps finish` passes `ctx.cwd` instead of repo root `top` to `pendingCandidateFullReviews`, silently bypassing pending full review enforcement from any checkout subdirectory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1729` · **Round:** 2
  - **DONE WHEN:** `finish()` in `steps.ts` resolves `const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` (matching `status.ts:1124,1168`) and passes `top` to `pendingCandidateFullReviews`, `candidateFullCompletionProblem`, `clearCandidateFullReview`, and backup path resolution so running `bkit steps finish` from a subdirectory cannot silently skip an active pending full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `steps finish enforces pending full review when invoked from a checkout subdirectory` fails on running `bkit steps finish --step=build-group-gate --file=../docs/plans/.../status.jsonl --workflow=build --group=1 --attempt=2 --verdict=PASS --commit=none` with `cwd` set to `<repo>/src` exiting 0 and recording a `DONE` row while a pending full review is active.

<!-- bkit:task 39 end -->
<!-- bkit:group 11 end -->

<!-- bkit:group 12 start -->

### TASK GROUP 12: Challenge round 2 findings

<!-- bkit:task 40 start -->

- [x] **TASK 40:** `selectCandidateReview` (and `validateCandidateCoverage`) destructively overwrites `sourceReport`, `status`, `plan`, `diff`, or `destinationReport` when `input.artifact` aliases them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1425` · **Round:** 2
  - **DONE WHEN:** `selectCandidateReview` refuses to overwrite `artifactFile` (and records a reason or skips writing `# Selected context`) whenever `artifactFile` resolves to the same path as `sourceFile`, `statusFile`, `planFile`, `diffFile`, or `destFile`, and `validateCandidateCoverage` does not mutate `input.artifact` on disk during read-only coverage validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts` fails on calling `selectCandidateReview({ ...input, artifact: CANDIDATE_SOURCE })` or `validateCandidateCoverage({ ...input, artifact: CANDIDATE_DEST, report: CANDIDATE_DEST })` overwriting the verification report with `# Selected context` and wiping its `Verdict:` and `## Review Coverage` sections.

<!-- bkit:task 40 end -->
<!-- bkit:group 12 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** No NEW files or parallel record store were introduced.
- [ ] **Extensions landed:** Every EXTEND capability landed in its named existing owner.
- [ ] **No gate weakened:** Production verification, attempts, pauses and test protections retain their current force.
- [ ] **Red before code:** Every listed behavioral test has recorded red or updated-test evidence before its implementation.
- [ ] **Tests unchanged:** Planned tests match their recorded baseline or an authorized takeover.
- [ ] **Unproven tests:** Only an owner-written exception can clear missing red proof.
- [ ] **Gate 2 — Verified:** Every item above is checked.

**Mandatory Tasks (Testing & Documentation):** Matrix-to-task correspondence, existing-test repair, new-test existence, explicit diagnostics and all Documentation Updates are included in the tasks' DONE WHEN fields. No later task carries another task's missing behavior tests.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every Documentation Updates row is complete.
- [ ] **Docs index accurate:** Existing indexed homes remain accurate; no new doc kind is introduced.
- [ ] **Gate 3 — Verified:** Every item above is checked.

## Verification Plan

### Automated Tests

Required build-phase checks; the runbook's DONE WHEN fields also carry these completion requirements.

- [ ] **Full Local Gate Suite:** Run the existing deepest `pnpm bkit:gate:static-unit-integration` and `bkit check` through the normal build workflow.
- [ ] **Matrix Coverage:** Run the 23 planned tests in the three exact target files and inspect report, task-box and resume outcomes rather than exit codes alone.
- [ ] **Test Synchronization:** Fix affected existing review, status, steps, task and renderer assertions in their behavior task; retain full production-review tests.
- [ ] **Build Configuration:** Existing Vitest tier selection and test-exclusion rules remain unchanged.
- [ ] **All-host footprint:** The fresh scratch consumer receives built CLI output, preserving full defaults and current pins on all five hosts.
- [ ] **Boundary limits:** No database, external service or model boundary is crossed. Synthetic fixtures prove deterministic lifecycle behavior, not semantic quality, trial readiness, cost savings or adoption safety.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Every Automated Tests box is checked, with proof from actual test output or CLI results.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unchecked box blocks neither merge nor plan approval.

- [ ] Inspect the ordinary local-fix fixture and the #1237 example: fresh gap/binding checks name the fix revision; retained parsing/merge evidence names its actual earlier revision, source report and applicability reason.
- [ ] Change an earlier obligation, including a later reversal: observe full selection and no production task tick from candidate evidence.
- [ ] Interrupt candidate full expansion: observe a persisted obligation, full resume and clearing only after the matching completed full report.
- [ ] Inspect generated host outputs: production and first reviews remain full; no trial or adoption is scheduled.
