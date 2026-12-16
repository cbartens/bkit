Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 15, 16, 17, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tasks 15, 16, 17, 19 satisfied:**
  - **Task 15:** `parseWorktreeHolding` (moved to `.bkit/core/engine/commands/lib.ts` and re-exported from `runtime.ts` and `worktrees.ts`) validates ownership against `rootCommon` via `isOwnedWorktree` / `isMainCheckout` / `isRegisteredLinkedWorktree` before returning a match or spawning `git` in `detached` stanzas; `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts` passes `root`'s `--git-common-dir` with `{ includeMain: true }`; both planned tests passed; `dist/` rebuilt.
  - **Task 16:** `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` document per-session opt-in (`~/.codex/bkit.config.toml` + `codex --profile bkit`, or `default_permissions = ":workspace"` + `codex -c default_permissions=bkit`, never omitting `default_permissions` in `~/.codex/config.toml`); both planned tests passed; mirrors refreshed (`bkit check` reports 0 writes); `dist/` rebuilt.
  - **Task 17:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` runs `abortRebase(tree, ctx.log)` before resolving `worktreeStatus` and `status` so a restored `status.jsonl` receives `workflow-failed` and reads `soak`; planned test passed; `dist/` rebuilt.
  - **Task 19:** Under owner decision `Q1` (`Fix now`, `assumed: false`) in `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`, `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `worktrees.ts`, and both Codex advisories in `host-permissions.ts` keep `.git/config` writable without editing `bkit-guardrails.cjs`, remove the guardrail-protection overclaim, and state the exact `bkit-guardrails.cjs` limit and trusted-repository requirement; both planned tests passed; mirrors refreshed (`bkit check` reports 0 writes); `dist/` rebuilt.
- **Task 18 not satisfied (1 fixable test-first audit gap):**
  - The implementation in `.bkit/core/engine/commands/lib.ts` moves `parseWorktreeHolding` / `resolveFeatureWorktree` into `lib.ts` (preserving `docs/architecture.md` § Package boundaries with no `commands/workflow/*` imports in `lib.ts`), updates `statusLocation` to resolve the registered linked worktree holding `feat/{fid}` before `<root>/.worktrees/{fid}` and `root`, covers `bkit status route`, `bkit status path`, `bkit workflows input`, `failState`, and `resolveActiveRun`, and passes the `lib.test.ts` Task 18 test.
  - However, `build-plan-tasks-4-log.md` logged `BLOCKED — TASK 18` and `build-tests-green-4-1.md` reported 1 `not-green` gap: `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` failed expecting `{ debugAttempt: 3, debugMode: "SOAK" }` and received `{ debugAttempt: 1, debugMode: "SOAK" }`. Verified in `.bkit/core/engine/commands/workflow/status.ts:381-382` that `debugStart` (invoked when `--prompt-file` is passed) computes `debugAttempt` via `runNumber(runs, "debug")`, which is `1` for the single `workflow-started` run seeded by the test fixture (`debugMode: "SOAK"` confirms the external worktree's `status.jsonl` was read). Marked `Fixable: true` for a takeover task to fix the test fixture (seed 3 debug runs, or assert `debugAttempt: 1`).
- **Decision record:** `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md` (`bkit decisions answers`: `Q1` and `Q2` both `Fix now`, `by: "owner"`, `assumed: false`; neither accepts an unresolved gap).

## Identified Gaps Log
TASK 18: `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` — not-green — Fixable: true
