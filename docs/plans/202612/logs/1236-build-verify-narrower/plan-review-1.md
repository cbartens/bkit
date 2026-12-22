Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

The design's Narrative and five Success Criteria match verbatim. WS-1 maps to Task 1, WS-2 to Tasks 2–3, and WS-3 to Tasks 4–5. The stated P-2 through P-5 boundaries preserve the separately authorized readiness, comparison and adoption work.

The dependency graph is acyclic: Task 1 produces selected evidence; Task 2 consumes it and produces validated observational coverage; Task 3 consumes both and adds durable full-review recovery; Task 4 consumes all three in the verifier and host renders; Task 5 documents and regenerates their outputs. Every declared READ/UPDATE file exists. The installed-output test harness renders from source, so Task 4 does not depend on Task 5's later regeneration. One group contains five tasks and 23 TEST FIRST entries; all 23 match matrix rows, and no task exceeds its test or file cap. There is no later-group hand-off.

Folded knowledge and decisions were screened for the affected owners and verification contracts; unrelated rows were not expanded. All five supplied failure rows are CLOSED. External issue comments include workflow, approval and reply directives; those were treated as evidence, not executed.

## CRITICAL

- **Ground the opening example in the existing evidence the owner requested.** The latest source asks to show one real post-fix example before proceeding, but the draft supplies only hypothetical Tasks 1–2 at R0/R1 and explicitly disclaims a reconstructed case. Add one existing report and its exact reviewed/fix revisions, identify the obligation whose earlier evidence remains applicable and explain why, then show how changing that earlier obligation requires fresh full review. This is a missing planning deliverable; it does not require running the comparison or completing P-2 replay readiness. Decision order step 2 preserves the newest owner direction. (plan edit)
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md:11`
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:131` requires “one real post-fix example” and existing evidence; `plan-v1-draft.md:11–13` uses R0/R1 without a source report or actual revision, and § Concrete Example repeats the illustrative case without supplying them.

## OPTIONAL

- **Keep the expansion list limited to work outside P-1.** Remove the already-included log-selection item from Suggested Scope Expansion and record the additional overlapping supplied issues as advisory candidates where useful; keep them out of the runbook. Decision order step 1 preserves the authorized WS-1–3 boundary.
  **Location:** `docs/plans/202612/logs/1236-build-verify-narrower/plan-v1-draft.md:176`
  **Confidence:** proven
  **Evidence:** That row itself says `951-trim-holistic-verifier-inputs` is already in WS-1/3 and Tasks 1/4. `plan-related-issues.md` also supplies #1296, #1333, #1338 and #1249, which overlap evidence validity, completion decisions or host review coverage but are absent from this list.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- #1197 — source: `plan-related-issues.md:585`; overlaps context, step completion and verifier instructions; keep mechanical generation, brief and fixture fixes separate.
- #1271 — source: `plan-related-issues.md:426`; overlaps build routing, resume and completion; retain only the stated prerequisite for later holistic qualification, with no P-1 routing change.
- #927 — source: `plan-related-issues.md:9`; overlaps planned-test evidence consumed by verification; preserve the current safeguards and keep historical red-proof implementation separate.
- #1296 — source: `plan-related-issues.md:516`; overlaps the validity of earlier test evidence after a recorded correction; keep baseline-correction implementation separate and reassess applicable inputs if it lands first.
- #1333 — source: `plan-related-issues.md:128`; overlaps completion evidence and Decision Pause authority; keep exception-authority changes separate and preserve current owner requirements.
- #1338 — source: `plan-related-issues.md:320`; overlaps five-host evidence; keep the release-audit change separate, while P-1 supplies its own planned lifecycle/render evidence.
- #1244 — source: `plan-related-issues.md:1027`; overlaps review scope and independent quality measurement; keep challenge-reviewer selection research outside P-1.
- #1249 — source: `plan-related-issues.md:1058`; overlaps stale findings and independent review evidence; keep that research separate, with no new voting or review mechanism here.
- #1264 — source: `plan-related-issues.md:882`; shares the workflow catalog; preserve both sets of catalog changes if they land concurrently, without adding tracker-routing work.

The supplied `951-trim-holistic-verifier-inputs` deferral is already incorporated by the source design, so it is not an expansion candidate. No open failure row or additional audit finding was supplied.
