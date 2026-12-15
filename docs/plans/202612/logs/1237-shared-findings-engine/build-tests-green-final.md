Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1237-shared-findings-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "keeps stronger confidence on same-key merge and reports matchedBySeverity pairs" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "assigns S-round-n ids in deterministic merge order and preserves cited Prior id" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "reads legacy snapshot entries without id or confidence as likely with position id" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives round-2 match with cited and key as cameBack and text-only matches as matchedByText" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review open prints open findings with status basis and writes artifact" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check records finding-check row with scrubbed capped why and normalised evidence files" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check replays identical retry with replayed true and refuses different result for checked finding" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/status.test.ts` "status row refuses finding-check and points to review check" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish warns and appends best-effort friction row when all findings omit confidence" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge routes validate for unchecked possible HIGH or CRITICAL without modifying plan" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge excludes rejected findings from plan and builds confirmed and unsettled findings" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge keeps a second distinct finding on the same line when one is accepted by id and key" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge derives stable ids across resume, exposes task and overflow ids, and prints all new counts in JSON and stderr" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge keeps severity pairs and settles both with one finding-check row" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "roundTrend inGoalCount filters accepted findings by key instead of bare location" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "challengeResolution matches accepts by finding key so a second finding at the same line stays unresolved" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "build summary lists rejected findings with read-based rejections apart, unsettled High or Critical findings, and unmarkedConfidence" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" | vacuous | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route routes to stop on UNSETTLED Stop and grants nothing headless" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" | taken-over | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "resolveAcceptedFindings ignores sibling ids in question prose and preserves legacy accepts containing alphanumeric dash tokens" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "normalizeEvidenceFile returns empty string for blank or dot inputs and strips line-range suffixes" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses empty dot and out-of-repo evidence-file paths" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "resolveAcceptedFindings matches finding ids only in item title and ignores non-CHALLENGE pauses like UNPROVEN" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses a round that has no step-done snapshot instead of falling back to an earlier round" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses a round that has no step-done snapshot instead of falling back to round 1" | passed-accepted | passed |
| 27 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open rejects traversal fid and step and invalid or regex-meta workflow values" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted" | red | passed |
| 33 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh" | red | passed |
| 33 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock uses only the latest step-done attempt per round so a superseded null snapshot does not floor build challenge verdict" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge includes legacy roundless round-1 snapshots in priorIds matching steps finish" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish excludes same-round attempts from priorIds on a reformat retry" | red | passed |
| 35 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer" | red | passed |
| 36 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha" | red | passed |
| 37 | `.bkit/core/engine/commands/workflow/counters.test.ts` "continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED" | red | passed |
| 37 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner" | passed-accepted | passed |
| 38 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths" | red | passed |
| 38 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check enforces active worktree containment and rejects drive-letter evidence-file paths" | red | passed |
| 39 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "resolveAcceptedFindings ignores assumed accepts rejected by the owner" | red | passed |
| 40 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits" | red | passed |
| 41 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact" | red | passed |
| 42 | `.bkit/core/engine/commands/workflow/counters.test.ts` "continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses" | passed-accepted | passed |
| 43 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails" | red | passed |
| 44 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict" | red | passed |

## Gaps

None.

## Already landed

- Task 26 `.bkit/core/engine/commands/workflow/review.test.ts` "review check refuses a round that has no step-done snapshot instead of falling back to round 1" — passed at the group's red, and the tests step accepted it: latestStepSnapshot in .bkit/core/engine/commands/workflow/review.ts:92-107 already resolves strictly by requested round without falling back to stepRows.at(-1) (landed in Task 23); no red is due
- Task 37 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner" — passed at the group's red, and the tests step accepted it: decisions.ts:1519 already enforces i.by === "owner" on every item of the routed UNSETTLED pause before calling grantLoopAllowance; no red is due
- Task 42 `.bkit/core/engine/commands/workflow/counters.test.ts` "continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses" — passed at the group's red, and the tests step accepted it: Task 37 in Group 10 already updated continuedByOwner in .bkit/core/engine/commands/workflow/counters.ts:376-405 to use decisionHeader(text).Question?.trim() === "UNSETTLED" and parsed question numbers from parseDecisionItems(pauseText); no red is due

## Taken over

- Task 10 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS", () => {
       const started: StatusEvent = {
         type: "workflow-started",
         workflow: "build",
         at: "2026-10-01T00:00:00Z",
       };
       const uncheckedHigh: StatusEvent = {
         type: "step-done",
         workflow: "build",
         step: "build-challenge",
         status: "DONE",
         parentSha: "",
         artifacts: [],
         attempt: 1,
         round: 1,
         verdict: "PASS",
         failures: 0,
         at: "2026-10-01T00:01:00Z",
         challengeFindings: [
           {
             id: "C1-1",
             key: "src/h.ts:10|HIGH|Possible high finding",
             severity: "HIGH",
             location: "src/h.ts:10",
             title: "Possible high finding",
             goal: "in",
             confidence: "possible",
             confidenceMarked: true,
           },
         ],
       };
       expect(buildBlock([started, uncheckedHigh], [], []).challenge?.verdict).toBe("CONCERNS");
   
       const unsettledCrit: StatusEvent = {
         type: "step-done",
         workflow: "build",
         step: "build-challenge",
         status: "DONE",
         parentSha: "",
         artifacts: [],
         attempt: 1,
         round: 1,
         verdict: "PASS",
         failures: 0,
         at: "2026-10-01T00:01:00Z",
         challengeFindings: [
           {
             id: "C1-1",
             key: "src/c.ts:5|CRITICAL|Possible critical finding",
             severity: "CRITICAL",
             location: "src/c.ts:5",
             title: "Possible critical finding",
             goal: "in",
             confidence: "possible",
             confidenceMarked: true,
           },
         ],
       };
       const unsettledCheck: StatusEvent = {
         type: "finding-check",
         workflow: "build",
         at: "2026-10-01T00:02:00Z",
         id: "C1-1",
         key: "src/c.ts:5|CRITICAL|Possible critical finding",
         step: "build-challenge",
         round: 1,
         attempt: 1,
         result: "unsettled",
         basis: "ran",
         why: "inconclusive",
         evidence: { run: "pnpm test", files: ["src/c.ts"] },
         sha: "",
       };
       expect(buildBlock([started, unsettledCrit, unsettledCheck], [], []).challenge?.verdict).toBe(
         "FAIL",
       );
     });
  ```


## Unproven

- Task 5 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
