Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None

## OPTIONAL

- **Assumption 2 in `Open Questions & Assumptions` does not state what breaks if it is wrong:** Line 123 says "if a future change keys those reports on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` as well, that work belongs to its own issue rather than `#1138`", which states scope placement rather than failure impact. Per the open-questions contract, state what breaks if the assumption is wrong (for example, Step 4's `debug-failure-diagnose-*.md` / `debug-failure-soak-*-log.md` lookup would miss `## Context Gaps` or read a report from the wrong run if those filenames changed independently).
- **Stale `## Context Gaps` on run 2 round 1 (`DEBUG_ATTEMPT > 1`, `NORMAL_ATTEMPT = 1`):** `Architecture & Component Changes` (`bkit-debug.md` Step 4 sub-step 2) and TASK 3 trigger reading the latest `debug-failure-diagnose-*.md` § `Context Gaps` when `{NORMAL_ATTEMPT} > 1` or `{DEBUG_ATTEMPT} > 1`. Because `debug-failure-diagnose-{NORMAL_ATTEMPT}.md` is not keyed by `DEBUG_ATTEMPT`, a fresh second run starting on a new failure or new `ciGeneration` could inherit obsolete gap adjustments from run 1 unless Step 4 scopes gap-driven adjustments to the active run or current `ciGeneration`.
- **Same-generation selected-CI reuse fallback and clamp-record metadata:** In `context.ts` `runBlock` (TASK 2), clarify and test the fallback path when a prior same-`ciGeneration` `context-ci` artifact on disk is missing, empty, or fails `ciEvidenceProblem` (it should fall back to fresh `bash` execution and receipt validation rather than reusing invalid evidence), and confirm that the copied `ClampRecord` preserves accurate `fetchedAt`, `source`, and `render` fields for `context finalise`'s `clampSummary`.
- **Legacy `--attempt=N` globbing in `context finalise` alongside compound artifacts:** `context finalise` uses `new RegExp(\`^context-.*-${round.key}\\.md$\`)`. While compound `--round=1-2` isolates `1-2` from `1-1` and `2-1`, a legacy `--attempt=2` call against a directory that also holds `context-*-1-2.md` would match `1-2` because `.*` consumes `-1`. Guarding the legacy single-integer regex against a preceding `-[0-9]+` (or noting that mixed legacy/compound directories are unsupported) closes that edge case.

## OUT OF SCOPE

None
