Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `candidateAdditionBacked` rejects every real `bkit decisions apply --by=owner --fix-task=...` challenge decision and accepts pre-counts or non-challenge answers
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1007` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:986-1047`, `.bkit/core/engine/commands/workflow/decisions.ts:450-463,1766-1778`, `.bkit/core/engine/commands/workflow/open-decision.ts:365,546`, `.bkit/core/workflows/bkit-build.md:209`
  - **DONE WHEN:** `candidateAdditionBacked` accepts real `bkit decisions apply --by=owner --fix-task=Q{q}={task}` rows where `assumed` is omitted (`undefined`) or `false` (rejecting `assumed === true`, non-boolean `assumed`, or `rejected === true`) and `row.fixTask === task.task` (keeping legacy `^Fix task: {task}$` fallback inside `block` only when `row.fixTask === undefined`), ignores `decision-answer` rows recorded before the file's first `decision-counts` row (using canonical contained paths to match `decision-counts`), and verifies the decision file header is a challenge pause (`Question: CHALLENGE` / `From: challenge`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers` fails on `selectCandidateReview` returning `scope: "full"` for a valid modern challenge decision (no `Fix task:` line in the markdown, `decision-answer` row carrying `by: "owner"` and `fixTask: 3` with `assumed` omitted) and on accepting a `decision-answer` row recorded before `decision-counts` or in a non-challenge decision file.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Open takeover with an active pending full review still deadlocks `bkit steps finish` on the takeover group's verify and gate steps, and `shouldClearPendingFull` clears all pending handovers indiscriminately
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1730` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1729-1748,2590-2614`, `.bkit/core/engine/commands/workflow/status.ts:1185-1188`, `.bkit/core/engine/commands/workflow/open-decision.ts:1032-1035` · **Prior:** C1-2
  - **DONE WHEN:** While `hasOpenTakeover` is true and a pending full review exists on another group or holistic scope, `bkit steps finish` permits the open takeover group's `build-plan-tests`, `build-plan-tasks`, `build-plan-verify`, `build-group-gate`, and `build-plan-gaps-remediate` steps so the takeover task can be verified and ticked `[x]`, and `shouldClearPendingFull` clears only the specific `pendingFull` entries actually satisfied by that `steps finish` invocation rather than clearing unrelated pending handovers early.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `open takeover group finishes verify and gate without clearing unrelated pending full review` fails on `bkit steps finish --step=build-plan-verify --group=2` exiting `EXIT_INVALID` (permanently preventing Task 3 from being ticked and keeping `bkit status resume` stuck at `build-plan-tasks`), and verifies Group 1's `## Full Review Handover` and `## Pending Full Review` remain intact until Group 1's completed full report finishes.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Unanchored heading regex (`^## ${heading}\b`), code-fence `FENCE_OPEN` cutoff, and unparsed gap-count/fenced lines in `candidateHeadingSections` and `candidateIdentifiedGaps` reject valid production reports and drop logged gaps
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:189` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:166-226,374-386`, `.bkit/core/engine/commands/workflow/steps.ts:1541-1559`, `.bkit/core/prompts/bkit-build-plan-verify.md:164` · **Prior:** C1-3
  - **DONE WHEN:** `candidateHeadingSections` anchors headings to exact line matches (`^## ${heading}[ \t]*$`) so prose headings like `## Review Coverage Notes` or `## Full Review Handover Notes` never trigger candidate guards or uncertain handovers, tracks markdown code fences separately from untrusted-content fences so `===== BEGIN UNTRUSTED =====` quoted inside a code fence never terminates a section or orphans a closing fence in `withoutCandidateSection`, and `candidateIdentifiedGaps` skips fenced code lines and the prompt-permitted leading gap-count line (matching `steps.ts:1541`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` fails on a normal production `build-plan-verify` report with `## Review Coverage Notes` being rejected by `bkit steps finish`, on `## Full Review Handover Notes` creating an uncertain pending handover, and on `## Identified Gaps Log` with a leading `1 gap:` line or a fenced `===== BEGIN UNTRUSTED =====` snippet before a second gap being misparsed or truncated.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `candidateFullCompletionProblem` trusts arbitrary `coverage.plan` and omits `coverage.run` on uncertain handovers, skips `candidateUnresolvedGapProblems` in both branches, and deadlocks on non-positive or non-integer `link.group`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:691` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:644,654-769`, `.bkit/core/engine/commands/workflow/steps.ts:1742`, `docs/data-schema.md:57-58`
  - **DONE WHEN:** When `pending.input === null`, `candidateFullCompletionProblem` binds `coverage.plan` to the active run's plan (via canonical contained path) and `coverage.run` to the active build run number instead of trusting self-declared `coverage.plan`, `pendingCandidateFullReviews` accepts `link.group` only when `Number.isSafeInteger(link.group) && link.group > 0` (else `null`), and both branches of `candidateFullCompletionProblem` enforce `candidateUnresolvedGapProblems(read.text, coverage.unresolved)` before clearing a pending full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group` fails on an uncertain handover being cleared by a report naming a different committed 1-task plan with `run: 99`, on a `FAIL` full report with `unresolved: []` contradicting `## Identified Gaps Log` clearing a pending handover, and on a corrupted handover with `"group": 0` permanently blocking `steps finish --group=1`.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `candidateCompletionProblem` and `readCandidateCoverage` allow stale or non-SHA `fresh[].revision` and empty `plan` to complete production verification and tick plan tasks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:950` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:801-835,950-965`, `.bkit/core/engine/commands/workflow/steps.ts:1713-1727`, `.bkit/core/engine/commands/workflow/tasks.ts:663`, `docs/data-schema.md:57` · **Prior:** C1-16
  - **DONE WHEN:** `candidateObligation` requires `isGitObjectSha(value.revision)`, `readCandidateCoverage` requires a non-empty `plan` string, and `candidateCompletionProblem` refuses any `## Review Coverage` block where any `fresh` entry's `revision` differs from `coverage.currentRevision` so stale/retained revisions smuggled into `fresh` cannot pass production `bkit steps finish` or `bkit tasks tick --green`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage` fails on `bkit steps finish` and `bkit tasks tick --green` accepting a `scope: "full", observational: false` report whose `fresh` item carries `reviewedRevision` (`!== currentRevision`) or `""`, or whose `plan` is `""`.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `selectCandidateReview` misses intermediate `[ ] -> [x] -> [ ]` untick sequences due to baseline-only comparison and non-chronological `planSnapshots` ordering
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1244` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:1216-1250` · **Prior:** C1-4
  - **DONE WHEN:** `selectCandidateReview` walks plan snapshots in chronological commit order from `planRevision` through `planCommits` (ensuring `reviewedRevision` and `currentRevision` appear in history order) and tracks each original task's previous `done` state across successive snapshots so any `[x] -> [ ]` untick — including `[ ] -> [x] -> [ ]` after a backed tick — forces full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order` fails on `selectCandidateReview` returning `scope: "candidate"` with Task 1 retained when Task 1 starts `[ ]` at `planRevision === reviewedRevision`, is ticked `[x]` by a real `steps finish` commit, and is then unticked back to `[ ]` in the next commit.

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `bkit steps finish` passes `ctx.cwd` instead of repo root `top` to `pendingCandidateFullReviews`, silently bypassing pending full review enforcement from any checkout subdirectory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1729` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1632,1729,1742,2602,2609`, `.bkit/core/engine/commands/workflow/status.ts:1124,1168`, `docs/architecture.md:57`
  - **DONE WHEN:** `finish()` in `steps.ts` resolves `const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` (matching `status.ts:1124,1168`) and passes `top` to `pendingCandidateFullReviews`, `candidateFullCompletionProblem`, `clearCandidateFullReview`, and backup path resolution so running `bkit steps finish` from a subdirectory cannot silently skip an active pending full review.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `steps finish enforces pending full review when invoked from a checkout subdirectory` fails on running `bkit steps finish --step=build-group-gate --file=../docs/plans/.../status.jsonl --workflow=build --group=1 --attempt=2 --verdict=PASS --commit=none` with `cwd` set to `<repo>/src` exiting 0 and recording a `DONE` row while a pending full review is active.

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** `selectCandidateReview` (and `validateCandidateCoverage`) destructively overwrites `sourceReport`, `status`, `plan`, `diff`, or `destinationReport` when `input.artifact` aliases them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1425` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:1425-1434`, `.bkit/core/engine/commands/workflow/steps.ts:157`, `.bkit/core/engine/commands/workflow/review.integration.test.ts:2288-2296`
  - **DONE WHEN:** `selectCandidateReview` refuses to overwrite `artifactFile` (and records a reason or skips writing `# Selected context`) whenever `artifactFile` resolves to the same path as `sourceFile`, `statusFile`, `planFile`, `diffFile`, or `destFile`, and `validateCandidateCoverage` does not mutate `input.artifact` on disk during read-only coverage validation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts` fails on calling `selectCandidateReview({ ...input, artifact: CANDIDATE_SOURCE })` or `validateCandidateCoverage({ ...input, artifact: CANDIDATE_DEST, report: CANDIDATE_DEST })` overwriting the verification report with `# Selected context` and wiping its `Verdict:` and `## Review Coverage` sections.

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** `selectCandidateReview` falsely marks complete diffs as partial via substring `includes(PARTIAL_MARK)` and returns octal-quoted non-ASCII Unicode filenames in `expansionPaths` and `changedPaths`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:1277` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:1091-1105,1277,2360` · **Prior:** C1-10
  - **DONE WHEN:** `selectCandidateReview` checks line 1 of `diff.text` for the partial-diff header (`# partial diff coverage:`) instead of a whole-body substring match, and passes `-c core.quotepath=false` (or `-z`) to `git diff --name-only` and `git ls-tree -r --name-only` so non-ASCII Unicode paths stay unquoted in `expansionPaths` and `changedPaths`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `selectCandidateReview checks partial diff header on line 1 and unquotes non-ASCII Unicode paths` fails on a complete diff touching a file whose source mentions `"partial diff coverage"` being rejected as partial and on a committed non-ASCII file such as `docs/café.md` appearing octal-quoted in `expansionPaths` and breaking `explainedPaths` matching.

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** `bkit status resume` emits a non-null `group` for holistic pending full review recovery instead of `null`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:1179` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/status.ts:636-650,1174-1188`, `.bkit/core/engine/commands/workflow/context.ts:467-470`
  - **DONE WHEN:** When `pending.mode === "holistic"`, `status.ts` sets `recovery.group` and the emitted `point.group` to `null` (matching `verificationRecovery` for `scope: "build"` at `status.ts:636-650`) instead of propagating `pending.group` or `resumed.group`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `status resume emits null group for holistic pending full review recovery` fails on `bkit status resume` returning `group: 1` and `verificationRecovery.group: 1` instead of `null` after persisting a `mode: "holistic"` pending full review.

<!-- bkit:task 10 end -->
