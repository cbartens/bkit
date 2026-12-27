Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Unclosed code fences or stray untrusted-fence openers hide `## Review Coverage` and `## Full Review Handover`, letting candidate reports pass production completion and erasing mandatory full-review handovers
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:168` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:168-186` (`ignoredCandidateLines`), `.bkit/core/engine/commands/workflow/context.ts:188-234` (`candidateHeadingSections`, `hasCandidateHeading`), `.bkit/core/engine/commands/workflow/context.ts:281-293` (`writeCandidateSection`), `.bkit/core/engine/commands/workflow/context.ts:593` (`pendingCandidateFullReviews`), `.bkit/core/engine/commands/workflow/context.ts:950-964` (`candidateCompletionProblem`), and production callers `.bkit/core/engine/commands/workflow/steps.ts:1716-1728`, `.bkit/core/engine/commands/workflow/tasks.ts:663`, and `.bkit/core/engine/commands/workflow/status.ts:1168` mark every line to EOF as ignored after an unclosed markdown fence or stray untrusted opener, causing `candidateCompletionProblem` to return `null` on observational candidate reports and `pendingCandidateFullReviews` to miss handovers appended at EOF (`docs/security.md` § Untrusted Content & Prompt Injection, § Trust boundaries)
  - **DONE WHEN:** `ignoredCandidateLines` suppresses only markdown code fences that have a matching closing fence and untrusted blocks that have a closing `===== END UNTRUSTED =====` after their opening `===== BEGIN UNTRUSTED =====`, and `writeCandidateSection` ensures persisted `## Full Review Handover` and `## Pending Full Review` sections are never written inside an open fence, so an unclosed fence or stray opener never hides `## Review Coverage` from `candidateCompletionProblem` or hides a persisted handover from `pendingCandidateFullReviews`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers` fails on an observational candidate report preceded by an unclosed code fence or stray `===== BEGIN UNTRUSTED =====` passing `candidateCompletionProblem`, `bkit steps finish`, and `bkit tasks tick --green`, and on `persistCandidateFullReview` against a source report with an unclosed code fence leaving `pendingCandidateFullReviews` empty.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Case-sensitive secret-file denylist in `resolveContainedCandidatePath` lets case-varied `.bkit/.env` and `bkit-cloud.md` paths read or overwrite live secrets on case-insensitive filesystems, and omits `harvest/` and `.envrc`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:295` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:295` (`FORBIDDEN_CANDIDATE_PATH_RE` lacks the case-insensitive flag and excludes neither `harvest/` nor `.envrc`), `.bkit/core/engine/commands/workflow/context.ts:336` (`resolveContainedCandidatePath`), and callers `.bkit/core/engine/commands/workflow/context.ts:483-506,1051-1064,1405-1409` let case-varied `.bkit/.env` or `bkit-cloud.md` paths resolve and read live secrets on case-insensitive filesystems and let `harvest/` and `.envrc` resolve on all platforms (`docs/security.md` § Secrets, § Public repo content, § PII; `.agents/rules.md` § Consumer names) · **Prior:** C1-11
  - **DONE WHEN:** `FORBIDDEN_CANDIDATE_PATH_RE` matches case-insensitively across `.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`, and `harvest/**`, so `resolveContainedCandidatePath` returns `null` regardless of letter casing on all operating systems and `selectCandidateReview`, `persistCandidateFullReview`, and `clearCandidateFullReview` never read or overwrite secret or consumer-data files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate path containment rejects case-varied secret files, envrc, and harvest paths` fails on `resolveContainedCandidatePath` accepting case-varied `.bkit/.env`, `bkit-cloud.md`, `.git/config`, `.envrc`, and `harvest/consumers.md`, and on `selectCandidateReview` reading live secret or consumer-data contents into the context artifact.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Uncertain-provenance handover recovery downgrades holistic and group obligations and clears against report-supplied `coverage.plan` and unchecked `coverage.run`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:643` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:579-586,643-645` (`pendingCandidateFullReviews` discards `step.step` and `step.group` from active `status.jsonl` rows and defaults truncated handovers to `mode: "group"` and `group: null`), `.bkit/core/engine/commands/workflow/context.ts:666-713` (`candidateFullCompletionProblem` resolves `coverage.plan` from the report under test and omits checking `coverage.run`), and `.bkit/core/engine/commands/workflow/steps.ts:1737-1748` (`docs/security.md` § Trust boundaries, § Input validation)
  - **DONE WHEN:** `pendingCandidateFullReviews` preserves fallback `mode` and `group` from the owning active-run `step-done` row (`build-plan-verify-holistic` vs `build-plan-verify` and `step.group`) whenever handover JSON is truncated or invalid, and `candidateFullCompletionProblem` binds uncertain-handover completion to the active build run number and the run's actual `--plan` / `readRunPlan(file)` path instead of trusting `coverage.plan` or skipping `coverage.run`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `uncertain handover preserves holistic or group scope and requires active-run plan and run match` fails on a truncated holistic handover being downgraded to `mode: "group"` and cleared by a Group 1 report, and on an uncertain handover clearing against a different plan in `HEAD` or a mismatched `coverage.run`.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `persistCandidateFullReview` and `selectCandidateReview` write checkout-contained absolute paths verbatim into tracked reports and context artifacts, leaking local checkout and username metadata
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/context.ts:541` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:309-332` (`resolveContainedCandidatePath` accepts absolute paths inside `cwd`), `.bkit/core/engine/commands/workflow/context.ts:541-554` (`persistCandidateFullReview` omits `cwd` but persists raw `input` path fields and `selectedSources`), and `.bkit/core/engine/commands/workflow/context.ts:1405-1433` (`selectCandidateReview` serializes raw `input` path fields into `headerMetadata` and `evidence` headings) (`docs/security.md` § PII, § Public repo content; `docs/data-schema.md` § Checkout records)
  - **DONE WHEN:** `persistCandidateFullReview` and `selectCandidateReview` normalize checkout-contained path fields (`plan`, `status`, `sourceReport`, `artifact`, `destinationReport`, `diff`, `selectedSources`, `sources`) to checkout-relative POSIX paths before serializing them to tracked reports or context artifacts so local filesystem paths never reach committed files.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `candidate persistence and selection normalize absolute checkout paths to repo-relative paths` fails on `persistCandidateFullReview` and `selectCandidateReview` writing the local checkout path into `## Full Review Handover`, `## Pending Full Review`, and `# Selected context` when called with checkout-contained absolute paths.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `bkit status resume` emits uncontained or forbidden `handover.artifact` paths verbatim in `verificationRecovery.file`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:1175` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/context.ts:596-646` (`pendingCandidateFullReviews` retains raw `link.artifact` in `pending.artifact` even when `resolveContainedCandidatePath` returns `null`) and `.bkit/core/engine/commands/workflow/status.ts:1174-1208` (`status resume` copies `pending.artifact` directly into emitted `verificationRecovery.file`) (`docs/security.md` § Trust boundaries, § Input validation)
  - **DONE WHEN:** `bkit status resume` checks `pending.artifact` with `resolveContainedCandidatePath` before populating `verificationRecovery.file`, falling back to `pending.sourceReport` when `pending.artifact` is uncontained or forbidden while keeping `pending.artifact` unchanged for fail-closed refusal in `candidateFullCompletionProblem` and `clearCandidateFullReview`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.integration.test.ts` `status resume never emits escaping or forbidden handover artifact paths in verificationRecovery` fails on `bkit status resume` emitting an external or forbidden `handover.artifact` path in `verificationRecovery.file`.

<!-- bkit:task 5 end -->
