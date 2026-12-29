Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

The change is a design for a separately coordinated comparison. Production remains full-scope. The following failure modes cover the comparison and conditional future activation.

<!-- prettier-ignore -->
| Flow | What fails | Detection and recovery | Blast radius |
| --- | --- | --- | --- |
| Evidence selection | Missing reports, wrong run or attempt, changed plan, non-ancestor baseline, intervening merge or an incomplete evidence chain selects an invalid narrow scope. | Bind run, attempt and revisions; reject uncertain applicability and perform full review. Original evidence remains retrievable. | One group or feature; a systematic selector defect could affect every run using it after activation. |
| Fix and impact review | A cross-group caller, contract or document outside the diff regresses; a later round drops an earlier unresolved gap. | Inspect affected obligations beyond changed paths, preserve the complete chain, expand on uncertainty and independently assess delivered behavior. A missed defect can first become visible in challenge, final tests or a later report and still counts as a verifier miss. | One feature, potentially all consumers of a shared contract. |
| Full expansion and helper execution | Context or output limits truncate evidence; the helper fails or is interrupted after writing partial narrow or expanded results. | Complete the diff and require the final full result. Existing interruption, remediation and Decision Pause routes retain their limits. Unknown completion cannot qualify a comparison. The draft does not explicitly describe the interrupted-expansion handover. | One review invocation and its blocked run; excess work increases comparison cost. |
| Coverage reporting | Retained evidence is stale, fresh and retained coverage overlap incorrectly, or copied task/group counts manufacture completion. | Narrow findings remain observational until an explicit validated coverage contract exists. Current task-ticking and all-group reporting semantics remain in force; open question 2 requires tracing and validating the future union. | One group or whole-feature result; a common contract defect could affect every activated host. |
| Comparative assessment | Arms share findings or hindsight; original cases cannot be reconstructed; adjudication, actual settings, usage or completion records are unavailable. | Freeze findings in independent contexts, alternate order, disclose category overlap and adjudicate behavior independently. Missing records, categories, provenance or unresolved disagreements leave that type inconclusive and full. | The affected case or review type; an unsound qualification could influence later adoption. |
| Routing prerequisite | Post-challenge narrowing is attempted before demonstrated mechanical-gate-first routing. | Require the separate prerequisite. The draft acknowledges that current Step 10 runs the verifier first and keeps holistic scope full. | Post-challenge reviews only. |
| Later monitoring and restoration | Spend share hides increased absolute cost; a confirmed regression appears; weekly usage or failure evidence becomes incomplete. | Compare absolute cost and comparable exposure, and restore full scope on a confirmed miss. The actor, restoration mechanism and response to missing weekly evidence remain unspecified. | The affected review type across future builds. |

## Observability Coverage

The existing stack uses command diagnostics, versioned reports and JSONL status records, not a hosted collector. `docs/observability.md` §§ Log Format and Correlation supply the assumed bracketed subsystem prefix and run correlation. New selector diagnostics should reuse the owning command's `[bkit-<noun>]` prefix. A separate distributed trace service is unnecessary for these checkout-local flows; run, attempt, revision and invocation identity correlate host, CLI and provider evidence.

<!-- prettier-ignore -->
| Failure mode | Logs and failure evidence | Metric or counter | Correlation |
| --- | --- | --- | --- |
| Invalid evidence selection | Selected context binds report paths and revisions; report bodies retain requested/final scope and expansion reason. Existing command-prefix rules apply, although exact new refusal signatures are unspecified. | Per-case expansion frequency, reason and completion cost are required. Pre-dispatch rejection counting is implicit rather than explicit. | Active run, attempt, plan revision, reviewed/current revisions and complete diff range. |
| Missed wider effects or lost gaps | Existing gap reports plus frozen findings, adjudicated defects and final delivered outcome. | Confirmed misses, unnecessary repeats, extra rounds and downstream challenge/test failures. | Case, review type, arm, revisions, evidence sources and final report. |
| Interrupted or truncated expansion | Complete evidence and a successful full result are required; existing workflow interruption diagnostics apply. Persisting the pending expansion before helper completion is not specified. | Retries, abandoned narrow work, full fallback and total completion tokens are included in measurement. Incomplete work remains unknown. | Existing run/attempt and final report reference; interrupted handover needs clarification below. |
| Invalid retained coverage | Report bodies distinguish fresh, retained and unresolved coverage. Existing consumers continue to require current semantics until the new contract is validated. | Task/group coverage and unresolved gaps; trial confirmed-miss counts. | Source revision and applicability reasoning for each retained obligation. |
| Invalid comparison or missing usage | Frozen case records include actual model/effort, input scope, confirmed findings, completion and adjudication references. Missing facts are not inferred. | Category coverage, misses, rounds, all input/output tokens and separate adjudication overhead. | Case and arm identity, original snapshots, evidence revisions and usage attribution. |
| Unavailable routing prerequisite | Separate demonstrated routing evidence; current verifier-before-gate ordering is disclosed. | Existing gate results and qualification per review type. | Run status, attempt, gate report and tested revision. |
| Later monitoring/restoration | Existing weekly reports carry cost and downstream failure evidence. Restoration is stated but lacks an operational handover. | Spend share, absolute verification tokens/cost and comparable build exposure. | Review type and comparable builds; precise rollout/restoration attribution should be retained in existing records. |

Potentially severe false completion is contained in the current scope: production retains full verification, observational reports cannot tick tasks, and future narrowing requires separate evidence, reporting validation and approval. No newly active critical failure mode lacks a required signal. The two optional findings concern recovery detail before later activation.

## On-Call Ergonomics

No new paging alert or service is proposed. The operator is the agent or maintainer reading command diagnostics, a workflow report or the weekly measurements.

<!-- prettier-ignore -->
| Signal requiring attention | Runbook and recovery | Noise and thresholds |
| --- | --- | --- |
| Invalid or uncertain narrow eligibility | Automatically use full review and require its actual result. Evidence paths, revisions and the reason let the next operator reconstruct the choice. | A conservative review expansion rather than a page. Repeated expansions count against completion savings. |
| Review gap, interrupted helper or incomplete full fallback | Preserve existing remediation, one-continuation interruption handling and Decision Pause limits. Partial results cannot establish completion. Make pending expansion explicit for resume. | Existing allowances remain; expansion grants no extra retry or accepted gap. |
| Inconclusive comparison | Keep that review type full and report which records, categories or prerequisite are missing. Independent confirmation requires judgment. | Missing evidence is unknown. Zero confirmed misses and lower total completion tokens are the stated qualification conditions; neither type qualifies the other. |
| Later confirmed verifier miss | Restore full verification for the affected type. Confirmation needs behavior or contract evidence, not raw reviewer disagreement. | A confirmed miss is the explicit trigger. The restoration operator and verification steps need a runbook before activation. |
| Later cost or downstream-failure trend | Inspect comparable builds and absolute spend in the existing weekly report. | Review cadence is weekly; the draft gives no operational action for incomplete weekly data or an adverse unconfirmed trend. This is a caveat for the later rollout, not a new page. |

## Operational Dependencies

The design adds no dashboard or paging service. It adds these responsibilities to existing artifacts and operator workflows:

- A comparison record and adjudication procedure covering independent arms, case provenance, completion, expanded reviews and complete usage accounting. Paid execution requires separate coordination.
- A recovery note for eligibility rejection and full expansion, including interrupted-review handover and the existing retry/Decision Pause routes.
- A weekly measurement view using existing reports for each review type, absolute verification cost, spend share, downstream failures and comparable exposure after any separately approved rollout.
- A restoration runbook naming the actor, the way to restore full scope and the check that subsequent reviews are full.
- Separate evidence that mechanical-gate-first routing has been delivered before holistic narrowing can qualify.

## Verdict Reasoning

CONCERNS. The design can proceed through review while production retains full verification. Invalid evidence expands to full scope, completed fallback results control continuation, incomplete comparisons cannot qualify, and narrow observations cannot satisfy production completion contracts. These are usable recovery paths in the existing file-based stack. Before conditional activation, clarify interrupted-expansion handover and monitoring/restoration ownership. Neither caveat authorizes a trial, implementation or rollout.

## CRITICAL

None.

## OPTIONAL

- **Make an interrupted full expansion reconstructable.** Specify what the existing context/report artifacts retain before expansion starts and require resume to finish that full review under the existing interruption and attempt limits; include this failure mode in Risks & Open Questions. A completed report already records final scope, but a helper interrupted before completion needs a durable indication that full scope is still required, with a prefixed diagnostic and a countable reason.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` §§ Architecture, Data Model, Risks & Open Questions.
  **Confidence:** likely
  **Evidence:** Architecture requires the actual full result; Data Model records actual final scope, expansion reason and final report reference; Risks & Open Questions addresses missing provenance but not a partially completed expansion. `.bkit/core/workflows/bkit-build.md:48` and `:49` already define report repair and interrupted-review continuation, so this can reuse those routes without a new status event or tool.

- **Give later monitoring a restoration runbook.** Before rollout, name who handles the weekly result, how the affected review type returns to full scope, how that is verified, and what happens when weekly cost or downstream-failure evidence is missing; add the missing-evidence case to Risks & Open Questions. The draft specifies automatic conservatism for trial evidence but leaves the operational response after activation incomplete.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` §§ Components / Flows, Risks & Open Questions.
  **Confidence:** likely
  **Evidence:** Components / Flows says a confirmed miss restores full verification and describes weekly comparisons, without an actor or restoration procedure. Risks & Open Questions makes missing comparison records inconclusive but gives no policy for incomplete later weekly evidence. `docs/observability.md` §§ Error tracking and Alerts identifies caller/reviewer-based operation, and § `[bkit-telemetry]` documents best-effort telemetry failures, so a complete weekly record cannot be assumed.

## OUT OF SCOPE

Paid trials, provider or model changes, implementation of the coverage contract, mechanical-gate-first routing, rollout approval and package deployment are separately coordinated work. No concern here calls for a new telemetry service, helper, tracker issue or change to current safeguards.
