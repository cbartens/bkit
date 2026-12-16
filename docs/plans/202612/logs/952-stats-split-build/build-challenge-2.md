Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Prototype-key `cause` or `by.workflow` values in unvalidated `.bkit/stats.jsonl` rows corrupt `computeFailureStats` counts and stats output
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:158` · **Goal:** unnamed-attacker
  - **DONE WHEN:** `computeFailureStats` accumulates `causeCounts` and `workflowCounts` in `Map<string, number>` instances (and coerces non-string values to `"unknown"`) so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation and `docs/observability.md` § Harvest — every repo, every chat) with `"toString"`, `"constructor"`, or `"__proto__"` produce numeric counts instead of stringified native functions or silently dropped causes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeFailureStats counts prototype-key cause and workflow names as numeric counts` fails on `causeCounts["toString"]` becoming a stringified native function and `causeCounts["__proto__"]` being silently dropped

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Malformed `time.split`, `testsLock`, or `time.activeSpans` values in unvalidated `.bkit/stats.jsonl` rows crash `runAnalysis`, `bkit stats`, and `pnpm harvest` with unhandled `TypeError`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:791` · **Goal:** unnamed-attacker
  - **DONE WHEN:** `computeBuildTimeSplit` and `computeTestsLockBusy` guard `time.split`, `testsLock`, and their numeric fields with runtime object/finite-number checks (matching `computeCompactionRereads` and `computeElapsedStats` in `analysis.ts`) and `mergeSpans` (`.bkit/core/engine/commands/workflow/time-split.ts:110`) skips non-array/non-pair entries before destructuring, so unvalidated `.bkit/stats.jsonl` rows parsed via `foldFrom` / `parse` (per `docs/security.md` § Input validation and `docs/observability.md` § Harvest — every repo, every chat) carrying `time.split: null`, `testsLock: null`, non-numeric split/lock fields, or `time.activeSpans: [null]` never throw `TypeError` in `runAnalysis`, `bkit stats`, or `pnpm harvest`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit and computeTestsLockBusy skip null or malformed split, testsLock and activeSpans fields without throwing` fails on `runAnalysis` throwing `TypeError` when a build outcome row carries `time.split: null`, `testsLock: null`, or `time.activeSpans: [null]`

<!-- bkit:task 2 end -->
