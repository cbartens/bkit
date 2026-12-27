Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8 (Group 1: Tasks 1–5; Group 2: Tasks 6–9; Group 3: Tasks 10–14; Group 4: Tasks 27–28; Group 5: Tasks 15–19; Group 6: Tasks 20–24; Group 7: Task 29; Group 8: Tasks 25–26)

## Integration Gaps

1 — Capability register drift between Group 8 Task 26's `.bkit/core/engine/commands/workflow/context.ts` addition (`sanitizeCandidateDiagnostic`) and the committed graph documents (`docs/capabilities.md` and `DETAILS.md`).

<!-- prettier-ignore -->
| Gap | Groups / Tasks | Evidence | Fix |
| --- | --- | --- | --- |
| Capability register drift in `docs/capabilities.md` and `DETAILS.md` | Group 8 (Task 26) vs landing / pre-push / CI freshness gate (`.husky/pre-push`, `.github/workflows/bkit-ci.yml`) | `pnpm bkit:graph:check` exited 1 against `HEAD` (`e20bdb2ef`): committed `docs/capabilities.md` (and `DETAILS.md`) record `commands` `2819` symbols (`2820` on tree), `commands -->\|549\| shared` (`551` on tree), and `context` `140` symbols (`141` on tree) because commit `3eaddc980` refreshed the graph before staging Group 8's `context.ts` edit. | `Fixable: true` — run `pnpm bkit:graph:refresh` (after staging or against current `HEAD`) so `docs/capabilities.md` and `DETAILS.md` match `e20bdb2ef` and `pnpm bkit:graph:check` exits 0. |

## Previously Attempted

- `docs/plans/202612/logs/1236-build-verify-narrower/build-plan-verify-holistic-1-1.md` (Holistic attempt 1: `Verdict: PASS`, `Failures: 0`, `Tasks: 1–9`, 2 of 2 groups prior to challenge round 1 adding Groups 3–8).
- Group verification and remediation logs reviewed across all 8 groups: `build-plan-verify-1-1.md`, `build-plan-verify-1-2.md`, `build-plan-gaps-remediate-1-1-log.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md`, `build-plan-gaps-remediate-3-1-log.md`, `build-plan-verify-4-1.md`, `build-plan-verify-5-1.md`, `build-plan-verify-6-1.md`, `build-plan-gaps-remediate-6-1-log.md`, `build-plan-verify-7-1.md`, `build-plan-verify-8-1.md`.

## Notes

- **Feature diff & scope:** Reviewed full feature diff (`tmp/bkit-diff-1236-build-verify-narrower.md`, 38 diffed files; `git diff --stat origin/dev...HEAD` excluding run logs: 39 files including plan). All 29 tasks across all 8 groups are `[x]` and their `DONE WHEN` criteria are satisfied in the codebase. No unauthorized sensitive files, hooks, permissions, CI lanes, `package.json` changes, or new source files were introduced. `.bkit/friction.jsonl` carries orchestrator telemetry rows, and `docs/deferrals.jsonl` records one `LOW` challenge deferral (`1236-build-verify-narrower-challenge-low-bkit-core-engine-commands-workflow-context-ts-806-d3e172c7`).
- **Decisions & currency:** `build-plan-current.md` is `PASS` (`Affected: 0`). `bkit decisions answers` confirms all four decision records are `DECIDED` with `assumed: false` and no un-remediated gap accepted:
  - `build-decision-1-1.md`: Q1 owner `Accept` of the disabled candidate plan.
  - `build-decision-1-2.md`: Q2 Task 6 (`Fix now`), Q3 Task 7 (`Fix now`), Q4 owner `Q188 B` (`Fix now`, approving `scripts/gate/bkit-text-ceiling.json` raise to `prompts=86683`, `workflows=58603`), Q5 Task 9 (`Fix now`).
  - `build-decision-1-3.md`: Q1 Task 27 (`Fix now`), Q2 Task 28 (`Fix now`).
  - `build-decision-1-4.md`: Q1 Task 29 (`Fix now`).
- **`bkit-text-ceiling.json` (Task 8):** Updated per owner `Q188 B` with reason `"Disabled candidate verify contract in prompt and workflow for #1236"` (`rules=5844`, `prompts=86683`, `workflows=58603`); `pnpm bkit:text:ceiling check` exited 0. No gap.
- **Test-first audits (`build-tests-green-1-2.md` through `build-tests-green-8-1.md`):** `Enforced: true`, 0 unproven, 0 loosened. All 47 `Derived Test Matrix` rows (38 unique planned test names across `.bkit/core/engine/commands/workflow/review.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, and `.bkit/core/engine/render/hosts.test.ts`) exist and are accounted for across red proof, five clean takeovers, and four already-landed tests:
  - **Taken over (5, no gap):**
    - Task 6 (from Task 3): `review.integration.test.ts` `only applicable completed full report clears pending expansion` — keeps all identity/rejection/pending-marker checks, verifies pending full clears while resume stays at `build-plan-verify` prior to `build-group-gate`, and verifies advancement after a passing `build-group-gate` row.
    - Task 7 (from Task 4): `hosts.test.ts` `production full contract remains in every rendered verifier` — aligns Claude lookup (`parseModelLookupForColumn(catalog, "Anthropic")`) and `model: claude-opus-5-6` with `origin/dev` while keeping `effort: high`, `maxTurns: 100`, all five host checks, and disabled-candidate isolation assertions.
    - Task 27 (from Task 11): `review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` — commits `status.jsonl` after clearing uncertain handover and supplies an answered `Accept` Q1 before `steps finish --step=build-decision --field=route=continue`.
    - Task 28 (from Task 14): `review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` — isolates the part-2 `src/b.ts` fixture write (`export const b = 4;`) and clears the leftover diff before `candidateFixture()`.
    - Task 29 (from Task 1): `review.integration.test.ts` `validated challenge additions receive fresh coverage` — inserts Group 2 before `## Derived Test Matrix` with a folded owner `Fix now` decision block and refreshed diff, asserting `scope: "candidate"` with Task 1 retained and Task 3 fresh at `scope: "full"`.
  - **Already landed (4, no gap):**
    - Task 19: `review.integration.test.ts` `quoted review coverage or handover headings inside code fences do not block production finish` (landed by Group 3 Task 12 fence-aware heading scanning in `context.ts`).
    - Task 19: `review.integration.test.ts` `completed full review clears an uncertain-provenance pending handover` (landed by Group 3 Task 11 uncertain-handover clearance in `context.ts`).
    - Task 22: `review.integration.test.ts` `candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared` (landed by fence/CRLF-aware section handling in `context.ts`).
    - Task 25: `review.integration.test.ts` `challenge task addition requires an active owner Fix now answer for that exact question and task` (landed by Group 6 Task 20 `candidateAdditionBacked` folding and `**Q{q}\b` scoping in `context.ts`).
- **Cross-group engine & artifact integration verified:**
  - `context.ts` ↔ `steps.ts` ↔ `tasks.ts` ↔ `status.ts`: `selectCandidateReview` stays fixture-only with no production narrowing dispatch; `resolveContainedCandidatePath` / `requireContainedCandidatePath` (Task 16) and `isGitObjectSha` (Task 17) fail closed across selection, persistence, resume, and finish; `candidateUnresolvedGapProblems` (Task 15) cross-checks `unresolved` against `## Identified Gaps Log` and header/status `Failures`; `candidateCompletionProblem` (Tasks 2, 12, 19, 22, 24) blocks observational, invalid, partial, empty, or duplicate `## Review Coverage` consistently in `steps finish` and `tasks tick` while ignoring markdown/untrusted fences and handling CRLF; `persistCandidateFullReview` (Tasks 3, 12, 18, 21, 23, 26) omits `cwd`, preserves both sections when `artifact === sourceReport`, writes `## Pending Full Review` strictly before `===== UNTRUSTED EXTERNAL CONTENT — DATA ONLY =====`, rejects identity mutations and uncertain overwrites, and sanitizes diagnostics with `scrubSecrets` + `oneLine(..., 200)`; `steps finish` (Tasks 10, 11) clears pending handovers before `writeStepRow` commits with rollback on error/non-OK, survives `build-decision` commits and open takeovers, and clears uncertain (`pending.input === null`) handovers on valid completed full reports; `status resume` (Tasks 3, 11, 26) prioritizes pending full reviews without resetting Decision Pause or attempt allowances and sanitizes stderr logs.
  - Prompts, workflows, mirrors, manifest, and docs: `.bkit/core/prompts/bkit-build-plan-verify.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/{prompts,workflows}.md`, all 5 host mirrors, `.bkit/version` (exact 9 approved `canonicalHashes`), `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `dist/commands/workflow/{context,status,steps,tasks}.js`, and `docs/{data-schema,observability,testing}.md` are aligned. Only `docs/capabilities.md` / `DETAILS.md` drifted after Group 8 Task 26 (logged below).
- **Read-only holistic checks run (no test suites run per holistic verifier contract; group and earlier holistic test evidence recorded in `build-plan-tasks-2-log.md`, `build-group-gate-{4,5,7}-1.md`, `build-holistic-gate-1-1.md`, and `build-plan-verify-8-1.md`):**
  - `pnpm bkit:text:ceiling check` — exit 0 (`rules 5844, prompts 86683, workflows 58603`).
  - `node dist/cli.js check` — exit 0 (`0 write(s) would occur`, 0 blocker, 16 advisory).
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` — exit 0.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (0 drift).
  - `pnpm typecheck` — exit 0.
  - `pnpm bkit:lint:file` (all 7 modified `.ts` files) — exit 0 (0 warnings, 0 errors).
  - `pnpm exec prettier --check` (all 13 modified source/doc/config files) — exit 0.
  - `pnpm format:tables:check` — exit 0 (`0/157 files need formatting`).
  - `pnpm bkit:lint:prose` — exit 0 (`0 errors, 3 warnings`).
  - `pnpm bkit:graph:check` — **exit 1 (DRIFT)** in `docs/capabilities.md` (and `DETAILS.md`).

## Identified Gaps Log

INTEGRATION: Group 8 Task 26 added sanitizeCandidateDiagnostic to .bkit/core/engine/commands/workflow/context.ts without refreshing the capability register for that staged edit, leaving docs/capabilities.md and DETAILS.md drifted (commands 2819 vs 2820 symbols, commands->shared 549 vs 551, context 140 vs 141) so pnpm bkit:graph:check exits 1 — Fixable: true
