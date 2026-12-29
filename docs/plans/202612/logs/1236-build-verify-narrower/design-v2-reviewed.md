Verdict: PASS

<!-- verdict:end -->

# Design: Build verify — narrower re-checks and post-challenge holistic checks

## Related Issues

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

States above are the supplied related-issues snapshot, not a new tracker query.

## Acceptance Scenario

Initial draft for review. Production keeps full verification for both repeat-review types. This design defines a candidate and a later controlled comparison; it supplies no trial result or authorization to run paid trials.

### Narrative

As a maintainer, I want repeat reviews to cost less while still catching fixes that break earlier work or leave documentation stale. I want evidence from real changes before either kind of review narrows.

### Success Criteria

1. Every first group review and first whole-feature review retains full coverage, model and effort; all hosts preserve existing safeguards, gap reporting and decision pauses.
2. Eligible post-fix reviews assess prior gaps, the complete fix diff, associated planned checks and affected contracts or documentation. Eligible post-challenge reviews assess every new fix group and its wider effects, using only applicable initial log inputs with original evidence available for expansion.
3. A separately coordinated comparison uses identical real starting changes and Opus 5.5 high, independent review contexts and independent delivered-behavior assessment. It records missed confirmed defects, unnecessary repeat findings, extra rounds and total tokens through completion, including full expansion.
4. Each review type qualifies independently only with complete evidence, zero missed confirmed defects and fewer total tokens. Post-challenge qualification also requires demonstrated mechanical-gate-first routing. Inconclusive evidence keeps that type full.
5. After any separately approved rollout, weekly verification spend share falls without increased downstream challenge or test failures; absolute verification cost and comparable build exposure remain visible.

### Key Edge Cases

- A local correction, a fix breaking an earlier criterion and a verified clean fix require real replay cases.
- Cross-group contract regressions and stale documentation require real cases, including previously missed cases with reconstructable history. An unchanged caller or document can be affected.
- Missing reports, stale or non-ancestor baselines, changed plans, incomplete diffs, intervening merges and uncertain impact invalidate eligibility or force full expansion.
- Unresolved earlier gaps remain in scope across multiple fix rounds; a later fix cannot silently drop them.
- A full fallback must finish before passing. It preserves the existing attempt accounting, allowances and decision pauses.
- One successful review type cannot qualify the other; an unavailable routing prerequisite keeps holistic review full.

### Process Sketch

WHEN a group or feature first reaches verification → THEN its full scope is reviewed.
WHEN a local fix resolves a gap → THEN the later trial compares focused and full review on the same starting change.
WHEN a fix breaks an earlier criterion or its impact is unclear → THEN review expands immediately and requires the full result before passing.
WHEN challenge fixes affect earlier contracts or leave documentation stale → THEN independent assessment checks both reviews against the real regression.
WHEN a fix is clean → THEN both reviews must establish that outcome without unnecessary repeat findings.
WHEN evidence for either review type is incomplete or its prerequisite is absent → THEN that type retains full verification.

## Out of Scope

- Model, effort or provider changes belong to #1202; the comparison holds Opus 5.5 high fixed to isolate scope.
- Mechanical check fixes belong to #1197; deterministic pre-verify routing and holistic-gate-first ordering belong to #1271. This design specifies the dependency without implementing those changes.
- Executing the paid comparison and adopting a winning scope require separate coordination. This phase produces the design only.
- Skipping holistic review between challenge rounds is excluded: the supplied evidence includes real regressions found there. The existing option-D deferral is not implemented or resolved by this design.
- New helpers, permanent shadow reviews, dependency databases, measurement services, extra tooling and tracker issues are excluded; existing artifacts support the proposed comparison.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Select applicable repeat-review evidence | `.bkit/core/engine/commands/workflow/context.ts`, `status.ts`; `context diff`, current group briefs and verification history; `docs/capabilities.md` module register | EXTEND | Add deterministic identity, chronology and path selection to existing coordination. Semantic impact remains the verifier's judgment. |
| Assess fixes and wider effects | `.bkit/core/prompts/bkit-build-plan-verify.md`; `.bkit/core/workflows/bkit-build.md` Steps 8–10 | EXTEND | One helper already handles group and holistic review. Add repeat inputs and mandatory expansion without a second role. |
| Record truthful coverage and preserve routing | Existing verification report sections, task ticks, `steps finish`, `status route` and Decision Pause | EXTEND | Distinguish newly checked work from retained evidence and validate their combined coverage before any future activation. |
| Trim holistic initial log inputs | Step 10's existing Read list, task logs, prior reports, remediation and decision records | EXTEND | Select exact applicable evidence paths while keeping originals retrievable. |
| Compare scope and monitor later outcomes | Existing feature reports and run logs; weekly measurement described in the input's #1108 reference; `docs/observability.md` | EXTEND | Record paired cases, adjudication and completion costs in existing artifacts, with no new telemetry system. |

No net-new architecture component is proposed.

## Architecture

The proposed shape extends the existing CLI coordination and shared verifier, consistent with [architecture](../../../../architecture.md) §§ Containers and Package boundaries and [technology](../../../../technology.md) §§ Stack and Execution Hosts. Both narrower scopes remain disabled pending independent evidence and approval.

The existing workflow engine selects the active run, applicable reports, plan revision, complete comparison range and exact input paths. Selection is deterministic; uncertainty chooses full review. The verifier judges affected behavior, callers, cross-group contracts, tests and documentation. Paths outside the fix diff remain searchable. A passing mechanical gate is evidence about its checks, not proof that semantic impact is bounded.

Post-fix selection starts with every unresolved gap in the applicable previous report, all changes since that review, related planned checks, current test-first evidence and applicable decisions. Earlier satisfied criteria are retained only where the verifier can justify that their evidence still applies. Across successive rounds the chain must preserve the earlier full coverage and every intervening change; the latest small diff alone is insufficient.

Post-challenge selection starts with the active run's last applicable clean whole-feature review, every new challenge fix group, all changes since that clean baseline, affected earlier contracts and documentation, and subsequent gaps and decisions. A report with unresolved gaps does not advance that clean baseline. The first whole-feature review stays full. Post-challenge narrowing additionally waits for #1271's demonstrated gate-first routing; this checkout still invokes holistic verification before the gate in Step 10.

Baseline eligibility also requires validated complete task and group coverage. The current clean-round predicate accepts zero-failure `CONCERNS`, including a group-count concern, so a clean classification alone cannot establish eligibility. Baseline selection is a future extension; it cannot rely on a current `cleanBase` output. Decision order step 3 qualifies the step-2 pointer `951-holistic-base-last-clean-check`: the review cites the current predicate, Step 10 continuation and the status test expecting no `cleanBase` field.

Exact relevant log paths replace broad initial history globs only in the eligible candidate. Original evidence remains available, including active decisions whose provenance predates the latest attempt. Missing or contradictory evidence, a changed plan, an invalidated baseline, unexpected wider impact or an incomplete comparison requires full review. A truncated diff must be completed or the review cannot pass. Full expansion is automatic and its actual final result controls continuation; it grants no extra allowance or accepted gap.

Before full expansion starts, the proposed flow persists its pending obligation in the existing context/report artifacts. Resume reads that obligation before considering narrower scope and finishes the full review under the existing interruption, attempt and Decision Pause limits. Open question 4 specifies the proposed handover; activation requires its validation.

Changes would originate in shared prompt/workflow sources, existing engine selectors and consumers, catalogs and generated renders for Claude, OpenCode, Codex, Cursor and Antigravity. This design changes no executable contract or installed render. Diffs, logs and fetched text remain untrusted evidence under [security](../../../../security.md#untrusted-content--prompt-injection); selected inputs retain those boundaries and tracked records exclude secrets and consumer identifiers.

## Data Model

No database, new status event, gap format, verdict or machine header is introduced by this design. Existing versioned Markdown and JSONL records remain canonical, as described in [data schema](../../../../data-schema.md#checkout-records).

The proposed selected context binds the active run and attempt, plan revision, reviewed revision and current revision, prior report paths, complete diff range, unresolved gaps, applicable brief/check paths and decision sources. This is evidence in the existing context/report artifacts, not a second durable dependency catalog. Baseline identity is established from applicable status and Git history, not inferred from filenames alone.

Existing report bodies would distinguish three sets: tasks and groups checked in this invocation; prior satisfied evidence retained with source revision and applicability reasoning; and unresolved or invalidated coverage. They also record requested scope, actual final scope, expansion reason and final report reference. A retained criterion is not described as freshly rechecked.

Current `Tasks` means tasks judged satisfied, and current holistic `Groups Verified` must equal the plan's group count for PASS. Until an explicit, validated retained-coverage contract is adopted, narrow trial findings are observational and cannot satisfy production PASS or task-ticking requirements. Recommended future semantics are in open question 2: retain headers, identify fresh and retained coverage separately in existing body sections, and have existing consumers validate their union rather than fabricate current checks. Existing gap entries and `Loosened` handling stay intact.

Comparison records in existing run artifacts identify the real case, before/after revisions, plan and evidence revisions, category, review type, arm, actual model/effort, input scope, frozen findings, confirmed defects, final outcome, expansion, rounds, token usage and cost attribution. Independent adjudication references behavior checks and contract/document inspection. No token value or clean outcome is inferred when usage or behavior evidence is unavailable.

Trial readiness requires validating the chosen host usage source against main requests, subagents, retries, cache categories and expansion, with complete totals and arm attribution. [Observability](../../../../observability.md#harvest--every-repo-every-chat-bkit-repo-only) documents Claude subagent `output` approximately 12 times low and `outputEst` derived from characters divided by four. That estimate cannot establish exact output usage. The spike confirmed the documentation only; host usage reconciliation remains BLOCKED. Missing complete counts make the relevant comparison inconclusive before qualification.

The proposed pending-expansion body entry records run, attempt, invocation, plan and reviewed/current revisions, complete comparison range, selected source paths, requested scope, required full scope, expansion reason and destination report. The owning command emits its existing `[bkit-<noun>]` diagnostic with the same identity and reason. Existing comparison artifacts count expansions by reason, including eligibility rejection, interruption, abandoned narrow work and retries. Only a completed applicable full report clears the pending obligation; a partial report or lost handover evidence requires full review. No machine header or status event is added.

## Components / Flows

The production flow remains full verification. The following describes the separately coordinated comparison and conditional future behavior, not execution in this phase.

For a repeat group review, selection establishes the full-to-current evidence chain and gives the existing helper prior gaps, the complete fix diff and associated checks. The helper follows the fix into affected earlier criteria and documentation, preserves unresolved gaps and expands immediately on uncertainty. The existing remediation and Decision Pause routes consume the actual result with their current limits.

For post-challenge review, selection includes all challenge fix groups since the applicable clean whole-feature review and the earlier obligations they can affect. Reading fewer logs does not remove the obligation to inspect an unchanged contract or document. The existing gate, final tests, challenge review and approval permissions remain in force; [deployment run-level rules](../../../../deployments.md#run-level-decision-matrix) are unaffected.

The controlled comparison has two independent arms for each review type: current full scope and the proposed gap/diff/impact scope. Register the real case set and completion criteria before running either arm. Minimum category coverage is a local correction, an earlier-criterion break, a clean control, a cross-group regression and stale documentation; category overlap is disclosed. Include previously missed real cross-group and documentation regressions when their original snapshots and challenge provenance can be reconstructed. Missing categories or unresolved provenance leave the relevant result inconclusive.

Both arms start from the same frozen real snapshot with equivalent original evidence available, the same Opus 5.5 high setting and separate contexts. Alternate execution order across cases. Neither arm sees the other arm's reports, hindsight adjudication or later fixes before its findings are frozen. Follow-on repair and verification proceed independently from each arm's findings to the same predeclared completion criteria; external adjudication does not silently fix an arm. Report initial detection and final delivered outcome separately, including defects caught only by full expansion or later safeguards.

Before scheduling, register an identical visible-history manifest for both arms: allowed commits and ancestor objects through the frozen snapshot, original report/plan/decision paths and any original uncommitted evidence. Use separate replay repositories whose object stores and refs contain only allowed history, with separate report directories and no shared worktree object store, later refs, alternate object stores or access to adjudication files. The trial coordinator verifies those boundaries before dispatch. Each arm then sees its own subsequent repairs and reports only. Unavailable original evidence or unverified isolation leaves replay readiness BLOCKED.

Register a positive integer repeat count for every case and arm before either arm runs, together with execution order and the treatment of interrupted runs. Count every scheduled run and retry, including incomplete and abandoned runs, in reported outcomes and spend. Do not select the best repeat or add favorable reruns after seeing results. The later coordinator fixes the count within separately authorized trial resources; this design authorizes no run or spend.

Independent assessment establishes delivered behavior and documentation/contract correctness, including defects missed by both arms. Agreement with the full reviewer is not ground truth. Confirm findings before classifying missed defects or unnecessary repeat findings. A legitimate regression recurring after a fix is not an unnecessary repeat merely because its wording matches an earlier report. Unresolved disagreements remain unknown.

Report each case and review type separately. Count new confirmed defects missed, unnecessary repeat findings, extra remediation/review rounds, expansion frequency and total input/output tokens through completion. Include evidence selection, screening, rereads, retries, abandoned narrow work, required full fallback and later reviews. Show total comparison spend and independent adjudication overhead separately; disclose allocation of shared checks to avoid double counting or hiding costs. The outcome must show both the candidate's narrow detection and its final coverage after safeguards.

Each review type requires complete observed coverage, zero confirmed defects missed by its required verification result and fewer total tokens through completion than its paired full baseline. That result includes a mandatory full expansion when one occurs. A known regression caught only after expansion remains visible even if the final outcome qualifies. A defect first caught by downstream challenge or final tests remains a verifier miss even when eventually fixed; later recovery cannot erase it from qualification. Missing usage, a missing case category, unknown completion, a confirmed verifier miss or unresolved assessment retains full scope. Post-challenge qualification additionally requires the independently delivered routing prerequisite. Small-sample success describes the observed corpus only.

After a separately approved rollout, existing weekly reports compare verification spend share, absolute verification tokens/cost and downstream challenge/test failures across comparable builds. A share reduced by other work becoming more expensive is not evidence of savings. A confirmed miss restores full verification for the affected type; no new bypass or allowance is created.

Before rollout, the approval names the maintainer responsible for each weekly report and the existing configuration or workflow revision that restores full scope. The proposed runbook has the active run orchestrator use full scope immediately on a confirmed miss or incomplete weekly evidence, while that maintainer restores the approved full-scope revision before subsequent eligible reviews. Record the affected type, trigger, evidence, restoration revision and pending runs in existing artifacts. Verify the next review of each affected type uses full inputs and completes a full report, then link that report in the handover. Until verification, no affected type resumes narrowing. Missing usage, cost, failure or comparable-build evidence is recorded as unknown and follows the same conservative restoration route; an adverse unconfirmed trend receives maintainer assessment under full scope. Open question 5 leaves this future operating policy for approval.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Apply all five open review findings as design requirements or recommendations. | Omit readiness, coverage, isolation or recovery detail. | Steps 1 and 3: the additions complete the existing comparison and recovery scope without executing it. No finding was rejected or skipped. The proposed operating choices remain open below. |
| Require complete validated coverage before baseline reuse. | Treat the current clean-round verdict or an assumed `cleanBase` field as sufficient. | Step 3 qualifies step 2's `951-holistic-base-last-clean-check`: [review 1](design-review-1.md) cites `ledgers/status.ts:1081`, Build Step 10 and `commands/workflow/status.test.ts:1227`. Current source, rather than the older named output, decides eligibility. |
| Register visible history, isolation boundaries and repeat counts before measurement. | Share later history or choose reruns after seeing outcomes. | Step 1 excludes hindsight-contaminated evidence. Step 3 follows [review 1](design-review-1.md) and [spike claim 5](design-spike.md); neither demonstrates replay readiness. |
| Keep both production scopes full pending separate evidence and approval. | Enable from design inspection, estimates or aggregate savings. | Step 3: the supplied issue and acceptance draft require real comparative evidence, with additional post-challenge requirements. No trial was executed. |
| Recommend one existing verifier with engine-selected evidence. | Orchestrator-selected paths; a new verifier role. | Step 6, Engine over agents: identity, chronology and selection have one right answer. Architecture step 3 supports CLI mechanics and agent judgment; no empirical savings is claimed. |
| Recommend gap/diff/impact review as the first candidate; keep complete criterion screening as an alternative. | Declare either inherently safer or cheaper. | Step 7 leaves the empirical choice open: neither dominates on demonstrated coverage and completion cost. The recommendation avoids recurring full inventories; Quality code out constrains either candidate. |
| Preserve first group and first feature reviews, fixed settings, safeguards, gap format and Decision Pause. | Narrow first checks, skip holistic review, change models or relax tests. | Step 1 excludes these departures from input scope and existing contracts. Test-scope decisions do not establish semantic review safety. |
| Follow Q1: expand immediately, require the result and count its entire cost. | Ask routinely or allow a bounded PASS despite uncertain impact. | Step 2 follows the manager assumption; step 6, Runs finish unattended, supplies its stated rationale. It is not owner acceptance. |
| Follow Q2: qualify each type independently and retain full scope on inconclusive evidence. | Adopt both from a pooled result. | Step 2 preserves the manager assumption; step 3 of Decision order confirms distinct issue requirements and the routing dependency. |
| Follow Q3: retain the draft narrative and acceptance structure. | Treat the draft as owner approved or discard it. | Step 2 preserves its manager provenance. No assumption is overridden. |
| Expand success criterion 1 to retain the first whole-feature review explicitly. | Mention only first group reviews. | Step 3: current Step 10 establishes all-group coverage before any post-challenge baseline can be reused. This clarifies the acceptance draft's incomplete boundary. |
| Clarify criterion 2 as conditional; add exact evidence retention and complete fix history. | Narrow immediately or use only the last fix commit. | Step 3: the issue requires measurement first; the lenses identify stale evidence and dropped gaps as correctness failures. |
| Expand criterion 3 and edge cases with independent contexts, adjudication and real previously missed cases. | Use full-review agreement or hindsight-informed reports. | Step 3: the issue requires independently checked behavior and real comparative evidence. The additions make the draft's measurement claim assessable. |
| Expand criterion 5 with absolute cost and comparable exposure. | Declare success from spend share alone. | Step 3: the required lower share without downstream regression cannot be established if its denominator or build mix hides increased cost/failures. |
| Preserve clean-baseline, run-specific filenames and allowance semantics. | Advance from a failed review or reset limits on expansion/resume. | Step 2: `951-holistic-base-last-clean-check`, `951-holistic-file-names-carry-run`, `951-build-holistic-allowance-every-limit-2` and `1001-decisions-route-owns-pause-routing` in the supplied related decisions. |
| Use current checkout routing until separately changed; do not import ledger sub-step numbers. | Treat the shared-remediation decision as already executable. | Step 3 confirms current Step 10 still contains holistic remediation, departing from step 2 pointer `1000-step-9-shared-verify-and-holistic-remediation` where it describes a different state. No unrelated routing repair is proposed. |
| Require truthful retained-coverage semantics before production narrowing. | Copy old task IDs/group counts to manufacture PASS. | Step 1 rejects incorrect reporting; step 3 confirms current verifier `Tasks` and all-group PASS contracts. Open question 2 recommends the future contract, subject to confirmation. |
| Keep gate-first routing as a separate post-challenge prerequisite. | Implement it here or infer readiness from measurement. | Step 1 preserves ownership; step 3 cites input #1271 and current Step 10 ordering. Group evidence remains independent. |
| Specify the later trial without executing it or creating tooling. | Switch provider, spend on trials now or substitute model estimates. | Step 1: newest session instructions authorize design only and separate trial coordination. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Existing verifier with engine-selected prior evidence and gap/diff/impact review | KEPT | Recommended candidate. Step 6, Engine over agents, selects mechanical ownership; step 7 leaves its empirical coverage/cost choice open. |
| Complete criterion and documentation screening, then affected implementation review | KEPT | Strong alternative from the long-term and risk lenses. Step 7: broader orientation may catch dependencies but costs recurring reads; no evidence yet decides. |
| Select repeat inputs in workflow prose using the same helper | MERGED | Exact-path input selection is retained; deterministic chronology belongs in the existing engine. Step 6, Engine over agents and Runs finish unattended, favors fewer routine recovery decisions. |
| Automatic expansion and reconstructable evidence | MERGED | Additive premortem mitigations apply to both candidates, rather than forming a separate review approach. Step 1 excludes unsupported passes; step 2 follows Q1. |
| Full review as control and fallback | KEPT | Step 3: current safeguards and incomplete comparative evidence require it. |
| A new role, permanent full-plus-narrow review or durable dependency graph | REJECTED | Step 1 excludes extra tooling and duplicated scope; step 3 finds existing surfaces for the capability. Temporary paired trial arms are distinct from permanent production architecture. |

## Trade-offs Accepted

- The recommended evidence-led candidate reduces recurring reads when a fix has bounded impact, but relies on semantic dependency discovery. Full fallback protects uncertainty and can remove the saving; that outcome is measured rather than hidden.
- Complete criterion screening keeps every earlier obligation visible, but adds recurring input and classification work. Its broader orientation can still be shallow; the same evidence and expansion rules apply.
- Engine selection adds work to existing coordination and report validation, but reduces repeated path selection and resume repair by orchestrators. No second service or maintained impact map is needed.
- Relevant initial logs reduce reading cost while retaining source access. Applicability decisions and expansion cost remain visible, and trimming cannot remove active decisions or unresolved gaps.
- A paired, fixed-model trial incurs extra evaluation cost and delays adoption. It isolates scope and provides evidence unavailable from quiet reports or projected token savings.

## Risks & Open Questions

- No trial results, measured savings or adoption authorization exist in this draft. Both scopes remain full. Zero observed misses in a limited corpus cannot establish a universal regression guarantee.
- The supplied input has no settled owner answers. Q1–Q3 remain manager assumptions with the provenance recorded in Decisions; no departure is proposed.
- A reconstructable stale-documentation candidate is the [historical holistic report](../1169-cut-hardening-stops/build-plan-verify-holistic-1-3.md), which reports later Tasks 17 and 14 contradicting earlier changelog/provider statements. Its graph drift is a separate mechanical failure. Verify original snapshots and challenge provenance before using it as a post-challenge case; this candidate supplies no trial result.
- Large shared-contract changes may force frequent expansion; report reason, affected groups and completion tokens. Missing history, changed plans, rebases and intervening merges restore full review rather than reusing a misleading diff or stale counts. This also addresses the supplied cross-feature diff incident #1298.
- Handover requires evidence paths, revisions and coverage reasoning another operator can reconstruct. Missing provenance restores full review; a short summary never replaces the underlying source.
- Independent adjudication, exact usage records and representative real snapshots depend on later coordination. Missing records make the relevant comparison inconclusive. The routing work remains a separately verified prerequisite, regardless of trial outcome.
- [The spike](design-spike.md) leaves all five substantive claims BLOCKED, with no DISPROVEN claim and no design impact. Claim 1's retained-coverage lifecycle proof belongs to question 2; claims 2 and 3's independent coverage/cost comparisons and routing proof belong to question 3; claims 4 and 5's exact accounting and isolated real-case reconstruction belong to question 6. The local probes establish only current verifier-before-gate ordering, the documented usage estimate and availability of candidate files/commit objects. They establish no safe retained coverage, coverage equivalence, savings, exact accounting or replay readiness.

- **Open question 1: Which candidate should the separately coordinated trial evaluate first?**

  A) Follow prior gaps and fix effects, expanding on uncertainty — fewer initial reads, with dependency discovery to validate.

  B) Screen every criterion and documentation obligation first — broader orientation, with higher recurring read cost.

  Recommended: A — step 7, because neither has measured dominance; it avoids recurring inventories while preserving full fallback. Quality code out remains the adoption constraint.

  Default if unanswered: Prepare A as the candidate; keep production full and execute no paid trial without separate coordination.

- **Open question 2: How should a future passing report represent earlier evidence that still applies?**

  A) Distinguish checks made now from retained evidence and validate complete coverage from both — supports narrowing, but changes the meaning consumed at task ticking and holistic completion.

  B) Require every passing report to freshly recheck every task and group — preserves today's reporting semantics, but prevents the intended scope saving.

  Recommended: A — step 7 recommends explicit retained coverage because neither option establishes measured end-state dominance yet. Step 1 forbids fictitious coverage under either choice. The proposed contract keeps the existing machine headers, uses existing report body sections for fresh/retained/unresolved coverage and rejects unsupported unions. Before implementation, trace every reader through resume, no-plan conversion, group and holistic loops, remediation, task ticks and Decision Pause, and update validation and all host renders together. Before activation, exercise changed plans, multiple fix rounds, missing reports and resume across every host render. Spike claim 1 remains BLOCKED until those lifecycle checks prove complete, truthful coverage.

  Default if unanswered: Preserve current report semantics and full production verification. Trial observations cannot tick tasks or satisfy the current all-group PASS rule.

- **Open question 3: When should either scope be adopted after measurement?**

  A) Consider each type separately after its complete real-case evidence shows zero missed confirmed defects and fewer completion tokens, with all prerequisites demonstrated — preserves independent qualification and limits claims to the observed cases.

  B) Retain full reviews even after a qualifying comparison — avoids adoption risk but forgoes demonstrated savings.

  Recommended: A — step 3 follows the input's distinct success criteria and Q2 manager assumption. This recommends later consideration, not approval now; post-challenge adoption additionally needs gate-first routing and the reporting contract.

  Default if unanswered: Both types stay full pending separate coordination, evidence review and approval.

- **Open question 4: How should an interrupted wider review resume without losing its obligation?**

  A) Save the required full review before it starts and resume that obligation until a complete result exists — makes handover reconstructable with existing artifacts, but requires lifecycle validation.

  B) Restart a full review whenever an interruption leaves completion uncertain — needs less retained state, but repeats more work.

  Recommended: A — step 6, Runs finish unattended, favors reconstructable recovery without routine hand repair. The proposed body fields and reason counts are in Data Model. [Review 2](design-review-2.md) cites the existing report-repair and one-continuation interruption routes in Build lines 48–49; their allowances and Decision Pause limits remain unchanged. Neither option permits a partial review to pass.

  Default if unanswered: Production remains full. Any uncertain interrupted trial review requires a completed full result and all repeated work counts toward its cost; future activation waits for validated recovery.

- **Open question 5: What should happen when later weekly evidence is missing or a verifier miss is confirmed?**

  A) Have the run orchestrator restore full scope immediately and the designated maintainer verify the restoration across subsequent affected reviews — protects coverage while evidence is incomplete, but temporarily gives up savings.

  B) Suspend affected builds until the designated maintainer restores full scope and verifies it — avoids uncertain continuation, but adds an operational stop.

  Recommended: A — step 6, Quality code out and Runs finish unattended, favors continued full verification with a named recovery owner. Components / Flows gives the proposed restoration revision, handover fields and next-full-report check. [Observability](../../../../observability.md#alerts) assigns failures to callers and reviewers and does not promise complete telemetry. Before rollout, the approval must name the maintainer and the exact restoration revision; this proposal grants no activation approval.

  Default if unanswered: No rollout occurs. If narrowing is later approved without a usable monitoring result, affected reviews remain full until complete evidence and separate approval support narrowing again.

- **Open question 6: When is the later comparison ready to schedule?**

  A) Wait for validated complete usage and isolated original real cases, then register repeat counts within separately authorized resources — supports an assessable comparison, but may delay it.

  B) Keep this as a design and leave the comparison unscheduled — avoids spending before readiness, but leaves both benefit claims unresolved.

  Recommended: A — step 3 follows the supplied success criteria and [spike claims 4 and 5](design-spike.md). Before scheduling, the later coordinator must demonstrate the usage checklist in Data Model and the visible-history boundaries, outcome checks, all required categories and repeat registration in Components / Flows. The documented character estimate and available historical objects are insufficient. This work requires separate coordination and grants no provider change or paid-trial approval.

  Default if unanswered: The comparison stays unscheduled, usage and replay readiness remain BLOCKED, and both production review types stay full. Incomplete records cannot qualify either type.
