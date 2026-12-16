Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None

## OPTIONAL

- **Task 4 (`status.ts` `route` row lookup):** `activeDoneSteps` in `.bkit/core/engine/commands/workflow/status.ts` returns folded step records that do not carry `reviewFindings`. Read `reviewFindings` from the raw `rows` argument via `activeRunRows(rows, workflow)` (matching `summary-findings.ts` and `review.ts`) rather than `last.reviewFindings`, and optionally add `reviewFindings?: unknown` next to `challengeFindings?: unknown` on `StepDoneEvent` in `.bkit/core/engine/ledgers/status.ts` for type parity.
- **Task 1 (`parseSectionFindings` `None` handling):** Explicitly allow `NONE_LINE` (`None` / `None.`) under `## CRITICAL` and `## OPTIONAL` so clean reports are treated as zero findings rather than refused as malformed top-level non-item lines, and cover an empty/`None` section in `review-findings.test.ts`.
- **Task 6 (`bkit-plan.md` and `bkit-design.md` D31 check edge cases):** Carry D31's explicit fallback and non-retry rules into both workflows' check steps: without a `bkit:test:file` script, use a read-only command and leave test-only claims `unsettled`; on a held test lock (exit 81), timeout, or command refusal, record `unsettled` with the cause and do not retry.

## OUT OF SCOPE

None
