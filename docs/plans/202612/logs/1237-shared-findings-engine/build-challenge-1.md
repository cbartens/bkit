Verdict: FAIL
Failures: 1
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `challengeResolution` and `challengeRowVerdict` filter `finding-check` rows to `c.round <= row.round`, causing `buildSummary` to return `Verdict: FAIL` (sending a settled build to the Failure Path) and emit contradictory/duplicate entries when Round 2 settles a Round-1 finding
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary-findings.ts:220` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/summary-findings.ts:115-126, 220-238` and `.bkit/core/engine/commands/workflow/summary.ts:217-218, 563-599` (`stepGroups` splits `build-challenge` per round, and `challengeResolution`/`challengeRowVerdict` pass each row's own `round` into `deriveFindingStatuses`, which filters `c.round <= opts.round` at `review-findings.ts:826`; when Round 2 confirms or rejects a Round-1 unsettled `CRITICAL`/`HIGH` finding, `build-challenge@1` ignores Round 2's check, keeps `flooredVerdict: "FAIL"`, pushes `build-challenge FAIL` at `summary.ts:578` failing Step 15, and prints the finding under both `### Rejected Findings` and `### Unsettled High/Critical Findings`; `summary.ts:566-568` also concatenates `rejectedFindings`, `unsettledHighFindings`, and `totalUnmarkedConfidence` across rounds without deduplicating by finding `id`/`key`)
  - **DONE WHEN:** `challengeResolution` and `challengeRowVerdict` evaluate `build-challenge` findings against active-run `finding-check` rows up to the latest active `build-challenge` round (so Round-2+ checks settle Round-1 findings consistently with `review open` and `run-facts.ts`), and `buildSummary` deduplicates `rejectedFindings`, `unsettledHighFindings`, and `unmarkedConfidence` across rounds by finding `id`/`key` (`docs/data-schema.md` § Checkout records, `docs/observability.md` § Signals)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists` fails on `buildSummary` returning `FAIL` and listing a Round-2-rejected finding under `### Unsettled High/Critical Findings`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Re-running `bkit decisions route` on an owner-approved `UNSETTLED` pause after `allowance-granted` was written (e.g. on resume before `steps finish`) flips `route` from `"challenge"` to `"stop"` with `step: null`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1519` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/decisions.ts:1516-1580` and `.bkit/core/engine/commands/workflow/counters.ts:352-368` (`decisions route` gates the `route: "challenge"` branch on `continuedByOwner(statusFile, "build", "build.challenge")`, which slices `run.slice(lastGrant + 1)` and returns `false` once the first call appends `allowance-granted`; retrying `decisions route` on the same `DECIDED` file during resume after interruption before `steps finish --step=build-decision` returns `route: "stop"`, `step: null`, `number: null` instead of `route: "challenge"`, `step: "build-challenge"`, `number: 11`)
  - **DONE WHEN:** `decisions route` for `Question: UNSETTLED` checks `items.every((i) => i.by === "owner" && /^Try again\b/.test(i.decision ?? ""))` (matching `CHECK_HARM` at `decisions.ts:1586-1588`) and keeps `route: "challenge"`, `step: "build-challenge"`, `number: 11`, `subStep: 1` idempotently on retries after `grantLoopAllowance` already wrote `allowance-granted` (`docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted` fails on a second `decisions route` call returning `route: "stop"` and `number: null` instead of `route: "challenge"` and `number: 11`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `foldedStepSnapshot` and `run-facts.ts` `buildBlock` fold every attempt of a round instead of only the latest attempt per round, trapping Step 15 in a false `UNSETTLED` pause and flooring `build.challenge.verdict` with discarded findings or `challengeFindings: null` from retried attempts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:136` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review.ts:121-159, 544` and `.bkit/core/engine/commands/workflow/run-facts.ts:306-332` (both loops iterate all `step-done` rows up to `targetRound` without collapsing multiple attempts of the same round to the latest attempt; after a Step 11 reformat retry at exit 22 or 23 writes attempt 2 for the same round, any `possible` `HIGH`/`CRITICAL` finding dropped by attempt 2 remains in `folded` and `unsettledHigh` forever, and any superseded `challengeFindings: null` attempt 1 leaves `missingReport: true` in `run-facts.ts` even after attempt 2 succeeds; `review.ts:129` and `review.ts:544` also check `r.round === requestedRound` and `r.round === 1` without defaulting omitted `round` to `1`)
  - **DONE WHEN:** `foldedStepSnapshot` (`review.ts`) and `buildBlock` (`run-facts.ts`) normalize omitted `round` to `1` and fold only the latest `step-done` attempt per round up to `targetRound` (matching `summary.ts` `lastOf(g)` per round and `docs/data-schema.md` § Checkout records), so dropped findings and superseded `challengeFindings: null` attempts from earlier same-round retries never pollute `unsettledHigh` or `build.challenge.verdict`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh` fails on a Round-1 attempt-1 finding dropped in attempt 2 remaining in `unsettledHigh`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict` fails on `build.challenge.verdict` returning `CONCERNS` after attempt 1 recorded `challengeFindings: null` and attempt 2 passed with `[]`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `steps finish` includes same-round attempts in `priorIds`, `challenge merge` drops legacy roundless Round-1 rows from `priorIds`, and `assignFindingIds` reuses occupied sequential slots, producing duplicate snapshot IDs and `EXIT_NO_FINDING` failures in `bkit review check`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1672` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1671-1679`, `.bkit/core/engine/commands/workflow/challenge.ts:811-817`, and `.bkit/core/engine/commands/workflow/review-findings.ts:557-570` (`steps.ts:1672` includes same-round `step-done` rows in `priorIds`, while `challenge.ts:815` filters `typeof r.round === "number" && r.round < roundN` and drops legacy rows without `round`; when finding 1 cites a `priorIds` entry matching finding 2's sequential slot, `assignFindingIds` never checks `used.has(id)` on the fallback ID and emits duplicate IDs; any mismatch between `steps finish`'s snapshot IDs and `challenge merge`'s `validationFindings` IDs causes `bkit review check` to fail with `EXIT_NO_FINDING`)
  - **DONE WHEN:** Both `steps.ts` and `challenge.ts` build `priorIds` identically by normalizing omitted `round` to `1` and keeping only `rowRound < currentRound`, and `assignFindingIds` guarantees unique IDs even when a cited `Prior` ID matches a sequential slot (`docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot` fails on two findings both receiving id `C2-2`
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `challenge merge includes legacy roundless round-1 snapshots in priorIds matching steps finish` fails on Round 2 citing `Prior: C1-1` after a roundless Round-1 row emitting `unknownPrior: 1` and `C2-1` instead of `C1-1`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish excludes same-round attempts from priorIds on a reformat retry` fails on a Round-2 attempt-2 finding citing attempt 1's `C2-2` colliding with finding 2

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `mergeFindings` lets an unmarked finding (`confidenceMarked: false`, defaulting to `likely`) override an explicit `possible` confidence from the sibling reviewer and marks `confidenceMarked: true`, silently bypassing `route: "validate"` for `CRITICAL`/`HIGH` findings
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:508` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review-findings.ts:507-522` (`confidenceStrength("likely") > confidenceStrength("possible")` ignores `confidenceMarked`, and `confidenceMarked = prior.confidenceMarked || f.confidenceMarked`; in both report orders, merging a finding whose reviewer omitted `Confidence` with the same finding explicitly marked `Confidence: possible` by the other reviewer produces `confidence: "likely", confidenceMarked: true`, skipping `needs-validation` and `route: "validate"` for `CRITICAL`/`HIGH` findings)
  - **DONE WHEN:** `mergeFindings` prefers an explicitly marked `Confidence` over an unmarked default (`confidenceMarked: false`) regardless of report order, comparing `confidenceStrength` only when both findings are marked (or both unmarked)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer` fails on merging an unmarked finding with an explicit `possible` duplicate producing `confidence: "likely"` in either report order

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `bkit review check` refuses with `EXIT_CONFLICT` or replays the stale SHA when re-checking a current-round `rejected` finding that `challenge merge` invalidated as stale, deadlocking validation into Step 11's second-`validate` Failure Path
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:815` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review.ts:811-847` and `.bkit/core/engine/commands/workflow/challenge.ts:893-915` (`challenge merge --round=2` runs `checkStaleEvidence` on current-round `rejected` checks and routes `validate` when `evidence.files` changed, yet `review check` checks `existingForFinding` without checking staleness: a new result throws `EXIT_CONFLICT`, and repeating the same `rejected` arguments returns `replayed: true` with the stale `sha`, causing the next `challenge merge` to emit a second `validate` route and abort into the Failure Path)
  - **DONE WHEN:** `bkit review check` detects stale same-round `rejected` rows via `checkStaleEvidence` and allows a fresh check at the current `HEAD` to supersede them (without throwing `EXIT_CONFLICT` or replaying the stale `sha`), while still enforcing replay and `EXIT_CONFLICT` on all non-stale checks (`docs/data-schema.md` § Checkout records, `docs/observability.md` § Bookkeeping effects and receipts)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha` fails on re-checking a stale round-2 `rejected` finding throwing `EXIT_CONFLICT` for `confirmed` and replaying the old `sha` for `rejected`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `normalizeEvidenceFile` returns `cwd`-relative paths instead of repo-relative paths when invoked from a repo subdirectory, causing `checkStaleEvidence` to miss edits to `evidence.files`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:172` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review-findings.ts:151-184, 759` (when `cwd` is a subdirectory of a git repo such as `packages/app`, `normalizeEvidenceFile("src/a.ts", cwd)` selects `relCwd` `"src/a.ts"` instead of repo-relative `relRoot` `"packages/app/src/a.ts"`; because `git diff --name-only` always emits repo-root-relative paths, `changed.has("src/a.ts")` is `false` and `checkStaleEvidence` misses edits to `packages/app/src/a.ts`; line 759 also resolves `git diff`'s repo-root-relative output against `cwd` instead of `repoRoot(cwd)`)
  - **DONE WHEN:** `normalizeEvidenceFile` returns `relRoot` (canonical repo-root-relative path per `docs/data-schema.md` § Checkout records) whenever `cwd` lies inside a git repo, and `checkStaleEvidence` normalizes `git diff --name-only` output relative to `repoRoot(cwd)` so edits to subdirectory files always mark checks stale
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits` fails on `normalizeEvidenceFile` returning `src/a.ts` instead of `packages/app/src/a.ts` and `checkStaleEvidence` leaving the check unstale after editing `packages/app/src/a.ts`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** `bkit review open --round=2 --artifact=...` diffs widened stale-evidence files with commit range `${baseSha}..HEAD`, producing empty diffs for uncommitted working-tree edits and `diffFailed`-widened files untouched since `baseSha`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:598` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review.ts:222-252, 594-602` and `.bkit/core/engine/commands/workflow/review-findings.ts:740-753` (`checkStaleEvidence` compares each check's `sha` against the working tree and returns all checked `evidence.files` on `diffFailed`, whereas `readWidenedDiff` runs `git diff ${baseSha}..HEAD -- <file>`, which ignores working-tree modifications and omits earlier feature changes when a `diffFailed`-widened file was untouched between `baseSha` and `HEAD`)
  - **DONE WHEN:** `readWidenedDiff` diffs widened files against the working tree from `baseSha` (and falls back to `defaultRange` when `baseSha` shows no changes for a `diffFailed`-widened file) while preserving `DIFF_GUARD` line clamping and `PARTIAL_MARK` handling
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact` fails on an uncommitted edit to a checked `evidence.files` path appearing in `widened` with no diff block in the written artifact

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** `continuedByOwner` matches `Question: UNSETTLED` with a file-wide regex instead of `decisionHeader(text).Question` and assumes contiguous `1..total` question numbering, letting prose in a later decision file shadow or spoof `build.challenge` allowance approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:363` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/counters.ts:357-391` (line 363 tests `/^Question:[ \t]*UNSETTLED\b/m.test(text)` over the entire file instead of reading `decisionHeader(text).Question?.trim() === "UNSETTLED"` as `open-decision.ts:514` and `challenge.ts:201` do, so a later `CHALLENGE` pause quoting `Question: UNSETTLED` on its own line shadows an owner-approved `UNSETTLED` pause or falsely triggers `continuedByOwner`; line 387 loops `q = 1..total` instead of iterating over the parsed question numbers from `parseDecisionItems(pauseText)`)
  - **DONE WHEN:** `continuedByOwner` reads `decisionHeader(text).Question?.trim() === "UNSETTLED"` to identify `UNSETTLED` pauses and checks every parsed question number from `parseDecisionItems(pauseText)` against `latestByQ` (`docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses` fails on a later `CHALLENGE` pause quoting `Question: UNSETTLED` in its body shadowing an owner-approved `UNSETTLED` pause

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** `bkit review open --reset-log` truncates the clamp log file before validating `status.jsonl`, `workflow`, or round-2 diff resolution, destroying existing log state when the command exits non-zero
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:424` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review.ts:416-427, 568, 585` (`fs.writeFileSync(log, "")` executes before `readStatusRows(filePath)`, `assertIdentifier(workflow)`, and round-2 range/diff resolution, truncating the clamp log on disk even when the invocation subsequently throws `EXIT_NO_STATUS`, `EXIT.USAGE`, or `EXIT_DIFF_FAILED`)
  - **DONE WHEN:** `bkit review open --reset-log` validates `status.jsonl`, `workflow`, and (for `--artifact` round 2+) diff resolution before truncating or writing the clamp log (`docs/observability.md` § Bookkeeping effects and receipts)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails` fails on `--reset-log` truncating the clamp log to empty before exiting `EXIT_NO_STATUS`

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** `run-facts.ts` `buildBlock` omits owner-accepted challenge findings when calling `deriveFindingStatuses`, falsely flooring telemetry `build.challenge.verdict` to `FAIL`/`CONCERNS` after an owner `Accept`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:335` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/run-facts.ts:334-348` and `.bkit/core/engine/commands/workflow/workflows.ts:1655` (`buildBlock` calls `deriveFindingStatuses` without `acceptedKeys` or `acceptedLocations`, so an unsettled `CRITICAL`/`HIGH` finding accepted by the owner at a `CHALLENGE` Decision Pause stays `unsettled: true` and floors `outcome.build.challenge.verdict` to `FAIL`/`CONCERNS` in `.bkit/stats.jsonl` while `review open` and `buildSummary` treat it as `accepted`/`PASS`)
  - **DONE WHEN:** `buildBlock` accepts resolved `acceptedKeys`/`acceptedLocations` (or resolves active-run `CHALLENGE` decision accepts without introducing an import cycle with `challenge.ts`, e.g. sharing `resolveAcceptedFindings` via `open-decision.ts`) and passes them to `deriveFindingStatuses`, and `workflows.ts:1655` supplies the active run's decision directory (`docs/architecture.md` § Package boundaries, `docs/data-schema.md` § Checkout records)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict` fails on an owner-accepted unsettled `CRITICAL` finding still flooring `build.challenge.verdict` to `FAIL`

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** `steps finish` logs `[bkit-steps]` inside `ctx.log` (emitting `[bkit-steps] [bkit-steps]`) and `challenge merge` passes raw `ctx.log` to `checkStaleEvidence`/`deriveFindingStatuses` (emitting `[bkit-challenge] [bkit-review]`), breaking single-prefix log-drain grep patterns
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1698` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1697-1699`, `.bkit/core/engine/commands/workflow/challenge.ts:896, 912, 929`, and `.bkit/core/engine/commands/lib.ts:441` (`ctx.log` already prepends `[bkit-<noun>] `, so `steps.ts:1698` emits `[bkit-steps] [bkit-steps] all ...` and `challenge.ts` emits `[bkit-challenge] [bkit-review] ...`, unlike `review.ts:458` which strips the duplicate prefix)
  - **DONE WHEN:** `steps.ts:1698` omits the manual `[bkit-steps]` prefix inside `ctx.log`, and `challenge.ts:896, 912, 929` strips leading `[bkit-review] ` (or writes a single prefix) matching `docs/observability.md` § Log Format
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish emits unmarked-confidence warning with a single log prefix` fails on stderr containing `[bkit-steps] [bkit-steps]`

<!-- bkit:task 12 end -->
