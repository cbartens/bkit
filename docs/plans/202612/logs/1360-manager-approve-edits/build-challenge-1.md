Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `whoMayAnswer` unlocks `--by=manager` `Fix now` on `Sensitive files`-titled `CHALLENGE` overflow items (and missing-plan overflow items) lacking a resolved fixable plan block
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1300` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/open-decision.ts:1269-1307`, `.bkit/core/workflows/bkit-build.md:226,243` (tested live against `dist/commands/workflow/open-decision.js` and `dist/cli.js`: `bkit-build.md:243` formats `CHALLENGE` overflow items as `{id} [{loc}]` without a `Task {N}` prefix, so `task === null`, `block === undefined`, and `isUnresolvedChallenge === true`; while `isSensitiveBlocker` at line 1296 enforces `!isUnresolvedChallenge` unconditionally, line 1300 gates `isSensitiveTitle` only on `(isUnresolvedChallenge && task !== null)`. Consequently, a `CHALLENGE` overflow item titled `C1-1 [scripts/gate/bkit-text-ceiling.mjs:10] — Sensitive files` whose plain-English prose omits literal `Fixable: false` / `architectural decision` keywords — including when the plan file is missing — bypasses `HARD_BLOCKER_POINT`, causing `whoMayAnswer(..., "Fix now", carriedOut)` to return `{ by: "manager", point: "workflow:build.sensitive-file" }`, `decisions counts` to advertise manager `Fix now` with `--words`/`--evidence`, and `decisions apply --by=manager` to exit `0` (`DECIDED`) instead of `EXIT_OWNER_ONLY` (7); violates `.bkit/workflows.md` § Managed-run ask-point authority Group 4 intersection precedence at `.bkit/workflows.md:1105`, `workflow:build.hard-blocker-accept`, and `docs/security.md` § Trust boundaries; returns from `C1-7`) · **Prior:** C1-7
  - **DONE WHEN:** `open-decision.ts:1300` checks `if (hasOtherHardBlocker || isNonFixableChallenge || isUnresolvedChallenge)` (dropping `&& task !== null`), so any `CHALLENGE` item lacking a resolved fixable plan block — overflow items (`task === null`) and missing-plan pauses included — returns `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` even when `item.title` contains `Sensitive files` and `--words` / `--evidence` are supplied.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only` fails on `whoMayAnswer` returning `{ by: "manager", point: "workflow:build.sensitive-file" }` instead of `{ by: "owner", point: "workflow:build.hard-blocker-accept" }` for a `Sensitive files`-titled `CHALLENGE` overflow item without literal `Fixable: false` prose (both with a plan file and with a missing plan file)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `choiceRowsOf` keys `debug.sensitive-file` rows on raw `chose` and `artifact`, duplicating stale and amended manager approvals in `debug-summary.md` when `--chose` alternates between `"Approve"` and `"A) Approve"` or `--artifact` changes
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:415` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/summary.ts:406-425,841-860`, `.bkit/core/engine/commands/workflow/decisions.ts:1495` (tested live against `dist/commands/workflow/summary.js` and `dist/cli.js`: `decisions record --workflow=debug --by=manager` accepts both `--chose="Approve"` and `--chose="A) Approve"` as valid `Approve` choices plus an optional `--artifact`, while `choiceRowsOf` at line 415 includes `r.artifact ?? r.file` and raw `r.chose` in the deduplication key; recording an initial approval with `--chose="Approve"` (`OLD WORDS`, `issuecomment-111`) and amending the same question with `--chose="A) Approve"` (`NEW WORDS`, `issuecomment-222`) leaves both rows in `debug-summary.md` under `## Verdict` and `## Decisions Taken Without You`; violates `.bkit/jsonl.md` § Read Idiom last-row-wins fold semantics; returns from `C1-4`) · **Prior:** C1-4
  - **DONE WHEN:** `choiceRowsOf` keys `debug.sensitive-file` rows by `["debug.sensitive-file", r.workflow, r.question]` (independent of raw `"Approve"` vs `"A) Approve"` prefix or optional `artifact`), so a later amended `debug.sensitive-file` approval for the same question replaces the earlier row in both `summary.reasons` and `## Decisions Taken Without You`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary collapses amended debug.sensitive-file rows across Approve and A) Approve chose forms` fails on `debug-summary.md` listing both the stale `"Approve"` row (`OLD WORDS`) and the amended `"A) Approve"` row (`NEW WORDS`) under `## Verdict` and `## Decisions Taken Without You`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `findGroup4DelegationViolations` scrubs all nine `PERMITTED_CARRIED_OUT_DECISION_PHRASES` globally across every point in `CARRIED_OUT_DECISION_POINTS`, letting debug-only, unqualified, and orphaned Round 1 delegation phrases bypass the Group 4 authority audit on other protected-file surfaces
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:143` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:134-153,693-697` (verified via `git grep -F` across `.bkit/core/`: `PERMITTED_CARRIED_OUT_DECISION_PHRASES` remains a flat 9-element array scrubbed globally across all five `CARRIED_OUT_DECISION_POINTS`, including the orphaned Round 1 debug phrase at line 149 that omits secrets/engine enforcement and no longer appears anywhere in `.bkit/core/`, the unqualified phrase `"recorded owner or manager carried-out-decision answer"` at line 147, and the debug-only `decisions record --workflow=debug --by=manager` command string at line 151, so placing any of them on `rule:sensitive-files`, `prompt:sensitive-file-blocked`, `prompt:sensitive-file-fix-now`, or `workflow:build.sensitive-file` passes `findGroup4DelegationViolations` with zero diagnostics; violates `docs/testing.md` § A guard asserts the rule, not the sentence that explains it and `.bkit/workflows.md` § Managed-run ask-point authority; returns from `C1-13`) · **Prior:** C1-13
  - **DONE WHEN:** `ask-point-authority.test.ts` maps each permitted carried-out-decision phrase to the exact point(s) in `CARRIED_OUT_DECISION_POINTS` that own it and removes the orphaned Round 1 debug phrase at line 149, so cross-point and retired phrases fail `findGroup4DelegationViolations` on other Group 4 sensitive-file surfaces.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `findGroup4DelegationViolations rejects cross-point and retired carried-out-decision phrases on other protected-file surfaces` fails on `findGroup4DelegationViolations` returning `[]` when `"recorded owner or manager carried-out-decision answer"`, the debug `decisions record --by=manager` command, or the retired Round 1 debug phrase appears on `rule:sensitive-files` or `prompt:sensitive-file-blocked`

<!-- bkit:task 3 end -->
