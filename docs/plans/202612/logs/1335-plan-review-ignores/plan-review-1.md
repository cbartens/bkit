Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Task 3 consumes workflow and mirror changes assigned to later tasks.** Its completion condition requires the authority audit to pass, but Task 4 removes the ship question and Task 5 regenerates the installed authority table. The audit reads both the live workflow sources and the installed table, so Task 3 cannot meet its stated completion condition in runbook order. Consolidate the dependent policy, workflow and rendering work with its tests into one task, or reorder the producers before the consuming completion check. Combining Tasks 3–5 keeps one group and uses six TEST FIRST cases across three test files, within the supplied caps. This is a task-boundary repair, not a request to weaken the audit or defer tests. Decision order step 1 decides: consumed artifacts must be ready in build order. (plan edit)
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:391`
  **Confidence:** likely
  **Evidence:** The plan declares the dependency chain 1 → 2 → 3 → 4 → 5; Task 4 owns the ship source edits and Task 5 owns generated outputs. `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1256` reads all workflow sources, and its mirror-parity assertion at line 1324 compares the installed authority table with the source table. The named READ and UPDATE paths exist; the prerequisite here is their changed content. No tests were executed during this review.

## OPTIONAL

- **Make the publication verification description agree with Task 5.** The matrix and Task 5 require a separately authorized GitHub publication and read-back, but the Verification Plan says no network, external API or @live tier is introduced. Describe this as the one authorized external verification step and keep the local automated checks distinct. Name the build-to-manager handoff owner and the receipt needed to close the task, so a blocked publication cannot be mistaken for completed delivery.
  **Location:** `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:470`
  **Confidence:** likely
  **Evidence:** The matrix at line 77 names an @live publication/read-back row; Task 5 at lines 427 and 440 requires the fetched comment identity, URL and text comparison. The newest scope clarification makes that later delivery work in scope while prohibiting publication during this planning phase.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- #1300 manager-answer attribution — `plan-related-issues.md:154`; overlaps the authority table, decision readers and summary. Keep separate as the issue explicitly requires; coordinate whichever change lands second.
- #1264 workflow reassessment — `plan-related-issues.md:9`; overlaps `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md` and the core rules source. Coordinate shared-file edits; do not add its routing work to this plan.
- #840 deferred-sweep design, including #1012 Q13/U3 — `plan-related-issues.md:2103`; overlaps ship's deferral and completeness checks. Preserve the existing sweep and triage contracts; evaluate its alternatives in that issue.
- #1012 U1, U8 and U9 — `plan-related-issues.md` § Runs finish unattended; overlap ask defaults, counters and ship retry behavior. The broader default, progress and retry proposals remain separate; #1335 preserves merge policy.
- Unrelated prior answers can grant a merge allowance — `related-deferrals.md`, key `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb`; overlaps the counters file and historical assumed-confirmation rows. Keep deferred; do not change retry authorization in this issue.
- Session-start plan-review reminders — `related-deferrals.md`, key `909-session-start-plan-review-reminder`; overlaps review visibility. Keep deferred; the current issue preserves the existing reporting surfaces.

The earlier publication deferral is not an expansion candidate: the newer scope clarification and Task 5 pull that work into delivery. The supplied `related-failures.md` contains `None.`; it supplies no failure candidate to add.
