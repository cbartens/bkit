Verdict: CONCERNS
Failures: 6
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

### Task 1 — Conditional Group 2 Constant, Status Schema, and Pure Decision Reader
- **Direct edits:**
  - `.bkit/core/engine/shared/settings.ts` (**HIGH-RISK — shared authority constants**): keeps `OWNER_ONLY_QUESTIONS.UNPROVEN = "workflow:build.test-exception"`; exports `MANAGER_CONDITIONAL_POINTS = { UNPROVEN: "workflow:build.test-proof-equivalent" } as const`.
  - `.bkit/core/engine/ledgers/status.ts` (**HIGH-RISK — shared status row schema / multi-subscriber event payload**): adds optional `verified?: boolean` and `proofRef?: string` to `DecisionAnswerRow`.
  - `.bkit/core/engine/commands/workflow/open-decision.ts` (**HIGH-RISK — shared decision parser, fold, validation, and authority boundary**): imports `blockHash`, `redKey`, `safeRelative` from leaf `test-identity.ts` + `createHash` from `node:crypto` + `MANAGER_CONDITIONAL_POINTS` from `settings.ts`; extends `DecisionItem` (`verified: boolean`, `proofRef: string | null`) and `foldDecision()`; exports `TestProofRefusalCause`, `UnprovenProofResult`, `parseUnprovenTitle()`, `unprovenProofCheck()`; changes `itemProblem()` (canonical `UNPROVEN` title rule) and `whoMayAnswer()` (conditional Group 2 `UNPROVEN` `Accept`).
  - `.bkit/core/engine/commands/workflow/open-decision.test.ts`: 6 new unit tests.
- **Schemas / rows touched:** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` `decision-answer` (read/folded) and `test-proof` / `workflow-started` (read via `activeRunRows`).
- **Consumers verified:**
  - `OWNER_ONLY_QUESTIONS`: `open-decision.ts:30,1247`, `ask-point-authority.test.ts:15,2538-2544` (and Task 2 adds a consumer in `decisions.ts`).
  - `DecisionAnswerRow`: `ledgers/status.ts:950`, `decisions.ts` (writers/readers), `open-decision.ts` (`foldDecision`), `run-facts.ts:681` (already checks `r.by === "manager" && r.verified === true` and `r.point === "workflow:build.test-proof-equivalent"`), `summary.ts:470-480,871`.
  - `itemProblem()` / `checkProblem()` / `pauseProblem()` / `foldDecision()`: `open-decision.ts:322,402,407,439,453,601,661,693,1245,1361,1462`, `decisions.ts` (`counts`, `check`, `apply`, `answers`, `pending`, `route`), `summary.ts`, `plans.ts`, `decisions.test.ts:2889,2952,2984,3338,4504`, `open-decision.test.ts:742,1557`, `challenge.test.ts:3025`, `run-facts.test.ts:5988`, and **21 historical `rows`-layout `UNPROVEN` decision files** in `docs/plans/`.
  - `whoMayAnswer()`: `decisions.ts:322,1750,1789`, `open-decision.test.ts:1365-1574`.

### Task 2 — Decision Command Engine (`bkit decisions`)
- **Direct edits:**
  - `.bkit/core/engine/commands/workflow/decisions.ts` (**HIGH-RISK — role-gated CLI mutation surface**): adds `verifyUnprovenProofOnDisk()`; adds attended `OWNER_ONLY_QUESTIONS` guard to `decisions apply --by=worker` (`decisions.ts:1553-1615`); extends `whoMayAnswerParts()` (`:307-360`) used by `decisions counts` (`:378`) and `decisions check` (`:420`); extends `decisions apply --by=manager` (`:1735-1800`) for atomic live-hash validation, `[bkit-decisions]` stderr refusal diagnostics on `EXIT_OWNER_ONLY` (7), and verified `assumed: false` `Accept (verified)` rows; surfaces `verified`/`proofRef` in `decisions answers` (`:1915-1935`).
  - `.bkit/core/engine/commands/workflow/decisions.test.ts`: updates `blockerPause` (`:2889`) and adds 7 unit tests.
- **CLI endpoints / outputs / exit codes touched:** `bkit decisions counts` (`show`, `handoverShow`), `bkit decisions check`, `bkit decisions apply --by=worker` (exit `4` `EXIT_HARD_BLOCKERS` vs `0`), `bkit decisions apply --by=manager` (exit `7` `EXIT_OWNER_ONLY`, `[bkit-decisions]` stderr, `refused` JSON), `bkit decisions answers` (`items[]`), `bkit decisions pending` (read-only consumer of `assumed: false`).
- **Consumers verified:** `.bkit/core/workflows/bkit-build.md` (Decision Pause steps 2–6), `.bkit/core/workflows/bkit-ship.md` (`decisions pending`), `run-facts.ts:681` (`buildBlock` `managerVerifiedClosures` / `ownerWaivers`), `workflows.integration.test.ts:713-755,865-905,935-985` (attended `decisions apply --by=worker --point=build.plan` under `build.plan.ask: false`), `decisions.test.ts:2952,2984,3338,7941-8394`, `commands/conventions.test.ts`.

### Task 3 — Workflow, Authority Catalog, Audit Guard, Docs, and Landing Chores
- **Direct edits:**
  - `.bkit/core/workflows/bkit-build.md` (**HIGH-RISK — core workflow mirrored to 5 hosts + render snapshot + word ceiling + `instructions.md`**): § Decision Pause step 2 (`:247`), step 3 (`:264-281`), step 5 (`:308-317`).
  - `.bkit/core/.bkit/workflows.md` (**HIGH-RISK — canonical authority table mirrored to `.bkit/workflows.md`**): § `status.jsonl` (`:316`), § Decision Pause `Unproven tests` (`:1013-1165`), § Managed-run ask-point authority (adds Group 2 row `workflow:build.test-proof-equivalent`).
  - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` (**HIGH-RISK — Group 4 security audit**): Group 2 count (`18` → `19`), `askKey` (`:2522`), `MANAGER_CONDITIONAL_POINTS` parity (`:2524-2546`), `collectGroup4WorkflowSurfaces` (`:1074-1105`).
  - `docs/data-schema.md`, `docs/observability.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/workflows.md`, `docs/capabilities.md`, `dist/**`, 5 host mirrors (via `bkit upgrade`), plus omitted `.bkit/instructions.md` and conditional `scripts/gate/bkit-text-ceiling.json` (flagged in `CRITICAL`).
- **Consumers verified:** `ask-point-authority.test.ts:1079,1100,1157,2182,2522-2546`, `sensitive-files.test.ts:421`, `workflow-shape.test.ts:3635-3694,4446-4520`, `render/hosts.test.ts`, `tools/instructions-coverage.test.ts`, `audits/repo/agent-text-ceiling.test.ts`, `scripts/gate/bkit-text-ceiling.mjs` (`workflows` ceiling `57967`, 0 spare words).

## CRITICAL

- **Unconditional canonical `UNPROVEN` title enforcement in `itemProblem()` breaks 21 historical `rows`-layout `UNPROVEN` pauses in `docs/plans/` and silently drops their recorded answers.** Because `foldDecision()` gates answer folding on `const settles = old || checkProblem(read, rel) === null`, rejecting non-canonical titles unconditionally in `itemProblem()` discards every `decision-answer` row on historical `rows`-layout `UNPROVEN` pauses (all 21 of 21 in `docs/plans/` lack `:: {testName}` and are NOT exempt under `isOldLayout`), reverting settled pauses to `OPEN`, hiding unconfirmed `Accept (assumed)` items from `bkit decisions pending`, and breaking `workflows summary` (`state unknown`). Fix by bumping `PROVENANCE_VERSION` from `1` to `2` in `open-decision.ts`, validating canonical `UNPROVEN` titles in `newPauseProblem()` (at `decisions counts`) and in `itemProblem()` only when `provenance >= 2` (updating `checkProblem()` to numeric thresholds `>= 1` for deciding-step provenance and `>= 2` for canonical `UNPROVEN` titles), keeping `unprovenProofCheck()` unconditionally fail-closed (`title-unparseable`), and adding a Task 1 regression test for a historical `provenance: 1` non-canonical `UNPROVEN` pause. (plan edit)
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:107,129,171,323`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/open-decision.ts:244,283-290,322,485,601-605`; `.bkit/core/engine/commands/workflow/decisions.test.ts:4504-4545`; live repo scan of `docs/plans/**/build-decision-*.md` showing 21/21 `decisionLayout: "rows"` `Question: UNPROVEN` pauses have non-canonical titles (e.g., `docs/plans/202612/logs/952-stats-split-build/build-decision-1-3.md` and `docs/plans/202612/logs/1300-manager-s-answer/build-decision-1-9.md`, both `provenance: 1`).

- **Blocking all `OWNER_ONLY_QUESTIONS` in attended `decisions apply --by=worker` breaks attended `PLAN_REVIEW` under `build.plan.ask: false`, violating owner ADR `1153-managed-run-ask-point-authority` rev 2 and failing 3 existing integration tests.** `OWNER_ONLY_QUESTIONS` includes `PLAN_REVIEW: "ask:build.plan"`, so refusing every key in `OWNER_ONLY_QUESTIONS` whenever `!headlessRun(ctx.cwd)` rejects attended `decisions apply --by=worker --point=build.plan` even when `build.plan.ask` is explicitly `false` (already guarded by `headerAskPoint` when `true`), departing from the parent design's `Out of Scope` (*"Plan review (`ask:build.plan`) ... stay owner-only as today"*), violating owner ADR `1153-managed-run-ask-point-authority` rev 2, and breaking three local integration tests in `workflows.integration.test.ts`. Fix by scoping the attended `--by=worker` refusal in `decisions.ts` (and `plan-v1-draft.md` / `1370-block-attended-unproven-worker-auto-apply`) to non-`ask:` `OWNER_ONLY_QUESTIONS` entries (`ownerPoint !== undefined && !ownerPoint.startsWith("ask:")`), returning `EXIT_HARD_BLOCKERS` only when undecided items exist, and adding a Task 2 regression assertion preserving attended `PLAN_REVIEW` under `build.plan.ask: false`. (plan edit)
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:108,180,356`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/shared/settings.ts:112-118`; `.bkit/core/engine/commands/workflow/decisions.ts:1553-1561`; `.bkit/core/engine/commands/workflow/runtime.ts:145,158`; `.bkit/core/engine/commands/workflow/workflows.integration.test.ts:713-755,865-905,935-985`; `docs/decisions.jsonl` key `1153-managed-run-ask-point-authority` rev 2 (`decided.by: owner`); `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope.

- **Task 1 breaks three existing `decisions.test.ts` `UNPROVEN` tests while deferring the fixture fix to Task 2.** Task 1 adds canonical `UNPROVEN` title enforcement to `itemProblem()` (and, with provenance bump, `newPauseProblem()`), which immediately fails the three fresh-pause `"UNPROVEN"` tests driven by `blockerPause` (`**Q${first} — Task 3 [src/a.ts:10]:**`) in `decisions.test.ts`, violating the runbook rule that a task changing logic fixes its own broken tests rather than leaving them to a later task. Fix by moving the `blockerPause` canonical-`UNPROVEN`-title update in `.bkit/core/engine/commands/workflow/decisions.test.ts` into Task 1's `UPDATE:` and `DONE WHEN`. (plan edit)
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:235,323-326,357`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/decisions.test.ts:2889-2905,2952,2984,3338`; `.agents/plugins/bkit/agents/bkit-plan-review-2.md` § Contract (`Runbook tasks`).

- **Three `TEST FIRST` rows in Tasks 1 and 2 can pass on existing code before implementation, and `decisions answers` `verified`/`proofRef` output lacks `Derived Test Matrix` test coverage.** On current code, `open-decision.ts:1247-1248` already returns `{ by: "owner", point: "workflow:build.test-exception" }` for `UNPROVEN` `Stop` (Task 1 Test #5 passes vacuously unless its failing assertion checks eligible `Accept` resolves to `manager` on the same item), `decisions.ts:2383` already skips `!it.assumed` items in `decisions pending` (Task 2 Test #6 passes if seeded instead of calling `decisions apply --by=manager`), and `decisions.ts:1919-1934` already flags stray `by: "manager"` rows when `!bound` while `--by=owner` already succeeds (Task 2 Test #7 passes if seeded and never exercises Task 2's actual `decisions answers` code change emitting `verified: true` and `proofRef` when bound). Fix by updating those three `TEST FIRST` `fails on` clauses and matching `Derived Test Matrix` rows so Task 1 Test #5 fails on eligible `Accept` not returning `manager` alongside `Stop` staying `owner`, Task 2 Test #6 invokes `decisions apply --by=manager` before checking `decisions pending`, and Task 2 Test #7 invokes `decisions apply --by=manager`, asserts `decisions answers` returns `verified: true` and `proofRef` while bound, and then verifies `answer: null` + `flag` after marker removal and `--by=owner` takeover. (plan edit)
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:88,94-95,191,332,365-366`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/open-decision.ts:1247-1248` and `.bkit/core/engine/commands/workflow/open-decision.test.ts:1557-1570`; `.bkit/core/engine/commands/workflow/decisions.ts:1803-1820,1919-1934,2383`; `.bkit/core/engine/commands/workflow/decisions.test.ts:8012`.

- **Task 3 omits required hand-edits to `.bkit/instructions.md` and specifies unstaged `pnpm bkit:text:ceiling lower` without `--worktree`, re-entering two documented `ACTIVE` failure modes.** `pnpm instructions:sync` updates reworded local entries in place only and never inserts new `## Local Instructions` entries or removes deleted lines when `bkit-build.md` adds standing lines (Step 3 attended `UNPROVEN` branch, Step 5 `Accept (verified)` bullet) or trims prose — causing `instructions-coverage.test.ts` to fail unless `.bkit/instructions.md` is hand-updated first — and bare `pnpm bkit:text:ceiling lower` reads staged git index blobs (forbidden in unstaged build subagent steps), writing back `57967` from the unchanged index and failing `bkit:text:ceiling check`. Fix by adding `.bkit/instructions.md` (plus conditional `scripts/gate/bkit-text-ceiling.json`) to Task 3's `UPDATE:` lines, adding `instructions-coverage.test.ts` to Task 3's `DONE WHEN` and `Verification Plan`, and replacing bare `pnpm bkit:text:ceiling lower` across `Breaking Changes`, `Open Questions`, `Architecture`, and Task 3 with `pnpm bkit:text:ceiling lower --worktree` (or holding exact `+0` net words at `57967`). (plan edit)
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:115,128,202,386-389,418-420`
  **Confidence:** proven
  **Evidence:** `docs/plans/202612/logs/1370-managed-run-history/related-knowledge.md:2612-2655` (`instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`) and `:3782` (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`); `.bkit/instructions.md:11087`; `.bkit/core/engine/tools/instructions-coverage.test.ts`; `scripts/gate/bkit-text-ceiling.mjs:1-120`; `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:446-500`.

- **Task 3's `ask-point-authority.test.ts` specification misses the second hardcoded Group 2 count (`:2182`) and the second `collectGroup4WorkflowSurfaces` matcher (`:1100`) that will false-trip `bkit-build.md` edits.** `ask-point-authority.test.ts` asserts Group 2 has length `18` at both `:1157` and `:2182` (inside the Group 4 swap test), and `collectGroup4WorkflowSurfaces()` feeds lines to `GROUP4_DELEGATION_RE` via two independent `bkit-build.md` matchers: `:1079` (`PAUSE_QUESTION = UNPROVEN` or `TEST EXCEPTION`, pushing `workflow:build.test-exception`) AND `:1100` (`--by=(?:owner|manager)`, pushing `workflow:build.hard-blocker-accept`), so narrowing only `:1079` for `Accept (verified)` still fails if Step 5 mentions `--by=manager` or Step 3's `PAUSE_QUESTION = UNPROVEN` line mentions `manager`/`managed run`. Fix by specifying both `18` → `19` updates (`:1157` and `:2182`), narrowing both `:1079` and `:1100` cleanly for the explicit `Accept (verified)` / attended `UNPROVEN` lines while preserving `GROUP4_DELEGATION_RE` rejection on `TEST EXCEPTION` waivers and Group 4 hard blockers, preserving `**If** \`PAUSE_QUESTION\` = \`UNPROVEN\`` at `bkit-build.md:247` (anchored by `sensitive-files.test.ts:421` and `workflow-shape.test.ts:3642`), and adding `workflow-shape.test.ts` and `sensitive-files.test.ts` to Task 3 verification. (plan edit)
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:214-216,382,389,394`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:127,1079,1100,1157,2182`; `.bkit/core/engine/audits/workflows/sensitive-files.test.ts:421`; `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3642,4451,4519`.

## OPTIONAL

- **Add a cross-worktree live hash verification test for `verifyUnprovenProofOnDisk` and `decisions apply --by=manager`.** Pin that `verifyUnprovenProofOnDisk(top, file, item)` resolves the live test file from the decision file's worktree root (`git(path.dirname(file), ["rev-parse", "--show-toplevel"])`) rather than `ctx.cwd`, with a linked-worktree test where the main checkout's copy of the test file differs from the worktree's live copy so hash checks never read the wrong checkout.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:179,355`
  **Confidence:** likely
  **Evidence:** `docs/plans/202612/logs/1370-managed-run-history/related-deferrals.md` (`1300-manager-s-answer-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1692-80e796bf`); `.bkit/core/engine/commands/workflow/decisions.ts:315,1735`.

- **Guard `item.recommended === null` before granting conditional Group 2 `workflow:build.test-proof-equivalent` in `whoMayAnswer()`.** Checking `item.recommended !== null` before evaluating `unprovenProofCheck()` ensures an `UNPROVEN` item explicitly written as a hard blocker (`Recommended: none — ...`) remains owner-only consistent with `.agents/rules.md` § Manager Rules (`Owner-only questions`) and `open-decision.ts:1257`.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:173,324`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/open-decision.ts:1247-1258`.

- **Exercise the 6th refusal cause (`title-unparseable`) in Task 2 Test #3.** Task 2 Test #3 lists 5 of the 6 `TestProofRefusalCause` values (`missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`), omitting `title-unparseable`, which remains reachable on historical `provenance: 1` or `isOldLayout` non-canonical `UNPROVEN` pauses once `PROVENANCE_VERSION = 2` preserves them.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:91,362`
  **Confidence:** proven
  **Evidence:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:110,170,362`.

- **Sync `.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md:1963` alongside `docs/data-schema.md`.** `docs/data-schema.md:11` designates `.bkit/jsonl.md` as the complete JSONL field contract, so adding optional `verified` and `proofRef` to `.bkit/core/.bkit/jsonl.md:462-464` (mirrored by `bkit upgrade`) and updating `.bkit/core/.bkit/workflows.md:1963` (*"Unproven tests are asked once, at the end"*, which currently says `TEST EXCEPTION` is the only way out) prevents doc drift across `DecisionAnswerRow` consumers.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:208,240,381`
  **Confidence:** proven
  **Evidence:** `docs/data-schema.md:11`; `.bkit/core/.bkit/jsonl.md:462-464`; `.bkit/core/.bkit/workflows.md:1963`.

- **Check crash-recovery ordering in `summary.ts` when a headless `Accept (assumed)` row is later superseded by a verified `by: manager` closure.** If a build wrote a headless `Accept (assumed)` row and crashed before `steps finish --step=build-decision`, and a bound managed run later applied `--by=manager` (`verified: true, assumed: false`), `summary.ts:871` (`hadAssumed.has(i.n) && !isOwnerAccepted(i)`) would still mark the item unconfirmed and `stateAtShip` (`summary.ts:476`) would emit `state unknown (... has no owner answer)`; checking `i.verified` alongside `isOwnerAccepted(i)` (or adding a note) avoids a misleading summary in that rare recovery path.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:130,159`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/summary.ts:470-480,868-875`.

- **Note `pnpm bkit:graph:clean` recovery for stale `docs/graphify-out/graph.json` caches and standalone equivalence-note visibility.** Per `related-knowledge.md` (`bkit-graph-check-stale-graphify-out-cache-after-merge`), long-lived worktrees running `pnpm bkit:graph:check` in Task 3 may need `pnpm bkit:graph:clean` first; also note explicitly in `Open Questions & Assumptions` that standalone interactive pauses do not print `Who may answer` (`decisions.ts:311`, `decisions.test.ts:8103`) and instead rely on `build-test-proof-{RUN}.md` / `build-summary.md` for reviewer equivalence context (matching parent design Flow 2 without weakening standalone output parity).
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:130,387-389`
  **Confidence:** proven
  **Evidence:** `docs/plans/202612/logs/1370-managed-run-history/related-knowledge.md` (`bkit-graph-check-stale-graphify-out-cache-after-merge`); `.bkit/core/engine/commands/workflow/decisions.ts:311`; `.bkit/core/engine/commands/workflow/decisions.test.ts:8103`.

- **Flagged high-risk surfaces with no additional `CRITICAL` gap (`settings.ts` and `ledgers/status.ts`).** Both `MANAGER_CONDITIONAL_POINTS` in `.bkit/core/engine/shared/settings.ts` and optional `DecisionAnswerRow.verified` / `proofRef` in `.bkit/core/engine/ledgers/status.ts` are strictly additive public exports / status-row fields: existing callers and older engine versions ignore unknown optional fields safely, and `run-facts.ts:681` already consumes `point === "workflow:build.test-proof-equivalent"` and `verified === true`.
  **Location:** `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md:163-167,319-321`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/shared/settings.ts:112-118`; `.bkit/core/engine/ledgers/status.ts:950-980`; `.bkit/core/engine/commands/workflow/run-facts.ts:675-695`.

## OUT OF SCOPE

None
