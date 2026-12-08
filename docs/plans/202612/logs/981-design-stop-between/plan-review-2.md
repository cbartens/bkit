Verdict: CONCERNS
Failures: 8
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Design-coverage note (Step 7): No design artifact (`docs/plans/{YYYYMM}/981-*-design.md`) exists for `#981` (direct `/bkit-plan #981`).

### Task 1 — Unlanded-close detection (`step-table.ts`, `status.ts`, `workflows.ts`, `fids.ts`)

- **Files & modules edited directly:**
  - `.bkit/core/engine/commands/workflow/step-table.ts` (`ResumePoint`, `resumePoint`)
  - `.bkit/core/engine/commands/workflow/status.ts` (new export `isUnlandedClose`, `status resume` verb & output spec)
  - `.bkit/core/engine/commands/workflow/workflows.ts` (`workflowsCommand.verbs.start`, `closeWorkflow`, `promoteVerb`)
  - `.bkit/core/engine/commands/workflow/fids.ts` (`freeFid`)
  - Tests: `.bkit/core/engine/commands/workflow/step-table.test.ts`, `workflows.test.ts`, `fids.test.ts`
- **Missed runtime surfaces on the same execution path:**
  - `.bkit/core/engine/commands/workflow/worktrees.ts:2176-2229` (`setup` resume rebase & `recordRebase` run in Step 2 sub-step 2 before `workflows start`)
  - `.bkit/core/engine/commands/workflow/fids.ts:551-554` (`fidRoots` omits `.worktrees/{FID}` where mint-mode `status.jsonl` lives)
- **Exported/changed symbols & consumers:**
  - `ResumePoint` / `resumePoint` (`step-table.ts`): consumed by `.bkit/core/engine/commands/workflow/status.ts:48,871` and `step-table.test.ts`.
  - `isUnlandedClose` (`status.ts`): will be consumed by `status.ts`, `workflows.ts:156`, `fids.ts:43` (and `worktrees.ts:67` once fixed); import graph remains acyclic (`status.ts` imports none of them).
  - `closeWorkflow` (`workflows.ts:1491`): consumed by `shipClose` (`workflows.ts:1986`, `ship` only — unaffected if scoped to `design`/`plan`) and `close` verb (`workflows.ts:3057`).
  - `promoteVerb` (`workflows.ts:2102`): CLI verb `bkit workflows promote`.
  - `freeFid` (`fids.ts:148`): consumed by `fids resolve` (`fids.ts:925`) and `fids.test.ts`.
- **Stores & downstream readers:**
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`: read by `status.ts`, `workflows.ts`, `worktrees.ts`, `branches.ts`, `locks.ts`, `fids.ts`, `lib.ts:516-528` (`resolveActiveRun`/`inProgressWorkflow` skips `engine-call` rows when `last?.status !== "IN_PROGRESS"`, so `engineJournal` stays clean on a `DONE` `pendingLand` run), and `checks/status-holes.ts`.
  - `.bkit/stats.jsonl` & `{OUTBOX}/close-telemetry.md`: read by `workflows start` / `workflows close` and `workflows links`.
  - `{SESSION_DIR}/issue-facts.json` & `docs/plans/{YYYYMM}/logs/{FID}/{workflow}-summary.md`: read by `workflows start` to rebuild `finalReturn`; `{SESSION_DIR}` is removed after use.
- **CLI outputs & contracts:**
  - `bkit status resume`: adds `pendingLand: boolean` to stdout JSON.
  - `bkit workflows start`: adds `pendingLand: boolean` and `finalReturn?: string` to stdout JSON.
- **High-risk surfaces flagged:**
  - `workflowsCommand.verbs.start` (`workflows.ts:2553-2700`, shared lifecycle entrypoint across all 5 workflows).
  - `ResumePoint` / `resumePoint` (`step-table.ts`, public type/helper used by `status resume` across all 5 workflows).
  - `status.jsonl` read/write invariant during `pendingLand` (any uncommitted append blocks worktree removal at `branches.ts:3401`).

### Task 2 — `branches land` exits `18`/`19` & tests-lock wait exit `81` (`push-gate.ts`, `land.ts`, `branches.ts`)

- **Files & modules edited directly:**
  - `.bkit/core/engine/commands/ci/push-gate.ts` (`runPushGate`)
  - `.bkit/core/engine/commands/land.ts` (`DevPush`, `checkLanding`, `pushToDev`)
  - `.bkit/core/engine/commands/workflow/branches.ts` (`landDirect`, `landPr`, `mergeDevIntoPrBranch`, `landVerb`, `land` output spec)
  - Test: `.bkit/core/engine/commands/workflow/branches.test.ts`
- **Missed runtime surfaces on the same execution path:**
  - `.bkit/core/engine/commands/workflow/locks.ts:401-412` (`releaseLock` calls `fs.rmSync(file, { force: true })` without `try/catch`, throwing uncaught `EACCES`/`EPERM` instead of returning `removeFailed: true`).
  - Four exhaustive `pushToDev` callers on `DevPush`: `.bkit/core/engine/commands/workflow/branches.ts:1378-1412` (`pushOwnCommits`), `.bkit/core/engine/commands/workflow/roadmap.ts:515-528` (`mirror`), `.bkit/core/engine/commands/workflow/workflows.ts:1017-1044` (`landFailedRecord`), and `.bkit/core/engine/commands/workflow/workflows.ts:2027-2052` (`shipClose`).
- **Exported/changed symbols & consumers:**
  - `runPushGate` (`push-gate.ts:161`): consumed by `ci.ts:1046` (`bkit ci push-gate`), `land.ts:204` (`checkLanding`), `workflows.ts:1703` (`gateMerged`), and `push-gate.test.ts`.
  - `DevPush` / `pushToDev` (`land.ts:121-130, 221`): consumed by 5 sites (`branches.ts:1378`, `branches.ts:3035`, `roadmap.ts:515`, `workflows.ts:1017`, `workflows.ts:2027`) plus `land.test.ts`.
  - `landVerb` (`branches.ts:3320`): CLI verb `bkit branches land` invoked by `bkit-design.md:587`, `bkit-plan.md`, `branches.test.ts`, and `close-squash.integration.test.ts`.
- **CLI outputs & exit-code contracts:**
  - `bkit branches land`: adds `warning` to output spec (`branches.ts:4016-4029`), emits full landed object on exits `18` and `19`, returns shared exit `81` (`EXIT.AGENT_WAIT`, kept out of verb-owned `exitCodes` `3..79` per `conventions.test.ts:74-80`).
- **High-risk surfaces flagged:**
  - `DevPush` / `pushToDev` (`land.ts`, public discriminated union & shared landing utility across 5 callers).
  - `runPushGate` (`push-gate.ts`, shared CI/landing gate utility across 3 callers).
  - `releaseLock` (`locks.ts`, shared workflow/tests lock utility).
  - `landVerb` (`branches.ts`, atomic close-landing & cleanup path).

### Task 3 — Workflow markdown parity, catalog sync, build & host mirrors

- **Files & modules edited directly:**
  - `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`
  - `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`
  - Build & mirrors: `dist/`, `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`, `.bkit/`
  - Test: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`
- **Missed downstream consumers & repo gates:**
  - `.bkit/instructions.md` (`### workflow-resume` `:3097`, `### workflow-locks` `:3132`, `### workflow-summary-only` `:6863`, and `## Local Instructions` for `bkit-design` / `bkit-plan`), enforced by `.bkit/core/engine/tools/instructions.test.ts:231-240` and `instructions-coverage.test.ts`.
  - `scripts/gate/bkit-text-ceiling.json:7` (`workflows.ceiling: 57135`), enforced by `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`.
  - `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts:153-160` (`runtime row` must precede first `"runtime assert"` after Step 1).
  - `.bkit/core/engine/render/__snapshots__/bkit-{design,plan}.none.txt`, enforced by `.bkit/core/engine/render/trackers.test.ts:414-419` (updated via `vitest -u`, not `bkit upgrade`).
  - `cli-doc.test.ts`, `catalog-parity.test.ts`, `local-gate-audit.test.ts`, `text-omit-audit.test.ts`, `conventions.test.ts`.
- **High-risk surfaces flagged:**
  - `.bkit/core/workflows/bkit-design.md` & `bkit-plan.md` (multi-host rendered workflow contracts guarded by instruction-store, text-ceiling, runtime-prose, and snapshot gates).

### Task 4 — End-to-end integration tests (`close-squash.integration.test.ts`)

- **Files & modules edited directly:**
  - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` (real temporary Git repos + bare `origin` + built `dist/cli.js` + extracted workflow `branches land` lines).
- **Boundary coverage:** Real git, real worktrees, real locks, real built CLI (`dist/cli.js`).

## CRITICAL

- **(plan edit) Breaking public type expansion on `DevPush` leaves 4 exhaustive `pushToDev` callers unupdated (Task 2 — Backwards-compat boundary / High-risk shared utility):** Adding `{ kind: "lock-wait" }` to `DevPush` (`.bkit/core/engine/commands/land.ts:121-130`) breaks TypeScript compilation and leaves lock-wait unhandled across four other exhaustive `switch (res.kind)` consumers (none of which has a `default` branch) that Task 2 omits:
  - `.bkit/core/engine/commands/workflow/branches.ts:1378-1412` (`pushOwnCommits` returns `Promise<PushOutcome>`; must handle `"lock-wait"` by returning `notPushed(EXIT.AGENT_WAIT, ...)`).
  - `.bkit/core/engine/commands/workflow/roadmap.ts:515-528` (`mirror` returns `Promise<number>`; must handle `"lock-wait"` — e.g., fail open via `done(false, ...)` matching its `"exhausted"`/`"gate"` contract).
  - `.bkit/core/engine/commands/workflow/workflows.ts:1017-1044` (`landFailedRecord`; must handle `"lock-wait"`).
  - `.bkit/core/engine/commands/workflow/workflows.ts:2027-2052` (`shipClose`; must handle `"lock-wait"` so `landed` at `:2057` stays exhaustively assigned).
  - Also keep `runPushGate` (`.bkit/core/engine/commands/ci/push-gate.ts:161`) backwards-compatible with its other two callers (`.bkit/core/engine/commands/ci/ci.ts:1046` and `.bkit/core/engine/commands/workflow/workflows.ts:1703` `gateMerged`), which expect a `Promise<number>` exit code. Update Task 2's `**UPDATE:**` list to name all four `pushToDev` callers and add targeted tests for their lock-wait handling.

- **(plan edit) Unpassable check for exit `19` (`EXIT_LOCK_LEFT`) because `releaseLock` does not catch `fs.rmSync` errors (Tasks 2 & 4 — Unpassable check):** `.bkit/core/engine/commands/workflow/locks.ts:409-411` calls `fs.rmSync(file, { force: true })` without a `try/catch` block. In Node.js, `{ force: true }` ignores `ENOENT` only; when the lock file cannot be removed due to `EACCES`/`EPERM` (such as `chmod 500` on the lock's parent directory — the real-subprocess mechanism needed by Task 4's `close-squash.integration.test.ts` at `plan-v1-draft.md:423` and Manual Verification Step 2 at `plan-v1-draft.md:474`), `fs.rmSync` throws an uncaught `Error`. That bypasses `const left = fs.existsSync(file)` (`locks.ts:410`) and bypasses `if (!(err instanceof Stop)) throw err` (`branches.ts:3436`), crashing `dist/cli.js` with exit `1` and empty stdout instead of emitting `canonicalRef`/`warning` and exiting `19`. No task edits `locks.ts`. Add `.bkit/core/engine/commands/workflow/locks.ts` (`releaseLock`: wrap `fs.rmSync` in `try/catch` and return `removeFailed: left || caught`) and a unit test in `.bkit/core/engine/commands/workflow/locks.test.ts` to Task 2.

- **(plan edit) Tests that cannot fail first on current code (Tasks 1 & 2 — Tests that cannot fail):**
  - Task 2's 5th `TEST FIRST` (`plan-v1-draft.md:387`: `.bkit/core/engine/commands/workflow/branches.test.ts` `returns exit 8, 10, and 17 on unlanded push, fetch, and guard stops without canonicalRef`) already passes against current code: `landDirect` (`branches.ts:3048-3065`), `strayCheck` (`branches.ts:2905-2909, 3340`), `buildClose` (`branches.ts:2974-3007`), `landPr` (`branches.ts:3134-3235`), and `landVerb`'s catch (`branches.ts:3435-3439`) already exit `8`, `10`, and `17` without calling `ctx.emit` (`branches.ts:3423`) or mutating `origin/dev` (and existing tests at `branches.test.ts:4144, 4246, 4260, 4275, 4297, 4521` already pass these cases). Replace or remove it as a `TEST FIRST` regression guard (or move to `DONE WHEN` regression sweep of existing tests) so `/bkit-build`'s red-before-code gate does not block on a green test.
  - Task 1's 4th `TEST FIRST` (`plan-v1-draft.md:363`: `starts a fresh run 2 when the closed design or plan run is already on origin/dev`) states a failure predicate ("being misclassified as `pendingLand` true") that cannot fail on current code because `workflows.ts:2644` already returns `resumed: false` and omits `pendingLand`. Rewrite its failure predicate to assert strict `pendingLand === false` (which fails on `undefined` before Task 1 lands).

- **(plan edit) Uncovered touched surface: `worktrees setup` resume rebase dirties `status.jsonl` and breaks cleanup whenever `origin/dev` advances between close and resume (Task 1 — Uncovered touched surface / Regression risk):** Step 2 sub-step 2 runs `bkit worktrees setup` before Step 2 sub-step 3 (`bkit workflows start`). In `.bkit/core/engine/commands/workflow/worktrees.ts:2176-2229`, any resumed `design` or `plan` worktree rebases `feat/{FID}` onto `origin/dev` (`:2212`) and calls `recordRebase(statusFile, before, after)` (`:2217-2221`), appending an uncommitted `engine-action` (`rebase`) row to `status.jsonl`. Because `PENDING_LAND = true` skips Step 2 sub-steps 4–5 (`steps finish`) and Step 12/8 sub-step 1 (`workflows close`), nothing commits that dirty `status.jsonl`; `branches land` then hits `uncommitted(root, fid)` (`branches.ts:3401-3406`) and refuses to delete `.worktrees/{FID}` and `feat/{FID}` (`worktree: { removed: false, reason: "uncommitted" }`), while rebasing also risks unnecessary rebase conflicts that `branches land`'s `-X ours` + `restoreBranchRows` squash already resolves. Add `.bkit/core/engine/commands/workflow/worktrees.ts` to Task 1 to skip the resume rebase when `isUnlandedClose(statusFile, workflow)` is `true` (mirroring the `workflow === "debug"` guard at `worktrees.ts:2187-2188`), and add a unit/integration test resuming an unlanded closed run after `origin/dev` has advanced.

- **(plan edit) Mint-mode layout mismatch in `fids.ts` (`freeFid` / `fidRoots`) and fake-data fixture hazard (Task 1 — Backwards-compat regression / Fake data):** In local mint mode (`runtimeWorktrees = true`), Step 1 sub-step 4 (`bkit fids resolve`) runs in `{REPO_ROOT}`, where `docs/plans/{YYYYMM}/logs/{FID}/` holds only `.lock` (`locks.ts:121`); the closed run's `status.jsonl` lives inside `.worktrees/{FID}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. However, `fidRoots(ctx.cwd)` (`.bkit/core/engine/commands/workflow/fids.ts:551-554`) returns only `[top, repoRoot(cwd)]`, so `freeFid` (`fids.ts:148-161`) finds `monthBuckets(root, name)` non-empty in `{REPO_ROOT}`, reads an empty file at `{REPO_ROOT}/.../status.jsonl`, evaluates `isUnlandedClose` as `false`, marks `used = true`, and suffixes `-b` — failing to resume the unlanded run. (Compare `.bkit/core/engine/commands/workflow/locks.ts:260-261`, which resolves `.worktrees/{fid}` first.) Update Task 1 to inspect `path.join(root, ".worktrees", name, statusRelPath(month, name))` before `{root}` in `freeFid`, and ensure `fids.test.ts` seeds the real mint-mode layout (`.lock` in `{REPO_ROOT}`, `status.jsonl` in `.worktrees/{FID}`) rather than fake-data `status.jsonl` directly in `{REPO_ROOT}`.

- **(plan edit) Permanent exit-17 loop hazard in `isUnlandedClose` when the canonical doc is absent from both `origin/dev` and the local tree (Task 1 — Backwards-compat boundary):** `plan-v1-draft.md:266` specifies that `isUnlandedClose(file, workflow)` "(also returns `true` if `origin/dev` exists and lacks the canonical doc even with a stale row)". If a previously landed run's canonical doc was later removed or archived on `dev` (after its worktree was deleted), a subsequent `/bkit-design` or `/bkit-plan` creates a fresh worktree off `origin/dev` that also lacks `docs/plans/{YYYYMM}/{FID}-{workflow}.md`. Returning `pendingLand: true` routes straight to `branches land`, where `buildClose` (`.bkit/core/engine/commands/workflow/branches.ts:2992`) aborts with `EXIT_LAND_STOPPED` (`17`), trapping the feature permanently. Tighten the `isUnlandedClose` specification in Task 1 so it requires both: (a) the latest run in `file` is `workflow` with `status === "DONE"` (and no subsequent `close-transport` row), and (b) the canonical doc actually exists in the local tree holding `file` before classifying the run as `pendingLand: true`.

- **(plan edit) Unacknowledged active knowledge and downstream static/unit gate regressions on Task 3 workflow edits (Task 3 — Cross-reference knowledge / Unpassable gate):** Task 3 edits `.bkit/core/workflows/bkit-design.md` and `bkit-plan.md` without accounting for four repo gates/prior fixes documented in `related-knowledge.md` and enforced by `pnpm bkit:gate:static-unit-integration`:
  - **`.bkit/instructions.md` (`related-knowledge.md:3312-3330`, `instructions-store-clause-text-and-local-entries-need-hand-edits`):** Task 3 modifies standing lines owned by shared clauses (`### workflow-resume` at `.bkit/instructions.md:3097`, `### workflow-locks` at `:3132`, and `### workflow-summary-only` at `:6863-6870`, where changing `bkit-design.md` and `bkit-plan.md` leaves `bkit-build.md` as the sole remaining carrier — dropping below `SHARED_MIN.workflow = 2` and failing `.bkit/core/engine/tools/instructions.test.ts:236-240`) plus adds/edits standing lines requiring `## Local Instructions` updates and `pnpm instructions:sync`. Task 3 neither lists `.bkit/instructions.md` nor runs `instructions*.test.ts`.
  - **Agent text word ceiling (`related-knowledge.md:3505-3522`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`):** `scripts/gate/bkit-text-ceiling.mjs check` enforces exact word-count equality with `workflows.ceiling: 57135` (`scripts/gate/bkit-text-ceiling.json:7`), and `raise` requires interactive terminal confirmation. Adding prose to both `bkit-design.md` and `bkit-plan.md` will fail `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` unless Task 3 explicitly plans word-neutral balancing (or owner-approved ceiling update).
  - **`runtime-prose-audit.test.ts:153-160` & Step 2 `runtime row` split:** Currently `bkit-design.md:226-230` (and `bkit-plan.md:240-244`) run `workflows start`, `runtime row`, and `runtime assert` in one bash fence. Running `runtime row` when `PENDING_LAND = true` appends an uncommitted `runtime-resolved` row to `status.jsonl` (blocking cleanup at `branches.ts:3401`), so `runtime row` must be skipped on `PENDING_LAND = true`; however, `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts:159` asserts `expect(row).toBeLessThan(content.indexOf("runtime assert", step1))`, which will fail if `plan-v1-draft.md:299`'s prose (`when PENDING_LAND = true, run runtime assert...`) appears before `"{BKIT}" runtime row --workflow={workflow} `. Specify the exact Step 2 sub-step 3 split keeping `runtime row` ordered before the first `"runtime assert"` substring.
  - **Render baseline snapshots & graph refresh (`related-knowledge.md:3480-3498`, `bkit-generate-graph-refresh-reads-index-not-worktree`):** `plan-v1-draft.md:397` claims `bkit upgrade` refreshes render snapshots; `bkit upgrade` does NOT update `.bkit/core/engine/render/__snapshots__/bkit-{design,plan}.none.txt`, which fail `.bkit/core/engine/render/trackers.test.ts:414-419` until updated via `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` (and if `pnpm bkit:generate` is used in an unstaged subagent step, follow `related-knowledge.md:3498` so `docs/capabilities.md` and `DETAILS.md` are not reverted to the index).

- **(plan edit) Test-coverage gaps and `Derived Test Matrix` mismatches on touched surfaces (Tasks 1, 2 & 3 — Test-coverage gaps / Baseline test mismatch):** Several surfaces modified by Tasks 1–3 have no `Derived Test Matrix` row or `TEST FIRST` coverage, and one matrix row mismatches its task's `TEST FIRST`:
  - **Task 1 (`promoteVerb` & `closeWorkflow` replay):** Task 1 modifies `promoteVerb` (`workflows.ts:2102`) and `closeWorkflow` (`workflows.ts:1491`) for idempotent replay (`plan-v1-draft.md:77, 272, 349`), yet zero Matrix rows exercise `promoteVerb`, and `closeWorkflow` replay is folded into Matrix row 6 targeting `fids.test.ts` (`plan-v1-draft.md:95`), while its `TEST FIRST` (`:365`) only checks `freeFid` suffixing. Add dedicated `workflows.test.ts` Matrix rows and `TEST FIRST` cases for both `closeWorkflow` and `promoteVerb` idempotent replay.
  - **Task 2 (`push-gate.ts`, `land.ts`, `mergeDevIntoPrBranch`):** Task 2 edits `runPushGate` (`push-gate.ts:161`), `checkLanding`/`pushToDev` (`land.ts:187, 221`), and `mergeDevIntoPrBranch` (`branches.ts:3083-3107`), yet no Matrix row or `TEST FIRST` targets `push-gate.test.ts` (distinguishing `lock-wait` from plain exit `75` while preserving `bkit ci push-gate` CLI exit-code parity), `land.test.ts` (returning `{ kind: "lock-wait" }` without consuming `LAND_ATTEMPTS`), or `mergeDevIntoPrBranch` propagating exit `81` on PR-branch merge push.
  - **Task 3 (Matrix row 13 mismatch):** Matrix row 13 (`plan-v1-draft.md:102`: `Installed host mirrors and none-tracker snapshots stay drift-free` targeting `workflow-shape.test.ts`) neither matches Task 3's 2nd `TEST FIRST` (`Locks and Resume contract bullets`, `:407`) nor targets the right check (`trackers.test.ts` and `bkit check` own snapshots/mirrors; a pure baseline-regeneration check also cannot be a `TEST FIRST`). Align Matrix row 13 with the `Locks` and `Resume` contract-bullet test in `workflow-shape.test.ts`.
  - *(Group-cap note: adding the missing files/tests across Tasks 1–2 will exceed the 3-test-file-per-task cap in `bkit.workflows.tasks`; split Task Group 1 into two cohesive groups or split Task 1/2 so every task stays within 3 test files / 10 tests and every group within 5 tasks / 25 tests.)*

## OPTIONAL

- **`workflows start` defensive edge cases (`workflows.ts:2553-2700`, flagged high-risk surface):** Guard `pendingLand` / `finalReturn` strictly to `workflow === "design" || workflow === "plan"`, derive `{OUTBOX}` via `outboxRoot(ctx.cwd)` when `--session-dir` is omitted by manual/unit callers, fall back cleanly instead of throwing undeclared exit `13` (`EXIT_NO_INPUT`) if `{workflow}-summary.md` is absent during a `pendingLand` resume, and preserve the Line 1 no-issue warning (`bkit-design.md:79`) on `finalReturn` for issue-less `pendingLand` resumes (currently only passed via `workflows close --warning`).
- **`branches land` combined exit `18` + `19` and `scanResult` output spec (`branches.ts:3363-3439, 4022`, flagged high-risk surface):** Update `output.scanResult` description (`branches.ts:4022`) because exit `18` can now emit `"skip-token-found"` or `"error"` (`token === undefined`), and when both a post-land audit loose end (`18`) and lock-removal failure (`19`) occur in the same run, combine both warnings in `warning` instead of overwriting one.
- **Gate 12 / Gate 8 checklist wording (`bkit-design.md:646`, `bkit-plan.md:564`):** `- [ ] Worktree removed and feature branch deleted` is not literally true on exit `18` when `missing` or `notLanded` intentionally preserves the worktree and branch; consider clarifying "removed (or preserved with warning on unlanded work)" if word-budget allows.
- **Observability docs (`docs/observability.md`):** Consider documenting the `branches land` exit `18`/`19` `warning` payload alongside `[bkit-branches]` diagnostics if observability docs catalog non-blocking close warnings.

## OUT OF SCOPE

None. (`#937` local-landing seam and the `1008` Owner Answers deferrals are already appropriately kept out of scope in `Suggested Scope Expansion`.)
