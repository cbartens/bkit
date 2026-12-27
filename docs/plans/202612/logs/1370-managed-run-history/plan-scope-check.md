Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None.

## OPTIONAL

- **Cover the 6th `TestProofRefusalCause` (`title-unparseable`) in `decisions apply --by=manager` tests.** `Task 2` `TEST FIRST` #3 explicitly tests five of the six closed refusal causes (`missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`), leaving `title-unparseable` covered only at the `itemProblem` / `open-decision.test.ts` layer; adding a case in `decisions.test.ts` proves `apply --by=manager` still fails closed with exit `7` and `[bkit-decisions] Q{n} Accept refused (title-unparseable): owner only (workflow:build.test-exception) — next: escalate to --by=owner` if a non-canonical `UNPROVEN` file bypasses `decisions check`.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:363`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md` § Agent Execution Runbook Task 2 (`TEST FIRST` #3) vs § Architecture & Component Changes `decisions.ts` closed cause enum (`missing-proof | verdict-not-equivalent | blob-drift | block-drift | file-hash-drift | title-unparseable`).

- **Check `pnpm bkit:text:ceiling check` right after editing `bkit-build.md` in Task 3.** Because `scripts/gate/bkit-text-ceiling.json` currently sets `workflows` to `57967` with zero spare words, running the ceiling check before updating `bkit-build.none.txt` and host mirrors avoids redoing snapshot and mirror renders if prose trimming is needed.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:378-386`
  **Confidence:** proven
  **Evidence:** `scripts/gate/bkit-text-ceiling.json:11-13` (`workflows.ceiling: 57967`) and `plan-v1-draft.md` § Open Questions & Assumptions.

## OUT OF SCOPE

None.
