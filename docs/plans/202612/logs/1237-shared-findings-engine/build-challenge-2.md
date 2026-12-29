Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

Coverage: partial diff coverage — `origin/dev...HEAD` has 23627 diff lines across 127 files (per-file budget mode in `tmp/bkit-diff-1237-shared-findings-engine.md`). Inspected `git diff ea3250840..HEAD` (Round-1 security fixes in Groups 5–7 and holistic fixes in Group 8) and `git diff origin/dev...HEAD` plus full source modules: `.bkit/core/engine/commands/workflow/{review-findings,review,challenge,decisions,open-decision,counters,steps,summary-findings,summary,run-facts,status,step-table,context,workflows,fids,feature-base}.ts`, `.bkit/core/engine/commands/{lib,registry}.ts`, `.bkit/core/engine/ledgers/{status,clamp-log}.ts`, `.bkit/core/engine/shared/{chats,text}.ts`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/prompts/bkit-build-challenge-{1,2}.md`, `.bkit/instructions.md`, `scripts/harvest/bkit-harvest.mjs`, `scripts/gate/bkit-text-ceiling.json`, `skills-lock.json`, and newly installed `.agents/skills/{node,pnpm}/`. Scanned added lines for hardcoded secrets, unsafe shell invocations, regex/path handling, and static-gate suppressions; cross-referenced findings against `docs/security.md`, `docs/data-schema.md`, `docs/observability.md`, and `docs/architecture.md`.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `continuedByOwner` matches `Question: UNSETTLED` anywhere in non-`UNSETTLED` decision file bodies and `decisions route` omits `i.by === "owner"` on `UNSETTLED`, letting quoted prose or non-owner answers grant `build.challenge` allowances and bypass owner approval
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:363` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/counters.ts:351-393`, `.bkit/core/engine/commands/workflow/decisions.ts:847-853,1516-1537`
  - **DONE WHEN:** `continuedByOwner` in `counters.ts` reads `decisionHeader(text).Question?.trim() === "UNSETTLED"` (never a file-wide regex), ignores `decision-counts` rows carrying a `loop`, checks `by === "owner"` and `Try again` across every parsed item number (or explicit `countsRow.questions` range), and accepts an optional target pause filename; and `decisions route` in `decisions.ts` requires `i.by === "owner"` on every item of the routed `UNSETTLED` pause (matching `CHECK_HARM`) and binds `continuedByOwner` to that pause file so neither quoted prose nor another pause can grant a `build.challenge` allowance or bypass owner approval (satisfying `docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED` fails on a `VERIFY_GAPS` loop pause quoting `Question: UNSETTLED` in its item body returning `true` for `build.challenge`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner` fails on `decisions route` returning `route: "challenge"` and `granted: true` for a non-owner-answered `UNSETTLED` pause when another pause in `status.jsonl` satisfies `continuedByOwner`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `normalizeEvidenceFile` anchors containment to `mainCheckoutRoot` (`repoRoot`), prefers `cwd`-relative output, and misses single-letter drive paths, breaking stale-evidence invalidation in linked worktrees and subdirectories and allowing worktree escapes and local Windows paths into `status.jsonl`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review-findings.ts:154` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review-findings.ts:119,143-187,738-776`, `.bkit/core/engine/commands/workflow/review.ts:235,739-774`, `.bkit/core/engine/commands/lib.ts:1155-1168`
  - **DONE WHEN:** `normalizeEvidenceFile` in `review-findings.ts` anchors containment to the active worktree checkout root (`git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd` rather than `repoRoot(cwd)`), returns the checkout-root-relative path (`relRoot`, not `relCwd`), and rejects single-letter drive prefixes (`/^[a-zA-Z]:/`) alongside `URI_SCHEME`; `checkStaleEvidence` normalizes `git diff --name-only` output against the active checkout root and `readWidenedDiff` runs `git diff` from that root; and `bkit review check` refuses single-letter drive prefixes and paths escaping the active worktree with `EXIT_INVALID_CHECK` (satisfying `docs/security.md` § Input validation, § Public repo content, § PII, and `docs/data-schema.md`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review-findings.test.ts` `normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths` fails on an external linked worktree returning empty strings and missing stale edits, on a subdirectory returning cwd-relative paths that miss `checkStaleEvidence`, and on a Windows drive-letter path not returning empty
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check enforces active worktree containment and rejects drive-letter evidence-file paths` fails on a path escaping a nested `.worktrees/` worktree into the main checkout and on a Windows drive-letter `--evidence-file` being written to `status.jsonl` instead of exiting `EXIT_INVALID_CHECK`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `resolveAcceptedFindings` ignores `item.rejected === true`, treating owner-rejected assumed accepts from `/bkit-ship` as accepted findings that drop security findings from `challenge merge`, hide them from `review open` / Step 15 `UNSETTLED`, and bypass the `reviewVerdict` floor
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:220` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/challenge.ts:218-235`, `.bkit/core/engine/commands/workflow/decisions.ts:1294-1300`, `.bkit/core/engine/commands/workflow/open-decision.ts:355-357,638,673`, `.bkit/core/engine/commands/workflow/summary-findings.ts:107-126,212-234,300`
  - **DONE WHEN:** `resolveAcceptedFindings` in `challenge.ts` skips any decision item with `item.rejected === true` (`if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;`) so an assumed `Accept` rejected by the owner never enters `accepted.keys` or `accepted.locations` and never suppresses findings in `challenge merge`, `review open`, `summary-findings.ts`, or `reviewVerdict` (matching `open-decision.ts` `skipProblem`/`settledPause` and `docs/security.md` § Authorization)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `resolveAcceptedFindings ignores assumed accepts rejected by the owner` fails on a `CHALLENGE` item carrying `Accept (assumed)` and `rejected: true` still being added to `accepted.keys` and `accepted.locations`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `bkit review check` persists multiline and control-character `--why`/`--run` values verbatim and `renderOpenArtifact`/`buildSummary` render `why` without `oneLine`, allowing untrusted command output in check explanations to inject top-level Markdown headings into Round-2 review artifacts and published build summaries
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/review.ts:808` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/review.ts:304,808-809`, `.bkit/core/engine/commands/workflow/summary.ts:904,910,916`, `.bkit/core/engine/shared/text.ts:37-44`
  - **DONE WHEN:** `bkit review check` normalizes scrubbed `why` and `evidence.run` through `oneLine(..., MAX_CHECK_TEXT)` before persisting to `status.jsonl`, and `renderOpenArtifact` (`review.ts`) and `buildSummary` (`summary.ts`) pass `why` through `oneLine` when rendering list items so untrusted multiline text cannot inject Markdown headings or control characters into `tmp/bkit-diff-{FID}.md` or published `build-summary.md` comments (satisfying `docs/security.md` § Input validation and § Untrusted Content & Prompt Injection)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `review check and review open flatten multiline why and run values so they cannot inject Markdown headings` fails on a multiline `--why` string retaining line breaks in `status.jsonl` and emitting a top-level Markdown heading inside the `review open` artifact

<!-- bkit:task 4 end -->
